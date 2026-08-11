import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Building2, Users, Award, ChevronRight, Phone, Clock, FileCheck } from 'lucide-react';
import { MotionCanvas } from '../components/common/MotionCanvas';
import { HeroSlider } from '../components/sections/HeroSlider';
import { TallyLicenseCalculator } from '../components/sections/TallyLicenseCalculator';
import { COMPANY_INFO, SERVICES_LIST, TALLY_SOLUTIONS, CLIENTS_LIST, TESTIMONIALS_LIST } from '../data/companyData';
import { navigate } from '../utils/router';

interface HomePageProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuoteModal }) => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div className="space-y-0">
      {/* =========================================================
          1. CINEMATIC EDITORIAL HERO SLIDER WITH SLIDING BACKGROUND IMAGES
      ========================================================= */}
      <HeroSlider onOpenQuoteModal={onOpenQuoteModal} />

      {/* =========================================================
          2. CREDIBILITY & NUMBERS STRIP
      ========================================================= */}
      <section className="bg-stone-900 text-white py-10 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-stone-800">
            <div className="space-y-1 text-center lg:text-left lg:pr-6">
              <div className="text-3xl sm:text-4xl font-black text-[#9d3626] font-mono">25+ Years</div>
              <div className="text-xs text-stone-400 font-medium uppercase tracking-wider">Unbroken Excellence Since 1999</div>
            </div>

            <div className="space-y-1 text-center lg:text-left lg:px-6 pt-4 lg:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono">10,000+</div>
              <div className="text-xs text-stone-400 font-medium uppercase tracking-wider">Active Corporate Clients</div>
            </div>

            <div className="space-y-1 text-center lg:text-left lg:px-6 pt-4 lg:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-[#9d3626] font-mono">50,000+</div>
              <div className="text-xs text-stone-400 font-medium uppercase tracking-wider">Certified Accounting Alumni</div>
            </div>

            <div className="space-y-1 text-center lg:text-left lg:pl-6 pt-4 lg:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono">₹50+ Cr</div>
              <div className="text-xs text-stone-400 font-medium uppercase tracking-wider">Tally Capital Disbursed</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. DORIC MULTIMEDIA EDITORIAL STORY
      ========================================================= */}
      <section className="py-20 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9d3626]/10 text-[#9d3626] text-xs font-bold uppercase tracking-wider">
                Who We Are
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
                East India’s Most Dependable Tally Certified Technology Partner
              </h2>

              <p className="text-stone-600 text-base leading-relaxed">
                Founded in 1999 in Kolkata, <strong>Doric Multimedia</strong> has evolved from a pioneering computer software training house into West Bengal’s premiere 3-Star Master Tally Certified Partner.
              </p>

              <p className="text-stone-600 text-base leading-relaxed">
                We specialize in ending operational complexity for MSMEs, manufacturing plants, wholesale networks, and CA practices. From simple single-user licensing to complex multi-branch Tally on Cloud hosting and custom TDL definitions, our team brings 25 years of hands-on expertise.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
                  <div className="font-bold text-stone-900 text-sm">Certified Engineers</div>
                  <div className="text-xs text-stone-500 mt-1">Directly trained and certified by Tally Education & Tally Solutions Pvt. Ltd.</div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
                  <div className="font-bold text-stone-900 text-sm">Dedicated Kolkata Office</div>
                  <div className="text-xs text-stone-500 mt-1">Matrix Tower, Sector V, Salt Lake — local support when you need it.</div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate('/about')}
                  className="px-6 py-3 bg-stone-900 hover:bg-black text-white font-semibold rounded-xl text-sm transition-all inline-flex items-center gap-2"
                >
                  Read Full Company Story <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-200">
                <img
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop"
                  alt="Doric Multimedia Tally Master Summit Kolkata"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <div className="text-white space-y-2">
                    <div className="text-xs uppercase tracking-widest font-bold text-[#9d3626]">Salt Lake Sector V Campus</div>
                    <div className="text-xl font-bold">25 Years of Building Enterprise Software Trust</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. FEATURED TALLY ECOSYSTEM
      ========================================================= */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#9d3626]/10 text-[#9d3626] text-xs font-bold uppercase tracking-wider">
              Complete Business Ecosystem
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Four Pillars of Tally Empowerment
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Each specialized Tally solution is designed to resolve specific operational, financial, and educational challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TALLY_SOLUTIONS.map((item) => (
              <div
                key={item.id}
                className="bg-stone-50 rounded-2xl p-8 border border-stone-200 hover:border-[#9d3626]/40 transition-all duration-300 shadow-sm hover:shadow-xl group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-stone-200 text-stone-700">
                      {item.title}
                    </span>
                    <span className="text-xs font-semibold text-[#9d3626]">Certified Partner</span>
                  </div>

                  <h3 className="text-2xl font-bold text-stone-900 group-hover:text-[#9d3626] transition-colors">
                    {item.subtitle}
                  </h3>

                  <p className="text-stone-600 text-sm leading-relaxed">
                    {item.shortDesc}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-stone-200 text-xs text-stone-700">
                    {item.keyFeatures.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#9d3626] shrink-0" />
                        <span><strong>{feat.title}:</strong> {feat.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-stone-200 flex items-center justify-between">
                  <button
                    onClick={() => navigate(`/${item.slug}`)}
                    className="text-stone-900 font-bold text-sm hover:text-[#9d3626] transition-colors flex items-center gap-1"
                  >
                    Explore {item.title} <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onOpenQuoteModal(item.title)}
                    className="px-4 py-2 bg-[#9d3626] hover:bg-[#832b1d] text-white text-xs font-semibold rounded-lg transition-all"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. SERVICES OVERVIEW
      ========================================================= */}
      <section className="py-20 bg-stone-900 text-white border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-800 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9d3626]">Technical Services</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Enterprise Engineering & Support Capabilities
              </h2>
              <p className="text-stone-400 text-sm">
                From bespoke TDL coding to automated e-Invoicing and high-speed multi-user server optimization.
              </p>
            </div>

            <button
              onClick={() => navigate('/services')}
              className="px-5 py-2.5 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-xl text-xs font-semibold text-stone-200 transition-all self-start md:self-auto"
            >
              View All 8 Services →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="bg-stone-950 p-6 rounded-2xl border border-stone-800 hover:border-[#9d3626]/50 transition-all duration-300 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {service.badge && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#9d3626]/20 text-[#9d3626] text-[10px] font-bold uppercase tracking-wider">
                      {service.badge}
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-white">{service.title}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed">{service.shortDesc}</p>
                </div>

                <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between text-xs">
                  <span className="text-stone-500">Fast SLA Helpdesk</span>
                  <button
                    onClick={() => onOpenQuoteModal(service.title)}
                    className="text-[#9d3626] font-semibold hover:underline"
                  >
                    Inquire Now →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. INTERACTIVE CALCULATOR SECTION
      ========================================================= */}
      <section className="py-12 bg-stone-950 px-4">
        <div className="max-w-7xl mx-auto">
          <TallyLicenseCalculator onOpenQuoteModal={onOpenQuoteModal} />
        </div>
      </section>

      {/* =========================================================
          7. AUTHENTIC CLIENTS & TESTIMONIALS
      ========================================================= */}
      <section className="py-20 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Client Logos Grid */}
          <div className="space-y-6 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9d3626]">Verified Roster</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              Trusted by 10,000+ Enterprises Across Eastern India
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-4">
              {CLIENTS_LIST.slice(0, 6).map((client) => (
                <div
                  key={client.id}
                  className="p-4 bg-white rounded-xl border border-stone-200 text-center shadow-sm hover:shadow-md transition-all space-y-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-stone-900 text-white font-bold flex items-center justify-center mx-auto text-xs">
                    {client.logoText}
                  </div>
                  <div className="font-bold text-stone-900 text-xs truncate mt-2">{client.name}</div>
                  <div className="text-[10px] text-stone-500">{client.location}</div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate('/clients')}
                className="text-stone-700 hover:text-[#9d3626] text-xs font-bold uppercase tracking-wider"
              >
                View Complete Client Roster →
              </button>
            </div>
          </div>

          {/* Testimonial Showcase */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-xl space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-6">
              <div>
                <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Client Words</span>
                <h3 className="text-2xl font-bold text-stone-900">What Business Directors Say About Us</h3>
              </div>
              <div className="flex gap-2">
                {TESTIMONIALS_LIST.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      activeTestimonial === idx ? 'bg-[#9d3626] w-8' : 'bg-stone-300'
                    }`}
                    aria-label={`Show testimonial ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-stone-700 text-base sm:text-lg italic leading-relaxed">
                "{TESTIMONIALS_LIST[activeTestimonial].content}"
              </p>

              <div className="flex items-center justify-between border-t border-stone-100 pt-6">
                <div>
                  <div className="font-bold text-stone-900 text-base">{TESTIMONIALS_LIST[activeTestimonial].name}</div>
                  <div className="text-xs text-stone-500">
                    {TESTIMONIALS_LIST[activeTestimonial].designation}, <strong>{TESTIMONIALS_LIST[activeTestimonial].company}</strong> ({TESTIMONIALS_LIST[activeTestimonial].location})
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-amber-500 font-bold text-sm">★★★★★</div>
                  <div className="text-[10px] text-stone-400">Solution: {TESTIMONIALS_LIST[activeTestimonial].solutionUsed}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. HIGH CONVERTING FINAL CTA
      ========================================================= */}
      <section className="py-16 bg-stone-950 text-white border-t border-stone-800">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <span className="px-3.5 py-1 rounded-full bg-[#9d3626]/20 border border-[#9d3626]/40 text-[#9d3626] text-xs font-bold uppercase tracking-wider inline-block">
            Get In Touch Today
          </span>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Transform Your Accounting Infrastructure With Doric Multimedia
          </h2>

          <p className="text-stone-300 text-base max-w-2xl mx-auto">
            Schedule a free technical audit or request official written quotation for TallyPrime Silver/Gold, Tally Server 9, Tally Capital, or AMC support.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-8 py-4 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-base shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              Request Free Consultation
            </button>

            <a
              href={`tel:${COMPANY_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
              className="px-8 py-4 bg-stone-900 hover:bg-stone-800 border border-stone-700 text-white font-bold rounded-xl text-base transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#9d3626]" /> Call {COMPANY_INFO.phonePrimary}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
