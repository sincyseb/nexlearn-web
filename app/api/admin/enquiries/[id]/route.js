import { requireAdminAuth } from '@/lib/auth';
import { deleteEnquiry, getEnquiryById, updateEnquiry } from '@/lib/db';
import { readJsonBody } from '@/lib/request';
import { ALLOWED_ENQUIRY_STATUSES } from '@/lib/validation';

export const dynamic = 'force-dynamic';

const notFound = () => Response.json({ error: 'Enquiry not found.' }, { status: 404 });

export async function GET(request, { params }) {
  const { response } = requireAdminAuth(request);
  if (response) return response;

  const { id } = await params;
  const record = getEnquiryById(id);
  return record ? Response.json(record) : notFound();
}

export async function PATCH(request, { params }) {
  const { response } = requireAdminAuth(request);
  if (response) return response;

  const { body, response: bodyError } = await readJsonBody(request);
  if (bodyError) return bodyError;

  const { status, internalNotes } = body;

  if (status !== undefined && !ALLOWED_ENQUIRY_STATUSES.includes(status)) {
    return Response.json({ error: 'Invalid enquiry status.' }, { status: 400 });
  }

  if (internalNotes !== undefined && typeof internalNotes !== 'string') {
    return Response.json({ error: 'Internal notes must be text.' }, { status: 400 });
  }

  const { id } = await params;
  const updated = updateEnquiry(id, {
    status,
    internalNotes: internalNotes !== undefined ? internalNotes.slice(0, 4000) : undefined,
  });

  return updated ? Response.json(updated) : notFound();
}

export async function DELETE(request, { params }) {
  const { response } = requireAdminAuth(request);
  if (response) return response;

  const { id } = await params;
  return deleteEnquiry(id) ? Response.json({ success: true }) : notFound();
}
