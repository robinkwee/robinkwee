import { createClient } from '@supabase/supabase-js';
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

  const { email, name } = parsed.data;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.warn('[subscribe] Supabase env vars not configured; subscription not persisted.');
    return json(
      {
        error:
          'Subscriptions are temporarily offline while storage is being configured. You can use the RSS feed at /blog/rss.xml or email robinkwee@gmail.com.',
      },
      { status: 503, headers: rateLimitHeaders(rl) }
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  const { error } = await supabase.from('subscribers').upsert(
    {
      email,
      name: name ?? null,
      source: 'robinkwee.com/subscribe',
    },
    { onConflict: 'email', ignoreDuplicates: true }
  );

  if (error) {
    console.error('[subscribe] Supabase upsert failed:', error.message);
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
