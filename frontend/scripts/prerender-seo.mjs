import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(__dirname, '..');
const distDir = path.join(frontendRoot, 'dist');
const publicDir = path.join(frontendRoot, 'public');
const blogPostsPath = path.join(frontendRoot, 'src', 'data', 'blogPosts.ts');

const CANONICAL_ORIGIN = (process.env.VITE_SITE_URL || 'https://www.codefab.xyz').replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

/**
 * Extract blog post metadata directly from src/data/blogPosts.ts so there is one source of truth.
 */
function loadBlogPostSummaries() {
  const src = fs.readFileSync(blogPostsPath, 'utf8');
  const posts = [];
  const blockRegex =
    /slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?description:\s*\n?\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?publishedAt:\s*'([^']+)'[\s\S]*?modifiedAt:\s*'([^']+)'/g;
  let match;
  while ((match = blockRegex.exec(src)) !== null) {
    posts.push({
      slug: match[1],
      title: match[2],
      description: match[3],
      category: match[4],
      publishedAt: match[5],
      modifiedAt: match[6],
    });
  }
  return posts;
}

const STATIC_ROUTES = [
  {
    path: '/',
    file: 'index.html',
    title: 'CodeFab — AI Coding Challenges & Developer Assessments',
    description:
      'Solve 368+ coding challenges in Python, JS, TypeScript & C++. Code in an AI editor, pass assessments & earn SHA-256 certificates free.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '1.0',
    changefreq: 'weekly',
    h1: 'Coding challenges, live execution, and verified credentials',
    summary:
      'Practice across 368+ tasks in Python 3, JavaScript, TypeScript, and C++20, test solutions in an isolated sandbox, and issue SHA-256 verified PDF certificates.',
    includeSoftwareApp: true,
    faqs: [
      {
        q: 'How does task generation work?',
        a: 'CodeFab uses Google Gemini (or offline deterministic AST templates when no key is set) to produce a problem statement, constraints, starter code, and unit test vectors.',
      },
      {
        q: 'Which programming languages are supported?',
        a: 'Python 3, JavaScript (Node.js), TypeScript, and C++ run natively inside the sandboxed execution engine.',
      },
      {
        q: 'How is code execution isolated?',
        a: 'Every submission runs in a temporary working directory inside an isolated subprocess with strict memory and timeout limits.',
      },
      {
        q: 'How do certificate verification and PDF exports work?',
        a: 'Earned certificates include a unique Credential ID, a SHA-256 verification digest, a public /verify/:credentialId page, a ReportLab landscape A4 PDF download, and PNG social card exports.',
      },
    ],
  },
  {
    path: '/challenges',
    file: 'challenges.html',
    title: 'Explore Coding Challenges (368+ Multi-Language Tasks) — CodeFab',
    description:
      'Solve 368+ algorithmic, data structure, systems design, and machine learning coding challenges in Python 3, JavaScript, TypeScript, and C++20.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'CollectionPage',
    priority: '0.9',
    changefreq: 'weekly',
    h1: 'Explore Multi-Language Coding Challenges',
    summary: '368+ structured coding tasks across 10 CS and ML domains with automated unit verification.',
    includeSoftwareApp: true,
  },
  {
    path: '/code-editor',
    file: 'code-editor.html',
    title: 'AI Code Editor & Multi-Language Execution Sandbox — CodeFab',
    description:
      'Write, run, and profile Python, JavaScript, TypeScript, and C++20 solutions inside the Monaco-powered CodeFab AI code editor with Big-O complexity review.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.9',
    changefreq: 'weekly',
    h1: 'AI Code Editor & Multi-Language Execution Engine',
    summary: 'Monaco-powered coding workbench with isolated execution and Gemini / AST Big-O complexity review.',
    includeSoftwareApp: true,
  },
  {
    path: '/assessment',
    file: 'assessment.html',
    title: 'Developer Assessment Platform & Timed Technical Tests — CodeFab',
    description:
      'Evaluate programming and technical skills with timed multi-problem coding assessments, isolated test execution, complexity audits, and proctored integrity.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.9',
    changefreq: 'weekly',
    h1: 'AI-Powered Developer Assessment Platform',
    summary: 'Timed technical evaluations with hidden boundary checks, client-side MediaPipe proctoring, and verifiable credentials.',
    includeSoftwareApp: true,
  },
  {
    path: '/practice',
    file: 'practice.html',
    title: 'Online Programming Practice & 9 Certified Academies — CodeFab',
    description:
      'Follow 401 structured video lectures, study notes, quizzes, and coding labs across Machine Learning, Stanford Deep Learning, Agentic AI, LLMs, and Java DSA.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'CollectionPage',
    priority: '0.85',
    changefreq: 'weekly',
    h1: 'Online Programming Practice & Structured Academies',
    summary: '9 structured LMS academies totaling 401 video lectures, study notes, quizzes, capstones, and proctored exams.',
  },
  {
    path: '/interview-preparation',
    file: 'interview-preparation.html',
    title: 'Coding Interview Preparation & DSA Practice — CodeFab',
    description:
      'Prepare for technical interviews with 368+ algorithmic tasks, 30-day Java & DSA curriculum, timed assessments, and Big-O complexity feedback.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.85',
    changefreq: 'weekly',
    h1: 'Technical Coding Interview Preparation',
    summary: 'Algorithmic invariants, 39-lecture Java & DSA placement sprint, timed screeners, and Big-O audits.',
  },
  {
    path: '/certificates',
    file: 'certificates.html',
    title: 'Verified Coding Certificates & SHA-256 PDF Registry — CodeFab',
    description:
      'Earn ReportLab landscape A4 PDF certificates with 15x15 QR matrices, cryptographic SHA-256 digests, public /verify links, and social share cards.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.85',
    changefreq: 'weekly',
    h1: 'Verifiable Engineering Certificates & PDF Registry',
    summary: 'Landscape A4 vector PDF credentials backed by SHA-256 verification digests and public /verify URLs.',
  },
  {
    path: '/features',
    file: 'features.html',
    title: 'Platform Features & Harbor 0.25 Architecture — CodeFab',
    description:
      'Explore CodeFab capabilities: 368+ coding tasks, AI challenge synthesizer, isolated 4-language runner, 9 LMS academies, PDF diplomas, and TaskForge Harbor 0.25.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.8',
    changefreq: 'monthly',
    h1: 'CodeFab Platform Features & Capabilities',
    summary: 'Full-stack coding challenge bench, LMS academies, and Harbor 0.25 benchmark validation pipeline.',
    includeSoftwareApp: true,
  },
  {
    path: '/pricing',
    file: 'pricing.html',
    title: 'Pricing & Plans (Free, Pro, Team, Enterprise) — CodeFab',
    description:
      'Compare CodeFab Free, Pro, Team, and Enterprise plans in INR and USD with instant Razorpay checkout, 7-day refund eligibility, and cohort screening tools.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.8',
    changefreq: 'monthly',
    h1: 'Plans built for solo developers, cohorts, and hiring teams',
    summary: 'Transparent Free, Pro, Team, and Enterprise plans in INR and USD via Razorpay.',
  },
  {
    path: '/blog',
    file: 'blog.html',
    title: 'Engineering Blog: Coding Interviews, AI Assessments & Python — CodeFab',
    description:
      'Original technical articles on coding interview preparation, Python practice, AI-powered developer assessments, automated evaluation, and developer portfolios.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'CollectionPage',
    priority: '0.85',
    changefreq: 'weekly',
    h1: 'Coding Interviews, AI Assessments & Systems Engineering',
    summary: 'Technical articles on coding interview prep, Python challenges, automated evaluation, and verified portfolios.',
  },
  {
    path: '/help',
    file: 'help.html',
    title: 'Help Center & Frequently Asked Questions — CodeFab',
    description:
      'Answers on CodeFab challenge runtimes, AI generation, Gemini API keys, camera proctoring privacy, Razorpay billing, and SHA-256 certificate verification.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'FAQPage',
    priority: '0.75',
    changefreq: 'monthly',
    h1: 'CodeFab Help Center & Frequently Asked Questions',
    summary: 'Answers on supported languages, proctoring privacy, Razorpay billing, and certificate verification.',
    faqs: [
      {
        q: 'Which programming languages are supported in CodeFab?',
        a: 'CodeFab supports Python 3, JavaScript (Node.js), TypeScript, and C++20 (with JsonCpp) inside isolated subprocess harnesses.',
      },
      {
        q: 'Does camera proctoring record or upload my webcam video?',
        a: 'No. MediaPipe computer vision checks run locally inside your browser tab. Raw webcam video and audio streams are never uploaded or stored on CodeFab servers.',
      },
    ],
  },
  {
    path: '/security',
    file: 'security.html',
    title: 'Security Architecture & Responsible Disclosure — CodeFab',
    description:
      'Learn how CodeFab secures accounts and code execution with PBKDF2-HMAC-SHA256 (100k rounds), HS256 JWTs, sandbox timeouts, and client-side MediaPipe privacy.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.7',
    changefreq: 'monthly',
    h1: 'Security Architecture & Data Protection',
    summary: 'Salted PBKDF2-HMAC-SHA256 auth, isolated subprocess sandboxes, masked API keys, and responsible disclosure.',
  },
  {
    path: '/wiki',
    file: 'wiki.html',
    title: 'Technical Documentation & Architecture Wiki — CodeFab',
    description:
      'System architecture diagrams, database ER schema, challenge bank synthesis, 9 LMS academies, and Harbor 0.25 TaskForge documentation for CodeFab.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.75',
    changefreq: 'weekly',
    h1: 'CodeFab Wiki',
    summary: 'Interactive architecture documentation covering React 19, FastAPI, 368+ challenges, PDFs, and TaskForge.',
  },
  {
    path: '/about-us',
    file: 'about-us.html',
    title: 'About CodeFab — Mission, Platform & Engineering Stack',
    description:
      'Learn about CodeFab, an integrated coding challenge workbench, 9-academy LMS, and verifiable developer assessment platform engineered in India.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'AboutPage',
    priority: '0.7',
    changefreq: 'monthly',
    h1: 'About CodeFab',
    summary: 'CodeFab (operated by Ranjeet Kumar) builds an AI-powered coding workbench and assessment platform.',
  },
  {
    path: '/contact-us',
    file: 'contact-us.html',
    title: 'Contact Support & Merchant Information — CodeFab',
    description:
      'Contact CodeFab support (support@codefab.xyz) for technical help, billing, Razorpay payment inquiries, enterprise cohorts, or credential verification.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'ContactPage',
    priority: '0.7',
    changefreq: 'monthly',
    h1: 'Contact Us',
    summary: 'Reach CodeFab support at support@codefab.xyz for billing, cohorts, verification, or security inquiries.',
  },
  {
    path: '/privacy-policy',
    file: 'privacy-policy.html',
    title: 'Privacy Policy — CodeFab',
    description:
      'How CodeFab collects, secures, and protects account, assessment, client-side MediaPipe proctoring, and Razorpay payment metadata.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.4',
    changefreq: 'yearly',
    h1: 'Privacy Policy',
    summary: 'PBKDF2 100k password hashing, Razorpay PCI-DSS payment handling, and local-only webcam proctoring.',
  },
  {
    path: '/terms-and-conditions',
    file: 'terms-and-conditions.html',
    title: 'Terms and Conditions — CodeFab',
    description:
      'Terms governing access to CodeFab coding sandboxes, LMS academies, timed assessments, billing, and verified certificates.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.4',
    changefreq: 'yearly',
    h1: 'Terms and Conditions',
    summary: 'Governing rules for accessing CodeFab coding sandboxes, academies, assessments, and certificates.',
  },
  {
    path: '/cancellations-and-refunds',
    file: 'cancellations-and-refunds.html',
    title: 'Cancellations and Refunds Policy — CodeFab',
    description:
      'Subscription cancellation rules, 7-day refund eligibility, and Razorpay settlement timelines on CodeFab.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.4',
    changefreq: 'yearly',
    h1: 'Cancellations and Refunds Policy',
    summary: 'Cancel anytime before renewal; 7-day refund eligibility for qualifying initial purchases.',
  },
  {
    path: '/shipping-policy',
    file: 'shipping-policy.html',
    title: 'Shipping and Delivery Policy — CodeFab',
    description:
      'Instant digital access for CodeFab workspaces, academies, and PDF credentials, plus graduate swag dispatch timelines.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.3',
    changefreq: 'yearly',
    h1: 'Shipping and Delivery Policy',
    summary: 'Instant digital provisioning plus dispatch timelines for optional graduate swag bundles.',
  },
  {
    path: '/cookie-policy',
    file: 'cookie-policy.html',
    title: 'Cookie & Browser Storage Policy — CodeFab',
    description:
      'Details on essential session tokens, consent-aware analytics, and privacy-enhanced video embeds on CodeFab.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.3',
    changefreq: 'yearly',
    h1: 'Cookie & Local Storage Policy',
    summary: 'Minimal browser storage for auth JWTs, UI preferences, and privacy-enhanced video embeds.',
  },
  {
    path: '/disclaimer',
    file: 'disclaimer.html',
    title: 'Platform & Academic Disclaimer — CodeFab',
    description:
      'Disclosures on educational scope, independent university curriculum alignment, AI code feedback, and credential verification on CodeFab.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.3',
    changefreq: 'yearly',
    h1: 'Platform & Academic Disclaimer',
    summary: 'CodeFab credentials verify platform assessments and are not university academic degrees.',
  },
  {
    path: '/grievance-redressal',
    file: 'grievance-redressal.html',
    title: 'Grievance Redressal Policy — CodeFab',
    description:
      'Consumer escalation process, Grievance Officer contact, and 48-hour acknowledgment timelines for CodeFab.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.3',
    changefreq: 'yearly',
    h1: 'Grievance Redressal Policy',
    summary: '48-hour complaint acknowledgment and dedicated Grievance Officer escalation.',
  },
  {
    path: '/register',
    file: 'register.html',
    title: 'Create Free Account — Start Coding on CodeFab',
    description:
      'Sign up free on CodeFab for 368+ coding challenges, Monaco AI code editor access, timed assessments, and SHA-256 PDF credentials.',
    robots: 'index, follow',
    ogType: 'website',
    pageType: 'WebPage',
    priority: '0.95',
    changefreq: 'weekly',
    h1: 'Create your CodeFab developer account',
    summary: 'Sign up free to access 368+ coding challenges, Monaco IDE execution, timed assessments, and SHA-256 PDF certificates.',
  },
  // Non-indexed auth & error templates
  {
    path: '/login',
    file: 'login.html',
    title: 'Sign In — CodeFab',
    description: 'Sign in to your CodeFab coding workbench, assessments, and verified credentials.',
    robots: 'noindex, nofollow',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Sign in to CodeFab',
    summary: 'Sign in to access your CodeFab developer workbench.',
  },
  {
    path: '/forgot-password',
    file: 'forgot-password.html',
    title: 'Reset Password — CodeFab',
    description: 'Request password recovery instructions for your CodeFab account.',
    robots: 'noindex, nofollow',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Reset password',
    summary: 'Recover access to your CodeFab account.',
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildJsonLdScripts(route) {
  if (!route.robots.startsWith('index')) return '';

  const rootUrl = `${CANONICAL_ORIGIN}/`;
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${CANONICAL_ORIGIN}/#organization`,
    name: 'CodeFab',
    alternateName: 'CodeFab AI',
    url: rootUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${CANONICAL_ORIGIN}/android-chrome-512x512.png`,
      width: 512,
      height: 512,
    },
    sameAs: [
      'https://github.com/Ranjeet7680/AI-Powered-Coding-Challenge-Developer-Assessment-Platform',
      rootUrl,
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@codefab.xyz',
        url: `${CANONICAL_ORIGIN}/contact-us`,
        availableLanguage: ['English'],
      },
    ],
  };

  const schemas = [orgSchema];

  // Google Site Name specification: place WebSite structured data strictly on the homepage
  if (route.path === '/') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${CANONICAL_ORIGIN}/#website`,
      name: 'CodeFab',
      alternateName: ['CodeFab AI', 'codefab.xyz'],
      url: rootUrl,
      publisher: { '@id': `${CANONICAL_ORIGIN}/#organization` },
      inLanguage: 'en',
    });
  }

  if (route.post) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: route.post.title,
      description: route.post.description,
      datePublished: route.post.publishedAt,
      dateModified: route.post.modifiedAt,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${CANONICAL_ORIGIN}${route.path}` },
      image: `${CANONICAL_ORIGIN}/og-card.png`,
      author: { '@type': 'Person', name: 'Ranjeet Kumar', jobTitle: 'Platform Architect, CodeFab' },
      publisher: {
        '@type': 'Organization',
        name: 'CodeFab',
        logo: { '@type': 'ImageObject', url: `${CANONICAL_ORIGIN}/android-chrome-512x512.png` },
      },
    });
  } else {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': route.pageType || 'WebPage',
      name: route.title,
      description: route.description,
      url: `${CANONICAL_ORIGIN}${route.path}`,
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${CANONICAL_ORIGIN}/#website`,
        name: 'CodeFab',
        url: rootUrl,
      },
    });
  }

  if (route.includeSoftwareApp) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'CodeFab',
      alternateName: 'CodeFab AI',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web, Linux, macOS, Windows',
      url: rootUrl,
      image: `${CANONICAL_ORIGIN}/og-card.png`,
      description: route.description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        url: `${CANONICAL_ORIGIN}/pricing`,
      },
    });
  }

  if (route.faqs && route.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return schemas
    .map((s) => `<script type="application/ld+json" data-codefab-seo-ld="true">${JSON.stringify(s)}</script>`)
    .join('\n    ');
}

