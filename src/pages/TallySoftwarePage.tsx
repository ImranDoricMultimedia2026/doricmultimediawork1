import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { TALLY_SOLUTIONS } from '../data/companyData';
import { CheckCircle2, ShieldCheck, ArrowRight, Download, Server, Cpu } from 'lucide-react';
import { TallyLicenseCalculator } from '../components/sections/TallyLicenseCalculator';

interface TallySoftwarePageProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const TallySoftwarePage: React.FC<TallySoftwarePageProps> = ({ onOpenQuoteModal }) => {
  const data = TALLY_SOLUTIONS.find((s) => s.slug === 'tally-software') || TALLY_SOLUTIONS[0];

  return (
    <div>
      <PageHero
        title={data.title}
        subtitle={data.heroTagline}
        badge="Official Licensing & Deployment"
        breadcrumbs={[{ label: 'Tally Solutions', path: '/services' }, { label: 'Tally Software' }]}
        ctaText={data.ctaText}
        onCtaClick={() => onOpenQuoteModal('TallyPrime License')}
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

      {/* Main Content Breakdown */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Software Overview</span>
              <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
                {data.subtitle}
              </h2>

              <p className="text-stone-600 text-base leading-relaxed">
                {data.fullDesc}
              </p>

              <div className="p-6 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider">
                  Target Industries & Enterprises
                </h4>
                <div className="flex flex-wrap gap-2">
                  {data.targetAudience.map((aud, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white border border-stone-200 rounded-lg text-xs font-semibold text-stone-700">
                      • {aud}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-stone-900 text-white rounded-3xl p-8 border border-stone-800 shadow-xl space-y-6">
                <h3 className="text-xl font-bold text-white border-b border-stone-800 pb-4 flex items-center justify-between">
                  <span>Available Editions</span>
                  <Server className="w-5 h-5 text-[#9d3626]" />
                </h3>

                <div className="space-y-4 text-xs">
                  <div className="p-4 bg-stone-950 rounded-xl border border-stone-800 space-y-1">
                    <div className="font-bold text-white text-sm">TallyPrime Silver (Single User)</div>
                    <p className="text-stone-400">Designed for single PC deployment in small offices or retail desks.</p>
                  </div>

                  <div className="p-4 bg-stone-950 rounded-xl border border-stone-800 space-y-1">
                    <div className="font-bold font-semibold text-[#9d3626] text-sm">TallyPrime Gold (Multi-User)</div>
                    <p className="text-stone-400">Unlimited users on a local area network (LAN) for growing teams.</p>
                  </div>

                  <div className="p-4 bg-stone-950 rounded-xl border border-stone-800 space-y-1">
                    <div className="font-bold text-amber-400 text-sm">Tally Server 9 (Enterprise)</div>
                    <p className="text-stone-400">High-speed dedicated server engine handling hundreds of concurrent users without data lag.</p>
                  </div>
                </div>

                <button
                  onClick={() => onOpenQuoteModal('Tally License Order')}
                  className="w-full py-3 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-md transition-all text-center"
                >
                  Order License Online
                </button>
              </div>
            </div>
          </div>

          {/* Key Features Grid */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-stone-900 text-center">Core Engineering Capabilities</h3>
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

      {/* Interactive License Calculator */}
      <section className="py-12 bg-stone-950 px-4">
        <div className="max-w-7xl mx-auto">
          <TallyLicenseCalculator onOpenQuoteModal={onOpenQuoteModal} />
        </div>
      </section>
    </div>
  );
};
