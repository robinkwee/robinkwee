import { timingSafeEqual } from 'crypto';
import { dueEssays, sendEssay } from '@/lib/essay-email';
import { json } from '@/lib/http';
import { getPostContent, getPostMeta } from '@/lib/markdown';
import { ensureSchema, getSql } from '@/lib/subscribers';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

function authorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const given = Buffer.from(req.headers.get('authorization') ?? '');
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** Daily Vercel cron (see vercel.json): email newly published essays to subscribers. */
export async function GET(req: Request) {
  if (!authorized(req)) return json({ error: 'Unauthorized' }, { status: 401 });

  const sql = getSql();
  const apiKey = process.env.RESEND_API_KEY;
  if (!sql || !apiKey) {
    console.error('[essays] DATABASE_URL or RESEND_API_KEY is not configured.');
    return json({ error: 'Not configured' }, { status: 503 });
  }

  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });
  const results: Array<{ slug: string; sent: number; error?: string }> = [];

  try {
    await ensureSchema(sql);
    for (const post of dueEssays(getPostMeta(), today)) {
      const html = await getPostContent(post.slug);
      if (!html) continue;
      const result = await sendEssay(sql, apiKey, post, html);
      results.push({ slug: post.slug, ...result });
      if (result.error) break;
    }
  } catch (err) {
    console.error('[essays] Run failed:', err);
    return json({ error: 'Run failed', results }, { status: 500 });
  }

  const failed = results.find((r) => r.error);
  if (failed) console.error(`[essays] ${failed.slug}: ${failed.error}`);
  return json({ results }, { status: failed ? 502 : 200 });
}
