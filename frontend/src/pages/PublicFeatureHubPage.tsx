import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Cpu,
  FileCheck2,
  GitBranch,
  GraduationCap,
  HelpCircle,
  Layers,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { resolveRouteSeo } from '../seo/seoConfig';
import {
  buildCourseSchemas,
  buildFaqSchema,
  buildSoftwareApplicationSchema,
} from '../seo/structuredData';
import { SeoHead } from '../components/common/SeoHead';

export type PublicHubKey =
  | 'challenges'
  | 'code-editor'
  | 'assessment'
  | 'practice'
  | 'interview-preparation'
  | 'certificates'
  | 'features'
  | 'help'
  | 'security';

interface HubCard {
  title: string;
  meta?: string;
  description: string;
  to?: string;
  cta?: string;
}

interface HubSpec {
  path: string;
  eyebrow: string;
  h1: string;
  lead: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
  highlights: string[];
  sectionTitle: string;
  sectionSubtitle: string;
  cards: HubCard[];
  checklistTitle: string;
  checklistItems: string[];
  faqs?: Array<{ question: string; answer: string }>;
  includeCoursesSchema?: boolean;
  includeSoftwareSchema?: boolean;
  relatedLinks: Array<{ label: string; to: string }>;
}

const ACADEMY_COURSES_FOR_SCHEMA = [
  {
    name: 'Complete Machine Learning LMS (106 Lectures)',
    description: '7-module machine learning sequence covering regression, SVMs, XGBoost, CNNs, and transformers with quizzes and proctored exam.',
    path: '/practice',
  },
  {
    name: 'Stanford CS229 Deep Learning Track (21 Lectures)',
    description: 'Deep learning foundations covering GLMs, kernels, backpropagation, EM, and reinforcement learning.',
    path: '/practice',
  },
  {
    name: 'Agentic AI & MCP Engineering (23 Lectures)',
    description: 'Autonomous agent workflows with LangGraph, CrewAI, Agno RAG, and Model Context Protocol servers.',
    path: '/practice',
  },
  {
    name: 'Building LLMs from Scratch (43 Lectures)',
    description: 'BPE tokenization, causal multi-head attention, 124M GPT-2 pre-training, and Alpaca instruction tuning.',
    path: '/practice',
  },
  {
    name: 'Java & DSA in 30 Days (39 Lectures)',
    description: 'Interview placement track covering OOP, recursion, backtracking, trees, HashMap internals, tries, and graphs.',
    path: '/interview-preparation',
  },
];

