'use client';

import { ArrowLeft, Check, ChevronDown, FolderGit2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useOutletContext, useParams } from '@/lib/router';
import { FinalCtaSection } from '@/app/components/home/FinalCtaSection';
import { ResilientImage } from '@/app/components/ui/ResilientImage';
import { getCourseBySlug } from '@/lib/api';

export default function CourseDetailPage() {
  const { slug } = useParams();
  const { settings } = useOutletContext();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openModuleIdx, setOpenModuleIdx] = useState(0);

  useEffect(() => {
    if (!slug)
      return;
    let active = true;
    setLoading(true);
    setError(null);

    getCourseBySlug(slug)
      .then((data) => {
      if (!active)
        return;
      setCourse(data);
    })
      .catch((err) => {
      if (!active)
        return;
      setError(err instanceof Error ? err.message : 'Course not found.');
    })
      .finally(() => {
      if (active)
        setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-6">
    <div className="h-10 w-64 bg-white rounded-lg animate-pulse"/>
    <div className="h-80 w-full bg-white rounded-xl animate-pulse"/>
    </div>);
  }

  if (error || !course) {
    return (<div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-4">
    <h1 className="text-3xl font-bold text-navy">
      Programme Not Found
    </h1>
    <p className="text-base text-navy/75">
      {error || 'The requested course is unavailable or unpublished.'}
    </p>
    <Link to="/courses" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal rounded-lg hover:bg-teal-dark">
      <ArrowLeft className="w-4 h-4" aria-hidden="true"/>
      <span>Back to All Programmes</span>
    </Link>
    </div>);
  }

  return (<>
    {/* Course Hero Header */}
    <section className="bg-navy text-white py-14 sm:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-medium text-mint hover:text-white transition-colors mb-8">
      <ArrowLeft className="w-4 h-4" aria-hidden="true"/>
      <span>All Programmes</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
      <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-mint tabular-nums">
        <span>{course.duration}</span>
        <span aria-hidden="true">·</span>
        <span>{course.trainingHours}</span>
        <span aria-hidden="true">·</span>
        <span>{course.format}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
        {course.title}
        </h1>

        <p className="text-base sm:text-lg text-soft/85 leading-relaxed max-w-2xl">
        {course.fullDescription}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-4">
        <Link to={`/enquire?course=${encodeURIComponent(course._id)}`} className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-semibold text-navy bg-mint hover:bg-mint-dark rounded-lg transition-colors">
          Enquire About This Programme
        </Link>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="h-full rounded-xl overflow-hidden border border-white/15 bg-navy-900">
        <ResilientImage src={course.imageUrl} alt={course.title} fallbackTitle={course.title} className="w-full h-64 sm:h-80 lg:h-full object-cover"/>
        </div>
      </div>
      </div>
    </div>
    </section>

    {/* Course Details Content */}
    <section className="py-16 sm:py-20 bg-soft">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Objectives & Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-white border border-navy/10 space-y-4">
        <h2 className="text-2xl font-bold text-navy">
        Learning Objectives
        </h2>
        <ul className="space-y-3">
        {course.objectives.map((objective) => (<li key={objective} className="flex items-start gap-3 text-sm sm:text-base text-navy/85 leading-relaxed">
          <Check className="w-5 h-5 text-teal mt-0.5 shrink-0" aria-hidden="true"/>
          <span>{objective}</span>
          </li>))}
        </ul>
      </div>

      <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-white border border-navy/10 space-y-4">
        <h2 className="text-2xl font-bold text-navy">
        Key Highlights
        </h2>
        <ul className="space-y-3">
        {course.highlights.map((highlight) => (<li key={highlight} className="flex items-start gap-3 text-sm text-navy/85 leading-relaxed">
          <span className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0" aria-hidden="true"/>
          <span>{highlight}</span>
          </li>))}
        </ul>
      </div>
      </div>

      {/* Curriculum */}
      <div className="space-y-6">
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-semibold text-teal">Syllabus</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-navy">
        Programme Curriculum
        </h2>
      </div>

      <div className="space-y-3">
        {course.curriculum.map((mod, idx) => {
      const isOpen = openModuleIdx === idx;
      return (<div key={mod.moduleNumber} className="rounded-xl bg-white border border-navy/10 overflow-hidden">
          <button type="button" aria-expanded={isOpen} onClick={() => setOpenModuleIdx(isOpen ? -1 : idx)} className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-soft/60 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-semibold text-teal tabular-nums">
              {mod.moduleNumber}
            </span>
            <span className="text-base sm:text-lg font-bold text-navy">
              {mod.title}
            </span>
            </div>
            <ChevronDown className={`w-5 h-5 text-teal shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true"/>
          </button>

          {isOpen && (<div className="px-6 pb-5 pt-2 border-t border-navy/10">
            <ul className="space-y-2">
              {mod.topics.map((topic) => (<li key={topic} className="flex items-start gap-2.5 text-sm text-navy/80">
                <Check className="w-4 h-4 text-teal mt-0.5 shrink-0" aria-hidden="true"/>
                <span>{topic}</span>
              </li>))}
            </ul>
            </div>)}
          </div>);
    })}
      </div>
      </div>

      {/* Hands-on Projects */}
      <div className="space-y-6">
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-semibold text-teal">
        Applied Practice
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-navy">
        Hands-On Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {course.projects.map((proj) => (<div key={proj.title} className="p-6 sm:p-8 rounded-xl bg-white border border-navy/10 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-navy text-mint flex items-center justify-center">
          <FolderGit2 className="w-5 h-5" aria-hidden="true"/>
          </div>
          <h3 className="text-xl font-bold text-navy">
          {proj.title}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-navy/80">
          {proj.description}
          </p>
        </div>))}
      </div>
      </div>
    </div>
    </section>

    {settings && <FinalCtaSection finalCta={settings.finalCta}/>}
  </>);
}
