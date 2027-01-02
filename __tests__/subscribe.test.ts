import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

const sqlMock = vi.fn();
const neonMock = vi.fn(() => sqlMock);

vi.mock('@neondatabase/serverless', () => ({
  neon: (...args: unknown[]) => neonMock(...(args as [])),
}));

import { __resetRateLimits } from '@/lib/rate-limit';
import { POST } from '@/app/api/subscribe/route';

function makeReq(body: unknown, ip = '203.0.113.10') {
  return new Request('https://robinkwee.com/api/subscribe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-real-ip': ip,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/subscribe (Vercel Neon)', () => {
  beforeEach(() => {
    __resetRateLimits();
    sqlMock.mockReset();
    neonMock.mockClear();
    process.env.DATABASE_URL = 'postgresql://user:pass@ep-example.us-east-2.aws.neon.tech/neondb';
    delete process.env.POSTGRES_URL;
  });

  it('rejects invalid email addresses', async () => {
    const res = await POST(makeReq({ email: 'not-an-email' }));
    expect(res.status).toBe(400);
    expect(neonMock).not.toHaveBeenCalled();
  });

  it('creates table if needed and inserts normalized email', async () => {
    sqlMock.mockResolvedValue([]);
    const res = await POST(makeReq({ email: '  Builder@Example.COM ', name: 'Alex' }));
    expect(res.status).toBe(201);
    expect(neonMock).toHaveBeenCalledWith(process.env.DATABASE_URL);
    expect(sqlMock).toHaveBeenCalledTimes(2);
    // Second call is the INSERT with normalized email + name + source
    const insertValues = sqlMock.mock.calls[1].slice(1);
    expect(insertValues).toEqual(['builder@example.com', 'Alex', 'robinkwee.com/subscribe']);
  });

  it('falls back to POSTGRES_URL when DATABASE_URL is unset', async () => {
    delete process.env.DATABASE_URL;
    process.env.POSTGRES_URL = 'postgresql://user:pass@ep-fallback.aws.neon.tech/neondb';
    sqlMock.mockResolvedValue([]);

    const res = await POST(makeReq({ email: 'builder@example.com' }));
    expect(res.status).toBe(201);
    expect(neonMock).toHaveBeenCalledWith(process.env.POSTGRES_URL);
  });

  it('returns 503 when neither DATABASE_URL nor POSTGRES_URL is configured', async () => {
    delete process.env.DATABASE_URL;
    delete process.env.POSTGRES_URL;
    const res = await POST(makeReq({ email: 'builder@example.com' }));
    expect(res.status).toBe(503);
    expect(neonMock).not.toHaveBeenCalled();
  });

  it('rate limits repeated requests from the same IP', async () => {
    sqlMock.mockResolvedValue([]);
    for (let i = 0; i < 5; i++) {
      const ok = await POST(makeReq({ email: `u${i}@example.com` }, '198.51.100.5'));
      expect(ok.status).toBe(201);
    }
    const blocked = await POST(makeReq({ email: 'u6@example.com' }, '198.51.100.5'));
    expect(blocked.status).toBe(429);
  });
});
