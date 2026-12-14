import { describe, it, expect, vi, afterEach } from 'vitest';

const verifyTurnstileToken = vi.fn();
vi.mock('@/lib/sharedSpace', () => ({
  verifyTurnstileToken: (...args) => verifyTurnstileToken(...args),
  signSpaceSessionToken: () => 'signed-session-token',
  checkSpaceRateLimit: async () => ({ allowed: true }),
}));

const { POST } = await import('../src/app/api/space/verify/route.js');

const call = (body) =>
  POST(
    new Request('http://localhost/api/space/verify', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
  );

describe('POST /api/space/verify', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    verifyTurnstileToken.mockReset();
  });

  it('issues a session when Turnstile is not configured in production (no lockout)', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('TURNSTILE_SECRET_KEY', '');
    const res = await call({});
    expect(res.status).toBe(200);
    expect((await res.json()).sessionToken).toBe('signed-session-token');
    expect(verifyTurnstileToken).not.toHaveBeenCalled();
  });

  it('still requires a valid token when Turnstile is configured', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'real-secret');
    verifyTurnstileToken.mockResolvedValue({ success: false, error: 'bad token' });
    const res = await call({ turnstileToken: 'forged' });
    expect(res.status).toBe(403);
    expect(verifyTurnstileToken).toHaveBeenCalledWith('forged', expect.any(String));
  });
});
