import { claimInitialAdmin, verifyCsrfHeaderOrOrigin } from '@/lib/auth';
import { readJsonBody } from '@/lib/request';
import { createSessionCookie } from '@/lib/session';

export async function POST(request) {
  if (!verifyCsrfHeaderOrOrigin(request)) {
    return Response.json({ error: 'Forbidden: Invalid request origin.' }, { status: 403 });
  }

  const { body, response } = await readJsonBody(request);
  if (response) return response;

  const { fullName, email, password } = body;
  const result = await claimInitialAdmin(fullName || '', email || '', password || '');

  if (!result.ok) {
    return Response.json({ error: result.message }, { status: result.status });
  }

  return Response.json({ authenticated: true, admin: result.admin }, {
    status: 201,
    headers: { 'Set-Cookie': createSessionCookie(result.admin) },
  });
}
