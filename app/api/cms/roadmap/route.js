import { getRoadmapMilestones } from '@/lib/sanity';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return Response.json(await getRoadmapMilestones());
  } catch (error) {
    console.error('[API] roadmap error:', error);
    return Response.json({ error: 'Failed to load roadmap milestones.' }, { status: 500 });
  }
}
