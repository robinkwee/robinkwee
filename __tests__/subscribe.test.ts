import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

const upsertMock = vi.fn();

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    from: () => ({
      upsert: upsertMock,
    }),
  }),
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

describe('POST /api/subscribe', () => {
  beforeEach(() => {
    __resetRateLimits();
    upsertMock.mockReset();
    process.env.SUPABASE_URL = 'https://example.supabase.co';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key';
  });

  it('rejects invalid email addresses', async () => {
    const res = await POST(makeReq({ email: 'not-an-email' }));
    expect(res.status).toBe(400);
    expect(upsertMock).not.toHaveBeenCalled();
  });

  it('accepts valid email and normalizes case', async () => {
    upsertMock.mockResolvedValueOnce({ error: null });
    const res = await POST(makeReq({ email: '  Builder@Example.COM ', name: 'Alex' }));
    expect(res.status).toBe(201);
    expect(upsertMock).toHaveBeenCalledWith(
      {
        email: 'builder@example.com',
        name: 'Alex',
        source: 'robinkwee.com/subscribe',
      },
      { onConflict: 'email', ignoreDuplicates: true }
    );
  });

  it('returns 503 when Supabase is not configured', async () => {
    delete process.env.SUPABASE_URL;
    const res = await POST(makeReq({ email: 'builder@example.com' }));
    expect(res.status).toBe(503);
  });

  it('rate limits repeated requests from the same IP', async () => {
    upsertMock.mockResolvedValue({ error: null });
    for (let i = 0; i < 5; i++) {
      const ok = await POST(makeReq({ email: `u${i}@example.com` }, '198.51.100.5'));
      expect(ok.status).toBe(201);
    }
    const blocked = await POST(makeReq({ email: 'u6@example.com' }, '198.51.100.5'));
    expect(blocked.status).toBe(429);
  });
});
