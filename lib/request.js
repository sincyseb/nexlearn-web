const BODY_LIMIT_BYTES = 200 * 1024;

// Same 200kb JSON body limit as the previous Express server.
export async function readJsonBody(request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return { body: {} };
  }
  const text = await request.text();
  if (Buffer.byteLength(text) > BODY_LIMIT_BYTES) {
    return { response: Response.json({ error: 'Request body is too large.' }, { status: 413 }) };
  }
  try {
    return { body: JSON.parse(text || '{}') ?? {} };
  } catch {
    return { response: Response.json({ error: 'Invalid request payload.' }, { status: 400 }) };
  }
}
