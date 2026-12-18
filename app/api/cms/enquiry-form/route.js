import { getEnquiryFormConfig } from '@/lib/sanity';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return Response.json(await getEnquiryFormConfig());
  } catch (error) {
    console.error('[API] enquiry-form error:', error);
    return Response.json({ error: 'Failed to load enquiry form configuration.' }, { status: 500 });
  }
}
