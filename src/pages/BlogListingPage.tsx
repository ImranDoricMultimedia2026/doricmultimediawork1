import React, { useState } from 'react';
import { PageHero } from '../components/layout/PageHero';
import { BLOG_POSTS } from '../data/companyData';
import { Search, Clock, User, ArrowRight, Tag } from 'lucide-react';
import { navigate } from '../utils/router';

export const BlogListingPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'GST & Taxation', 'Tally Updates', 'MSME Growth', 'Technology'];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  return (
    <div>
      <PageHero
        title="Tally & Statutory Tax Intelligence Hub"
        subtitle="Stay ahead with authoritative technical updates on GSTR-2B reconciliation, MCA Audit Trail mandates, Tally Prime 5.0 features, and MSME growth capital."
        badge="Knowledge Center"
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Featured Hero Article */}
          {featuredPost && (
            <div className="p-8 sm:p-12 rounded-3xl bg-stone-900 text-white border border-stone-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="px-3 py-1 rounded-full bg-[#9d3626]/20 border border-[#9d3626]/40 text-[#9d3626] text-xs font-bold uppercase tracking-wider">
                  Featured Insight
                </span>
                <h2
                  onClick={() => navigate(`/blog/${featuredPost.slug}`)}
                  className="text-2xl sm:text-4xl font-black text-white hover:text-[#9d3626] transition-colors cursor-pointer tracking-tight"
                >
                  {featuredPost.title}
                </h2>
                <p className="text-stone-300 text-sm leading-relaxed">{featuredPost.excerpt}</p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400 pt-2 border-t border-stone-800">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-[#9d3626]" /> {featuredPost.author} ({featuredPost.authorRole})</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#9d3626]" /> {featuredPost.readTime}</span>
                  <span>•</span>
                  <span>{featuredPost.date}</span>
                </div>
              </div>

              <div className="lg:col-span-4 text-right">
                <button
                  onClick={() => navigate(`/blog/${featuredPost.slug}`)}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm transition-all shadow-md inline-flex items-center justify-center gap-2"
                >
                  Read Featured Article <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Search & Category Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-stone-200 pb-6">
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

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search articles or GST topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-[#9d3626]"
              />
            </div>
          </div>

          {/* Article Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="p-6 bg-stone-50 rounded-2xl border border-stone-200 hover:border-[#9d3626]/40 transition-all shadow-sm space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-stone-200 text-stone-700 text-[10px] font-bold uppercase">
                      {post.category}
                    </span>
                    <span className="text-[11px] text-stone-500 font-medium">{post.readTime}</span>
                  </div>

                  <h3
                    onClick={() => navigate(`/blog/${post.slug}`)}
                    className="text-lg font-bold text-stone-900 group-hover:text-[#9d3626] transition-colors cursor-pointer leading-snug"
                  >
                    {post.title}
                  </h3>

                  <p className="text-stone-600 text-xs leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200 space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 3).map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] text-stone-500 bg-white border border-stone-200 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate(`/blog/${post.slug}`)}
                    className="text-[#9d3626] text-xs font-bold hover:underline flex items-center gap-1"
                  >
                    Read Full Guide →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
