'use client';

import { useEffect, useState } from 'react';
import { OutletContext } from '@/lib/router';
import { getCourses, getRoadmapMilestones, getSiteSettings } from '@/lib/api';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function PublicLayout({ children }) {
  const [settings, setSettings] = useState(null);
  const [courses, setCourses] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([getSiteSettings(), getCourses(), getRoadmapMilestones()])
      .then(([siteData, courseData, milestoneData]) => {
      if (!active)
        return;
      setSettings(siteData);
      setCourses(courseData);
      setMilestones(milestoneData);
      setError(null);
    })
      .catch((err) => {
      if (!active)
        return;
      setError(err instanceof Error ? err.message : 'Unable to load website content.');
    })
      .finally(() => {
      if (active)
        setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  if (loading && !settings) {
    return (<div className="min-h-screen bg-navy flex items-center justify-center text-soft">
    <div className="text-center space-y-3">
      <div className="w-8 h-8 border-2 border-mint border-t-transparent rounded-full animate-spin mx-auto"/>
      <p className="text-sm font-medium text-soft/80">
      Loading NexLearn...
      </p>
    </div>
    </div>);
  }

  if (error && !settings) {
    return (<div className="min-h-screen bg-soft flex items-center justify-center p-6">
    <div className="max-w-md w-full p-6 rounded-xl bg-white border border-navy/15 text-center space-y-3">
      <h1 className="text-lg font-bold text-navy">
      Unable to Load Content
      </h1>
      <p className="text-sm text-navy/75">{error}</p>
      <button type="button" onClick={() => window.location.reload()} className="px-4 py-2 text-sm font-semibold text-white bg-teal rounded-lg hover:bg-teal-dark">
      Retry
      </button>
    </div>
    </div>);
  }

  return (<div className="min-h-screen flex flex-col bg-soft text-navy">
    <Navbar brandName={settings?.brandName || 'NexLearn'}/>
    <main className="flex-1">
    <OutletContext.Provider value={{
      settings,
      courses,
      milestones,
      loading,
      error,
    }}>{children}</OutletContext.Provider>
    </main>
    {settings && <Footer settings={settings}/>}
  </div>);
}
