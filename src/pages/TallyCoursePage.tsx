import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { TALLY_SOLUTIONS } from '../data/companyData';
import { GraduationCap, CheckCircle2, Award, Users, ArrowRight } from 'lucide-react';

interface TallyCoursePageProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const TallyCoursePage: React.FC<TallyCoursePageProps> = ({ onOpenQuoteModal }) => {
  const data = TALLY_SOLUTIONS.find((s) => s.slug === 'tally-course') || TALLY_SOLUTIONS[2];

  return (
    <div>
      <PageHero
        title={data.title}
        subtitle={data.heroTagline}
        badge="Authorized Tally Academy"
        breadcrumbs={[{ label: 'Tally Solutions', path: '/services' }, { label: 'Tally Academy Course' }]}
        ctaText="Enroll in Upcoming Batch"
        onCtaClick={() => onOpenQuoteModal('Tally Course Admission')}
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

      {/* Main Course Content */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Vocational Excellence</span>
              <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
                {data.subtitle}
              </h2>

              <p className="text-stone-600 text-base leading-relaxed">
                {data.fullDesc}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider">
                  Program Benefits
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
                  <span>Batch Details</span>
                  <GraduationCap className="w-5 h-5 text-[#9d3626]" />
                </h3>

                <div className="space-y-3 text-xs text-stone-300">
                  <div className="p-3 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block mb-0.5">Duration:</strong> 3 Months / 6 Months Certified Diploma
                  </div>
                  <div className="p-3 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block mb-0.5">Mode:</strong> Classroom Practical Labs (Salt Lake Sector V)
                  </div>
                  <div className="p-3 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block mb-0.5">Certification:</strong> Official Tally Education Pvt. Ltd. Diploma
                  </div>
                </div>

                <button
                  onClick={() => onOpenQuoteModal('Tally Academy Prospectus')}
                  className="w-full py-3 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-md transition-all text-center"
                >
                  Download Prospectus
                </button>
              </div>
            </div>
          </div>

          {/* Curriculum Modules */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-stone-900 text-center">Curriculum Modules</h3>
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
