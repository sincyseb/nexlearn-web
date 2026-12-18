'use client';

import { useOutletContext } from '@/lib/router';
import { HeroSection } from '@/app/components/home/HeroSection';
import { LearningRoadmap } from '@/app/components/home/LearningRoadmap';

export default function HomePage() {
  const { settings, courses, milestones, loading } = useOutletContext();

  if (!settings)
    return null;

  return (<>
    <HeroSection hero={settings.hero}/>
    <LearningRoadmap milestones={milestones}/>
  </>);
}
