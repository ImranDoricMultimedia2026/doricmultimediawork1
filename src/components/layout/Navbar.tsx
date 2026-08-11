import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, Phone, ShieldCheck } from 'lucide-react';
import { navigate } from '../../utils/router';
import { COMPANY_INFO, TALLY_SOLUTIONS } from '../../data/companyData';

interface NavbarProps {
  currentPath: string;
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tallyDropdownOpen, setTallyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : previousOverflow;
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    setTallyDropdownOpen(false);
  };

  const isTallyActive = ['/tally-software', '/tally-capital', '/tally-course', '/tally-xcelerator'].includes(currentPath);

  return (
    <div className="sticky top-0 z-50">
      {/* Top Banner Strip */}
      <div className="bg-stone-900 text-stone-300 text-xs py-1.5 px-4 sm:px-8 border-b border-stone-800 flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" /> Certified Tally 3-Star Master Partner
          </span>
          <span className="hidden md:inline text-stone-500">|</span>
          <span className="hidden md:inline text-stone-300">
            Sector V, Salt Lake, Kolkata, WB
          </span>
        </div>
        <div className="flex items-center gap-4 text-stone-300">
          <a href={`tel:${COMPANY_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-1 hover:text-white transition-colors">
            <Phone className="w-3 h-3 text-[#9d3626]" /> {COMPANY_INFO.phonePrimary}
          </a>
          <span className="hidden sm:inline text-stone-600">|</span>
          <a href={`mailto:${COMPANY_INFO.emailPrimary}`} className="hidden sm:inline hover:text-white transition-colors">
            {COMPANY_INFO.emailPrimary}
          </a>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`relative transition-all duration-300 ${
          isScrolled
            ? 'glass-nav shadow-md py-3'
            : 'bg-white/95 backdrop-blur-md py-4 border-b border-stone-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Area */}
          <button
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 group text-left focus:outline-none"
            aria-label="Doric Multimedia Homepage"
          >
            {/* Logo Icon Mark */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-stone-900 via-stone-800 to-black p-0.5 shadow-md flex items-center justify-center border border-stone-800 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-stone-950 rounded-[10px] flex items-center justify-center relative overflow-hidden">
                <span className="text-[#9d3626] font-black text-xl tracking-tighter leading-none">D</span>
                <span className="text-stone-300 font-bold text-xs tracking-tight absolute -bottom-0.5 right-1">M</span>
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#9d3626] rounded-full blur-[1px]"></div>
              </div>
            </div>

            {/* Typography Brand Name */}
            <div>
              <div className="text-lg font-black tracking-tight text-stone-900 flex items-center gap-1 leading-none">
                DORIC <span className="text-[#9d3626] font-extrabold">MULTIMEDIA</span>
              </div>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-stone-500 block mt-0.5">
                Tally Certified Partner
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1.5 font-medium text-sm text-stone-700">
            <button
              onClick={() => handleNavClick('/')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPath === '/' ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('/about')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPath === '/about' ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
              }`}
            >
              About
            </button>

            <button
              onClick={() => handleNavClick('/services')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPath === '/services' ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
              }`}
            >
              Services
            </button>

            {/* Tally Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setTallyDropdownOpen(true)}
              onMouseLeave={() => setTallyDropdownOpen(false)}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  isTallyActive ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
                }`}
              >
                Tally Solutions <ChevronDown className={`w-4 h-4 transition-transform ${tallyDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {tallyDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-stone-200 py-2 mt-1 animate-fadeIn z-50">
                  <div className="px-4 py-2 border-b border-stone-100 text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                    Core Tally Ecosystem
                  </div>
                  {TALLY_SOLUTIONS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(`/${item.slug}`)}
                      className={`w-full text-left px-4 py-2.5 hover:bg-stone-50 transition-colors flex flex-col ${
                        currentPath === `/${item.slug}` ? 'bg-[#9d3626]/5 border-l-2 border-[#9d3626]' : ''
                      }`}
                    >
                      <span className="font-semibold text-stone-900 text-sm group-hover:text-[#9d3626]">
                        {item.title}
                      </span>
                      <span className="text-xs text-stone-500 truncate">{item.subtitle}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('/clients')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPath === '/clients' ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
              }`}
            >
              Clients
            </button>

            <button
              onClick={() => handleNavClick('/gallery')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPath === '/gallery' ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
              }`}
            >
              Gallery
            </button>

            <button
              onClick={() => handleNavClick('/achievements')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPath === '/achievements' ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
              }`}
            >
              Achievements
            </button>

            <button
              onClick={() => handleNavClick('/blog')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPath === '/blog' ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
              }`}
            >
              Blog
            </button>

            <button
              onClick={() => handleNavClick('/contact')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPath === '/contact' ? 'text-[#9d3626] font-semibold bg-[#9d3626]/5' : 'hover:text-[#9d3626] hover:bg-stone-100'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Desktop Right Action */}
          <div className="hidden xl:flex items-center gap-3">
            <button
              onClick={onOpenQuoteModal}
              className="bg-[#9d3626] hover:bg-[#832b1d] text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Free Quote
            </button>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden absolute inset-x-0 top-full bg-white border-b border-stone-200 shadow-2xl p-6 space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto animate-fadeIn z-50">
            <div className="flex flex-col space-y-1 font-medium text-stone-800">
              <button
                onClick={() => handleNavClick('/')}
                className={`text-left px-4 py-3 rounded-xl ${currentPath === '/' ? 'bg-[#9d3626]/10 text-[#9d3626] font-bold' : ''}`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('/about')}
                className={`text-left px-4 py-3 rounded-xl ${currentPath === '/about' ? 'bg-[#9d3626]/10 text-[#9d3626] font-bold' : ''}`}
              >
                About Company
              </button>
              <button
                onClick={() => handleNavClick('/services')}
                className={`text-left px-4 py-3 rounded-xl ${currentPath === '/services' ? 'bg-[#9d3626]/10 text-[#9d3626] font-bold' : ''}`}
              >
                All Services
              </button>

              <div className="py-2 border-y border-stone-100 my-1">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider px-4 block mb-2">
                  Tally Solutions
                </span>
                {TALLY_SOLUTIONS.map((sol) => (
                  <button
                    key={sol.id}
                    onClick={() => handleNavClick(`/${sol.slug}`)}
                    className={`w-full text-left px-6 py-2 text-sm ${currentPath === `/${sol.slug}` ? 'text-[#9d3626] font-bold' : 'text-stone-600'}`}
                  >
                    • {sol.title}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleNavClick('/clients')}
                className={`text-left px-4 py-3 rounded-xl ${currentPath === '/clients' ? 'bg-[#9d3626]/10 text-[#9d3626] font-bold' : ''}`}
              >
                Client Roster
              </button>
              <button
                onClick={() => handleNavClick('/gallery')}
                className={`text-left px-4 py-3 rounded-xl ${currentPath === '/gallery' ? 'bg-[#9d3626]/10 text-[#9d3626] font-bold' : ''}`}
              >
                Photo Gallery
              </button>
              <button
                onClick={() => handleNavClick('/achievements')}
                className={`text-left px-4 py-3 rounded-xl ${currentPath === '/achievements' ? 'bg-[#9d3626]/10 text-[#9d3626] font-bold' : ''}`}
              >
                Achievements
              </button>
              <button
                onClick={() => handleNavClick('/blog')}
                className={`text-left px-4 py-3 rounded-xl ${currentPath === '/blog' ? 'bg-[#9d3626]/10 text-[#9d3626] font-bold' : ''}`}
              >
                Blog & Updates
              </button>
              <button
                onClick={() => handleNavClick('/contact')}
                className={`text-left px-4 py-3 rounded-xl ${currentPath === '/contact' ? 'bg-[#9d3626]/10 text-[#9d3626] font-bold' : ''}`}
              >
                Contact Desk
              </button>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full bg-[#9d3626] text-white py-3 rounded-xl font-bold text-center shadow-md"
            >
              Get Free Quotation
            </button>
          </div>
        )}
      </header>
    </>
  );
};
