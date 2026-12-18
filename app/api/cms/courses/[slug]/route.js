import { getCourseBySlug } from '@/lib/sanity';

export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  try {
    const { slug } = await params;
    const course = await getCourseBySlug(slug);
    if (!course) {
      return Response.json({ error: 'Course not found.' }, { status: 404 });
    }
    return Response.json(course);
  } catch (error) {
    console.error('[API] course by slug error:', error);
    return Response.json({ error: 'Failed to load course details.' }, { status: 500 });
  }
}
