import React, { useState } from 'react';
import { PageHero } from '../components/layout/PageHero';
import { CLIENTS_LIST, TESTIMONIALS_LIST } from '../data/companyData';
import { Building2, Search, MapPin, CheckCircle2 } from 'lucide-react';

interface ClientsPageProps {
  onOpenQuoteModal: () => void;
}

export const ClientsPage: React.FC<ClientsPageProps> = ({ onOpenQuoteModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Manufacturing', 'Retail & Trading', 'CA & Finance', 'Logistics & Healthcare', 'Enterprise'];

  const filteredClients = CLIENTS_LIST.filter((client) => {
    const matchesCategory = selectedCategory === 'All' || client.category === selectedCategory;
    const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          client.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageHero
        title="Trusted by 10,000+ Enterprises Across Eastern India"
        subtitle="Discover how Doric Multimedia empowers manufacturers, wholesale trading houses, CA practices, and logistics corporations with high-speed Tally accounting systems."
        badge="Corporate Roster"
        breadcrumbs={[{ label: 'Clients' }]}
        ctaText="Join Our Client Network"
        onCtaClick={onOpenQuoteModal}
      />

      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Tabs & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-stone-200 pb-6">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#9d3626] text-white shadow-md'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search clients or cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-[#9d3626]"
              />
            </div>
          </div>

          {/* Client Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                className="p-6 bg-stone-50 rounded-2xl border border-stone-200 hover:border-[#9d3626]/40 transition-all shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-stone-900 text-white font-black flex items-center justify-center text-sm shadow-sm">
                      {client.logoText}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-stone-200 text-stone-700 text-[10px] font-bold uppercase">
                      {client.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-900">{client.name}</h3>

                  <div className="flex items-center gap-1.5 text-xs text-stone-500">
                    <MapPin className="w-3.5 h-3.5 text-[#9d3626]" /> {client.location}
                  </div>

                  {client.description && (
                    <p className="text-stone-600 text-xs leading-relaxed pt-2 border-t border-stone-200/80">
                      {client.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Tally Client
                </div>
              </div>
            ))}
          </div>

          {/* Testimonials Quote Grid */}
          <div className="pt-12 border-t border-stone-200 space-y-8">
            <h3 className="text-2xl font-bold text-stone-900 text-center">Executive Testimonial Highlights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {TESTIMONIALS_LIST.map((t) => (
                <div key={t.id} className="p-8 bg-stone-900 text-white rounded-3xl space-y-4 shadow-lg border border-stone-800">
                  <p className="text-stone-300 text-sm italic leading-relaxed">"{t.content}"</p>
                  <div className="pt-4 border-t border-stone-800 flex justify-between items-end">
                    <div>
                      <div className="font-bold text-white text-sm">{t.name}</div>
                      <div className="text-xs text-stone-400">{t.designation}, {t.company} ({t.location})</div>
                    </div>
                    <div className="text-amber-400 font-bold text-xs">★★★★★</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
