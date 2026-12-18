'use client';

import { Link, useOutletContext } from '@/lib/router';
import { AboutErpNextSection } from '@/app/components/home/AboutErpNextSection';
import { FinalCtaSection } from '@/app/components/home/FinalCtaSection';

export default function AboutPage() {
  const { settings } = useOutletContext();
  if (!settings)
    return null;

  return (<>
    <section className="bg-navy text-white py-16 sm:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
      <p className="text-sm font-semibold text-mint">
      About {settings.brandName}
      </p>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
      Practical ERPNext Education Built Around Real Operations
      </h1>
      <p className="text-base sm:text-lg text-soft/80 max-w-2xl leading-relaxed">
      {settings.websiteDescription}
      </p>
      <div className="pt-2">
      <Link to="/courses" className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-navy bg-mint hover:bg-mint-dark rounded-lg transition-colors">
        Browse Programmes
      </Link>
      </div>
    </div>
    </section>

    <AboutErpNextSection about={settings.aboutErpNext} showLearnMoreLink={false}/>

    <section className="py-16 bg-white border-t border-navy/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="p-6 sm:p-8 rounded-xl bg-soft border border-navy/10 space-y-3">
        <h2 className="text-xl font-bold text-navy">
        Who Can Join
        </h2>
        <p className="text-sm text-navy/75 leading-relaxed">
        {settings.whoCanJoin.description}
        </p>
        <ul className="space-y-2 pt-2 text-sm font-medium text-navy">
        {settings.whoCanJoin.groups.map((g) => (<li key={g.title}>· {g.title}</li>))}
        </ul>
      </div>

      <div className="p-6 sm:p-8 rounded-xl bg-soft border border-navy/10 space-y-3">
        <h2 className="text-xl font-bold text-navy">
        {settings.placementAssistance.disclaimerTitle}
        </h2>
        <p className="text-sm text-navy/80 leading-relaxed">
        {settings.placementAssistance.disclaimerBody}
        </p>
      </div>
      </div>
    </div>
    </section>

    <FinalCtaSection finalCta={settings.finalCta}/>
  </>);
}