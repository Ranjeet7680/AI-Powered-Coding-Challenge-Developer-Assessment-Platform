import { BLOG_POSTS } from '../data/blogPosts';

export const SITE_CONFIG = {
  brandName: 'CodeFab',
  alternateName: 'CodeFab AI',
  canonicalOrigin: 'https://www.codefab.xyz',
  apexDomain: 'codefab.xyz',
  supportEmail: 'support@codefab.xyz',
  logoUrl: 'https://www.codefab.xyz/logo.svg',
  ogImageUrl: 'https://www.codefab.xyz/og-card.svg',
  githubUrl: 'https://github.com/Ranjeet7680/AI-Powered-Coding-Challenge-Developer-Assessment-Platform',
  locale: 'en_IN',
  language: 'en',
  themeColor: '#141415',
} as const;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  canonicalPath: string;
  robots: 'index, follow' | 'noindex, nofollow' | 'noindex, follow';
  ogType?: 'website' | 'article';
  keywords?: string[];
  breadcrumbs?: BreadcrumbItem[];
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage';
}

export const PUBLIC_SEO_ROUTES: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'CodeFab — AI Coding Challenges & Developer Assessment Platform',
    description:
      'Practice programming across 368+ multi-language coding challenges, use the AI code editor, complete developer assessments, and earn SHA-256 verified PDF certificates.',
    canonicalPath: '/',
    robots: 'index, follow',
    ogType: 'website',
    keywords: [
      'CodeFab',
      'CodeFab AI',
      'AI coding platform',
      'coding challenges',
      'developer assessment platform',
      'coding interview preparation',
    ],
    pageType: 'WebPage',
  },
  '/challenges': {
    path: '/challenges',
    title: 'Explore Coding Challenges (368+ Multi-Language Tasks) — CodeFab',
    description:
      'Solve 368+ algorithmic, data structure, systems design, and machine learning coding challenges in Python 3, JavaScript, TypeScript, and C++20.',
    canonicalPath: '/challenges',
    robots: 'index, follow',
    keywords: ['AI coding challenges', 'Python coding challenges', 'DSA practice', 'CodeFab'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Coding Challenges', path: '/challenges' },
    ],
    pageType: 'CollectionPage',
  },
  '/code-editor': {
    path: '/code-editor',
    title: 'AI Code Editor & Multi-Language Execution Sandbox — CodeFab',
    description:
      'Write, run, and profile Python, JavaScript, TypeScript, and C++20 solutions inside the Monaco-powered CodeFab AI code editor with Big-O complexity review.',
    canonicalPath: '/code-editor',
    robots: 'index, follow',
    keywords: ['AI code editor', 'online code compiler', 'Monaco IDE', 'complexity review'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI Code Editor', path: '/code-editor' },
    ],
    pageType: 'WebPage',
  },
  '/assessment': {
    path: '/assessment',
    title: 'Developer Assessment Platform & Timed Technical Tests — CodeFab',
    description:
      'Evaluate programming and technical skills with timed multi-problem coding assessments, isolated test execution, complexity audits, and proctored integrity.',
    canonicalPath: '/assessment',
    robots: 'index, follow',
    keywords: [
      'developer assessment platform',
      'coding assessment software',
      'automated coding assessment',
      'technical screening',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Developer Assessment', path: '/assessment' },
    ],
    pageType: 'WebPage',
  },
  '/practice': {
    path: '/practice',
    title: 'Online Programming Practice & 9 Certified Academies — CodeFab',
    description:
      'Follow 401 structured video lectures, study notes, quizzes, and coding labs across Machine Learning, Stanford Deep Learning, Agentic AI, LLMs, and Java DSA.',
    canonicalPath: '/practice',
    robots: 'index, follow',
    keywords: ['programming practice', 'machine learning course', 'AI academies', 'CodeFab'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Programming Practice', path: '/practice' },
    ],
    pageType: 'CollectionPage',
  },
  '/interview-preparation': {
    path: '/interview-preparation',
    title: 'Coding Interview Preparation & DSA Practice — CodeFab',
    description:
      'Prepare for technical interviews with 368+ algorithmic tasks, 30-day Java & DSA curriculum, timed assessments, and Big-O complexity feedback.',
    canonicalPath: '/interview-preparation',
    robots: 'index, follow',
    keywords: [
      'coding interview preparation',
      'technical interview practice platform',
      'DSA interview prep',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Interview Preparation', path: '/interview-preparation' },
    ],
    pageType: 'WebPage',
  },
  '/certificates': {
    path: '/certificates',
    title: 'Verified Coding Certificates & SHA-256 PDF Registry — CodeFab',
    description:
      'Earn ReportLab landscape A4 PDF certificates with 15x15 QR matrices, cryptographic SHA-256 digests, public /verify links, and social share cards.',
    canonicalPath: '/certificates',
    robots: 'index, follow',
    keywords: ['verified coding certificates', 'SHA-256 PDF credentials', 'CodeFab Academy'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Verified Certificates', path: '/certificates' },
    ],
    pageType: 'WebPage',
  },
  '/features': {
    path: '/features',
    title: 'Platform Features & Harbor 0.25 Architecture — CodeFab',
    description:
      'Explore CodeFab capabilities: 368+ coding tasks, AI challenge synthesizer, isolated 4-language runner, 9 LMS academies, PDF diplomas, and TaskForge Harbor 0.25.',
    canonicalPath: '/features',
    robots: 'index, follow',
    keywords: ['CodeFab features', 'AI coding platform', 'Harbor 0.25', 'TaskForge'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
    ],
    pageType: 'WebPage',
  },
  '/pricing': {
    path: '/pricing',
    title: 'Pricing & Plans (Free, Pro, Team, Enterprise) — CodeFab',
    description:
      'Compare CodeFab Free, Pro, Team, and Enterprise plans in INR and USD with instant Razorpay checkout, 7-day refund eligibility, and cohort screening tools.',
    canonicalPath: '/pricing',
    robots: 'index, follow',
    keywords: ['CodeFab pricing', 'coding platform plans', 'developer assessment pricing'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing & Plans', path: '/pricing' },
    ],
    pageType: 'WebPage',
  },
  '/blog': {
    path: '/blog',
    title: 'Engineering Blog: Coding Interviews, AI Assessments & Python — CodeFab',
    description:
      'Original technical articles on coding interview preparation, Python practice, AI-powered developer assessments, automated evaluation, and developer portfolios.',
    canonicalPath: '/blog',
    robots: 'index, follow',
    keywords: ['CodeFab blog', 'coding interview guides', 'AI developer assessment articles'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ],
    pageType: 'CollectionPage',
  },
  '/help': {
    path: '/help',
    title: 'Help Center & Frequently Asked Questions — CodeFab',
    description:
      'Answers on CodeFab challenge runtimes, AI generation, Gemini API keys, camera proctoring privacy, Razorpay billing, and SHA-256 certificate verification.',
    canonicalPath: '/help',
    robots: 'index, follow',
    keywords: ['CodeFab help', 'FAQ', 'certificate verification help', 'proctoring help'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Help Center', path: '/help' },
    ],
    pageType: 'FAQPage',
  },
  '/security': {
    path: '/security',
    title: 'Security Architecture & Responsible Disclosure — CodeFab',
    description:
      'Learn how CodeFab secures accounts and code execution with PBKDF2-HMAC-SHA256 (100k rounds), HS256 JWTs, sandbox timeouts, and client-side MediaPipe privacy.',
    canonicalPath: '/security',
    robots: 'index, follow',
    keywords: ['CodeFab security', 'responsible disclosure', 'sandbox isolation', 'MediaPipe privacy'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Security', path: '/security' },
    ],
    pageType: 'WebPage',
  },
  '/wiki': {
    path: '/wiki',
    title: 'Technical Documentation & Architecture Wiki — CodeFab',
    description:
      'System architecture diagrams, database ER schema, challenge bank synthesis, 9 LMS academies, and Harbor 0.25 TaskForge documentation for CodeFab.',
    canonicalPath: '/wiki',
    robots: 'index, follow',
    keywords: ['CodeFab wiki', 'system architecture', 'FastAPI React docs'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Wiki', path: '/wiki' },
    ],
    pageType: 'WebPage',
  },
  '/about-us': {
    path: '/about-us',
    title: 'About CodeFab — Mission, Platform & Engineering Stack',
    description:
      'Learn about CodeFab, an integrated coding challenge workbench, 9-academy LMS, and verifiable developer assessment platform engineered in India.',
    canonicalPath: '/about-us',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About CodeFab', path: '/about-us' },
    ],
    pageType: 'AboutPage',
  },
  '/contact-us': {
    path: '/contact-us',
    title: 'Contact Support & Merchant Information — CodeFab',
    description:
      'Contact CodeFab support (support@codefab.xyz) for technical help, billing, Razorpay payment inquiries, enterprise cohorts, or credential verification.',
    canonicalPath: '/contact-us',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact-us' },
    ],
    pageType: 'ContactPage',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy — CodeFab',
    description:
      'How CodeFab collects, secures, and protects account, assessment, client-side MediaPipe proctoring, and Razorpay payment metadata.',
    canonicalPath: '/privacy-policy',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
    pageType: 'WebPage',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions — CodeFab',
    description:
      'Terms governing access to CodeFab coding sandboxes, LMS academies, timed assessments, billing, and verified certificates.',
    canonicalPath: '/terms-and-conditions',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
    pageType: 'WebPage',
  },
  '/cancellations-and-refunds': {
    path: '/cancellations-and-refunds',
    title: 'Cancellations and Refunds Policy — CodeFab',
    description:
      'Subscription cancellation rules, 7-day refund eligibility, and Razorpay settlement timelines on CodeFab.',
    canonicalPath: '/cancellations-and-refunds',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Cancellations & Refunds', path: '/cancellations-and-refunds' },
    ],
    pageType: 'WebPage',
  },
  '/shipping-policy': {
    path: '/shipping-policy',
    title: 'Shipping and Delivery Policy — CodeFab',
    description:
      'Instant digital access for CodeFab workspaces, academies, and PDF credentials, plus graduate swag dispatch timelines.',
    canonicalPath: '/shipping-policy',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Shipping Policy', path: '/shipping-policy' },
    ],
    pageType: 'WebPage',
  },
  '/cookie-policy': {
    path: '/cookie-policy',
    title: 'Cookie & Browser Storage Policy — CodeFab',
    description:
      'Details on essential session tokens, consent-aware analytics, and privacy-enhanced video embeds on CodeFab.',
    canonicalPath: '/cookie-policy',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Cookie Policy', path: '/cookie-policy' },
    ],
    pageType: 'WebPage',
  },
  '/disclaimer': {
    path: '/disclaimer',
    title: 'Platform & Academic Disclaimer — CodeFab',
    description:
      'Disclosures on educational scope, independent university curriculum alignment, AI code feedback, and credential verification on CodeFab.',
    canonicalPath: '/disclaimer',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
    pageType: 'WebPage',
  },
  '/grievance-redressal': {
    path: '/grievance-redressal',
    title: 'Grievance Redressal Policy — CodeFab',
    description:
      'Consumer escalation process, Grievance Officer contact, and 48-hour acknowledgment timelines for CodeFab.',
    canonicalPath: '/grievance-redressal',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Grievance Redressal', path: '/grievance-redressal' },
    ],
    pageType: 'WebPage',
  },
  '/login': {
    path: '/login',
    title: 'Sign In — CodeFab',
    description: 'Sign in to your CodeFab coding workbench, assessments, and verified credentials.',
    canonicalPath: '/login',
    robots: 'noindex, nofollow',
  },
  '/register': {
    path: '/register',
    title: 'Create Free Account — CodeFab',
    description:
      'Create a free CodeFab account to access 368+ coding challenges, Monaco IDE execution, and verified PDF credentials.',
    canonicalPath: '/register',
    robots: 'noindex, nofollow',
  },
  '/forgot-password': {
    path: '/forgot-password',
    title: 'Reset Password — CodeFab',
    description: 'Request password recovery instructions for your CodeFab account.',
    canonicalPath: '/forgot-password',
    robots: 'noindex, nofollow',
  },
};

