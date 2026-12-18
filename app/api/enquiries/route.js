import { checkDuplicateSubmission, createEnquiry } from '@/lib/db';
import { readJsonBody } from '@/lib/request';
import { getCourses, getEnquiryFormConfig } from '@/lib/sanity';
import { validateEnquiryInput } from '@/lib/validation';

// Public enquiry submission (enquiries are never stored in Sanity)
export async function POST(request) {
  const { body, response } = await readJsonBody(request);
  if (response) return response;

  try {
    const [formConfig, publishedCourses] = await Promise.all([
      getEnquiryFormConfig(),
      getCourses(),
    ]);

    const validation = validateEnquiryInput(body, formConfig, publishedCourses);

    if (!validation.valid || !validation.payload) {
      return Response.json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: validation.errors,
      }, { status: 400 });
    }

    const duplicate = checkDuplicateSubmission(validation.payload.email, validation.payload.interestedCourseId, 5);

    if (duplicate) {
      return Response.json({
        error: 'An enquiry for this programme with the same email was already submitted recently. Please wait a few minutes before submitting again.',
      }, { status: 409 });
    }

    const created = createEnquiry(validation.payload);
    return Response.json({
      success: true,
      referenceId: created.id.slice(0, 8).toUpperCase(),
      message: 'Your enquiry has been received. Our team will reach out with programme details shortly.',
    }, { status: 201 });
  } catch (error) {
    console.error('[API] submit enquiry error:', error);
    return Response.json({ error: 'Unable to submit enquiry right now.' }, { status: 500 });
  }
}
