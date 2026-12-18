import { ArrowRight, Check } from 'lucide-react';
import { Link } from '@/lib/router';
import { ResilientImage } from '../ui/ResilientImage';

export function CoursesPreviewSection({ courses, loading = false, }) {
  return (<section id="courses" className="py-20 bg-white border-y border-navy/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div className="max-w-2xl space-y-3">
      <p className="text-sm font-semibold text-teal">
        Training Programmes
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy">
        Specialized ERPNext Career Tracks
      </h2>
      <p className="text-base text-navy/75 leading-relaxed">
        Choose between functional business implementation or technical
        Frappe framework development.
      </p>
      </div>

      <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-navy transition-colors whitespace-nowrap shrink-0">
      <span>View All Programmes</span>
      <ArrowRight className="w-4 h-4" aria-hidden="true"/>
      </Link>
    </div>

    {loading ? (<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {[0, 1].map((idx) => (<div key={idx} className="h-[520px] rounded-xl bg-soft border border-navy/10 animate-pulse"/>))}
      </div>) : courses.length === 0 ? (<div className="p-10 rounded-xl bg-soft border border-navy/10 text-center">
      <p className="text-base font-medium text-navy">
        No published courses are currently available. Please check back
        soon or contact admissions.
      </p>
      </div>) : (<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {courses.map((course) => (<article key={course._id} className="flex flex-col rounded-xl bg-soft border border-navy/10 overflow-hidden">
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

          <h3 className="text-2xl font-bold tracking-tight text-navy">
            {course.title}
          </h3>

          <p className="text-sm sm:text-base leading-relaxed text-navy/80">
            {course.shortDescription}
          </p>

          <ul className="space-y-2 pt-2">
            {course.highlights.slice(0, 4).map((highlight) => (<li key={highlight} className="flex items-start gap-2.5 text-sm text-navy/85">
              <Check className="w-4 h-4 text-teal mt-0.5 shrink-0" aria-hidden="true"/>
              <span>{highlight}</span>
            </li>))}
          </ul>
          </div>

          <div className="pt-4 border-t border-navy/10 flex flex-wrap items-center gap-3">
          <Link to={`/courses/${course.slug}`} className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-navy bg-white hover:bg-navy hover:text-white border border-navy/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0">
            View Details
          </Link>

          <Link to={`/enquire?course=${encodeURIComponent(course._id)}`} className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-teal hover:bg-teal-dark rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0">
            Enquire Now
          </Link>
          </div>
        </div>
        </article>))}
      </div>)}
    </div>
  </section>);
}
