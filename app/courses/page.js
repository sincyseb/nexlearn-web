'use client';

import { Check } from 'lucide-react';
import { Link, useOutletContext } from '@/lib/router';
import { FinalCtaSection } from '@/app/components/home/FinalCtaSection';
import { ResilientImage } from '@/app/components/ui/ResilientImage';

export default function CoursesPage() {
  const { settings, courses, loading } = useOutletContext();

  return (<>
    <section className="bg-navy text-white py-16 sm:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
      <p className="text-sm font-semibold text-mint">
      Published Programmes
      </p>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
      ERPNext Training Programmes
      </h1>
      <p className="text-base sm:text-lg text-soft/80 max-w-2xl leading-relaxed">
      Explore our structured functional and development tracks designed
      around real business workflows, hands-on projects, and Frappe
      implementation standards.
      </p>
    </div>
    </section>

    <section className="py-16 sm:py-20 bg-soft">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {loading ? (<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {[0, 1].map((idx) => (<div key={idx} className="h-[520px] rounded-xl bg-white border border-navy/10 animate-pulse"/>))}
      </div>) : courses.length === 0 ? (<div className="p-10 rounded-xl bg-white border border-navy/10 text-center space-y-3">
        <h2 className="text-xl font-bold text-navy">
        No Published Courses Found
        </h2>
        <p className="text-sm text-navy/75">
        Courses published in Sanity CMS will appear here automatically.
        </p>
      </div>) : (<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {courses.map((course) => (<article key={course._id} className="flex flex-col rounded-xl bg-white border border-navy/10 overflow-hidden">
          <div className="aspect-[16/10] w-full overflow-hidden bg-navy">
          <ResilientImage src={course.imageUrl} alt={course.title} fallbackTitle={course.title} className="w-full h-full object-cover"/>
          </div>

          <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-teal tabular-nums">
            <span>{course.duration}</span>
            <span aria-hidden="true">·</span>
            <span>{course.trainingHours}</span>
            <span aria-hidden="true">·</span>
            <span>{course.format}</span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-navy">
            {course.title}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-navy/80">
            {course.shortDescription}
            </p>

            <ul className="space-y-2 pt-2">
            {course.highlights.map((highlight) => (<li key={highlight} className="flex items-start gap-2.5 text-sm text-navy/85">
              <Check className="w-4 h-4 text-teal mt-0.5 shrink-0" aria-hidden="true"/>
              <span>{highlight}</span>
              </li>))}
            </ul>
          </div>

          <div className="pt-4 border-t border-navy/10 flex flex-wrap items-center gap-3">
            <Link to={`/courses/${course.slug}`} className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-navy bg-soft hover:bg-navy hover:text-white border border-navy/20 rounded-lg transition-colors duration-150">
            View Details
            </Link>
            <Link to={`/enquire?course=${encodeURIComponent(course._id)}`} className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-teal hover:bg-teal-dark rounded-lg transition-colors duration-150">
            Enquire Now
            </Link>
          </div>
          </div>
        </article>))}
      </div>)}
    </div>
    </section>

    {settings && <FinalCtaSection finalCta={settings.finalCta}/>}
  </>);
}
