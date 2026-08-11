import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { navigate } from '../utils/router';
import { FileText, ArrowRight, ShieldCheck, Link2 } from 'lucide-react';

interface SitemapPageProps {
  onOpenQuoteModal: () => void;
}

export const SitemapPage: React.FC<SitemapPageProps> = ({ onOpenQuoteModal }) => {
  const legacyRouteMap = [
    { legacyUrl: '/index.php', newRoute: '/', description: 'Home Page & Master Portfolio Overview' },
    { legacyUrl: '/about.php', newRoute: '/about', description: '25 Year Doric Multimedia Heritage & Credentials' },
    { legacyUrl: '/services.php', newRoute: '/services', description: 'Services Showcase & Licensing Calculator' },
    { legacyUrl: '/tally_software.php', newRoute: '/tally-software', description: 'TallyPrime Silver, Gold & Server 9' },
    { legacyUrl: '/tally_capital.php', newRoute: '/tally-capital', description: 'Tally Capital Collateral-Free MSME Loans' },
    { legacyUrl: '/tally_course.php', newRoute: '/tally-course', description: 'Tally Academy Vocational Certification' },
    { legacyUrl: '/tally_xcelerator.php', newRoute: '/tally-xcelerator', description: 'Strategic Business Coaching & Diagnostic' },
    { legacyUrl: '/clients.php', newRoute: '/clients', description: '10,000+ Corporate Roster & Case Studies' },
    { legacyUrl: '/achievements.php', newRoute: '/achievements', description: '3-Star Tally Partner Awards & Milestones' },
    { legacyUrl: '/gallery.php', newRoute: '/gallery', description: 'Photo Gallery & Campus Life' },
    { legacyUrl: '/blog.php', newRoute: '/blog', description: 'GST & Tally Tax Intelligence Hub' },
    { legacyUrl: '/contact.php', newRoute: '/contact', description: 'Salt Lake Sector V Desk & Inquiries' }
  ];

  const siteStructure = [
    {
      section: 'Main Portal Pages',
      links: [
        { label: 'Home Page', path: '/' },
        { label: 'About Us & 25-Year Heritage', path: '/about' },
        { label: 'Services Overview & Calculator', path: '/services' },
        { label: 'Contact Us & Salt Lake Office Map', path: '/contact' }
      ]
    },
    {
      section: 'Tally Solutions Ecosystem',
      links: [
        { label: 'Tally Software Licensing (Silver / Gold)', path: '/tally-software' },
        { label: 'Tally Capital MSME Business Loans', path: '/tally-capital' },
        { label: 'Tally Academy Certified Course', path: '/tally-course' },
        { label: 'Tally Xcelerator Executive Advisory', path: '/tally-xcelerator' }
      ]
    },
    {
      section: 'Proof & Corporate Roster',
      links: [
        { label: 'Client Directory & Case Studies', path: '/clients' },
        { label: 'Awards & 25-Year Milestones', path: '/achievements' },
        { label: 'Visual Photo Gallery', path: '/gallery' },
        { label: 'Tax & Tally Intelligence Blog', path: '/blog' }
      ]
    }
  ];

  return (
    <div>
      <PageHero
        title="Complete Site Architecture & Legacy PHP Map"
        subtitle="Full navigational index of all Doric Multimedia web pages, including backward-compatible mappings for legacy PHP URLs from our 25-year online presence."
        badge="HTML Sitemap"
        breadcrumbs={[{ label: 'Sitemap' }]}
      />

      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Site Structure Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteStructure.map((group, idx) => (
              <div key={idx} className="p-8 bg-stone-50 rounded-3xl border border-stone-200 space-y-4">
                <h3 className="font-bold text-stone-900 text-lg border-b border-stone-200 pb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#9d3626]" /> {group.section}
                </h3>
                <ul className="space-y-2.5 text-xs text-stone-700">
                  {group.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <button
                        onClick={() => navigate(link.path)}
                        className="text-stone-700 hover:text-[#9d3626] font-semibold flex items-center gap-1.5 transition-colors text-left"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#9d3626] shrink-0" />
                        <span>{link.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Legacy PHP Routing Table */}
          <div className="space-y-6 pt-8 border-t border-stone-200">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider flex items-center gap-1">
                <Link2 className="w-4 h-4" /> SEO Canonical Redirect Mapping
              </span>
              <h2 className="text-2xl font-extrabold text-stone-900">
                Legacy `.php` URL Compatibility Index
              </h2>
              <p className="text-stone-600 text-xs">
                To preserve search engine indexation and historical bookmarks across 25 years, all legacy PHP requests are automatically redirected to their modern single-page application routes.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm bg-stone-900 text-white">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-stone-950 border-b border-stone-800 text-stone-400 font-bold uppercase tracking-wider">
                    <th className="p-4">Legacy URL Pattern</th>
                    <th className="p-4">Modern SPA Route</th>
                    <th className="p-4">Destination Page Title</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800 text-stone-300">
                  {legacyRouteMap.map((mapItem, idx) => (
                    <tr key={idx} className="hover:bg-stone-800/50 transition-colors">
                      <td className="p-4 font-mono text-[#9d3626] font-bold">{mapItem.legacyUrl}</td>
                      <td className="p-4 font-mono text-emerald-400 font-semibold">{mapItem.newRoute}</td>
                      <td className="p-4">{mapItem.description}</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => navigate(mapItem.newRoute)}
                          className="px-3 py-1 bg-[#9d3626] hover:bg-[#832b1d] text-white rounded font-bold transition-all text-[11px]"
                        >
                          Visit Route
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
