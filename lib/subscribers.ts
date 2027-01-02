import 'server-only';
import { neon } from '@neondatabase/serverless';

/**
 * Storage for the essay list: who is subscribed, and who has been sent what.
 */

export type Sql = (strings: TemplateStringsArray, ...values: unknown[]) => Promise<unknown[]>;

export interface Recipient {
  id: string;
  email: string;
  token: string;
}

export function getSql(): Sql | null {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  return url ? (neon(url) as unknown as Sql) : null;
}

/** Idempotent, so attaching Vercel Neon works with zero manual SQL. */
export async function ensureSchema(sql: Sql): Promise<void> {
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
    ALTER TABLE subscribers
      ADD COLUMN IF NOT EXISTS unsubscribe_token UUID NOT NULL DEFAULT gen_random_uuid(),
      ADD COLUMN IF NOT EXISTS unsubscribed_at TIMESTAMPTZ
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS essay_sends (
      slug TEXT PRIMARY KEY,
      started_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS essay_deliveries (
      slug TEXT NOT NULL,
      subscriber_id BIGINT NOT NULL REFERENCES subscribers(id) ON DELETE CASCADE,
      claimed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (slug, subscriber_id)
    )
  `;
}

/** Signing up again after unsubscribing puts the address back on the list. */
export async function addSubscriber(sql: Sql, email: string, name: string | null): Promise<void> {
  await sql`
    INSERT INTO subscribers (email, name, source)
    VALUES (${email}, ${name}, ${'robinkwee.com/subscribe'})
    ON CONFLICT (email) DO UPDATE
      SET unsubscribed_at = NULL, created_at = NOW()
      WHERE subscribers.unsubscribed_at IS NOT NULL
  `;
}

/** Unknown tokens are a no-op, and repeat calls are harmless. */
export async function unsubscribe(sql: Sql, token: string): Promise<void> {
  await sql`
    UPDATE subscribers SET unsubscribed_at = NOW()
    WHERE unsubscribe_token = ${token}::uuid AND unsubscribed_at IS NULL
  `;
}

/** Freeze the audience: people who join after an essay starts sending don't get it. */
export async function startEssay(sql: Sql, slug: string): Promise<void> {
  await sql`INSERT INTO essay_sends (slug) VALUES (${slug}) ON CONFLICT DO NOTHING`;
}

/**
 * Reserve the next recipients before sending. The primary key means a
 * subscriber can only be claimed once per essay, even if two runs overlap.
 */
export async function claimRecipients(sql: Sql, slug: string, limit: number): Promise<Recipient[]> {
  const rows = await sql`
    WITH claimed AS (
      INSERT INTO essay_deliveries (slug, subscriber_id)
      SELECT e.slug, s.id
      FROM essay_sends e
      JOIN subscribers s ON s.created_at <= e.started_at AND s.unsubscribed_at IS NULL
      WHERE e.slug = ${slug}
        AND NOT EXISTS (
          SELECT 1 FROM essay_deliveries d WHERE d.slug = e.slug AND d.subscriber_id = s.id
        )
      ORDER BY s.id
      LIMIT ${limit}
      ON CONFLICT DO NOTHING
      RETURNING subscriber_id
    )
    SELECT s.id::text AS id, s.email, s.unsubscribe_token::text AS token
    FROM claimed JOIN subscribers s ON s.id = claimed.subscriber_id
    ORDER BY s.id
  `;
  return rows as Recipient[];
}

/** Undo a claim after a send that definitely did not go out. */
export async function releaseRecipients(sql: Sql, slug: string, ids: string[]): Promise<void> {
  await sql`
    DELETE FROM essay_deliveries WHERE slug = ${slug} AND subscriber_id = ANY(${ids}::bigint[])
  `;
}
