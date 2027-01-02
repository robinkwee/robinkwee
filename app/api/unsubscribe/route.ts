import { z } from 'zod';
import { json } from '@/lib/http';
import { ensureSchema, getSql, unsubscribe } from '@/lib/subscribers';

export const runtime = 'nodejs';

const Token = z.string().uuid();

function readToken(req: Request): string | null {
  const parsed = Token.safeParse(new URL(req.url).searchParams.get('token'));
  return parsed.success ? parsed.data : null;
}

/** One-click unsubscribe (RFC 8058), and the button on /unsubscribe. */
export async function POST(req: Request) {
  const token = readToken(req);
  if (!token) return json({ error: 'This unsubscribe link is not valid.' }, { status: 400 });

  const sql = getSql();
  if (!sql) return json({ error: 'Unsubscribing is offline right now.' }, { status: 503 });

  try {
    await ensureSchema(sql);
    await unsubscribe(sql, token);
  } catch (err) {
    console.error('[unsubscribe] Failed:', err);
    return json({ error: 'Could not unsubscribe you right now.' }, { status: 500 });
  }
  return json({ ok: true });
}

/** Link scanners follow GETs, so a GET only leads to the page with the button. */
export async function GET(req: Request) {
  const token = readToken(req);
  const path = token ? `/unsubscribe?token=${token}` : '/unsubscribe';
  return Response.redirect(new URL(path, req.url), 302);
}
