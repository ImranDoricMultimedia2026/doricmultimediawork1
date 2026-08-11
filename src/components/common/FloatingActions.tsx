import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Doric Multimedia team, I would like to inquire about Tally solutions.')}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* WhatsApp Chat Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Doric Multimedia"
        className="pointer-events-auto flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
      >
        <MessageSquare className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline font-medium text-sm pr-1">WhatsApp Chat</span>
      </a>

      {/* Direct Call Button */}
      <a
        href={`tel:${COMPANY_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
        aria-label="Call Doric Multimedia"
        className="pointer-events-auto flex items-center justify-center w-12 h-12 bg-[#9d3626] hover:bg-[#832b1d] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="pointer-events-auto flex items-center justify-center w-11 h-11 bg-stone-900 hover:bg-black text-white border border-stone-700 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};
