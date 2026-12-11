import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  AlertTriangle,
  Building2,
  Cookie,
  FileText,
  Lock,
  Mail,
  RefreshCw,
  Scale,
  ShieldCheck,
  Tag,
  Truck,
  ArrowLeft,
  CheckCircle2,
  Globe,
} from 'lucide-react';

export type PolicyPageType =
  | 'about'
  | 'privacy'
  | 'terms'
  | 'refunds'
  | 'shipping'
  | 'cookies'
  | 'disclaimer'
  | 'grievance'
  | 'contact';

interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PolicyDocumentConfig {
  id: PolicyPageType;
  navLabel: string;
  canonicalPath: string;
  title: string;
  subtitle: string;
  effectiveDate: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  highlights: string[];
  sections: PolicySection[];
}

const SITE_ORIGIN = 'https://www.codefab.xyz';
const SUPPORT_EMAIL = 'support@codefab.xyz';
const OPERATED_BY = 'CodeFab (operated by Ranjeet Kumar)';

const POLICY_DOCS: Record<PolicyPageType, PolicyDocumentConfig> = {
  about: {
    id: 'about',
    navLabel: 'About Us',
    canonicalPath: '/about-us',
    title: 'About CodeFab',
    subtitle:
      'An AI-powered developer assessment, multi-language coding workbench, and camera-proctored engineering academy platform.',
    effectiveDate: 'December 7, 2026',
    icon: Building2,
    highlights: [
      '368+ multi-language tasks (Python, JS, TS & C++20)',
      '9 certified academies totaling 401 lectures & proctored exams',
      'Cryptographically verifiable SHA-256 PDF credentials',
    ],
    sections: [
      {
        heading: '1. Who We Are & What We Build',
        paragraphs: [
          `${OPERATED_BY} builds and operates ${SITE_ORIGIN} ("CodeFab"), an integrated software engineering assessment and developer learning platform engineered in India.`,
          'Our mission is to bridge theoretical computer science, machine learning, and quantitative business rigor with verified, production-grade coding execution.',
        ],
      },
      {
        heading: '2. Core Platform Products & Services',
        paragraphs: [
          'CodeFab serves individual developers, university cohorts, bootcamps, and technical hiring teams through four primary digital offerings:',
        ],
        bullets: [
          'Coding Workbench & Isolated Runner: 368+ algorithmic, systems, and ML challenges executed in sandboxed Python 3, Node.js, TypeScript, and C++20 harnesses inside Monaco IDE.',
          '9 Certified LMS Academies (401 Lectures): Machine Learning (106), Stanford CS229 Deep Learning (21), Data Science & Big Data (14), IIT Madras Business Fundamentals (66), Agentic AI & MCP (23), Building LLMs from Scratch (43), IIT Madras Managerial Economics (54), Complete R Programming (35), and Java & DSA Placement (39).',
          'AI Camera-Proctored Exams & Verifiable Credentials: client-side MediaPipe proctoring paired with ReportLab A4 vector PDF certificates and public /verify/:credentialId SHA-256 verification.',
          'TaskForge Harbor 0.25 Benchmark Suite: automated SWE feature-development task synthesis with mutation testing validation.',
        ],
      },
      {
        heading: '3. Merchant & Operating Information',
        paragraphs: [
          `Operating Entity: ${OPERATED_BY}. Primary Operations: Bengaluru, Karnataka, India. Official Domain: ${SITE_ORIGIN}. Support Desk: ${SUPPORT_EMAIL}.`,
        ],
      },
    ],
  },
  privacy: {
    id: 'privacy',
    navLabel: 'Privacy Policy',
    canonicalPath: '/privacy-policy',
    title: 'Privacy Policy',
    subtitle:
      'How CodeFab collects, secures, processes, and protects your account, assessment, proctoring, and payment metadata.',
    effectiveDate: 'December 7, 2026',
    icon: ShieldCheck,
    highlights: [
      'PBKDF2-HMAC-SHA256 (100,000 rounds) password hashing',
      'Zero raw card storage — payments handled via Razorpay PCI-DSS',
      'Client-side MediaPipe proctoring — raw webcam video is never uploaded',
    ],
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          `${OPERATED_BY} operates ${SITE_ORIGIN} ("CodeFab", "we", "our"). When you register or use our coding workbench, LMS academies, or technical assessments, we collect only the information required to provide and verify your account:`,
        ],
        bullets: [
          'Account & profile data: full name, email address, role, experience tier, preferred programming languages, and learning goals.',
          'Credential & assessment data: code submissions, test-case pass/fail metrics, LMS lesson completion, study notes, quiz/exam scores, and SHA-256 certificate verification records.',
          'Optional user-provided API keys: if you save a Google Gemini API key in Settings, it is stored server-side and always masked in API responses (never returned in plaintext).',
          'Optional physical swag dispatch details: if you submit the Graduate Goodies form after completing a track, we collect your name, shipping address, phone number, and t-shirt size solely to dispatch your swag bundle.',
        ],
      },
      {
        heading: '2. Camera Proctoring & Local Computer Vision Privacy',
        paragraphs: [
          'During camera-proctored final exams, our browser-based MediaPipe vision pipeline runs locally inside your browser tab on a temporary 640×360 canvas to verify presence, face count, and prohibited objects.',
          'Raw webcam video or audio streams are NEVER uploaded, recorded, or stored on our servers. Only minimal integrity metadata (e.g., violation timestamps and counts) is transmitted with your exam submission for anti-cheat audit verification.',
        ],
      },
      {
        heading: '3. Payment Processing (Razorpay)',
        paragraphs: [
          'Paid subscriptions (Pro, Team, Enterprise) and paid technical assessments are processed securely through Razorpay. CodeFab does not collect, process, or store your credit/debit card numbers, CVV, netbanking passwords, or UPI PINs on its servers.',
          'We retain only transaction reference IDs, payment status, subscription tier, and invoice timestamps needed for billing support, accounting, and refund verification.',
        ],
      },
      {
        heading: '4. Security Standards & Data Retention',
        paragraphs: [
          'Account security follows NIST SP 800-63B and OWASP guidelines: passwords use per-user 16-byte random salts with 100,000 iterations of PBKDF2-HMAC-SHA256, constant-time signature comparisons, 15-minute brute-force lockouts, and signed HS256 JWT sessions.',
          'Public certificate verification pages (/verify/:credentialId) intentionally display only the credential holder name, course/assessment title, issue date, grade/score, verified skills, and SHA-256 verification digest.',
        ],
      },
      {
        heading: '5. Your Rights & Contact',
        paragraphs: [
          `You may update your profile in Account Settings or request export/deletion of your personal data at any time by writing to ${SUPPORT_EMAIL}. We respond to all privacy and data deletion requests within 7 business days.`,
        ],
      },
    ],
  },
  terms: {
    id: 'terms',
    navLabel: 'Terms & Conditions',
    canonicalPath: '/terms-and-conditions',
    title: 'Terms and Conditions',
    subtitle:
      'Governing rules for accessing CodeFab coding sandboxes, LMS academies, timed assessments, payments, and verified credentials.',
    effectiveDate: 'December 7, 2026',
    icon: FileText,
    highlights: [
      'Isolated sandbox execution for Python, JS, TS & C++20',
      'You retain full ownership of the code solutions you write',
      'Strict academic integrity during camera-proctored final exams',
    ],
    sections: [
      {
        heading: '1. Acceptance of Terms',
        paragraphs: [
          `By accessing or creating an account on ${SITE_ORIGIN} ("CodeFab"), you agree to be bound by these Terms and Conditions and our Privacy, Refund, and Shipping policies. If you are entering into these terms on behalf of an organization or university cohort, you represent that you have authority to bind that entity.`,
        ],
      },
      {
        heading: '2. Accounts & Acceptable Sandbox Use',
        paragraphs: [
          'You are responsible for maintaining the confidentiality of your account credentials and any optional API keys saved in Settings.',
        ],
        bullets: [
          'Code executed in our multi-language runner (Python 3, Node.js, TypeScript, C++20) runs in isolated temporary subprocesses with strict CPU/time limits.',
          'You must NOT submit code intended to probe host filesystems, exhaust host memory/CPU, launch network scans, mine cryptocurrency, or bypass execution timeouts.',
          'Automated scraping, credential stuffing, or sharing accounts to inflate leaderboard rankings or earn certificates on behalf of another person is prohibited.',
        ],
      },
      {
        heading: '3. Proctored Exams & Certificate Integrity',
        paragraphs: [
          'Verified SHA-256 PDF certificates issued by CodeFab Academy carry cryptographic digests and public verification IDs. Passing a proctored final exam requires genuine completion without unauthorized assistance, tab switching, multiple faces, or prohibited devices.',
          'We reserve the right to disqualify exam attempts or revoke credentials obtained through proctoring tampering, automated bots, or misrepresentation.',
        ],
      },
      {
        heading: '4. Subscriptions, Pricing & Billing',
        paragraphs: [
          'CodeFab offers a Free tier alongside paid Pro, Team, and Enterprise plans. Displayed prices are billed monthly or annually as selected at checkout via Razorpay. Applicable taxes (such as GST where required) are displayed transparently prior to payment confirmation.',
        ],
      },
      {
        heading: '5. Intellectual Property & Open-Source Components',
        paragraphs: [
          'You retain full ownership of all original source code and capstone projects you author on the platform. Platform UI, proprietary assessment harnesses, and curated study materials remain the property of CodeFab. Benchmark task packages under TaskForge Harbor 0.25 are made available under the MIT License as documented in our repository.',
        ],
      },
      {
        heading: '6. Limitation of Liability & Governing Law',
        paragraphs: [
          `Services are provided on an "as-is" and "as-available" basis. To the maximum extent permitted by law, ${OPERATED_BY} shall not be liable for indirect, incidental, or consequential damages arising from platform downtime or third-party outages. These Terms are governed by the laws of India, with exclusive jurisdiction in Bengaluru, Karnataka.`,
        ],
      },
    ],
  },
  refunds: {
    id: 'refunds',
    navLabel: 'Cancellations & Refunds',
    canonicalPath: '/cancellations-and-refunds',
    title: 'Cancellations and Refunds Policy',
    subtitle:
      'Transparent cancellation terms, 7-day refund eligibility, duplicate-charge resolution, and Razorpay settlement timelines.',
    effectiveDate: 'December 7, 2026',
    icon: RefreshCw,
    highlights: [
      'Cancel monthly or annual subscriptions anytime before renewal',
      '7-day refund window for eligible first-time paid plans & duplicate charges',
      'Approved refunds settle in 5–7 business days to original payment method',
    ],
    sections: [
      {
        heading: '1. Subscription Cancellation',
        paragraphs: [
          'You may cancel your Pro or Team subscription at any time from your Account Settings or by emailing our support desk before your next renewal date. Upon cancellation, you retain full access to paid features until the end of your current active billing period, and no subsequent recurring charges will be billed.',
        ],
      },
      {
        heading: '2. 7-Day Refund Eligibility',
        paragraphs: [
          'We want every developer and team to evaluate CodeFab with confidence. You are eligible for a full refund within 7 calendar days of your initial purchase under the following conditions:',
        ],
        bullets: [
          'First-time Pro or Team subscription purchases where you have not completed a proctored certification exam or exported verified PDF credentials under the paid plan.',
          'Accidental duplicate charges, failed transactions where funds were debited without plan activation, or verifiable technical billing errors.',
        ],
      },
      {
        heading: '3. Non-Refundable Items',
        paragraphs: [
          'Because digital certification exams, downloadable ReportLab PDF diplomas, and physical graduate goodies carry immediate fulfillment costs, refunds are generally not available once:',
        ],
        bullets: [
          'A verified proctored certificate has been issued under the subscription period.',
          'A physical Graduate Swag / Goodies Bundle has already been dispatched with a carrier tracking ID.',
          'An account has been suspended or terminated for violating sandbox security rules or proctored exam anti-cheat policies.',
        ],
      },
      {
        heading: '4. How to Request a Refund & Settlement Timeline',
        paragraphs: [
          `To request a cancellation or refund, email ${SUPPORT_EMAIL} with your registered email address, Razorpay payment/order ID, and reason for request. Approved refunds are initiated within 48 hours and credited back to your original payment source (UPI, card, or bank account) within 5–7 business days depending on your issuing bank.`,
        ],
      },
    ],
  },
  shipping: {
    id: 'shipping',
    navLabel: 'Shipping & Delivery Policy',
    canonicalPath: '/shipping-policy',
    title: 'Shipping and Delivery Policy',
    subtitle:
      'Instant digital provisioning for workspaces, LMS courses, and PDF certificates, plus dispatch timelines for optional graduate swag bundles.',
    effectiveDate: 'December 7, 2026',
    icon: Truck,
    highlights: [
      'Instant digital access (0 min) to IDE, LMS courses & PDF credentials',
      'Optional graduate swag dispatched within 5–7 business days',
      'Pan-India courier delivery in 7–14 business days with tracking code',
    ],
    sections: [
      {
        heading: '1. Instant Digital Delivery (Primary SaaS & LMS Products)',
        paragraphs: [
          'CodeFab is primarily a cloud-hosted software, learning management, and developer assessment platform. All digital entitlements are delivered instantaneously upon registration or successful Razorpay payment confirmation:',
        ],
        bullets: [
          'Coding Challenges, Monaco IDE & Multi-Language Execution Sandbox: activated immediately in your browser session.',
          'All 7 LMS Academies (327+ lectures, study notes, quizzes, capstones & proctored exams): unlocked instantaneously upon enrollment.',
          'Verified SHA-256 Vector PDF Certificates & PNG Social Cards: generated and downloadable immediately after passing an assessment or proctored final exam.',
        ],
      },
      {
        heading: '2. Optional Physical Graduate Goodies / Swag Dispatch',
        paragraphs: [
          'Eligible graduates who complete an academy track and submit the Graduate Goodies Form receive a physical swag bundle (e.g., apparel, stickers, or recognition kit) where enabled for their cohort:',
        ],
        bullets: [
          'Processing & Dispatch Time: confirmed goodies claims (`CTF-SWAG-*`) are verified and handed over to our logistics partner within 5–7 business days.',
          'Domestic Delivery Timeline (India): 7–14 business days from dispatch depending on destination city and pincode.',
          'International Delivery: where supported for select cohorts, 14–21 business days subject to local customs clearance.',
        ],
      },
      {
        heading: '3. Delivery Issues & Address Corrections',
        paragraphs: [
          `If you entered an incorrect address or have not received your digital access within 15 minutes of payment (or your physical swag shipment past the delivery window), contact ${SUPPORT_EMAIL} with your registered email, transaction ID, or dispatch code (` +
            '`CTF-SWAG-*`) for immediate resolution.',
        ],
      },
    ],
  },
  cookies: {
    id: 'cookies',
    navLabel: 'Cookie Policy',
    canonicalPath: '/cookie-policy',
    title: 'Cookie & Local Storage Policy',
    subtitle:
      'Details on essential session tokens, UI preference storage, and privacy-enhanced video embeds used on CodeFab.',
    effectiveDate: 'December 7, 2026',
    icon: Cookie,
    highlights: [
      'Zero third-party behavioral ad tracking cookies',
      'Essential auth JWT & workspace preferences stored locally',
      'Privacy-enhanced youtube-nocookie.com video embeds',
    ],
    sections: [
      {
        heading: '1. How We Use Cookies & Browser Storage',
        paragraphs: [
          'CodeFab prioritizes minimal, privacy-respecting browser storage. We do not deploy third-party advertising trackers or cross-site behavioral profiling pixels.',
        ],
        bullets: [
          'Authentication Tokens: signed HS256 JWT session tokens allow you to remain securely authenticated across coding workspace reloads.',
          'Workspace Preferences: sidebar collapse state, editor preferences, and active course progress caches are stored locally to keep the IDE fast and responsive.',
          'Payment Security: when initiating a paid plan checkout via Razorpay, Razorpay may set strictly necessary fraud-prevention and session cookies on its checkout domain.',
        ],
      },
      {
        heading: '2. Privacy-Enhanced Video Playback',
        paragraphs: [
          'All academy lectures play inside our locked classroom player using YouTube privacy-enhanced embeds (youtube-nocookie.com with modestbranding and rel=0), which restricts tracking cookies unless you interact directly with player controls.',
        ],
      },
      {
        heading: '3. Managing Your Browser Storage',
        paragraphs: [
          'You can clear localStorage or block cookies in your browser settings at any time; note that blocking strictly necessary storage will sign you out of authenticated workspace sessions.',
        ],
      },
    ],
  },
  disclaimer: {
    id: 'disclaimer',
    navLabel: 'Disclaimer',
    canonicalPath: '/disclaimer',
    title: 'Platform & Academic Disclaimer',
    subtitle:
      'Important disclosures on educational scope, independent university curriculum alignment, AI-generated code feedback, and employment outcomes.',
    effectiveDate: 'December 7, 2026',
    icon: AlertTriangle,
    highlights: [
      'Curated LMS academies pair public lectures with original CodeFab labs & exams',
      'Credentials certify CodeFab platform assessments only',
      'AI Copilot & Gemini complexity reviews are advisory developer aids',
    ],
    sections: [
      {
        heading: '1. Educational Purpose & Credential Scope',
        paragraphs: [
          'CodeFab provides curated technical curricula, interactive coding sandboxes, automated test harnesses, and proctored competency certificates issued by CodeFab Academy.',
          'While several academy tracks reference publicly accessible university lecture series (such as Stanford CS229 or IIT Madras B.S. playlists) paired with our original study notes, Python starter code, quizzes, capstones, and proctored assessments, CodeFab certificates verify completion on our platform and do not constitute an official university degree or academic transcript.',
        ],
      },
      {
        heading: '2. AI-Generated Feedback & Code Execution',
        paragraphs: [
          'AI Copilot hints, generated problems, and Big-O complexity analyses are generated by automated models (Google Gemini or deterministic AST analyzers) and should be reviewed critically before use in production software systems.',
        ],
      },
      {
        heading: '3. No Employment Guarantee',
        paragraphs: [
          'Earning high leaderboard scores or verified SHA-256 certificates demonstrates technical proficiency on platform evaluations, but does not guarantee job placement, interviews, or third-party hiring outcomes.',
        ],
      },
    ],
  },
  grievance: {
    id: 'grievance',
    navLabel: 'Grievance Redressal',
    canonicalPath: '/grievance-redressal',
    title: 'Grievance Redressal Policy',
    subtitle:
      'Structured consumer escalation procedure in compliance with India Consumer Protection (E-Commerce) Rules, 2020 and RBI payment guidelines.',
    effectiveDate: 'December 7, 2026',
    icon: Scale,
    highlights: [
      'Acknowledgment of every complaint within 48 hours',
      'Target resolution within 15 business days (max 30 days)',
      'Dedicated Grievance Officer escalation channel',
    ],
    sections: [
      {
        heading: '1. Grievance Officer Details',
        paragraphs: [
          'In accordance with the Information Technology Act, 2000, the Consumer Protection (E-Commerce) Rules, 2020, and RBI Payment Aggregator guidelines, any user experiencing unresolved billing, refund, privacy, or service issues may escalate directly to our Grievance Officer:',
        ],
        bullets: [
          'Grievance Officer: Ranjeet Kumar (CodeFab)',
          `Escalation Email: ${SUPPORT_EMAIL} (Subject: "GRIEVANCE — [Order/Ticket ID]")`,
          'Location: Bengaluru, Karnataka, India',
          'Working Hours: Monday – Saturday, 10:00 AM – 7:00 PM IST',
        ],
      },
      {
        heading: '2. Resolution Timeline & Process',
        paragraphs: [
          'Every formal grievance receives a unique ticket reference and acknowledgment within 48 hours of receipt. Our compliance team investigates payment logs, Razorpay order records, or proctoring audit trails and provides a written resolution within 15 business days (and no later than 30 days in complex disputes).',
        ],
      },
    ],
  },
  contact: {
    id: 'contact',
    navLabel: 'Contact Us',
    canonicalPath: '/contact-us',
    title: 'Contact Us',
    subtitle:
      'Reach CodeFab for billing, Razorpay payment support, enterprise cohorts, certificate verification, or security inquiries.',
    effectiveDate: 'December 7, 2026',
    icon: Mail,
    highlights: [
      `Primary Support: ${SUPPORT_EMAIL}`,
      'Response SLA: within 24–48 business hours',
      'Operating Hours: Monday – Saturday, 10:00 AM – 7:00 PM IST',
    ],
    sections: [
      {
        heading: '1. Official Merchant & Support Details',
        paragraphs: [
          'Use the verified channels below to reach our engineering, billing, and compliance team regarding any question on CodeFab:',
        ],
        bullets: [
          `Legal / Merchant Entity: ${OPERATED_BY}`,
          `Official Website: ${SITE_ORIGIN}`,
          `Support & Billing Email: ${SUPPORT_EMAIL}`,
          'Support Hours: Monday to Saturday, 10:00 AM – 7:00 PM IST',
          'Location: Bengaluru, Karnataka, India',
        ],
      },
      {
        heading: '2. Billing, Refunds & Certificate Verification',
        paragraphs: [
          'For payment confirmations, GST invoice requests, subscription cancellations, or 7-day refund requests, include your registered account email and Razorpay Payment ID so we can resolve your ticket promptly.',
          'Recruiters and institutions can verify any certificate authenticity 24/7 at /verify/:credentialId without needing an account.',
        ],
      },
      {
        heading: '3. Security & Vulnerability Disclosure',
        paragraphs: [
          'Please do not disclose security vulnerabilities on public forums or GitHub issues. Report suspected security issues privately via our GitHub Security Advisories page or by emailing our security desk with reproduction details.',
        ],
      },
    ],
  },
};

