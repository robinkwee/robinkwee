import 'server-only';
import { createHash } from 'crypto';
import type { PostMeta } from '@/lib/markdown';
import { claimRecipients, releaseRecipients, startEssay, type Recipient, type Sql } from '@/lib/subscribers';

const SITE_URL = 'https://robinkwee.com';
const DEFAULT_FROM = 'Robin Kwee <notes@robinkwee.com>';
const REPLY_TO = 'robinkwee@gmail.com';

/** Resend's batch endpoint accepts at most 100 emails per call. */
const BATCH_SIZE = 100;
/** Stops an old post from being mailed out if its frontmatter is edited later. */
const MAX_AGE_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Essays dated within the last 30 days, oldest first. `today` is YYYY-MM-DD. */
export function dueEssays(posts: PostMeta[], today: string): PostMeta[] {
  const now = Date.parse(today);
  return posts
    .filter((p) => {
      const age = (now - Date.parse(p.date)) / DAY_MS;
      return age >= 0 && age <= MAX_AGE_DAYS;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildEmail(post: PostMeta, contentHtml: string, to: Recipient) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const query = `?token=${encodeURIComponent(to.token)}`;
  // Mail clients have no base URL, so site-relative links and images must be absolute.
  const body = contentHtml.replace(/(href|src)="\/(?!\/)/g, `$1="${SITE_URL}/`);

  return {
    from: process.env.ESSAY_FROM_EMAIL || DEFAULT_FROM,
    to: [to.email],
    reply_to: REPLY_TO,
    subject: post.title,
    html: `<!doctype html>
<html lang="en"><body style="margin:0;padding:24px 16px;background:#ffffff;color:#1a1a1a;font:16px/1.65 Georgia,serif">
<div style="max-width:600px;margin:0 auto">
<h1 style="font-size:26px;line-height:1.3;margin:0 0 20px">${escapeHtml(post.title)}</h1>
${body}
<p style="margin:32px 0 0"><a href="${url}">Read it on the site</a>, or just reply. It comes straight to me.</p>
<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #dddddd;font-size:13px;color:#666666">You signed up at robinkwee.com. <a href="${SITE_URL}/unsubscribe${query}" style="color:#666666">Unsubscribe</a></p>
</div></body></html>`,
    headers: {
      'List-Unsubscribe': `<${SITE_URL}/api/unsubscribe${query}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  };
}

type SendOutcome = { ok: true } | { ok: false; delivered: 'no' | 'unknown'; reason: string };

async function sendBatch(apiKey: string, key: string, emails: unknown[]): Promise<SendOutcome> {
  let reason = '';
  // One retry. Resend ignores a repeat with the same idempotency key, so this cannot double-send.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': key,
        },
        body: JSON.stringify(emails),
        signal: AbortSignal.timeout(15_000),
      });
      if (res.ok) return { ok: true };
      reason = `Resend ${res.status}: ${(await res.text()).slice(0, 300)}`;
      // A 4xx on the first try is a definite rejection. A 5xx may have been accepted,
      // and so may an earlier timed-out try (409 means that try is still in progress).
      if (res.status < 500) {
        const rejected = attempt === 0 && res.status !== 409;
        return { ok: false, delivered: rejected ? 'no' : 'unknown', reason };
      }
    } catch (err) {
      reason = err instanceof Error ? err.message : String(err);
    }
  }
  return { ok: false, delivered: 'unknown', reason };
}

/**
 * Send one essay to everyone who hasn't had it. Rejected batches are released
 * for the next daily run. Batches with an unknown result stay claimed: missing
 * one email is better than sending the same essay twice.
 */
export async function sendEssay(
  sql: Sql,
  apiKey: string,
  post: PostMeta,
  contentHtml: string
): Promise<{ sent: number; error?: string }> {
  await startEssay(sql, post.slug);
  let sent = 0;

  for (;;) {
    const recipients = await claimRecipients(sql, post.slug, BATCH_SIZE);
    if (recipients.length === 0) return { sent };

    const ids = recipients.map((r) => r.id);
    const digest = createHash('sha256').update(ids.join(',')).digest('hex').slice(0, 32);
    const outcome = await sendBatch(
      apiKey,
      `essay/${post.slug}/${digest}`.slice(-256),
      recipients.map((r) => buildEmail(post, contentHtml, r))
    );

    if (!outcome.ok) {
      if (outcome.delivered === 'no') await releaseRecipients(sql, post.slug, ids);
      return { sent, error: outcome.reason };
    }
    sent += recipients.length;
  }
}