export function resolveRouteSeo(pathname: string): RouteSeoMeta {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean in PUBLIC_SEO_ROUTES) {
    return PUBLIC_SEO_ROUTES[clean];
  }
  if (clean.startsWith('/blog/')) {
    const slug = clean.replace('/blog/', '');
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    if (post) {
      return {
        path: clean,
        title: `${post.title} — CodeFab Blog`,
        description: post.description,
        canonicalPath: `/blog/${post.slug}`,
        robots: 'index, follow',
        ogType: 'article',
        keywords: post.keywords,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ],
      };
    }
  }
  if (clean.startsWith('/wiki/')) {
    return {
      ...PUBLIC_SEO_ROUTES['/wiki'],
      path: clean,
      canonicalPath: clean,
    };
  }
  if (clean.startsWith('/verify/')) {
    const credId = clean.replace('/verify/', '');
    return {
      path: clean,
      title: `Verify Credential ${credId} — CodeFab`,
      description: `Public SHA-256 verification record for CodeFab credential ${credId}.`,
      canonicalPath: clean,
      robots: 'index, follow',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Certificates', path: '/certificates' },
        { name: credId, path: clean },
      ],
    };
  }
  if (clean.startsWith('/app/') || clean === '/app' || clean === '/onboarding') {
    return {
      path: clean,
      title: 'Workspace — CodeFab',
      description: 'Authenticated CodeFab developer workbench.',
      canonicalPath: clean,
      robots: 'noindex, nofollow',
    };
  }
  return {
    path: clean,
    title: 'Page Not Found — CodeFab',
    description: 'The requested page could not be found on CodeFab.',
    canonicalPath: clean,
    robots: 'noindex, nofollow',
  };
}
