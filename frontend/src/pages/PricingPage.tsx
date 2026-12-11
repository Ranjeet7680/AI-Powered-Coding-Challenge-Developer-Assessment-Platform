import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { PricingControls, PricingPlansGrid } from '../components/pricing/PricingPlansGrid';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SeoHead } from '../components/common/SeoHead';
import { buildPricingOfferCatalogSchema } from '../seo/structuredData';
import { ArrowLeft, Globe } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const [annualBilling, setAnnualBilling] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const schemas = useMemo(() => [buildPricingOfferCatalogSchema()], []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col">
      <SeoHead schemas={schemas} />
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#85858b] hover:text-[#ededed] transition-colors"
              >
                <ArrowLeft strokeWidth={1.5} className="w-4 h-4" />
                <span>Back to home</span>
              </Link>
              <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Pricing & Plans', path: '/pricing' }]} />
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#85858b]">
              <Globe strokeWidth={1.5} className="w-3.5 h-3.5 text-[#4cc38a]" />
              <span>https://www.codefab.xyz/pricing</span>
            </div>
          </div>

          <header className="rounded-2xl border border-white/[0.08] bg-[#19191b] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono text-[#e5a00d]">Transparent SaaS &amp; Academy Pricing</p>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#ededed]">
                Plans built for solo developers, cohorts, and hiring teams
              </h1>
              <p className="text-sm text-[#a1a1a6] leading-relaxed">
                Every plan includes instant digital provisioning upon checkout via Razorpay. Cancel anytime before renewal or request an eligible 7-day refund under our published policy.
              </p>
            </div>

            <PricingControls
              currency={currency}
              onCurrencyChange={setCurrency}
              annualBilling={annualBilling}
              onAnnualChange={setAnnualBilling}
            />
          </header>

          <PricingPlansGrid
            variant="page"
            currency={currency}
            annualBilling={annualBilling}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};
