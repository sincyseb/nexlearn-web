import { ArrowRight } from 'lucide-react';
import { Link } from '@/lib/router';

export function FinalCtaSection({ finalCta }) {
  return (<section className="py-20 bg-navy text-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
      {finalCta.heading}
    </h2>
    <p className="text-base sm:text-lg text-soft/80 max-w-2xl mx-auto leading-relaxed">
      {finalCta.description}
    </p>
    <div className="pt-2">
      <Link to={finalCta.buttonHref} className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-navy bg-mint hover:bg-mint-dark rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
      <span>{finalCta.buttonLabel}</span>
      <ArrowRight className="w-4 h-4" aria-hidden="true"/>
      </Link>
    </div>
    </div>
  </section>);
}
