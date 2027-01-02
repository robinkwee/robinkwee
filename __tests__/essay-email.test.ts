import { PGlite } from '@electric-sql/pglite';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

// Real Postgres (in-process), so the claim and unsubscribe SQL is actually exercised.
const db = new PGlite();
const sql = async (strings: TemplateStringsArray, ...values: unknown[]) =>
  (await db.sql(strings, ...values)).rows;
vi.mock('@neondatabase/serverless', () => ({ neon: () => sql }));

const post = {
  slug: 'new-essay',
  title: 'Count <first>',
  date: '',
  tags: [],
  excerpt: '',
};
const posts = vi.fn(() => [post]);
vi.mock('@/lib/markdown', () => ({
  getPostMeta: () => posts(),
  getPostContent: async () => '<p>Hi <a href="/mission">there</a></p>',
}));

import { GET as cron } from '@/app/api/cron/essays/route';
import { GET as unsubGet, POST as unsubPost } from '@/app/api/unsubscribe/route';
import { dueEssays } from '@/lib/essay-email';
import { addSubscriber, ensureSchema } from '@/lib/subscribers';

interface SentEmail {
  to: string[];
  subject: string;
  html: string;
  headers: Record<string, string>;
}

const fetchMock = vi.fn();
const ok = () => new Response('{"data":[]}', { status: 200 });
const sentTo = () =>
  fetchMock.mock.calls.flatMap(([, init]) =>
    (JSON.parse(init.body) as SentEmail[]).flatMap((e) => e.to)
  );
const run = (secret = 'test-secret-123456') =>
  cron(
    new Request('https://robinkwee.com/api/cron/essays', {
      headers: { authorization: `Bearer ${secret}` },
    })
  );

beforeEach(async () => {
  vi.stubGlobal('fetch', fetchMock);
  vi.spyOn(console, 'error').mockImplementation(() => {});
  fetchMock.mockReset().mockImplementation(async () => ok());
  process.env.DATABASE_URL = 'postgresql://test';
  process.env.RESEND_API_KEY = 're_test';
  process.env.CRON_SECRET = 'test-secret-123456';
  post.date = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });
  await db.exec('DROP TABLE IF EXISTS essay_deliveries, essay_sends, subscribers');
  await ensureSchema(sql);
  await addSubscriber(sql, 'a@example.com', null);
  await addSubscriber(sql, 'b@example.com', null);
});

afterAll(() => db.close());

describe('GET /api/cron/essays', () => {
  it('rejects a wrong or unconfigured secret', async () => {
    expect((await run('nope')).status).toBe(401);
    delete process.env.CRON_SECRET;
    expect((await run('undefined')).status).toBe(401);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sends each subscriber one email, and nothing on the next run', async () => {
    expect((await run()).status).toBe(200);
    expect(sentTo()).toEqual(['a@example.com', 'b@example.com']);
    const [email] = JSON.parse(fetchMock.mock.calls[0][1].body) as SentEmail[];
    expect(email.subject).toBe('Count <first>');
    expect(email.html).toContain('Count &lt;first&gt;');
    expect(email.html).toContain('href="https://robinkwee.com/mission"');
    expect(email.headers['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');

    await run();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('does not double-send when two runs overlap', async () => {
    await Promise.all([run(), run()]);
    expect(sentTo().sort()).toEqual(['a@example.com', 'b@example.com']);
  });

  it('does not send an earlier essay to someone who joins later', async () => {
    await run();
    await addSubscriber(sql, 'late@example.com', null);
    await run();
    expect(sentTo()).not.toContain('late@example.com');
  });

  it('splits large lists into batches of 100', async () => {
    await sql`INSERT INTO subscribers (email) SELECT 'n' || g || '@example.com' FROM generate_series(1, 148) g`;
    await run();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(new Set(sentTo()).size).toBe(150);
  });

  it('retries a rejected batch on the next run', async () => {
    fetchMock.mockImplementationOnce(async () => new Response('domain not verified', { status: 403 }));
    expect((await run()).status).toBe(502);
    expect((await run()).status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('never re-sends when the outcome is unknown', async () => {
    fetchMock.mockRejectedValueOnce(new Error('timeout'));
    fetchMock.mockImplementationOnce(async () => new Response('in progress', { status: 409 }));
    expect((await run()).status).toBe(502);
    const keys = fetchMock.mock.calls.map(([, init]) => init.headers['Idempotency-Key']);
    expect(keys[0]).toBe(keys[1]);
    await run();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('skips future and old essays', () => {
    const at = (date: string) => ({ ...post, date });
    const due = dueEssays(
      [at('2027-01-05'), at('2027-01-04'), at('2026-12-20'), at('2026-05-26'), at('')],
      '2027-01-04'
    );
    expect(due.map((p) => p.date)).toEqual(['2026-12-20', '2027-01-04']);
  });
});

describe('/api/unsubscribe', () => {
  const url = (token: string) => `https://robinkwee.com/api/unsubscribe?token=${token}`;
  const tokenFor = async (email: string) => {
    const rows = await sql`SELECT unsubscribe_token::text AS t FROM subscribers WHERE email = ${email}`;
    return (rows[0] as { t: string }).t;
  };

  it('removes only that subscriber, and signing up again restores them', async () => {
    const res = await unsubPost(new Request(url(await tokenFor('a@example.com')), { method: 'POST' }));
    expect(res.status).toBe(200);
    await run();
    expect(sentTo()).toEqual(['b@example.com']);

    await addSubscriber(sql, 'a@example.com', null);
    post.slug = 'next-essay';
    await run();
    post.slug = 'new-essay';
    expect(sentTo()).toContain('a@example.com');
  });

  it('does not unsubscribe on GET, and rejects a bad token', async () => {
    const res = await unsubGet(new Request(url(await tokenFor('a@example.com'))));
    expect(res.headers.get('location')).toContain('/unsubscribe?token=');
    expect((await unsubPost(new Request(url('x'), { method: 'POST' }))).status).toBe(400);
    await run();
    expect(sentTo()).toContain('a@example.com');
  });
});

it('adds the new columns to a table created before this feature', async () => {
  await db.exec('DROP TABLE essay_deliveries, essay_sends, subscribers');
  await db.exec(`CREATE TABLE subscribers (id BIGSERIAL PRIMARY KEY, email TEXT NOT NULL UNIQUE,
    name TEXT, source TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
    INSERT INTO subscribers (email) VALUES ('old1@example.com'), ('old2@example.com')`);
  await run();
  expect(sentTo()).toEqual(['old1@example.com', 'old2@example.com']);
  const rows = await sql`SELECT COUNT(DISTINCT unsubscribe_token)::int AS n FROM subscribers`;
  expect(rows[0]).toEqual({ n: 2 });
});