const HUB_SPECS: Record<PublicHubKey, HubSpec> = {
  challenges: {
    path: '/challenges',
    eyebrow: '368+ Verified Coding Tasks',
    h1: 'Explore Multi-Language Coding Challenges',
    lead: 'Practice across 10 computer science and machine learning domains with isolated Python 3, JavaScript, TypeScript, and C++20 harnesses, public examples, and hidden boundary test vectors.',
    primaryCta: { label: 'Open Challenge Bank', to: '/app/challenges' },
    secondaryCta: { label: 'Create Free Account', to: '/register' },
    highlights: [
      '368+ tasks spanning 10 CS & ML domains',
      '4 native runtimes: Python 3, Node.js, TypeScript & C++20',
      'Automated public + hidden unit test verification',
    ],
    sectionTitle: '10 Structured Engineering Domains',
    sectionSubtitle: 'Every domain provides progressive difficulty tiers, starter code templates, and asymptotic complexity expectations.',
    cards: [
      { title: 'Arrays & Hashing', meta: '37 tasks', description: 'Two Sum, prefix products, subarray sum invariants, and hash-indexed lookups.' },
      { title: 'Strings & Parsing', meta: '36 tasks', description: 'Bracket matching, anagram grouping, tokenizers, and deterministic text parsers.' },
      { title: 'Two Pointers & Sliding Window', meta: '36 tasks', description: 'Variable-length window bounds, interval merging, and O(N) sequence scans.' },
      { title: 'Graphs, BFS & DFS', meta: '37 tasks', description: 'Shortest-path hops, topological sorting, cycle detection, and island traversals.' },
      { title: 'Dynamic Programming', meta: '36 tasks', description: 'Knapsack states, longest increasing subsequences, and memoized transitions.' },
      { title: 'Design & Machine Learning', meta: '74 tasks', description: 'LRU Cache, rate limiters, ring buffers, K-Means clustering, and softmax loss.' },
    ],
    checklistTitle: 'Built for repeatable problem-solving fluency',
    checklistItems: [
      'Filter problems by domain, difficulty, and solved status',
      'Switch seamlessly between Python 3, JavaScript, TypeScript, and C++20',
      'Synthesize custom problems on demand with Gemini or deterministic AST fallbacks',
      'Review time and space complexity after each test submission',
    ],
    includeSoftwareSchema: true,
    relatedLinks: [
      { label: 'AI Code Editor', to: '/code-editor' },
      { label: 'Interview Preparation', to: '/interview-preparation' },
      { label: 'Developer Assessment', to: '/assessment' },
      { label: 'Python Challenges Guide', to: '/blog/python-coding-challenges-for-beginners' },
    ],
  },
  'code-editor': {
    path: '/code-editor',
    eyebrow: 'Monaco IDE + Isolated Sandbox',
    h1: 'AI Code Editor & Multi-Language Execution Engine',
    lead: 'Write, execute, and profile solutions inside CodeFab’s Monaco workbench. Every run executes in an isolated temporary directory with strict timeout enforcement and inline Big-O complexity review.',
    primaryCta: { label: 'Launch Monaco IDE', to: '/app/workspace/c2-lru-cache' },
    secondaryCta: { label: 'Create Free Account', to: '/register' },
    highlights: [
      'Monaco Editor with multi-language starter harnesses',
      'Isolated Python 3, Node.js, TypeScript & C++20 (JsonCpp) runners',
      'AI Copilot & AST complexity audit feedback',
    ],
    sectionTitle: 'Execution & AI Review Pipeline',
    sectionSubtitle: 'Engineered for deterministic grading, low-latency feedback, and safe subprocess isolation.',
    cards: [
      { title: 'Python 3 Runtime', meta: 'Standard + Typing', description: 'Execute typed Python solutions against structured JSON test vectors with stdout/stderr capture.' },
      { title: 'JavaScript & TypeScript', meta: 'Node.js Strip Types', description: 'Run modern ES modules and TypeScript directly without manual build boilerplate.' },
      { title: 'C++20 with JsonCpp', meta: 'g++ / clang++', description: 'Compile and execute native C++20 harnesses with structured compiler error reporting.' },
      { title: 'AI Complexity Copilot', meta: 'Gemini + AST Fallback', description: 'Inspect Big-O time/space complexity, refactoring notes, and edge-case hints inline.' },
    ],
    checklistTitle: 'Workspace engineering safeguards',
    checklistItems: [
      'Ephemeral temporary working directories per execution run',
      'Strict wall-clock timeout and output truncation limits',
      'Optional user-provided Google Gemini API key (always masked in API responses)',
      'Per-language local draft persistence while iterating',
    ],
    includeSoftwareSchema: true,
    relatedLinks: [
      { label: 'Explore Coding Challenges', to: '/challenges' },
      { label: 'How Automated Evaluation Works', to: '/blog/understanding-automated-code-evaluation' },
      { label: 'Security Architecture', to: '/security' },
    ],
  },
  assessment: {
    path: '/assessment',
    eyebrow: 'Technical Screening & Proctored Exams',
    h1: 'AI-Powered Developer Assessment Platform',
    lead: 'Evaluate programming skills objectively with timed multi-problem coding assessments, automated unit verification, passing threshold controls, and optional client-side MediaPipe proctoring.',
    primaryCta: { label: 'Open Assessments Hub', to: '/app/assessments' },
    secondaryCta: { label: 'View Team Pricing', to: '/pricing' },
    highlights: [
      'Custom timed screeners built from 368+ verified challenges',
      'Deterministic pass/fail scoring & runtime telemetry',
      'SHA-256 verified completion certificates',
    ],
    sectionTitle: 'Assessment Capabilities for Teams & Cohorts',
    sectionSubtitle: 'Standardize technical evaluations across universities, bootcamps, and engineering hiring pipelines.',
    cards: [
      { title: 'Timed Multi-Task Screeners', meta: 'Configurable Duration', description: 'Combine algorithmic, systems design, and ML problems with explicit passing score thresholds.' },
      { title: 'Hidden Boundary Test Vectors', meta: 'Zero Leakage', description: 'Verify candidate solutions against edge cases hidden from the sample preview.' },
      { title: 'Client-Side MediaPipe Proctoring', meta: 'Privacy-First', description: 'Run presence and focus checks locally in the browser—raw webcam video is never uploaded.' },
      { title: 'Verifiable Scorecards & PDFs', meta: 'SHA-256 Digest', description: 'Issue tamper-evident ReportLab PDF credentials linked to public /verify pages.' },
    ],
    checklistTitle: 'Why teams choose CodeFab assessments',
    checklistItems: [
      'No local environment setup required for candidates',
      'Automated multi-language grading across Python, JS, TS, and C++20',
      'Transparent integrity metadata and proctoring audit logs',
      'Cohort analytics and leaderboards out of the box',
    ],
    includeSoftwareSchema: true,
    relatedLinks: [
      { label: 'Technical Assessment Best Practices', to: '/blog/best-practices-for-technical-assessments' },
      { label: 'Verified Certificates', to: '/certificates' },
      { label: 'Pricing & Plans', to: '/pricing' },
    ],
  },
  practice: {
    path: '/practice',
    eyebrow: '9 Certified Academies · 401 Lectures',
    h1: 'Online Programming Practice & Structured Academies',
    lead: 'Bridge computer science theory and hands-on code execution across 9 structured LMS academies covering Machine Learning, Stanford Deep Learning, Agentic AI, LLMs from Scratch, Data Science, R, Java DSA, and Business Analytics.',
    primaryCta: { label: 'Explore LMS Hub', to: '/app/lms' },
    secondaryCta: { label: 'Create Free Account', to: '/register' },
    highlights: [
      '401 in-platform video lectures with Markdown/LaTeX study notes',
      '401 comprehension quizzes + rubric-graded capstones',
      'Camera-proctored final exams & SHA-256 diplomas',
    ],
    sectionTitle: 'All 9 Certified Engineering Academies',
    sectionSubtitle: 'Every track combines curated video lectures, runnable starter code, comprehension quizzes, capstones, and a proctored final exam.',
    cards: [
      { title: 'Complete Machine Learning LMS', meta: '106 lectures · 7 modules', description: 'Regression, Naive Bayes, SVMs, XGBoost ensembles, CNNs, and reinforcement learning.' },
      { title: 'Stanford Deep Learning Track', meta: '21 lectures · 4 modules', description: 'CS229 optimization, GLMs, Mercer kernels, backpropagation, EM, and MDPs.' },
      { title: 'Agentic AI & MCP Engineering', meta: '23 lectures · 4 modules', description: 'Reflex and RL agents, LangGraph workflows, CrewAI, Agno RAG, and Model Context Protocol.' },
      { title: 'Building LLMs from Scratch', meta: '43 lectures · 6 modules', description: 'BPE tokenization, causal multi-head attention, 124M GPT-2 pre-training, and Alpaca SFT.' },
      { title: 'Python Data Science & R Programming', meta: '49 lectures combined', description: 'NumPy vectorization, Pandas ETL merges, Matplotlib, RStudio, dplyr, and MySQL.' },
      { title: 'Java & DSA + IITM Business & Economics', meta: '159 lectures across 3 tracks', description: '30-day Java DSA placement sprint alongside IIT Madras Business Fundamentals & Managerial Economics.' },
    ],
    checklistTitle: 'End-to-end classroom progression',
    checklistItems: [
      'Distraction-free privacy-enhanced In-LMS video theater',
      'Persistent cloud study notes and runnable starter code per lecture',
      'Interactive comprehension quiz bank after every lesson',
      'Proctored final exam minting a verifiable CodeFab Academy PDF diploma',
    ],
    includeCoursesSchema: true,
    relatedLinks: [
      { label: 'Explore Coding Challenges', to: '/challenges' },
      { label: 'Interview Preparation', to: '/interview-preparation' },
      { label: 'Verified Certificates', to: '/certificates' },
    ],
  },
  'interview-preparation': {
    path: '/interview-preparation',
    eyebrow: 'Algorithms, Systems & Placement Prep',
    h1: 'Technical Coding Interview Preparation',
    lead: 'Sharpen algorithmic intuition and problem-solving speed with 368+ structured challenges, the 39-lecture Java & DSA placement academy, timed mock screeners, and automated Big-O complexity reviews.',
    primaryCta: { label: 'Start Interview Prep', to: '/app/challenges' },
    secondaryCta: { label: 'Read Interview Playbook', to: '/blog/how-to-prepare-for-coding-interviews' },
    highlights: [
      'Pattern-organized DSA bank across 10 core CS domains',
      '39-lecture Java & DSA placement track with Trees, Tries & Graphs',
      'Timed assessment runner simulating real interview constraints',
    ],
    sectionTitle: 'Core Interview Preparation Pillars',
    sectionSubtitle: 'Move from passive reading to timed multi-language execution and verified mastery.',
    cards: [
      { title: 'Foundational Data Structures', meta: 'Arrays · Stacks · Trees', description: 'Practice HashMap internals, monotonic stacks, tries, heaps, and graph traversals.' },
      { title: 'Timed Mock Screeners', meta: '45–90 min sessions', description: 'Simulate high-signal interview pressure with countdown timers and passing thresholds.' },
      { title: 'Multi-Language Fluency', meta: 'PY · JS · TS · C++20', description: 'Solve the same algorithmic invariant in Python, TypeScript, or C++20.' },
      { title: 'Complexity & Edge-Case Audits', meta: 'Big-O Feedback', description: 'Verify optimal O(1) / O(N log N) solutions against hidden boundary vectors.' },
    ],
    checklistTitle: 'Recommended interview prep workflow',
    checklistItems: [
      'Start with Arrays, Strings, and Sliding Window invariants',
      'Progress to Graphs, Dynamic Programming, and System Design tasks like LRU Cache',
      'Take timed assessments weekly to calibrate pacing under pressure',
      'Export verified certificates and capstones for your engineering portfolio',
    ],
    relatedLinks: [
      { label: 'How to Prepare for Coding Interviews', to: '/blog/how-to-prepare-for-coding-interviews' },
      { label: 'Explore Coding Challenges', to: '/challenges' },
      { label: 'Developer Assessment', to: '/assessment' },
    ],
  },
  certificates: {
    path: '/certificates',
    eyebrow: 'Cryptographic SHA-256 Credentials',
    h1: 'Verifiable Engineering Certificates & PDF Registry',
    lead: 'Completed CodeFab assessments and proctored academy exams mint ReportLab landscape A4 vector PDF diplomas embedded with a QR code, SHA-256 verification digest, and public verification URL.',
    primaryCta: { label: 'View My Certificates', to: '/app/certificates' },
    secondaryCta: { label: 'Browse Academies', to: '/practice' },
    highlights: [
      'ReportLab landscape A4 vector PDF diplomas',
      'Deterministic 15x15 QR matrix & public /verify/:credentialId page',
      '1080x1080 & 1200x630 PNG social card exports',
    ],
    sectionTitle: 'Built for Recruiter & Institutional Trust',
    sectionSubtitle: 'Every credential carries cryptographic proof of completion without requiring recruiters to create an account.',
    cards: [
      { title: 'Public /verify Registry', meta: '24/7 Verification', description: 'Recruiters verify credential ID, recipient name, standing, verified skills, and SHA-256 digest in one click.' },
      { title: 'Vector A4 PDF Export', meta: 'ReportLab Engine', description: 'Download crisp, print-ready landscape certificates with issuer seal and embedded QR verification.' },
      { title: 'Social Share Studio', meta: '1080×1080 & 1200×630', description: 'Export PNG credential cards and pre-formatted posts for LinkedIn, Instagram, Facebook, and WhatsApp.' },
      { title: 'LinkedIn Add-to-Profile', meta: '1-Click Deep Link', description: 'Populate credential ID, issuing organization, and verification URL directly into LinkedIn.' },
    ],
    checklistTitle: 'Credential integrity disclosures',
    checklistItems: [
      'Certificates verify completion of CodeFab platform assessments and proctored academy exams',
      'Proctored academy credentials require passing comprehension quizzes, capstones, and camera-verified exams',
      'Public verification pages display only credential metadata (no private account information)',
    ],
    relatedLinks: [
      { label: 'Build a Developer Portfolio', to: '/blog/how-to-build-a-developer-portfolio' },
      { label: 'Security & Integrity', to: '/security' },
      { label: 'Platform Disclaimer', to: '/disclaimer' },
    ],
  },
  features: {
    path: '/features',
    eyebrow: 'Full-Stack Workbench Architecture',
    h1: 'CodeFab Platform Features & Capabilities',
    lead: 'A unified Graphite & Signal Amber workbench combining 368+ coding tasks, AI problem synthesis, an isolated 4-language runner, 9 LMS academies, timed assessments, PDF credentials, and the Harbor 0.25 TaskForge pipeline.',
    primaryCta: { label: 'Create Free Account', to: '/register' },
    secondaryCta: { label: 'Read Technical Wiki', to: '/wiki' },
    highlights: [
      '368+ multi-language challenges + AI challenge synthesizer',
      '9 Certified Academies (401 lectures) + 596-video theater',
      'TaskForge Harbor 0.25 SWE benchmark pipeline (10/10 mutation kill)',
    ],
    sectionTitle: 'Platform Capabilities at a Glance',
    sectionSubtitle: 'Explore each subsystem built for individual engineers, university cohorts, and technical hiring teams.',
    cards: [
      { title: '368+ Challenge Bank', to: '/challenges', cta: 'Explore challenges', description: '10 CS & ML domains with Python, JS, TS, and C++20 harnesses.' },
      { title: 'AI Code Editor & Copilot', to: '/code-editor', cta: 'Inspect editor', description: 'Monaco IDE with isolated execution and Big-O complexity audits.' },
      { title: 'Timed Assessments', to: '/assessment', cta: 'Explore assessments', description: 'Custom passing thresholds, hidden test vectors, and proctoring.' },
      { title: '9 Certified Academies', to: '/practice', cta: 'Explore academies', description: '401 video lectures, LaTeX study notes, quizzes, and capstones.' },
      { title: 'SHA-256 PDF Credentials', to: '/certificates', cta: 'Explore certificates', description: 'ReportLab vector PDFs, QR matrices, and social share studio.' },
      { title: 'Zero-Trust Security', to: '/security', cta: 'Security details', description: 'PBKDF2 100k auth, HS256 JWTs, and local MediaPipe vision privacy.' },
    ],
    checklistTitle: 'Track 1 TaskForge Harbor 0.25 Pipeline',
    checklistItems: [
      'Synthesizes SWE feature-development task packages anchored at pallets/click v8.1.8',
      'Validated with 0 Harbor linter errors/warnings, 0.0 baseline reward, and 1.0 oracle reward',
      'Verified with 10/10 mutation kill rate across synthesized test suites',
    ],
    includeSoftwareSchema: true,
    relatedLinks: [
      { label: 'Technical Wiki', to: '/wiki' },
      { label: 'Pricing & Plans', to: '/pricing' },
      { label: 'Engineering Blog', to: '/blog' },
    ],
  },
  help: {
    path: '/help',
    eyebrow: 'Support & Documentation',
    h1: 'CodeFab Help Center & Frequently Asked Questions',
    lead: 'Find clear answers about supported programming runtimes, AI task generation, Gemini API key privacy, camera proctoring, Razorpay billing, and SHA-256 certificate verification.',
    primaryCta: { label: 'Contact Support', to: '/contact-us' },
    secondaryCta: { label: 'Explore Wiki Docs', to: '/wiki' },
    highlights: [
      'Support desk: support@codefab.xyz (24–48 business hours)',
      'Instant digital provisioning on Free, Pro & Team plans',
      '24/7 public credential verification at /verify/:credentialId',
    ],
    sectionTitle: 'Help Topics',
    sectionSubtitle: 'Jump directly to technical documentation, policy guides, or troubleshooting resources.',
    cards: [
      { title: 'Execution Runtimes & Sandbox', to: '/code-editor', cta: 'Code editor docs', description: 'How Python 3, Node.js, TypeScript, and C++20 execute safely with timeouts.' },
      { title: 'Proctored Exams & Privacy', to: '/security', cta: 'Privacy & security', description: 'How client-side MediaPipe proctoring verifies exams without uploading raw webcam video.' },
      { title: 'Billing, Refunds & Razorpay', to: '/cancellations-and-refunds', cta: 'Refund policy', description: 'Cancel anytime before renewal or review 7-day refund eligibility.' },
      { title: 'Certificate Verification', to: '/certificates', cta: 'Verify credentials', description: 'How SHA-256 digests, QR codes, and ReportLab PDF exports work.' },
    ],
    checklistTitle: 'Before contacting support',
    checklistItems: [
      'Include your registered account email address (never send passwords or API keys)',
      'For billing or refund requests, include your Razorpay Payment ID or Order ID',
      'For certificate checks, share the Credential ID (e.g. CTF-ML-...)',
    ],
    faqs: [
      {
        question: 'Which programming languages are supported in CodeFab?',
        answer: 'CodeFab supports Python 3, JavaScript (Node.js), TypeScript, and C++20 (with JsonCpp) inside isolated subprocess harnesses.',
      },
      {
        question: 'How does AI task generation work without an API key?',
        answer: 'When a Google Gemini API key is configured in Settings, CodeFab generates custom tasks and complexity reviews via Gemini. When no key is configured, deterministic AST templates and static complexity analyzers keep practice working offline.',
      },
      {
        question: 'Does camera proctoring record or upload my webcam video?',
        answer: 'No. MediaPipe computer vision checks run locally inside your browser tab. Raw webcam video and audio streams are never uploaded or stored on CodeFab servers.',
      },
      {
        question: 'How can a recruiter verify my CodeFab certificate?',
        answer: 'Every earned certificate has a unique Credential ID, QR code, SHA-256 digest, and public /verify/:credentialId URL accessible without signing in.',
      },
      {
        question: 'How do subscriptions and refunds work?',
        answer: 'Paid Pro and Team plans are processed via Razorpay in INR or USD. You can cancel anytime before renewal, and eligible first-time purchases qualify for a 7-day refund under our Cancellations and Refunds Policy.',
      },
    ],
    relatedLinks: [
      { label: 'Contact Us', to: '/contact-us' },
      { label: 'About CodeFab', to: '/about-us' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
    ],
  },
  security: {
    path: '/security',
    eyebrow: 'Zero-Trust Security & Responsible Disclosure',
    h1: 'Security Architecture & Data Protection',
    lead: 'CodeFab implements defense-in-depth engineering aligned with NIST SP 800-63B and OWASP authentication guidance, isolated subprocess code execution, and privacy-first browser proctoring.',
    primaryCta: { label: 'View Security Wiki', to: '/wiki/security-credentials' },
    secondaryCta: { label: 'Contact Security Desk', to: '/contact-us' },
    highlights: [
      '100,000-round salted PBKDF2-HMAC-SHA256 password hashing',
      'Constant-time hmac.compare_digest checks & 15-min lockout shield',
      'Masked user API keys & isolated ephemeral execution sandboxes',
    ],
    sectionTitle: 'Core Security Controls',
    sectionSubtitle: 'Built into authentication, code execution, payment handling, and credential verification.',
    cards: [
      { title: 'Authentication & Passwords', meta: 'PBKDF2 + HS256 JWT', description: 'Per-user 16-byte random salts, 100k PBKDF2 iterations, strong password enforcement, and brute-force account lockouts.' },
      { title: 'Isolated Code Execution', meta: 'Ephemeral Subprocess', description: 'User code executes inside temporary directories with strict timeout bounds and zero persistence.' },
      { title: 'API Key & Payment Isolation', meta: 'Masked + Razorpay', description: 'Saved Gemini keys are always masked in API responses; card/UPI credentials never touch CodeFab servers.' },
      { title: 'Responsible Disclosure', meta: 'Private Reporting', description: 'Report suspected vulnerabilities privately via GitHub Security Advisories or support@codefab.xyz—never in public issues.' },
    ],
    checklistTitle: 'Responsible vulnerability reporting guidelines',
    checklistItems: [
      'Do not disclose potential vulnerabilities in public GitHub issues or forums',
      'Provide clear reproduction steps, affected endpoint/route, and impact summary',
      'Avoid automated stress testing, data exfiltration, or disrupting other accounts',
    ],
    relatedLinks: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms-and-conditions' },
      { label: 'Wiki Security Guide', to: '/wiki/security-credentials' },
    ],
  },
};

