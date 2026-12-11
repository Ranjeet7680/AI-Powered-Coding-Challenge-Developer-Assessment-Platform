import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Search } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SeoHead } from '../components/common/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col">
      <SeoHead
        title="Page Not Found (404) — CodeFab"
        description="The requested CodeFab page could not be found."
        robots="noindex, nofollow"
      />
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-20">
        <div className="max-w-lg w-full rounded-2xl border border-white/[0.08] bg-[#19191b] p-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#141415] border border-white/[0.08] text-xs font-mono text-[#e5a00d]">
            <Search className="w-3.5 h-3.5" strokeWidth={1.5} />
            HTTP 404 · Not Found
          </span>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededed]">
            Page not found
          </h1>
          <p className="text-sm text-[#a1a1a6] leading-relaxed">
            The URL you requested does not match a public route on CodeFab. Jump back to the homepage, challenge bank, or engineering blog below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-lg text-xs font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors"
            >
              <Home className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Go to homepage</span>
            </Link>
            <Link
              to="/challenges"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-lg text-xs font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] transition-colors"
            >
              <span>Explore challenges</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
