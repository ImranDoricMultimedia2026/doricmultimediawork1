import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { TALLY_SOLUTIONS } from '../data/companyData';
import { TrendingUp, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

interface TallyXceleratorPageProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const TallyXceleratorPage: React.FC<TallyXceleratorPageProps> = ({ onOpenQuoteModal }) => {
  const data = TALLY_SOLUTIONS.find((s) => s.slug === 'tally-xcelerator') || TALLY_SOLUTIONS[3];

  return (
    <div>
      <PageHero
        title={data.title}
        subtitle={data.heroTagline}
        badge="Strategic Executive Advisory"
        breadcrumbs={[{ label: 'Tally Solutions', path: '/services' }, { label: 'Tally Xcelerator' }]}
        ctaText="Schedule Founder Advisory Session"
        onCtaClick={() => onOpenQuoteModal('Tally Xcelerator Advisory')}
      />

      {/* Stats Bar */}
      <section className="bg-stone-900 text-white py-10 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-stone-800">
            {data.stats?.map((stat, idx) => (
              <div key={idx} className="space-y-1 pt-4 md:pt-0">
                <div className="text-3xl font-black text-[#9d3626] font-mono">{stat.value}</div>
                <div className="text-xs text-stone-400 font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Advisory Content */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Business Coaching & Auditing</span>
              <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
                {data.subtitle}
              </h2>

              <p className="text-stone-600 text-base leading-relaxed">
                {data.fullDesc}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider">
                  Transformation Outcomes
                </h4>
                <ul className="space-y-2 text-sm text-stone-700">
                  {data.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#9d3626] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-stone-900 text-white rounded-3xl p-8 border border-stone-800 shadow-xl space-y-6">
                <h3 className="text-xl font-bold text-white border-b border-stone-800 pb-4 flex items-center justify-between">
                  <span>Advisory Scope</span>
                  <TrendingUp className="w-5 h-5 text-[#9d3626]" />
                </h3>

                <div className="space-y-3 text-xs text-stone-300">
                  <div className="p-3 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block mb-0.5">360 Operational Diagnostic:</strong> Full audit of accounting, inventory, and cash flow.
                  </div>
                  <div className="p-3 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block mb-0.5">Custom MIS Dashboard:</strong> Real-time financial KPI tracking for board members.
                  </div>
                  <div className="p-3 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block mb-0.5">Delegation SOPs:</strong> System-driven workflows allowing founders to step back from daily micro-management.
                  </div>
                </div>

                <button
                  onClick={() => onOpenQuoteModal('Xcelerator Diagnostic Call')}
                  className="w-full py-3 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-md transition-all text-center"
                >
                  Book Founder Consultation
                </button>
              </div>
            </div>
          </div>

          {/* Advisory Pillars */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-stone-900 text-center">Core Advisory Pillars</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.keyFeatures.map((feat, idx) => (
                <div key={idx} className="p-6 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                  <h4 className="font-bold text-stone-900 text-base">{feat.title}</h4>
                  <p className="text-stone-600 text-xs leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
