import React, { useState, useEffect } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Phone, Sparkles, Building2, Coins, GraduationCap, Cpu } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { navigate } from '../../utils/router';

interface HeroSliderProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export interface SlideData {
  id: number;
  badge: string;
  badgeIcon: React.ReactNode;
  title: string;
  highlightText: string;
  subtitle: string;
  bgImage: string;
  stats: { value: string; label: string; badge: string }[];
  primaryCtaText: string;
  primaryCtaAction: () => void;
  secondaryCtaText: string;
  secondaryCtaAction: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onOpenQuoteModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides: SlideData[] = [
    {
      id: 1,
      badge: 'West Bengal’s Premier 3-Star Tally Master Partner',
      badgeIcon: <ShieldCheck className="w-4 h-4 text-[#9d3626]" />,
      title: 'Architecting',
      highlightText: 'Financial Precision',
      subtitle: 'Empowering over 10,000 businesses across Eastern India with authentic TallyPrime licensing, bespoke TDL development, Tally Capital MSME financing, and 24/7 priority SLA helpdesk.',
      bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop',
      stats: [
        { value: '25+ Years', label: 'Legacy Since 1999', badge: 'Verified' },
        { value: '10,000+', label: 'Corporate Clients', badge: 'Eastern India' },
        { value: '< 15 Mins', label: 'Helpdesk SLA', badge: 'Kolkata Desk' }
      ],
      primaryCtaText: 'Request Free Consultation',
      primaryCtaAction: () => onOpenQuoteModal('General Tally Consultation'),
      secondaryCtaText: 'Explore All Services',
      secondaryCtaAction: () => navigate('/services')
    },
    {
      id: 2,
      badge: 'Enterprise Software & Cloud Infrastructure',
      badgeIcon: <Cpu className="w-4 h-4 text-[#9d3626]" />,
      title: 'High-Performance',
      highlightText: 'TallyPrime 5.0 & Cloud',
      subtitle: 'Seamless GSTR-2B reconciliation, MCA Audit Trail compliance, and instant remote multi-branch cloud hosting with zero latency and enterprise-grade security.',
      bgImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1920&auto=format&fit=crop',
      stats: [
        { value: '1,240,000+', label: 'e-Invoices Processed', badge: '100% Compliant' },
        { value: 'Single & Gold', label: 'Multi-User Licenses', badge: 'Official Tally' },
        { value: '99.99%', label: 'Cloud Uptime SLA', badge: 'Remote Access' }
      ],
      primaryCtaText: 'Calculate License Cost',
      primaryCtaAction: () => navigate('/tally-software'),
      secondaryCtaText: 'View Software Features',
      secondaryCtaAction: () => navigate('/tally-software')
    },
    {
      id: 3,
      badge: 'Fintech MSME Growth Ecosystem',
      badgeIcon: <Coins className="w-4 h-4 text-[#9d3626]" />,
      title: 'Collateral-Free',
      highlightText: 'Tally Capital Loans',
      subtitle: 'Unlock instant business credit up to ₹75 Lakhs based on your authentic Tally ledger records. Fast approvals, low interest rates, and zero physical documentation hassles.',
      bgImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1920&auto=format&fit=crop',
      stats: [
        { value: '₹50+ Crores', label: 'Credit Disbursed', badge: 'MSME Growth' },
        { value: '₹75 Lakhs', label: 'Max Credit Limit', badge: 'No Collateral' },
        { value: '24 Hours', label: 'Fast Assessment', badge: 'Banking Partners' }
      ],
      primaryCtaText: 'Check Loan Eligibility',
      primaryCtaAction: () => navigate('/tally-capital'),
      secondaryCtaText: 'Learn About Tally Capital',
      secondaryCtaAction: () => navigate('/tally-capital')
    },
    {
      id: 4,
      badge: 'Authorized Tally Academy & Placement Hub',
      badgeIcon: <GraduationCap className="w-4 h-4 text-[#9d3626]" />,
      title: 'Empowering',
      highlightText: '50,000+ Commerce Alumni',
      subtitle: 'Industry-recognized Tally Certification courses with practical GST filing labs in Salt Lake Sector V, Kolkata. Transforming students into job-ready corporate accountants.',
      bgImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop',
      stats: [
        { value: '50,000+', label: 'Certified Graduates', badge: '100% Placement' },
        { value: 'Practical Labs', label: 'Salt Lake Sector V', badge: 'Modern Campus' },
        { value: 'Tally Certified', label: 'Official Diploma', badge: 'Tally Education' }
      ],
      primaryCtaText: 'Enroll in Tally Academy',
      primaryCtaAction: () => navigate('/tally-course'),
      secondaryCtaText: 'Download Prospectus',
      secondaryCtaAction: () => onOpenQuoteModal('Tally Academy Admission')
    }
  ];

