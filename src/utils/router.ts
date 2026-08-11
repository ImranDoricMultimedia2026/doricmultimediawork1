import { useEffect, useState } from 'react';

// Redirect Map for legacy PHP URLs
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/about.php': '/about',
  '/service.php': '/services',
  '/services.php': '/services',
  '/contact.php': '/contact',
  '/clients.php': '/clients',
  '/client.php': '/clients',
  '/tally_course.php': '/tally-course',
  '/tallycourse.php': '/tally-course',
  '/tally_software.php': '/tally-software',
  '/tally_capital.php': '/tally-capital',
  '/tally_xcelerator.php': '/tally-xcelerator',
  '/gallery.php': '/gallery',
  '/achievements.php': '/achievements',
  '/blog.php': '/blog',
};

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
}

const META_BY_ROUTE: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Doric Multimedia | Premier Tally Certified Partner & Enterprise IT Consultants',
    description: 'Doric Multimedia is East India’s leading Tally Certified Partner with 25+ years of excellence. Tally Prime, Custom TDL, Tally Capital, Tally Academy Courses & AMC Support.'
  },
  '/about': {
    title: 'About Us | Doric Multimedia - 25+ Years of Tally Excellence',
    description: 'Learn about Doric Multimedia, a premier 3-Star Tally Certified Partner in Kolkata empowering 10,000+ businesses across West Bengal and Eastern India.'
  },
  '/services': {
    title: 'Services | Doric Multimedia - Tally Licensing, Custom TDL, AMC & Cloud',
    description: 'Explore comprehensive Tally solutions: TallyPrime Silver/Gold licensing, custom TDL module development, Tally on Cloud hosting, GST automation, and 24/7 AMC support.'
  },
  '/tally-software': {
    title: 'TallyPrime & Tally Server 9 | Official Licensing & Migration',
    description: 'Get authentic TallyPrime 4.0/5.0 licenses, multi-user Gold deployment, and high-speed enterprise Tally Server 9 setup with direct Tally manufacturer warranty.'
  },
  '/tally-capital': {
    title: 'Tally Capital | Collateral-Free MSME Loans up to ₹75 Lakhs',
    description: 'Access fast working capital financing, invoice discounting, and growth loans for MSMEs directly powered by your verified Tally financial credentials.'
  },
  '/tally-course': {
    title: 'Tally Academy Course & Certification | Tally Vocational Training Kolkata',
    description: 'Industry-accredited Tally Education diploma courses with hands-on GST return filing training, corporate payroll labs, and 100% placement assistance.'
  },
  '/tally-xcelerator': {
    title: 'Tally Xcelerator | Strategic MSME Business Coaching & Growth Advisory',
    description: 'Transform your enterprise with structured operational diagnostics, cash flow optimization, inventory controls, and founder leadership coaching.'
  },
  '/clients': {
    title: 'Client Portfolio | Doric Multimedia Trusted by 10,000+ Enterprises',
    description: 'Discover leading manufacturing units, wholesale distributors, CA firms, logistics corporations, and retail chains empowered by Doric Multimedia Tally solutions.'
  },
  '/achievements': {
    title: 'Achievements & Milestones | 25 Years of Unbroken Innovation',
    description: 'Explore Doric Multimedia’s quarter-century timeline of awards, Tally excellence certifications, and community transformation milestones.'
  },
  '/gallery': {
    title: 'Photo Gallery | Doric Multimedia Campus, Expos & Events',
    description: 'View photos from Tally enterprise summits, Tally Academy practical training labs, client appreciation conclaves, and software engineering labs.'
  },
  '/blog': {
    title: 'Tally & GST Insights Blog | Doric Multimedia Knowledge Center',
    description: 'Stay updated with the latest GST return filing guides, GSTR-2B reconciliation techniques, MCA Audit Trail mandates, and Tally Prime features.'
  },
  '/contact': {
    title: 'Contact Us | Doric Multimedia Salt Lake Sector V Kolkata',
    description: 'Get in touch with Doric Multimedia in Sector V, Salt Lake, Kolkata. Call +91 98301 23456 or email sales@doricmultimedia.com for immediate Tally assistance.'
  },
  '/sitemap': {
    title: 'HTML Sitemap | Doric Multimedia Navigation & Legacy URLs',
    description: 'Complete index of canonical pages, Tally solutions, and legacy PHP URL redirect references for Doric Multimedia.'
  }
};

export function getCurrentPath(): string {
  if (typeof window === 'undefined') return '/';
  const initial = window.location.pathname;
  return LEGACY_REDIRECTS[initial.toLowerCase()] || initial;
}

export function addRouteListener(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('popstate', listener);
  return () => window.removeEventListener('popstate', listener);
}

export function navigate(path: string, options?: { replace?: boolean }) {
  if (typeof window === 'undefined') return;
  const targetPath = LEGACY_REDIRECTS[path.toLowerCase()] || path;
  if (options?.replace) {
    window.history.replaceState({}, '', targetPath);
  } else {
    window.history.pushState({}, '', targetPath);
  }
  window.dispatchEvent(new Event('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function usePathname() {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const initial = window.location.pathname;
      return LEGACY_REDIRECTS[initial.toLowerCase()] || initial;
    }
    return '/';
  });

  const [redirectNotice, setRedirectNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleLocationChange = () => {
      const rawPath = window.location.pathname;
      const lower = rawPath.toLowerCase();
      if (LEGACY_REDIRECTS[lower]) {
        const canonical = LEGACY_REDIRECTS[lower];
        setRedirectNotice(`Redirected from legacy URL (${rawPath}) to canonical URL (${canonical})`);
        window.history.replaceState({}, '', canonical);
        setPathname(canonical);
      } else {
        setRedirectNotice(null);
        setPathname(rawPath);
      }
    };

    // Check on mount
    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  return { pathname, redirectNotice, clearRedirectNotice: () => setRedirectNotice(null) };
}

export function updateHeadMeta(path: string) {
  if (typeof document === 'undefined') return;

  const metadata = META_BY_ROUTE[path] || {
    title: 'Doric Multimedia | Premier Tally Certified Partner',
    description: 'Doric Multimedia - Premier 3-Star Tally Certified Partner in Kolkata delivering TallyPrime, Custom TDL, Tally Capital, Tally Course, and Enterprise IT Consulting.'
  };

  document.title = metadata.title;

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', metadata.description);

  // Canonical tag
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://www.doricmultimedia.com';
  canonical.setAttribute('href', `${baseUrl}${path}`);

  // Inject JSON-LD Schema
  let schemaScript = document.getElementById('doric-json-ld');
  if (!schemaScript) {
    schemaScript = document.createElement('script');
    schemaScript.id = 'doric-json-ld';
    schemaScript.setAttribute('type', 'application/ld+json');
    document.head.appendChild(schemaScript);
  }

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'Doric Multimedia',
    'image': 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
    '@id': `${baseUrl}/#organization`,
    'url': baseUrl,
    'telephone': '+91-9830123456',
    'priceRange': '₹₹',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Suite 402, Matrix Tower, Block EP & GP, Sector V, Salt Lake',
      'addressLocality': 'Kolkata',
      'addressRegion': 'West Bengal',
      'postalCode': '700091',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 22.5726,
      'longitude': 88.4312
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'opens': '09:30',
      'closes': '19:00'
    },
    'sameAs': [
      'https://www.facebook.com/DoricMultimedia',
      'https://www.linkedin.com/company/doric-multimedia',
      'https://twitter.com/DoricMultimedia'
    ]
  };

  schemaScript.textContent = JSON.stringify(jsonLdData);
}
