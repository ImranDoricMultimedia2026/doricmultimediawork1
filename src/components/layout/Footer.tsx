import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { navigate } from '../../utils/router';
import { COMPANY_INFO, TALLY_SOLUTIONS } from '../../data/companyData';

interface FooterProps {
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal }) => {
  const handleNavClick = (path: string) => {
    navigate(path);
  };

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800 relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#9d3626]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top CTA Bar */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 border border-stone-800 rounded-3xl p-8 mb-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#9d3626] uppercase tracking-wider bg-[#9d3626]/10 px-3 py-1 rounded-full border border-[#9d3626]/20">
              <ShieldCheck className="w-4 h-4" /> Trusted Tally Partner Since 1999
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Ready to Upgrade Your Accounting Infrastructure?
            </h3>
            <p className="text-stone-400 text-sm max-w-xl">
              Talk to Doric Multimedia’s certified software architects in Salt Lake Sector V, Kolkata for authentic Tally Prime licenses, custom TDL modules, and Tally on Cloud.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={onOpenQuoteModal}
              className="px-6 py-3.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-lg hover:shadow-xl transition-all duration-300 text-center flex items-center justify-center gap-2"
            >
              Get Free Quotation <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${COMPANY_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
              className="px-6 py-3.5 bg-stone-800 hover:bg-stone-700 text-white font-semibold rounded-xl text-sm transition-all text-center flex items-center justify-center gap-2 border border-stone-700"
            >
              <Phone className="w-4 h-4 text-[#9d3626]" /> Call Solution Desk
            </a>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#9d3626] p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-stone-950 rounded-[10px] flex items-center justify-center relative">
                  <span className="text-[#9d3626] font-black text-xl">D</span>
                  <span className="text-white font-bold text-xs absolute -bottom-0.5 right-1">M</span>
                </div>
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight block leading-none">
                  DORIC <span className="text-[#9d3626]">MULTIMEDIA</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                  Tally Certified Partner • Kolkata
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Doric Multimedia is West Bengal’s premier 3-Star Master Tally Certified Partner. Celebrating 25+ years of empowering 10,000+ businesses with TallyPrime, Custom TDL development, Tally Capital MSME financing, Tally Academy training, and Tally on Cloud.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <div className="px-3 py-1.5 bg-stone-900 border border-stone-800 rounded-lg text-xs font-semibold text-amber-400">
                ★ 3-Star Master Partner
              </div>
              <div className="px-3 py-1.5 bg-stone-900 border border-stone-800 rounded-lg text-xs font-semibold text-stone-300">
                25+ Years Excellence
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase border-l-2 border-[#9d3626] pl-2.5">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {['/', '/about', '/services', '/clients', '/gallery', '/achievements', '/blog', '/contact', '/sitemap'].map((path) => {
                const labels: Record<string, string> = {
                  '/': 'Home',
                  '/about': 'About Doric',
                  '/services': 'Services Overview',
                  '/clients': 'Client Roster',
                  '/gallery': 'Photo Gallery',
                  '/achievements': '25 Year Milestones',
                  '/blog': 'Blog & Insights',
                  '/contact': 'Contact Desk',
                  '/sitemap': 'HTML Sitemap'
                };
                return (
                  <li key={path}>
                    <button
                      onClick={() => handleNavClick(path)}
                      className="hover:text-white hover:translate-x-1 transition-all text-stone-400"
                    >
                      {labels[path]}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Tally Solutions */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase border-l-2 border-[#9d3626] pl-2.5">
              Tally Ecosystem
            </h4>
            <ul className="space-y-2 text-sm">
              {TALLY_SOLUTIONS.map((sol) => (
                <li key={sol.id}>
                  <button
                    onClick={() => handleNavClick(`/${sol.slug}`)}
                    className="hover:text-[#9d3626] hover:translate-x-1 transition-all text-stone-400 text-left"
                  >
                    {sol.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={onOpenQuoteModal}
                  className="text-amber-400 font-semibold hover:underline mt-1 block"
                >
                  + Request TDL Customization
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase border-l-2 border-[#9d3626] pl-2.5">
              Head Office
            </h4>
            <div className="space-y-3 text-xs text-stone-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9d3626] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.address.building}, {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city} - {COMPANY_INFO.address.pincode}, {COMPANY_INFO.address.state}, India
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9d3626] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phonePrimary}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phonePrimary} / {COMPANY_INFO.phoneSecondary}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9d3626] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.emailPrimary}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.emailPrimary}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#9d3626] shrink-0" />
                <span>Mon - Sat: 9:30 AM - 7:00 PM IST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} <strong>Doric Multimedia</strong>. All Rights Reserved.
            Tally, TallyPrime, and Tally Server 9 are registered trademarks of Tally Solutions Pvt. Ltd.
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => handleNavClick('/sitemap')} className="hover:text-stone-300">
              Legacy URL Map
            </button>
            <span>•</span>
            <button onClick={() => handleNavClick('/contact')} className="hover:text-stone-300">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => handleNavClick('/contact')} className="hover:text-stone-300">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
