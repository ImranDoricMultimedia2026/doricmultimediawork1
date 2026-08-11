import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { BLOG_POSTS } from '../data/companyData';
import { User, Clock, Calendar, ArrowLeft, Share2, Tag, ChevronRight } from 'lucide-react';
import { navigate } from '../utils/router';

interface BlogDetailPageProps {
  slug: string;
  onOpenQuoteModal: () => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ slug, onOpenQuoteModal }) => {
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div>
      <PageHero
        title={post.title}
        subtitle={post.excerpt}
        badge={post.category}
        breadcrumbs={[
          { label: 'Blog', path: '/blog' },
          { label: post.category }
        ]}
      />

      {/* Article Content */}
      <section className="py-16 bg-white border-b border-stone-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Article Header Meta */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-stone-200 text-xs text-stone-600">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-semibold text-stone-900">
                <User className="w-4 h-4 text-[#9d3626]" /> {post.author} ({post.authorRole})
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#9d3626]" /> {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#9d3626]" /> {post.readTime}
              </span>
            </div>

            <button
              onClick={() => navigate('/blog')}
              className="text-[#9d3626] font-bold flex items-center gap-1 hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Blog Listing
            </button>
          </div>

          {/* Render HTML Content */}
          <div
            className="prose prose-stone max-w-none prose-headings:font-bold prose-headings:text-stone-900 prose-h2:text-2xl prose-h3:text-xl prose-p:text-stone-700 prose-p:leading-relaxed prose-li:text-stone-700 prose-blockquote:border-l-4 prose-blockquote:border-[#9d3626] prose-blockquote:bg-stone-50 prose-blockquote:p-4 prose-blockquote:rounded-r-xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Article Tags & Share */}
          <div className="pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-[#9d3626]" /> Tags:
              </span>
              {post.tags.map((tag, idx) => (
                <span key={idx} className="text-xs px-2.5 py-1 bg-stone-100 border border-stone-200 rounded-md font-medium text-stone-700">
                  #{tag}
                </span>
              ))}
            </div>

            <button
              onClick={onOpenQuoteModal}
              className="px-5 py-2.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold text-xs rounded-xl shadow-md transition-all"
            >
              Consult Tally Expert
            </button>
          </div>

          {/* Related Articles */}
          <div className="pt-12 border-t border-stone-200 space-y-6">
            <h3 className="text-xl font-bold text-stone-900">Related Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigate(`/blog/${rel.slug}`)}
                  className="p-6 bg-stone-50 rounded-2xl border border-stone-200 hover:border-[#9d3626]/40 transition-all cursor-pointer space-y-2"
                >
                  <span className="text-[10px] uppercase font-bold text-[#9d3626]">{rel.category}</span>
                  <h4 className="font-bold text-stone-900 text-sm hover:underline">{rel.title}</h4>
                  <p className="text-stone-600 text-xs line-clamp-2">{rel.excerpt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