export const PublicFeatureHubPage: React.FC<{ hub: PublicHubKey }> = ({ hub }) => {
  const spec = HUB_SPECS[hub];
  const seoMeta = resolveRouteSeo(spec.path);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [hub]);

  const schemas = useMemo(() => {
    const out: Record<string, unknown>[] = [];
    if (spec.includeSoftwareSchema) {
      out.push(buildSoftwareApplicationSchema());
    }
    if (spec.includeCoursesSchema) {
      out.push(...buildCourseSchemas(ACADEMY_COURSES_FOR_SCHEMA));
    }
    if (spec.faqs && spec.faqs.length > 0) {
      out.push(buildFaqSchema(spec.faqs));
    }
    return out;
  }, [spec]);

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col">
      <SeoHead
        title={seoMeta.title}
        description={seoMeta.description}
        canonicalPath={seoMeta.canonicalPath}
        robots={seoMeta.robots}
        schemas={schemas}
      />
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Breadcrumbs + Hero */}
          <div className="space-y-6">
            {seoMeta.breadcrumbs && <Breadcrumbs items={seoMeta.breadcrumbs} />}

            <header className="rounded-2xl border border-white/[0.08] bg-[#19191b] p-6 sm:p-10 space-y-6">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#e5a00d]">{spec.eyebrow}</p>
                <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] leading-[1.1]">
                  {spec.h1}
                </h1>
                <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
                  {spec.lead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={spec.primaryCta.to}
                  className="inline-flex items-center gap-2 px-5 h-11 rounded-lg text-sm font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors"
                >
                  <span>{spec.primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
                <Link
                  to={spec.secondaryCta.to}
                  className="inline-flex items-center gap-2 px-5 h-11 rounded-lg text-sm font-medium text-[#ededed] bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] transition-colors"
                >
                  <span>{spec.secondaryCta.label}</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-3">
                {spec.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-xs text-[#a1a1a6] bg-[#141415] border border-white/[0.06] rounded-lg px-3.5 py-3"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </header>
          </div>

          {/* Core Cards */}
          <section className="space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#ededed]">
                {spec.sectionTitle}
              </h2>
              <p className="text-sm text-[#a1a1a6] leading-relaxed">{spec.sectionSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {spec.cards.map((card) => (
                <div
                  key={card.title}
                  className="p-6 rounded-xl bg-[#19191b] border border-white/[0.08] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#222225] border border-white/[0.08] text-[#e5a00d]">
                        {hub === 'challenges' && <Code2 className="w-4 h-4" strokeWidth={1.5} />}
                        {hub === 'code-editor' && <Terminal className="w-4 h-4" strokeWidth={1.5} />}
                        {hub === 'assessment' && <Cpu className="w-4 h-4" strokeWidth={1.5} />}
                        {hub === 'practice' && <GraduationCap className="w-4 h-4" strokeWidth={1.5} />}
                        {hub === 'interview-preparation' && <Layers className="w-4 h-4" strokeWidth={1.5} />}
                        {hub === 'certificates' && <Award className="w-4 h-4" strokeWidth={1.5} />}
                        {hub === 'features' && <GitBranch className="w-4 h-4" strokeWidth={1.5} />}
                        {hub === 'help' && <HelpCircle className="w-4 h-4" strokeWidth={1.5} />}
                        {hub === 'security' && <Lock className="w-4 h-4" strokeWidth={1.5} />}
                      </span>
                      {card.meta && (
                        <span className="text-xs font-mono text-[#e5a00d] tabular-nums">{card.meta}</span>
                      )}
                    </div>
                    <h3 className="text-base font-medium text-[#ededed] pt-1">{card.title}</h3>
                    <p className="text-sm text-[#85858b] leading-relaxed">{card.description}</p>
                  </div>

                  {card.to && card.cta && (
                    <Link
                      to={card.to}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#ededed] hover:text-[#e5a00d] transition-colors pt-2"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Checklist / Guarantees */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#0f0f10] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-xl sm:text-2xl font-medium text-[#ededed]">{spec.checklistTitle}</h2>
              <ul className="space-y-3">
                {spec.checklistItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#a1a1a6]">
                    <Check className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#19191b] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#e5a00d]">
                <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                <span>Related CodeFab Resources</span>
              </div>
              <ul className="space-y-2">
                {spec.relatedLinks.map((lnk) => (
                  <li key={lnk.to}>
                    <Link
                      to={lnk.to}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#141415] border border-white/[0.06] text-xs font-medium text-[#ededed] hover:border-white/[0.16] transition-colors"
                    >
                      <span>{lnk.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Optional FAQs */}
          {spec.faqs && spec.faqs.length > 0 && (
            <section className="space-y-5">
              <h2 className="text-2xl font-medium text-[#ededed]">Frequently asked questions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {spec.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="p-5 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-2"
                  >
                    <h3 className="text-sm font-medium text-[#ededed]">{faq.question}</h3>
                    <p className="text-xs text-[#a1a1a6] leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bottom CTA */}
          <section className="rounded-2xl border border-white/[0.1] bg-[#19191b] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4cc38a]">
                <FileCheck2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Ready in seconds · Free tier available</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium text-[#ededed]">
                Start coding and verifying skills on CodeFab
              </h2>
              <p className="text-xs sm:text-sm text-[#a1a1a6]">
                Create a free account to explore 368+ challenges, run Python/JS/TS/C++20 tests, and mint SHA-256 credentials.
              </p>
            </div>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-lg text-sm font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors shrink-0"
            >
              <span>Create free account</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};
