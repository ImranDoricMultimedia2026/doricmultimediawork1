import React, { useState } from 'react';
import { PageHero } from '../components/layout/PageHero';
import { GALLERY_LIST } from '../data/companyData';
import { GalleryItem } from '../types';
import { X, Calendar, Camera } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Training & Seminars', 'Client Events', 'Expos & Summits', 'Corporate Campus'];

  const filteredItems = GALLERY_LIST.filter((item) => {
    return selectedCategory === 'All' || item.category === selectedCategory;
  });

  return (
    <div className="overflow-hidden">
      <PageHero
        title="Visual Proof of Excellence & Campus Life"
        subtitle="Explore photos from Tally enterprise summits, Tally Academy practical training labs, client appreciation conclaves, and software engineering labs in Kolkata."
        badge="Photo Gallery"
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 border-b border-stone-200 pb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#9d3626] text-white shadow-md'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Masonry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveLightbox(item)}
                className="group relative rounded-2xl overflow-hidden bg-stone-900 border border-stone-200 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#9d3626] bg-black/50 px-2.5 py-0.5 rounded-full w-fit mb-2 border border-[#9d3626]/30">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-base line-clamp-1">{item.title}</h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-stone-300 mt-1">
                    <Calendar className="w-3 h-3 text-[#9d3626]" /> {item.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-stone-950 rounded-2xl overflow-hidden border border-stone-800 shadow-2xl text-white">
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-stone-900 hover:bg-stone-800 text-stone-300 rounded-full transition-colors"
              aria-label="Close photo preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[70vh] overflow-hidden">
              <img
                src={activeLightbox.imageUrl}
                alt={activeLightbox.title}
                className="w-full h-full object-contain bg-black"
              />
            </div>

            <div className="p-6 space-y-2">
              <span className="text-xs font-bold text-[#9d3626] uppercase">{activeLightbox.category} • {activeLightbox.date}</span>
              <h3 className="text-xl font-bold text-white">{activeLightbox.title}</h3>
              <p className="text-stone-300 text-sm">{activeLightbox.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