const POLICY_NAV_ORDER: PolicyPageType[] = [
  'about',
  'privacy',
  'terms',
  'refunds',
  'shipping',
  'cookies',
  'disclaimer',
  'grievance',
  'contact',
];

export const LegalPolicyPage: React.FC<{ policy: PolicyPageType }> = ({ policy }) => {
  const doc = POLICY_DOCS[policy];
  const Icon = doc.icon;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [doc.title]);

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col">
      <SeoHead
        title={`${doc.title} — CodeFab`}
        description={doc.subtitle}
        canonicalPath={doc.canonicalPath}
      />
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Top Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#85858b] hover:text-[#ededed] transition-colors"
              >
                <ArrowLeft strokeWidth={1.5} className="w-4 h-4" />
                <span>Back to home</span>
              </Link>
              <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: doc.navLabel, path: doc.canonicalPath }]} />
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#85858b]">
              <Globe strokeWidth={1.5} className="w-3.5 h-3.5 text-[#4cc38a]" />
              <span>{SITE_ORIGIN}{doc.canonicalPath}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar Policy Switcher */}
            <aside className="lg:col-span-4 xl:col-span-3 space-y-4 lg:sticky lg:top-24">
              <div className="rounded-xl border border-white/[0.08] bg-[#19191b] p-4 space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#85858b] px-2 pb-1">
                  Legal &amp; Compliance
                </p>
                <nav className="space-y-1">
                  {POLICY_NAV_ORDER.map((key) => {
                    const item = POLICY_DOCS[key];
                    const ItemIcon = item.icon;
                    const active = key === policy;
                    return (
                      <Link
                        key={key}
                        to={item.canonicalPath}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors border ${
                          active
                            ? 'bg-[#222225] border-white/[0.12] text-[#ededed]'
                            : 'bg-transparent border-transparent text-[#a1a1a6] hover:bg-[#141415] hover:text-[#ededed]'
                        }`}
                      >
                        <ItemIcon
                          strokeWidth={1.5}
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#e5a00d]' : 'text-[#85858b]'
                          }`}
                        />
                        <span>{item.navLabel}</span>
                      </Link>
                    );
                  })}
                  <Link
                    to="/pricing"
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors border bg-transparent border-transparent text-[#a1a1a6] hover:bg-[#141415] hover:text-[#ededed]"
                  >
                    <Tag strokeWidth={1.5} className="w-4 h-4 shrink-0 text-[#85858b]" />
                    <span>Pricing &amp; Plans</span>
                  </Link>
                </nav>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#19191b] p-4 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-medium text-[#ededed]">
                  <Lock strokeWidth={1.5} className="w-3.5 h-3.5 text-[#4cc38a]" />
                  <span>Merchant Verification</span>
                </div>
                <p className="text-[#85858b] leading-relaxed">
                  Published for transparent customer access and payment gateway verification on{' '}
                  <span className="font-mono text-[#a1a1a6]">www.codefab.xyz</span>.
                </p>
              </div>
            </aside>

            {/* Policy Document Body */}
            <motion.article
              key={policy}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8 xl:col-span-9 rounded-2xl border border-white/[0.08] bg-[#19191b] p-6 sm:p-8 space-y-8"
            >
              <header className="space-y-4 border-b border-white/[0.08] pb-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#141415] border border-white/[0.08] text-xs font-mono text-[#e5a00d]">
                    <Icon strokeWidth={1.5} className="w-3.5 h-3.5" />
                    <span>{doc.navLabel}</span>
                  </span>
                  <span className="text-xs font-mono text-[#85858b]">
                    Effective: {doc.effectiveDate}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed]">
                  {doc.title}
                </h1>
                <p className="text-sm text-[#a1a1a6] leading-relaxed">{doc.subtitle}</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  {doc.highlights.map((hl) => (
                    <div
                      key={hl}
                      className="flex items-start gap-2 p-3 rounded-lg bg-[#141415] border border-white/[0.08] text-xs text-[#a1a1a6]"
                    >
                      <CheckCircle2
                        strokeWidth={1.5}
                        className="w-3.5 h-3.5 text-[#4cc38a] shrink-0 mt-0.5"
                      />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </header>

              <div className="space-y-7">
                {doc.sections.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h2 className="text-base sm:text-lg font-medium text-[#ededed]">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-sm text-[#a1a1a6] leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2 pl-1">
                        {section.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#a1a1a6] leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#e5a00d] shrink-0 mt-2" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