function renderHtml(template, route) {
  const canonicalUrl = `${CANONICAL_ORIGIN}${route.path === '/404' ? '/' : route.path}`;
  const gscToken = (process.env.VITE_GSC_VERIFICATION || '').trim();
  const gscMeta = gscToken ? `<meta name="google-site-verification" content="${escapeHtml(gscToken)}" />\n    ` : '';
  const ldScripts = buildJsonLdScripts(route);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${escapeHtml(route.robots)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/>/,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(route.ogType || 'website')}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );

  const headInject = `${gscMeta}${ldScripts}`;
  if (headInject.trim()) {
    html = html.replace('</head>', `    ${headInject}\n  </head>`);
  }

  // Provide clean semantic HTML fallback inside #root for crawlers with structured sitelink candidates
  const navLinks = [
    ['/', 'Home'],
    ['/register', 'Create Free Account'],
    ['/challenges', 'Coding Challenges'],
    ['/code-editor', 'AI Code Editor'],
    ['/assessment', 'Developer Assessments'],
    ['/practice', 'Programming Practice'],
    ['/interview-preparation', 'Interview Prep'],
    ['/certificates', 'Certificates'],
    ['/pricing', 'Pricing & Plans'],
    ['/blog', 'Blog'],
    ['/help', 'Help Center'],
    ['/about-us', 'About CodeFab'],
    ['/contact-us', 'Contact Support'],
  ]
    .map(([href, label]) => `<a href="${href}">${label}</a>`)
    .join(' · ');

  const featuredDestinations =
    route.path === '/'
      ? `<section aria-label="Key CodeFab destinations"><h2>Explore CodeFab</h2><ul><li><a href="/register">Create Free Account</a> — Start building free with 368+ challenges and isolated code execution.</li><li><a href="/challenges">Coding Challenges</a> — Practice Python 3, JavaScript, TypeScript, and C++20 interview tasks.</li><li><a href="/code-editor">AI Code Editor</a> — Write, debug, and benchmark solutions with Big-O complexity audits.</li><li><a href="/assessment">Developer Assessments</a> — Timed multi-problem screeners with local MediaPipe proctoring.</li><li><a href="/certificates">Verified Certificates</a> — Earn SHA-256 verified landscape PDF diplomas with QR check links.</li><li><a href="/pricing">Pricing &amp; Plans</a> — Compare Free, Pro, Team, and Enterprise tiers in INR and USD.</li></ul></section>`
      : '';

  const fallbackHtml = `<div id="root"><header><span>CodeFab</span><nav aria-label="Primary links">${navLinks}</nav></header><main style="max-width:960px;margin:40px auto;padding:24px;font-family:system-ui,sans-serif;color:#ededed"><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(route.summary)}</p>${featuredDestinations}</main></div>`;
  html = html.replace('<div id="root"></div>', fallbackHtml);

  return html;
}

