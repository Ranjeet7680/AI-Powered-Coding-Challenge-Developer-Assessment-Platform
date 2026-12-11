import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SeoHead } from '../components/common/SeoHead';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';
import { resolveRouteSeo } from '../seo/seoConfig';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const seoMeta = resolveRouteSeo('/blog');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col">
      <SeoHead
        title={seoMeta.title}
        description={seoMeta.description}
        canonicalPath={seoMeta.canonicalPath}
        robots={seoMeta.robots}
      />
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-6">
            {seoMeta.breadcrumbs && <Breadcrumbs items={seoMeta.breadcrumbs} />}

            <header className="rounded-2xl border border-white/[0.08] bg-[#19191b] p-6 sm:p-10 space-y-4">
              <p className="text-xs font-mono text-[#e5a00d]">CodeFab Engineering Journal</p>
              <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#ededed]">
                Coding Interviews, AI Assessments &amp; Systems Engineering
              </h1>
              <p className="text-sm sm:text-base text-[#a1a1a6] max-w-3xl leading-relaxed">
                Practical, engineer-authored guides covering algorithmic interview preparation, Python problem solving, sandboxed code evaluation, and verifiable developer credentials.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {BLOG_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                      selectedCategory === category
                        ? 'bg-[#ededed] text-[#141415] border-[#ededed]'
                        : 'bg-[#141415] text-[#a1a1a6] border-white/[0.08] hover:text-[#ededed]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </header>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-xl border border-white/[0.08] bg-[#19191b] p-6 flex flex-col justify-between space-y-5 hover:border-white/[0.16] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#e5a00d]">{post.category}</span>
                    <span className="text-[#85858b] inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3 h-3" strokeWidth={1.5} />
                      {post.readingMinutes} min read
                    </span>
                  </div>

                  <h2 className="text-lg font-medium text-[#ededed] leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#e5a00d] transition-colors">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-[#a1a1a6] leading-relaxed">
                    {post.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                  <span className="text-[#85858b] inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    {post.publishedAt}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-[#ededed] hover:text-[#e5a00d] transition-colors"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            ))}
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0f0f10] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#e5a00d]">
                <BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Hands-on Workbench</span>
              </div>
              <h2 className="text-lg font-medium text-[#ededed]">
                Put these patterns into practice in the CodeFab IDE
              </h2>
            </div>
            <Link
              to="/challenges"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-lg text-xs font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors shrink-0"
            >
              <span>Explore 368+ challenges</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};
