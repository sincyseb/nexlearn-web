'use client';

import { useOutletContext } from '@/lib/router';
import { AboutErpNextSection } from '@/app/components/home/AboutErpNextSection';
import { CoursesPreviewSection } from '@/app/components/home/CoursesPreviewSection';
import { FacultySection } from '@/app/components/home/FacultySection';
import { FinalCtaSection } from '@/app/components/home/FinalCtaSection';
import { HeroSection } from '@/app/components/home/HeroSection';
import { LearningRoadmap } from '@/app/components/home/LearningRoadmap';
import { PlacementAndAudienceSection } from '@/app/components/home/PlacementAndAudienceSection';

export default function HomePage() {
  const { settings, courses, milestones, loading } = useOutletContext();

  if (!settings)
    return null;

  return (<>
    <HeroSection hero={settings.hero}/>
    <LearningRoadmap milestones={milestones}/>
    <AboutErpNextSection about={settings.aboutErpNext}/>
    <CoursesPreviewSection courses={courses} loading={loading}/>
    <FacultySection faculty={settings.approvedFaculty}/>
    <PlacementAndAudienceSection placement={settings.placementAssistance} whoCanJoin={settings.whoCanJoin} benefits={settings.benefits}/>
    <FinalCtaSection finalCta={settings.finalCta}/>
  </>);
}