function buildSitemapXml(routes) {
  const courseTracks = ['ml', 'dl', 'ds', 'biz', 'agentic', 'llm', 'econ', 'r', 'javadsa'];
  const urls = [];

  for (const r of routes) {
    if (!r.robots.startsWith('index')) continue;
    urls.push(
      `  <url>\n    <loc>${CANONICAL_ORIGIN}${r.path}</loc>\n    <lastmod>${r.post?.modifiedAt || TODAY}</lastmod>\n    <changefreq>${r.changefreq || 'monthly'}</changefreq>\n    <priority>${r.priority || '0.6'}</priority>\n  </url>`
    );
  }

  for (const track of courseTracks) {
    urls.push(
      `  <url>\n    <loc>${CANONICAL_ORIGIN}/share/course/${track}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.65</priority>\n  </url>`
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built index.html at ${templatePath}`);
  }
  const baseTemplate = fs.readFileSync(templatePath, 'utf8');

  const blogPosts = loadBlogPostSummaries();
  const blogRoutes = blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    file: path.join('blog', `${post.slug}.html`),
    title: `${post.title} — CodeFab Blog`,
    description: post.description,
    robots: 'index, follow',
    ogType: 'article',
    priority: '0.75',
    changefreq: 'monthly',
    h1: post.title,
    summary: post.description,
    post,
  }));

  const allRoutes = [...STATIC_ROUTES, ...blogRoutes];

  for (const route of allRoutes) {
    const outPath = path.join(distDir, route.file);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, renderHtml(baseTemplate, route), 'utf8');
  }

  const sitemapXml = buildSitemapXml(allRoutes);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(
    `[prerender-seo] Generated ${allRoutes.length} route HTML files and sitemap.xml (${allRoutes.filter((r) => r.robots.startsWith('index')).length + 9} indexed URLs).`
  );
}

main();
