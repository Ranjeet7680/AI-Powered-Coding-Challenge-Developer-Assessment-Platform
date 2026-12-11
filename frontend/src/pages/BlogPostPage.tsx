import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, User } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SeoHead } from '../components/common/SeoHead';
import { getBlogPostBySlug } from '../data/blogPosts';
import { buildBlogPostingSchema } from '../seo/structuredData';
import { NotFoundPage } from './NotFoundPage';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const post = getBlogPostBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const schemas = useMemo(() => (post ? [buildBlogPostingSchema(post)] : []), [post]);

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col">
      <SeoHead
        title={`${post.title} — CodeFab Blog`}
        description={post.description}
        canonicalPath={`/blog/${post.slug}`}
        ogType="article"
        schemas={schemas}
      />
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blog' },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#85858b] hover:text-[#ededed] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>All articles</span>
            </Link>
          </div>

          <article className="rounded-2xl border border-white/[0.08] bg-[#19191b] p-6 sm:p-10 space-y-8">
            <header className="space-y-4 border-b border-white/[0.08] pb-6">
              <span className="inline-flex px-2.5 py-1 rounded-md bg-[#141415] border border-white/[0.08] text-xs font-mono text-[#e5a00d]">
                {post.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#ededed] leading-tight">
                {post.title}
              </h1>
              <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
                {post.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#85858b] font-mono pt-1 tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-[#ededed]">
                  <User className="w-3.5 h-3.5 text-[#e5a00d]" strokeWidth={1.5} />
                  {post.authorName} · {post.authorRole}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Published {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {post.readingMinutes} min read
                </span>
              </div>
            </header>

            <div className="space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="text-xl font-medium text-[#ededed]">{section.heading}</h2>
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#a1a1a6]">
                          <Check className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.code && (
                    <div className="rounded-xl bg-[#141415] border border-white/[0.08] overflow-hidden mt-3">
                      <div className="px-4 py-2 border-b border-white/[0.08] text-[11px] font-mono text-[#85858b]">
                        {section.code.language}
                      </div>
                      <pre className="p-4 text-xs font-mono text-[#ededed] overflow-x-auto leading-relaxed">
                        <code>{section.code.snippet}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>

            <footer className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {post.relatedLinks.map((lnk) => (
                  <Link
                    key={lnk.to}
                    to={lnk.to}
                    className="px-3 py-1.5 rounded-lg bg-[#141415] border border-white/[0.08] text-xs font-medium text-[#a1a1a6] hover:text-[#ededed] transition-colors"
                  >
                    {lnk.label}
                  </Link>
                ))}
              </div>
              <Link
                to={post.ctaPath}
                className="inline-flex items-center justify-center gap-2 px-4 h-10 rounded-lg text-xs font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors shrink-0"
              >
                <span>{post.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </footer>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};
