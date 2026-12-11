# CodeFab — Technical SEO & Architecture Audit Report

**Target Domain:** `https://www.codefab.xyz` (`https://codefab.xyz` → `308` permanent redirect to `https://www.codefab.xyz`)  
**Brand Name:** CodeFab (Alternate: CodeFab AI)  
**Audit Date:** December 11, 2026

---

## 1. Inspected Technology Stack & Hosting Topology

- **Frontend Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (`frontend/`)
- **Routing:** React Router v7 (`BrowserRouter`, lazy-loaded route chunks in `frontend/src/App.tsx`)
- **Backend Framework:** FastAPI + SQLAlchemy (`backend/app/main.py`)
- **Database:** SQLite locally (`coding_task_factory.db`) / PostgreSQL (`DATABASE_URL` in production)
- **Hosting & Edge Routing:** Vercel (`vercel.json` + `api/index.py` serverless ASGI adapter)
- **Authentication:** Stateless HS256 JWT + PBKDF2-HMAC-SHA256 (100,000 rounds) protecting `/app/*` and `/onboarding`
- **Public Unauthenticated Routes (Pre-Audit):** `/`, `/pricing`, `/wiki`, `/verify/:credentialId`, `/share/course/:track`, legal policy pages, `/login`, `/register`, `/forgot-password`

---

## 2. Prioritized Audit Findings & Remediation Status

### Critical Issues
1. **SPA-Only Single HTML Response (`/(.*)` → `/index.html`)**
   - *Finding:* All public routes returned identical homepage `<title>`, `<meta name="description">`, and lacked route-specific canonical tags or JSON-LD in initial HTML.
   - *Remediation:* Implemented build-time HTML pre-rendering (`frontend/scripts/prerender-seo.mjs`) with `"cleanUrls": true` and `"trailingSlash": false` in `vercel.json`, generating dedicated HTML for every public route plus runtime synchronization via `SeoHead.tsx`.
2. **Missing `robots.txt` and `sitemap.xml`**
   - *Finding:* Search engines had no crawl directives or XML sitemap, leaving `/app/*`, `/login`, `/register` unblocked and public pages undiscovered.
   - *Remediation:* Added `frontend/public/robots.txt`, build-generated `sitemap.xml`, and FastAPI endpoints (`/api/sitemap.xml`, `/robots.txt`, `/api/seo/routes`).
3. **Private Product Surfaces Behind Login Only**
   - *Finding:* Core features (coding challenges, Monaco code editor, assessments, 9 academies, certificates) existed only inside `ProtectedRoute` (`/app/*`), invisible to Googlebot.
   - *Remediation:* Created dedicated, content-rich public showcase hubs: `/challenges`, `/code-editor`, `/assessment`, `/practice`, `/interview-preparation`, `/certificates`, `/features`, `/help`, `/security`, `/blog`, and `/blog/:slug`.

### High-Priority Issues
4. **Duplicate Canonical URLs on Legal/Info Routes**
   - *Finding:* Alias routes (`/about` vs `/about-us`, `/privacy` vs `/privacy-policy`, `/terms` vs `/terms-and-conditions`, `/contact` vs `/contact-us`, etc.) rendered identical content without canonical tags or permanent redirects.
   - *Remediation:* Added permanent redirects in `vercel.json` + client `<Navigate replace />` + self-referencing `<link rel="canonical">` tags on canonical URLs.
5. **Soft-404 Wildcard Redirect**
   - *Finding:* Unknown paths (`*`) redirected silently to `/`, masking 404 errors as soft-404s.
   - *Remediation:* Added `NotFoundPage.tsx` (`noindex, nofollow`) and `404.html`.
6. **Missing Structured Data (JSON-LD)**
   - *Finding:* No Schema.org JSON-LD existed for `Organization`, `WebSite`, `SoftwareApplication`, `BreadcrumbList`, `FAQPage`, `Course`, `BlogPosting`, or `OfferCatalog`.
   - *Remediation:* Built `frontend/src/seo/structuredData.ts` and pre-rendered JSON-LD into static HTML and dynamic `SeoHead.tsx`.
7. **Incomplete Raster Favicon Suite & Web App Manifest**
   - *Finding:* Only `favicon.svg` and `logo.svg` existed; missing `.ico`, `48x48`, `96x96`, `180x180`, `192x192`, `512x512`, and `site.webmanifest`.
   - *Remediation:* Generated full PNG/ICO favicon suite from the existing CodeFab `< / >` vector emblem and added `frontend/public/site.webmanifest`.

### Medium-Priority Issues
8. **Fabricated Sample Counts in `/api/platform-stats`**
   - *Finding:* `backend/app/main.py` returned hardcoded `"14,200+"` and `"182,500+"` strings in `/api/platform-stats` (unused on landing page).
   - *Remediation:* Replaced with real database query counts (`User.id`, accepted `Submission.id`) and factual platform metrics (`9` tracks, `401` lectures).
9. **Render-Blocking Fonts & Eager Third-Party Checkout Script**
   - *Finding:* `frontend/index.html` loaded `checkout.razorpay.com/v1/checkout.js` eagerly on every route even though `ensureRazorpayLoaded()` already loads it lazily on checkout click, and Google Fonts loaded synchronously.
   - *Remediation:* Removed eager Razorpay `<script>` from `index.html`, switched Google Fonts to non-blocking `media="print"` + `onload`, added `loading="lazy"` + dimensions on below-the-fold images, and split Vite vendor chunks (`vendor-react`, `vendor-motion`, `vendor-charts`, `vendor-icons`, `vendor-monaco`).
10. **Missing Security Headers & `X-Robots-Tag`**
    - *Finding:* `vercel.json` lacked `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Robots-Tag: noindex, nofollow` for `/app/*` and `/api/*`.
    - *Remediation:* Added full security and indexing header rules in `vercel.json`.

### Low-Priority Issues
11. **Placeholder Generic Social Links in Footer**
    - *Finding:* `Footer.tsx` linked to generic `https://twitter.com` and `https://linkedin.com` homepages rather than verified CodeFab profiles.
    - *Remediation:* Retained only verified links (GitHub repository) until official social handles are published.
12. **Missing Automated SEO CI Gate**
    - *Finding:* CI checked lint, build, and pytest, but did not validate `robots.txt`, `sitemap.xml`, canonicals, or JSON-LD.
    - *Remediation:* Added `scripts/seo_check.py` to `.github/workflows/ci.yml`.
