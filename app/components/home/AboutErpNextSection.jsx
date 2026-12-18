import { Link } from '@/lib/router';
import { ResilientImage } from '../ui/ResilientImage';

export function AboutErpNextSection({ about, showLearnMoreLink = true, }) {
  return (<section id="about-erpnext" className="py-20 bg-soft">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-6 space-y-6">
      <div className="space-y-3">
        <p className="text-sm font-semibold text-teal">
        About ERPNext
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy">
        {about.heading}
        </h2>
      </div>

      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-navy/80">
        <div>
        <h3 className="text-base font-bold text-navy mb-1">
          What ERPNext Is
        </h3>
        <p>{about.whatIsErpNext}</p>
        </div>

        <div>
        <h3 className="text-base font-bold text-navy mb-1">
          How ERP Systems Support Businesses
        </h3>
        <p>{about.howErpSupportsBusiness}</p>
        </div>

        <div>
        <h3 className="text-base font-bold text-navy mb-1">
          Connected Operations Across Departments
        </h3>
        <p>{about.howErpNextConnects}</p>
        </div>

        <div>
        <h3 className="text-base font-bold text-navy mb-1">
          Why ERPNext Skills Are Valuable
        </h3>
        <p>{about.whySkillsValuable}</p>
        </div>
      </div>

      {showLearnMoreLink && (<div className="pt-2">
        <Link to="/about" className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-teal bg-white hover:bg-teal hover:text-white border border-teal/30 rounded-lg transition-colors duration-150">
          Read More About NexLearn
        </Link>
        </div>)}
      </div>

      <div className="lg:col-span-6 space-y-6">
      <div className="rounded-xl overflow-hidden border border-navy/10 bg-white">
        <ResilientImage src={about.diagramImageUrl} alt="Diagram illustrating how ERPNext connects finance, inventory, manufacturing, HR, and CRM" fallbackTitle="Connected ERPNext Architecture" className="w-full h-auto object-cover"/>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {about.connectedModules.map((mod) => (<div key={mod.name} className="p-4 rounded-xl bg-white border border-navy/10">
          <h4 className="text-sm font-bold text-navy mb-1">
          {mod.name}
          </h4>
          <p className="text-xs leading-relaxed text-navy/75">
          {mod.summary}
          </p>
        </div>))}
      </div>
      </div>
    </div>
    </div>
  </section>);
}
