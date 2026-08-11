import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { COMPANY_INFO, ACHIEVEMENTS_LIST } from '../data/companyData';
import { ShieldCheck, Award, Users, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import { navigate } from '../utils/router';

interface AboutPageProps {
  onOpenQuoteModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenQuoteModal }) => {
  return (
    <div>
      <PageHero
        title="25 Years of Unbroken Technology Mastery & Trust"
        subtitle="Discover how Doric Multimedia evolved from a visionary software training house in 1999 to West Bengal’s premier 3-Star Master Tally Certified Partner."
        badge="Company Legacy"
        breadcrumbs={[{ label: 'About Us' }]}
        ctaText="Request Company Profile"
        onCtaClick={onOpenQuoteModal}
        secondaryCtaText="Explore Roster"
        onSecondaryCtaClick={() => navigate('/clients')}
      />

      {/* Main Editorial Story */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Our Story & Heritage</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                Pioneering Accounting & Enterprise IT Solutions in Eastern India
              </h2>

              <p className="text-stone-600 text-base leading-relaxed">
                Founded in 1999 in Kolkata, West Bengal, <strong>Doric Multimedia</strong> was established with a singular mission: to eliminate operational friction and financial ambiguity for Indian MSMEs through cutting-edge computerized accounting systems.
              </p>

              <p className="text-stone-600 text-base leading-relaxed">
                Over the past 25 years, as tax regulations evolved from sales tax and VAT to the unified GST regime, Doric Multimedia remained at the forefront of digital compliance. Today, as a certified 3-Star Master Tally Partner, we serve over 10,000 corporate clients across manufacturing, wholesale trade, logistics, and professional practice.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-100">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#9d3626] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">3-Star Master Partner</h4>
                    <p className="text-stone-500 text-xs">Direct technical affiliation with Tally Solutions Pvt. Ltd.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-[#9d3626] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Authorized Tally Academy</h4>
                    <p className="text-stone-500 text-xs">Over 50,000 certified commerce graduates trained.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-stone-900 text-white rounded-3xl p-8 border border-stone-800 shadow-2xl space-y-6">
                <h3 className="text-xl font-bold text-white border-b border-stone-800 pb-4">
                  Doric Multimedia Credentials
                </h3>

                <ul className="space-y-3 text-xs text-stone-300">
                  {COMPANY_INFO.certifications.map((cert, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#9d3626] shrink-0 mt-0.5" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-4 bg-stone-950 rounded-xl border border-stone-800 text-xs space-y-1">
                  <div className="text-stone-400 font-medium">Headquarters Address:</div>
                  <div className="text-stone-200 font-semibold">{COMPANY_INFO.address.building}, {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city} - {COMPANY_INFO.address.pincode}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div className="bg-stone-50 p-8 rounded-3xl border border-stone-200 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#9d3626]/10 text-[#9d3626] flex items-center justify-center font-bold text-xl">
                01
              </div>
              <h3 className="text-2xl font-bold text-stone-900">Our Mission</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                To empower business founders and finance executives with robust, secure, and compliant accounting infrastructure, enabling them to make data-driven decisions and achieve sustainable growth.
              </p>
            </div>

            <div className="bg-stone-50 p-8 rounded-3xl border border-stone-200 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#9d3626]/10 text-[#9d3626] flex items-center justify-center font-bold text-xl">
                02
              </div>
              <h3 className="text-2xl font-bold text-stone-900">Our Vision</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                To be the benchmark enterprise IT and financial technology partner in Eastern India, recognized for software engineering excellence, statutory mastery, and customer-first support.
              </p>
            </div>
          </div>

          {/* 25 Year Historical Timeline */}
          <div className="space-y-8 pt-12 border-t border-stone-200">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Milestones & Journey</span>
              <h2 className="text-3xl font-extrabold text-stone-900">Quarter Century Growth Timeline</h2>
            </div>

            <div className="relative border-l-2 border-[#9d3626]/30 ml-4 sm:ml-32 space-y-8">
              {ACHIEVEMENTS_LIST.map((milestone, idx) => (
                <div key={idx} className="relative pl-6 sm:pl-8 group">
                  <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-[#9d3626] group-hover:scale-125 transition-transform" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xl font-black text-[#9d3626] font-mono">{milestone.year}</span>
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 self-start sm:self-auto">
                      {milestone.highlightStat || milestone.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-900 mt-1">{milestone.title}</h3>
                  <p className="text-stone-600 text-sm mt-1 max-w-2xl">{milestone.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-stone-950 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-extrabold text-white">Partner With Doric Multimedia Today</h2>
          <p className="text-stone-300 text-sm">
            Experience the difference of working with Kolkata’s most experienced Tally Master Partner.
          </p>
          <button
            onClick={onOpenQuoteModal}
            className="px-8 py-3.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-md transition-all"
          >
            Request Tally Consultation
          </button>
        </div>
      </section>
    </div>
  );
};
