import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { ACHIEVEMENTS_LIST } from '../data/companyData';
import { Award, ShieldCheck, Trophy, Sparkles } from 'lucide-react';

interface AchievementsPageProps {
  onOpenQuoteModal: () => void;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({ onOpenQuoteModal }) => {
  return (
    <div>
      <PageHero
        title="25 Years of Recognition & Technical Leadership"
        subtitle="A quarter-century timeline of awards, Tally Certified Partner honors, and community transformation milestones across Eastern India."
        badge="Milestones & Excellence"
        breadcrumbs={[{ label: 'Achievements' }]}
        ctaText="Request Partner Verification"
        onCtaClick={onOpenQuoteModal}
      />

      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-stone-900 text-white rounded-3xl border border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#9d3626]/20 text-[#9d3626] flex items-center justify-center">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="text-3xl font-black font-mono text-white">3-Star Partner</div>
              <p className="text-stone-400 text-xs leading-relaxed">
                Highest tier certified partnership awarded by Tally Solutions Pvt. Ltd. for technical excellence.
              </p>
            </div>

            <div className="p-8 bg-stone-900 text-white rounded-3xl border border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#9d3626]/20 text-[#9d3626] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-3xl font-black font-mono text-white">GST Excellence</div>
              <p className="text-stone-400 text-xs leading-relaxed">
                Awarded for transitioning 4,000+ MSMEs to e-Invoicing & e-Way Bill compliance without penalties.
              </p>
            </div>

            <div className="p-8 bg-stone-900 text-white rounded-3xl border border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#9d3626]/20 text-[#9d3626] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-3xl font-black font-mono text-white">50k+ Alumni</div>
              <p className="text-stone-400 text-xs leading-relaxed">
                Certified commerce students and accountants placed across leading national corporations.
              </p>
            </div>
          </div>

          {/* Detailed Timeline List */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Historical Record</span>
              <h2 className="text-3xl font-extrabold text-stone-900">Chronological Growth & Awards</h2>
            </div>

            <div className="space-y-6">
              {ACHIEVEMENTS_LIST.map((item, idx) => (
                <div key={idx} className="p-8 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-black text-[#9d3626] font-mono">{item.year}</span>
                      <span className="px-3 py-1 rounded-full bg-stone-200 text-stone-700 text-xs font-bold uppercase">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-stone-900">{item.title}</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
                  </div>

                  <div className="px-4 py-2 bg-white rounded-xl border border-stone-200 text-center shrink-0">
                    <span className="text-xs text-stone-400 block font-medium">Highlight</span>
                    <span className="text-sm font-bold text-[#9d3626]">{item.highlightStat || item.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
