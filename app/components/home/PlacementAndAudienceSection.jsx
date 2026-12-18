import { AlertCircle } from 'lucide-react';
import { IconByName } from '../ui/IconByName';

export function PlacementAndAudienceSection({ placement, whoCanJoin, benefits, }) {
  return (<>
    {/* Placement Assistance (Dark Navy feature contrast section) */}
    <section className="py-20 bg-navy text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-3">
        <p className="text-sm font-semibold text-mint">
        Career Support
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {placement.heading}
        </h2>
      </div>

      <div className="lg:col-span-6">
        <div className="p-6 rounded-xl bg-navy-900 border border-mint/35 space-y-2">
        <div className="flex items-center gap-2.5 text-mint">
          <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true"/>
          <h3 className="text-base font-bold">
          {placement.disclaimerTitle}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-soft/85">
          {placement.disclaimerBody}
        </p>
        </div>
      </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {placement.items.map((item) => (<div key={item.title} className="p-6 rounded-xl bg-navy-800/70 border border-white/10 space-y-3">
        <div className="w-10 h-10 rounded-lg bg-teal/30 text-mint flex items-center justify-center">
          <IconByName name={item.icon} className="w-5 h-5"/>
        </div>
        <h3 className="text-lg font-bold text-white">{item.title}</h3>
        <p className="text-sm leading-relaxed text-soft/75">
          {item.description}
        </p>
        </div>))}
      </div>
    </div>
    </section>

    {/* Who Can Join */}
    <section className="py-20 bg-soft">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-12 space-y-3">
      <p className="text-sm font-semibold text-teal">
        Eligibility &amp; Audience
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy">
        {whoCanJoin.heading}
      </h2>
      <p className="text-base text-navy/75 leading-relaxed">
        {whoCanJoin.description}
      </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {whoCanJoin.groups.map((group) => (<div key={group.title} className="p-6 rounded-xl bg-white border border-navy/10 space-y-3">
        <div className="w-10 h-10 rounded-lg bg-soft text-teal border border-teal/20 flex items-center justify-center">
          <IconByName name={group.icon} className="w-5 h-5"/>
        </div>
        <h3 className="text-lg font-bold text-navy">
          {group.title}
        </h3>
        <p className="text-sm leading-relaxed text-navy/75">
          {group.description}
        </p>
        </div>))}
      </div>
    </div>
    </section>

    {/* Programme Benefits */}
    <section className="py-20 bg-white border-t border-navy/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-12 space-y-3">
      <p className="text-sm font-semibold text-teal">
        Learning Outcomes
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy">
        {benefits.heading}
      </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {benefits.items.map((benefit, idx) => (<div key={benefit.title} className="p-6 rounded-xl bg-soft border border-navy/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-lg bg-navy text-mint flex items-center justify-center">
          <IconByName name={benefit.icon} className="w-5 h-5"/>
          </div>
          <span className="font-mono text-xs font-semibold text-teal tabular-nums">
          0{idx + 1}
          </span>
        </div>
        <h3 className="text-lg font-bold text-navy">
          {benefit.title}
        </h3>
        <p className="text-sm leading-relaxed text-navy/75">
          {benefit.description}
        </p>
        </div>))}
      </div>
    </div>
    </section>
  </>);
}
