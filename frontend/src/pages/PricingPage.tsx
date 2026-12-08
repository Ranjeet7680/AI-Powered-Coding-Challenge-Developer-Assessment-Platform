import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useAuth, useToast } from '../context/useContexts';
import { api } from '../services/api';
import { ensureRazorpayLoaded } from '../utils/razorpay';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Globe,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

interface PlanSpec {
  id: string;
  name: string;
  desc: string;
  monthlyInr: string;
  annualInr: string;
  monthlyUsd: string;
  annualUsd: string;
  cadence: string;
  cta: string;
  ctaTo: string;
  featured: boolean;
  monthlyInrPaise?: number;
  annualInrPaise?: number;
  monthlyUsdCents?: number;
  annualUsdCents?: number;
  perks: string[];
}

const PLANS: PlanSpec[] = [
  {
    id: 'free',
    name: 'Free',
    desc: 'Open individual practice across algorithmic tasks & video previews',
    monthlyInr: '₹0',
    annualInr: '₹0',
    monthlyUsd: '$0',
    annualUsd: '$0',
    cadence: 'forever',
    cta: 'Start free',
    ctaTo: '/register',
    featured: false,
    perks: [
      '368+ curated challenge bank access',
      '10 AI-generated challenges / month',
      'Monaco IDE (Python, JS, TS, C++20)',
      'Global leaderboard & basic analytics',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    desc: 'Full LMS academies, unlimited AI synthesis & verified PDF credentials',
    monthlyInr: '₹1,499',
    annualInr: '₹1,199',
    monthlyUsd: '$19',
    annualUsd: '$15',
    cadence: 'per month',
    cta: 'Upgrade to Pro',
    ctaTo: '/register',
    featured: true,
    monthlyInrPaise: 149900,
    annualInrPaise: 1438800,
    monthlyUsdCents: 1900,
    annualUsdCents: 18000,
    perks: [
      'All 7 LMS Academies (327+ lectures & quizzes)',
      'Unlimited AI challenge generation & Copilot reviews',
      'Camera-proctored exams & SHA-256 PDF diplomas',
      'LinkedIn/IG/FB/WA 1200×630 & 1080×1080 cards',
      'Custom Google Gemini API key support',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    desc: 'University cohorts, bootcamps & engineering classrooms',
    monthlyInr: '₹3,999',
    annualInr: '₹3,199',
    monthlyUsd: '$49',
    annualUsd: '$39',
    cadence: 'per month',
    cta: 'Choose Team',
    ctaTo: '/register',
    featured: false,
    monthlyInrPaise: 399900,
    annualInrPaise: 3838800,
    monthlyUsdCents: 4900,
    annualUsdCents: 46800,
    perks: [
      'Everything in Pro for up to 20 seats',
      'Custom timed technical assessment builder',
      'Cohort analytics & gradebook exports',
      'Priority email & billing support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    desc: 'Technical hiring teams & custom Harbor 0.25 benchmark suites',
    monthlyInr: 'Custom',
    annualInr: 'Custom',
    monthlyUsd: 'Custom',
    annualUsd: 'Custom',
    cadence: 'annual invoice',
    cta: 'Contact sales',
    ctaTo: '/contact-us',
    featured: false,
    perks: [
      'Dedicated sandboxed execution cluster',
      'ATS workflow integration & webhooks',
      'Full proctoring audit logs & SLA',
      'Custom Harbor 0.25 task packages',
    ],
  },
];

export const PricingPage: React.FC = () => {
  const [annualBilling, setAnnualBilling] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [processingPlanId, setProcessingPlanId] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [verifiedReceipt, setVerifiedReceipt] = useState<{
    planName: string;
    orderId: string;
    paymentId: string;
    amountDisplay: string;
  } | null>(null);

  const { user } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = 'Pricing & Plans — Coding Task Factory';
  }, []);

  const handleCheckout = async (plan: PlanSpec) => {
    if (processingPlanId) return;
    const amountMinor =
      currency === 'INR'
        ? annualBilling
          ? plan.annualInrPaise
          : plan.monthlyInrPaise
        : annualBilling
        ? plan.annualUsdCents
        : plan.monthlyUsdCents;

    if (!amountMinor || amountMinor < 100) {
      setPaymentError('Minimum payable amount is 100 paise.');
      return;
    }

    setPaymentError(null);
    setVerifiedReceipt(null);
    setProcessingPlanId(plan.id);

    try {
      await ensureRazorpayLoaded();
      const order = await api.createOrder({
        amount: amountMinor,
        currency,
        receipt: `ctf_${plan.id}_${Date.now().toString().slice(-8)}`,
        plan_id: plan.id,
        billing_cycle: annualBilling ? 'annual' : 'monthly',
      });

      const checkoutKey =
        (import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined)?.trim() || order.key_id;
      if (!checkoutKey || !window.Razorpay) {
        throw new Error('Razorpay checkout key is unavailable.');
      }

      const unitPrice =
        currency === 'INR'
          ? `₹${(order.amount / 100).toLocaleString('en-IN')}`
          : `$${(order.amount / 100).toLocaleString('en-US')}`;

      const rzp = new window.Razorpay({
        key: checkoutKey,
        amount: order.amount,
        currency: order.currency,
        name: 'Coding Task Factory',
        description: `${plan.name} Plan (${annualBilling ? 'Annual' : 'Monthly'})`,
        order_id: order.order_id,
        prefill: {
          name: user?.full_name || '',
          email: user?.email || '',
        },
        notes: {
          plan_id: plan.id,
          billing_cycle: annualBilling ? 'annual' : 'monthly',
        },
        theme: { color: '#e5a00d' },
        modal: {
          ondismiss: () => {
            setProcessingPlanId(null);
            setPaymentError('Checkout window closed before completing payment.');
            showToast('Payment cancelled.', 'info');
          },
        },
        handler: async (response) => {
          try {
            const verification = await api.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            if (verification.verified) {
              setVerifiedReceipt({
                planName: plan.name,
                orderId: verification.order_id,
                paymentId: verification.payment_id,
                amountDisplay: unitPrice,
              });
              showToast(`Payment verified! ${plan.name} plan activated.`, 'success');
            }
          } catch (verifyErr: unknown) {
            const msg =
              verifyErr instanceof Error
                ? verifyErr.message
                : 'Signature verification failed.';
            setPaymentError(msg);
            showToast(msg, 'error');
          } finally {
            setProcessingPlanId(null);
          }
        },
      });

      rzp.on('payment.failed', (failure) => {
        const msg =
          failure.error?.description ||
          failure.error?.reason ||
          'Payment failed during Razorpay authorization.';
        setPaymentError(msg);
        setProcessingPlanId(null);
        showToast(msg, 'error');
      });

      rzp.open();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to initiate Razorpay checkout.';
      setPaymentError(msg);
      showToast(msg, 'error');
      setProcessingPlanId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#85858b] hover:text-[#ededed] transition-colors"
            >
              <ArrowLeft strokeWidth={1.5} className="w-4 h-4" />
              <span>Back to home</span>
            </Link>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#85858b]">
              <Globe strokeWidth={1.5} className="w-3.5 h-3.5 text-[#4cc38a]" />
              <span>https://coding-task-factory.vercel.app/pricing</span>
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

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#141415] border border-white/[0.08]">
                {(['INR', 'USD'] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setCurrency(curr)}
                    className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors ${
                      currency === curr
                        ? 'bg-[#222225] text-[#ededed]'
                        : 'text-[#85858b] hover:text-[#ededed]'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#141415] border border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setAnnualBilling(false)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    !annualBilling ? 'bg-[#222225] text-[#ededed]' : 'text-[#85858b] hover:text-[#ededed]'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setAnnualBilling(true)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    annualBilling ? 'bg-[#222225] text-[#ededed]' : 'text-[#85858b] hover:text-[#ededed]'
                  }`}
                >
                  Annual (20% off)
                </button>
              </div>
            </div>
          </header>

          {verifiedReceipt && (
            <div className="rounded-xl border border-[#4cc38a]/50 bg-[#19191b] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 strokeWidth={1.5} className="w-5 h-5 text-[#4cc38a] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <p className="text-sm font-medium text-[#ededed]">
                    Payment verified — {verifiedReceipt.planName} Plan ({verifiedReceipt.amountDisplay})
                  </p>
                  <p className="font-mono text-[#a1a1a6]">
                    Order ID: <span className="text-[#ededed]">{verifiedReceipt.orderId}</span> · Payment ID:{' '}
                    <span className="text-[#ededed]">{verifiedReceipt.paymentId}</span>
                  </p>
                </div>
              </div>
              <Link
                to={user ? '/app/dashboard' : '/register'}
                className="inline-flex items-center gap-1.5 px-4 h-9 rounded-lg text-xs font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors shrink-0"
              >
                <span>{user ? 'Open workspace' : 'Complete account setup'}</span>
                <ArrowRight strokeWidth={1.5} className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {paymentError && (
            <div className="rounded-xl border border-[#e5484d]/45 bg-[#19191b] p-4 flex items-center justify-between gap-3 text-xs text-[#e5484d]">
              <div className="flex items-center gap-2.5">
                <AlertCircle strokeWidth={1.5} className="w-4 h-4 shrink-0" />
                <span>{paymentError}</span>
              </div>
              <button
                type="button"
                onClick={() => setPaymentError(null)}
                className="text-[#85858b] hover:text-[#ededed] font-mono shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 tabular-nums">
            {PLANS.map((plan, idx) => {
              const displayPrice =
                currency === 'INR'
                  ? annualBilling
                    ? plan.annualInr
                    : plan.monthlyInr
                  : annualBilling
                  ? plan.annualUsd
                  : plan.monthlyUsd;

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                  className={`p-6 rounded-xl bg-[#19191b] border flex flex-col justify-between transition-colors ${
                    plan.featured ? 'border-[#e5a00d]/55' : 'border-white/[0.08] hover:border-white/[0.16]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-medium text-[#ededed]">{plan.name}</h2>
                      {plan.featured && (
                        <span className="font-mono text-xs text-[#e5a00d]">Recommended</span>
                      )}
                    </div>
                    <p className="text-xs text-[#85858b] mt-1 leading-relaxed">{plan.desc}</p>
                    <div className="mt-5 mb-6 flex items-baseline gap-1.5">
                      <span className="text-3xl font-medium text-[#ededed] font-mono">
                        {displayPrice}
                      </span>
                      <span className="text-xs text-[#85858b]">/ {plan.cadence}</span>
                    </div>
                    <ul className="space-y-2.5 text-xs text-[#a1a1a6]">
                      {plan.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <Check
                            strokeWidth={1.5}
                            className="w-3.5 h-3.5 text-[#4cc38a] shrink-0 mt-0.5"
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {(plan.id === 'pro' || plan.id === 'team') ? (
                    <button
                      type="button"
                      onClick={() => handleCheckout(plan)}
                      disabled={processingPlanId !== null}
                      className={`mt-8 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-medium text-xs transition-colors disabled:opacity-60 ${
                        plan.featured
                          ? 'bg-[#ededed] hover:bg-white text-[#141415]'
                          : 'bg-[#222225] hover:bg-[#2a2a2e] text-[#ededed] border border-white/[0.08]'
                      }`}
                    >
                      {processingPlanId === plan.id ? (
                        <>
                          <Loader2 strokeWidth={1.5} className="w-3.5 h-3.5 animate-spin" />
                          <span>Opening Razorpay...</span>
                        </>
                      ) : (
                        <>
                          <span>{plan.cta}</span>
                          <ArrowRight strokeWidth={1.5} className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  ) : (
                    <Link
                      to={plan.ctaTo}
                      className="mt-8 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-medium text-xs transition-colors bg-[#222225] hover:bg-[#2a2a2e] text-[#ededed] border border-white/[0.08]"
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight strokeWidth={1.5} className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#19191b] p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-medium text-[#ededed]">
                <CreditCard strokeWidth={1.5} className="w-4 h-4 text-[#e5a00d]" />
                <span>Payment Gateway &amp; Tax Disclosure</span>
              </div>
              <p className="text-xs text-[#a1a1a6] leading-relaxed">
                Payments are processed via Razorpay (UPI, RuPay, Visa, Mastercard, Netbanking). Any applicable statutory taxes (such as GST in India) are itemized prior to checkout confirmation.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#19191b] p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-medium text-[#ededed]">
                <ShieldCheck strokeWidth={1.5} className="w-4 h-4 text-[#4cc38a]" />
                <span>Linked Compliance Policies</span>
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-[#a1a1a6] pt-1">
                <Link to="/terms-and-conditions" className="hover:text-[#ededed] underline underline-offset-4">
                  Terms &amp; Conditions
                </Link>
                <Link to="/privacy-policy" className="hover:text-[#ededed] underline underline-offset-4">
                  Privacy Policy
                </Link>
                <Link to="/cancellations-and-refunds" className="hover:text-[#ededed] underline underline-offset-4">
                  Cancellations &amp; Refunds
                </Link>
                <Link to="/shipping-policy" className="hover:text-[#ededed] underline underline-offset-4">
                  Shipping Policy
                </Link>
                <Link to="/grievance-redressal" className="hover:text-[#ededed] underline underline-offset-4">
                  Grievance Redressal
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};
