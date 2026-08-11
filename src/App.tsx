import React, { useState, useEffect } from 'react';
import { usePathname, updateHeadMeta, navigate } from './utils/router';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { QuoteModal } from './components/common/QuoteModal';
import { FloatingActions } from './components/common/FloatingActions';
import { MotionCanvas } from './components/common/MotionCanvas';
import { Info, X } from 'lucide-react';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { TallySoftwarePage } from './pages/TallySoftwarePage';
import { TallyCapitalPage } from './pages/TallyCapitalPage';
import { TallyCoursePage } from './pages/TallyCoursePage';
import { TallyXceleratorPage } from './pages/TallyXceleratorPage';
import { ClientsPage } from './pages/ClientsPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { GalleryPage } from './pages/GalleryPage';
import { BlogListingPage } from './pages/BlogListingPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';
import { SitemapPage } from './pages/SitemapPage';

export default function App() {
  const { pathname: currentPath, redirectNotice, clearRedirectNotice } = usePathname();
  const [isQuoteOpen, setIsQuoteOpen] = useState<boolean>(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  // Dynamic Head Metadata & SEO Schema updates
  useEffect(() => {
    updateHeadMeta(currentPath);
  }, [currentPath]);

  const handleOpenQuote = (serviceName?: string) => {
    setQuoteService(serviceName);
    setIsQuoteOpen(true);
  };

  const handleCloseQuote = () => {
    setIsQuoteOpen(false);
    setQuoteService(undefined);
  };

  // Render Page Component
  const renderCurrentPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/services') {
      return <ServicesPage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/tally-software') {
      return <TallySoftwarePage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/tally-capital') {
      return <TallyCapitalPage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/tally-course') {
      return <TallyCoursePage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/tally-xcelerator') {
      return <TallyXceleratorPage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/clients') {
      return <ClientsPage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/achievements') {
      return <AchievementsPage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/gallery') {
      return <GalleryPage />;
    }
    if (currentPath === '/blog') {
      return <BlogListingPage />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      return <BlogDetailPage slug={slug} onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onOpenQuoteModal={handleOpenQuote} />;
    }
    if (currentPath === '/sitemap') {
      return <SitemapPage onOpenQuoteModal={handleOpenQuote} />;
    }

    // Default Fallback
    return <HomePage onOpenQuoteModal={handleOpenQuote} />;
  };

  return (
    <div className="min-h-screen bg-stone-950 font-sans text-stone-900 flex flex-col relative overflow-x-hidden selection:bg-[#9d3626] selection:text-white">
      {/* Background Motion Canvas */}
      <MotionCanvas />

      {/* Redirect Notification Bar for Legacy PHP Links */}
      {redirectNotice && (
        <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 flex items-center justify-between border-b border-stone-800 z-50">
          <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
            <Info className="w-4 h-4 text-[#9d3626] shrink-0" />
            <span>{redirectNotice}</span>
          </div>
          <button
            onClick={clearRedirectNotice}
            className="text-stone-400 hover:text-white p-1"
            aria-label="Dismiss notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Navigation Header */}
      <Navbar currentPath={currentPath} onOpenQuoteModal={handleOpenQuote} />

      {/* Page Content View */}
      <main className="flex-grow z-10 bg-stone-50">{renderCurrentPage()}</main>

      {/* Footer */}
      <Footer onOpenQuoteModal={handleOpenQuote} />

      {/* Floating Quick Action Buttons */}
      <FloatingActions onOpenQuoteModal={handleOpenQuote} />

      {/* Quote / Consultation Request Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={handleCloseQuote}
        preselectedService={quoteService}
      />
    </div>
  );
}
