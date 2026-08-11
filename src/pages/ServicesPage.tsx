import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { SERVICES_LIST } from '../data/companyData';
import { CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { TallyLicenseCalculator } from '../components/sections/TallyLicenseCalculator';

interface ServicesPageProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuoteModal }) => {
  return (
    <div>
      <PageHero
        title="Comprehensive Tally & Enterprise IT Capabilities"
        subtitle="From authentic TallyPrime licensing to custom TDL software engineering, Tally Capital financing, and 24/7 priority AMC helpdesk support."
        badge="Enterprise Solutions"
        breadcrumbs={[{ label: 'Services' }]}
        ctaText="Request Software Quote"
        onCtaClick={() => onOpenQuoteModal('General Services Inquiry')}
      />

      {/* Editorial Services Showcase */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {SERVICES_LIST.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center p-8 sm:p-12 rounded-3xl bg-stone-50 border border-stone-200 shadow-sm hover:border-[#9d3626]/30 transition-all duration-300"
              >
                {/* Text Content */}
                <div className={`lg:col-span-7 space-y-6 ${isEven ? '' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-black text-[#9d3626] font-mono">
                      0{index + 1}
                    </span>
                    {service.badge && (
                      <span className="px-3 py-1 rounded-full bg-[#9d3626]/10 text-[#9d3626] text-xs font-bold uppercase tracking-wider">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                    {service.title}
                  </h2>

                  <p className="text-stone-600 text-base leading-relaxed">
                    {service.fullDesc}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider text-stone-500">
                      Key Technical Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
                      {service.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#9d3626] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-stone-200 text-xs text-stone-600 space-y-1">
                    <span className="font-bold text-stone-900 block">Target Use Case:</span>
                    {service.useCase}
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => onOpenQuoteModal(service.title)}
                      className="px-6 py-3 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                    >
                      Inquire About {service.title} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right Decorative Feature Card */}
                <div className={`lg:col-span-5 ${isEven ? '' : 'lg:order-1'}`}>
                  <div className="bg-stone-900 text-white rounded-2xl p-6 sm:p-8 border border-stone-800 space-y-6 shadow-xl">
                    <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                      <span className="text-xs font-mono uppercase text-[#9d3626]">
                        Business Impact
                      </span>
                      <Sparkles className="w-4 h-4 text-[#9d3626]" />
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-bold text-stone-300 uppercase tracking-wider">
                        Primary Client Benefits
                      </h4>
                      <ul className="space-y-3 text-xs text-stone-300">
                        {service.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9d3626] shrink-0 mt-1.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-stone-800 text-[11px] text-stone-400 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      Guaranteed SLA by Doric Multimedia Kolkata Team
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive License Calculator Section */}
      <section className="py-12 bg-stone-950 px-4">
        <div className="max-w-7xl mx-auto">
          <TallyLicenseCalculator onOpenQuoteModal={onOpenQuoteModal} />
        </div>
      </section>
    </div>
  );
};