  // Auto slide timer
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-stone-950 text-white min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden border-b border-stone-800 pt-12 pb-16"
    >
      {/* Sliding Background Image Layer */}
      {slides.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img
            src={s.bgImage}
            alt={s.title}
            className="w-full h-full object-cover object-center transform transition-transform duration-10000 ease-out hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Multi-layered dark overlay gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/90 to-stone-950/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/80" />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
        </div>
      ))}

      {/* Decorative ambient radial lighting */}
      <div className="absolute top-1/4 right-12 w-[500px] h-[500px] bg-[#9d3626]/25 rounded-full blur-[140px] pointer-events-none z-10" />
      <div className="absolute -bottom-20 left-10 w-[400px] h-[400px] bg-amber-600/15 rounded-full blur-[120px] pointer-events-none z-10" />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Box */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-stone-900/90 border border-stone-700/80 text-xs font-semibold text-stone-200 backdrop-blur-md shadow-lg animate-fadeIn">
              {slide.badgeIcon}
              <span>{slide.badge}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d3626] animate-pulse" />
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] transition-all duration-500">
              {slide.title}{' '}
              <span className="brand-gradient-text block sm:inline">
                {slide.highlightText}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-stone-300 text-base sm:text-lg font-normal leading-relaxed max-w-2xl transition-all duration-500">
              {slide.subtitle}
            </p>

            {/* Trust Points */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-stone-300 text-xs sm:text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#9d3626] shrink-0" />
                25+ Years Mastery
              </div>
              <div className="flex items-center gap-2 text-stone-300 text-xs sm:text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#9d3626] shrink-0" />
                10,000+ Corporate Clients
              </div>
              <div className="flex items-center gap-2 text-stone-300 text-xs sm:text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#9d3626] shrink-0" />
                Kolkata Tech Support
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <button
                onClick={slide.primaryCtaAction}
                className="px-7 py-3.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm sm:text-base shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                {slide.primaryCtaText} <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={slide.secondaryCtaAction}
                className="px-7 py-3.5 bg-stone-900/90 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold rounded-xl text-sm sm:text-base backdrop-blur-md transition-all shadow-md"
              >
                {slide.secondaryCtaText}
              </button>

              <a
                href={`tel:${COMPANY_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                className="px-5 py-3.5 bg-stone-950/80 hover:bg-stone-900 border border-stone-800 text-amber-400 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-[#9d3626]" /> {COMPANY_INFO.phonePrimary}
              </a>
            </div>
          </div>

          {/* Right Floating Glass Dashboard Metrics Showcase */}
          <div className="lg:col-span-5 relative hidden sm:block">
            <div className="relative rounded-3xl bg-gradient-to-br from-stone-900/90 via-stone-900/80 to-stone-950/90 p-1 border border-stone-800/90 shadow-2xl backdrop-blur-xl">
              <div className="bg-stone-950/90 p-6 sm:p-8 rounded-[22px] space-y-6 overflow-hidden relative">
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#9d3626]" /> Solution Metric
                  </span>
                </div>

                {/* Animated Dynamic Metric Cards */}
                <div className="space-y-4">
                  {slide.stats.map((st, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-stone-900/90 border border-stone-800/80 flex items-center justify-between hover:border-[#9d3626]/40 transition-all shadow-sm"
                    >
                      <div>
                        <div className="text-xs text-stone-400 font-medium">{st.label}</div>
                        <div className="text-2xl font-mono font-bold text-white mt-0.5">{st.value}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#9d3626]/20 border border-[#9d3626]/30 text-[#9d3626] text-xs font-bold">
                        {st.badge}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Salt Lake Desk Hotline Notice */}
                <div className="pt-2 border-t border-stone-800/80 text-center">
                  <span className="text-xs text-stone-400">
                    Kolkata Direct Solution Desk: <strong className="text-stone-200">{COMPANY_INFO.address.city}</strong> • <a href={`tel:${COMPANY_INFO.phonePrimary}`} className="text-[#9d3626] font-bold hover:underline">{COMPANY_INFO.phonePrimary}</a>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Controls & Thumbnails Bar */}
        <div className="mt-12 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Slide Indicator Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  idx === currentSlide
                    ? 'bg-[#9d3626] text-white shadow-lg border border-[#9d3626]'
                    : 'bg-stone-900/80 text-stone-400 border border-stone-800 hover:text-white hover:bg-stone-800'
                }`}
              >
                <span className="font-mono">0{s.id}</span>
                <span className="hidden md:inline">{s.badge.split(' ')[0]} {s.badge.split(' ')[1]}</span>
              </button>
            ))}
          </div>

          {/* Previous / Next Arrow Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 text-stone-300 hover:text-white hover:bg-[#9d3626] hover:border-[#9d3626] transition-all shadow-md"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-stone-400">
              <strong className="text-white">{currentSlide + 1}</strong> / {slides.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 text-stone-300 hover:text-white hover:bg-[#9d3626] hover:border-[#9d3626] transition-all shadow-md"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
