import { neon } from '@neondatabase/serverless';
import { z } from 'zod';
import { clientIp, json, tooManyRequests } from '@/lib/http';
import { rateLimit, rateLimitHeaders } from '@/lib/rate-limit';

export const runtime = 'nodejs';

const SubscribeSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.').max(254),
  name: z.string().trim().max(80).optional(),
});

const LIMIT_PER_WINDOW = 5;
const WINDOW_MS = 15 * 60 * 1000;

function getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || undefined;
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  const rl = await rateLimit(`subscribe:${ip}`, LIMIT_PER_WINDOW, WINDOW_MS);
  if (!rl.ok) {
    return tooManyRequests(
      rl.retryAfterSeconds,
      'Too many subscribe attempts. Please try again in a few minutes.'
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Invalid request body.' }, { status: 400, headers: rateLimitHeaders(rl) });
  }

  const parsed = SubscribeSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? 'Please enter a valid email address.';
    return json({ error: first }, { status: 400, headers: rateLimitHeaders(rl) });
  }

  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    console.warn('[subscribe] DATABASE_URL / POSTGRES_URL not configured; subscription not persisted.');
    return json(
      {
        error:
          'Subscriptions are temporarily offline while storage is being connected. You can use the RSS feed at /blog/rss.xml or email robinkwee@gmail.com.',
      },
      { status: 503, headers: rateLimitHeaders(rl) }
    );
  }

  const { email, name } = parsed.data;

  try {
    const sql = neon(databaseUrl);

    // Self-initializing schema so attaching Vercel Neon works with zero manual SQL.
    await sql`
      CREATE TABLE IF NOT EXISTS subscribers (
        id BIGSERIAL PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        name TEXT,
        source TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      INSERT INTO subscribers (email, name, source)
      VALUES (${email}, ${name ?? null}, ${'robinkwee.com/subscribe'})
      ON CONFLICT (email) DO NOTHING
    `;
  } catch (err) {
    console.error('[subscribe] Neon insert failed:', err);
    return json(
      { error: 'Could not save your subscription right now. Please try again shortly.' },
      { status: 500, headers: rateLimitHeaders(rl) }
    );
  }

  return json(
    { ok: true, message: "You're in — you'll hear from me when the next essay drops." },
    { status: 201, headers: rateLimitHeaders(rl) }
  );
}
