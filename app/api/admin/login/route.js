import { isSetupRequired, verifyAdminCredentials, verifyCsrfHeaderOrOrigin } from '@/lib/auth';
import { checkLoginRateLimit, clearFailedLogins, getClientIp, recordFailedLogin } from '@/lib/password';
import { readJsonBody } from '@/lib/request';
import { createSessionCookie } from '@/lib/session';

export async function POST(request) {
  if (!verifyCsrfHeaderOrOrigin(request)) {
    return Response.json({ error: 'Forbidden: Invalid request origin.' }, { status: 403 });
  }

  if (isSetupRequired()) {
    return Response.json({
      error: 'Administrator setup is required before signing in.',
      setupRequired: true,
    }, { status: 409 });
  }

  const clientIp = getClientIp(request);
  const rate = checkLoginRateLimit(clientIp);
  if (!rate.allowed) {
    return Response.json({
      error: `Too many failed sign-in attempts. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      retryAfterSeconds: rate.retryAfterSeconds,
    }, { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } });
  }

  const { body, response } = await readJsonBody(request);
  if (response) return response;

  const { email, password } = body;

  if (!email || !password) {
    return Response.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  const check = await verifyAdminCredentials(email, password);
  if (!check.valid || !check.admin) {
    recordFailedLogin(clientIp);
    return Response.json({ error: 'Invalid administrator credentials.' }, { status: 401 });
  }

  clearFailedLogins(clientIp);
  return Response.json({ authenticated: true, admin: check.admin }, {
    headers: { 'Set-Cookie': createSessionCookie(check.admin) },
  });
}
