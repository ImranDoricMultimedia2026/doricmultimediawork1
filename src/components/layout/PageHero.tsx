import React from 'react';
import { ChevronRight, Home, Sparkles } from 'lucide-react';
import { MotionCanvas } from '../common/MotionCanvas';
import { navigate } from '../../utils/router';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeroProps {
  title: string;
  subtitle: string;
  badge?: string;
  breadcrumbs: BreadcrumbItem[];
  ctaText?: string;
  onCtaClick?: () => void;
  secondaryCtaText?: string;
  onSecondaryCtaClick?: () => void;
}

export const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  badge,
  breadcrumbs,
  ctaText,
  onCtaClick,
  secondaryCtaText,
  onSecondaryCtaClick,
}) => {
  return (
    <div className="relative bg-stone-950 text-white pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-stone-800">
      {/* Motion Background */}
      <MotionCanvas opacity={0.35} />

      {/* Warm Glow Accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#9d3626]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-amber-600/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Breadcrumbs Trail */}
        <nav aria-label="Breadcrumb" className="mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900/80 border border-stone-800 text-xs font-medium text-stone-300 backdrop-blur-sm">
          <button onClick={() => navigate('/')} className="hover:text-[#9d3626] transition-colors flex items-center gap-1">
            <Home className="w-3.5 h-3.5" /> Home
          </button>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
              {crumb.path ? (
                <button onClick={() => navigate(crumb.path!)} className="hover:text-[#9d3626] transition-colors">
                  {crumb.label}
                </button>
              ) : (
                <span className="text-[#9d3626] font-semibold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Hero Content */}
        <div className="max-w-3xl space-y-4">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9d3626]/20 border border-[#9d3626]/40 text-[#9d3626] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> {badge}
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {title}
          </h1>

          <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-normal">
            {subtitle}
          </p>

          {(ctaText || secondaryCtaText) && (
            <div className="pt-4 flex flex-wrap gap-3">
              {ctaText && (
                <button
                  onClick={onCtaClick}
                  className="px-6 py-3 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-md transition-all transform hover:-translate-y-0.5"
                >
                  {ctaText}
                </button>
              )}
              {secondaryCtaText && (
                <button
                  onClick={onSecondaryCtaClick}
                  className="px-6 py-3 bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold rounded-xl text-sm transition-all"
                >
                  {secondaryCtaText}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
