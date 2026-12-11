# CodeFab — 30-Day SEO & Authority Growth Roadmap

> This roadmap is an operational execution schedule, not a guarantee of specific Google ranking positions within 30 days.

---

## Days 1–5: Technical Foundation & Indexing Readiness *(Implemented in Codebase)*
- Audit stack, routing, canonicals, favicons, and performance bottlenecks (`SEO_AUDIT_REPORT.md`).
- Deploy favicon suite (`.ico`, `.svg`, `48x48`, `96x96`, `180x180`, `192x192`, `512x512`), `site.webmanifest`, `robots.txt`, `llms.txt`, and dynamic `sitemap.xml`.
- Ship per-route pre-rendered HTML (`prerender-seo.mjs`), `SeoHead.tsx`, and JSON-LD structured data.
- Publish crawlable public sitelink hubs (`/challenges`, `/code-editor`, `/assessment`, `/practice`, `/interview-preparation`, `/certificates`, `/features`, `/help`, `/security`, `/blog`).

## Days 6–10: Search Console, Analytics & Core Web Vitals Monitoring
- Verify `codefab.xyz` Domain Property in Google Search Console (`SEO_SETUP.md`).
- Submit `https://www.codefab.xyz/sitemap.xml` and request indexing on top 10 priority public URLs.
- Configure `VITE_GA_MEASUREMENT_ID` (and optional `VITE_GTM_ID` / `VITE_GOOGLE_ADS_ID`) in Vercel and verify consent-aware events in GA4 DebugView.
- Run Lighthouse audits against live `https://www.codefab.xyz/` pages and track LCP, INP, and CLS.

## Days 11–15: Editorial Depth & Competitor Differentiation
- Share and cross-link the 8 initial engineering guides on `/blog` across related product pages (`/challenges`, `/assessment`, `/interview-preparation`).
- Add 2–4 deeper domain tutorials (e.g., C++20 JsonCpp sandbox guide, Stanford CS229 study guide, Agentic AI MCP server walkthrough) only after technical review.
- Validate structured data on live URLs with Google Rich Results Test and Schema Markup Validator.

## Days 16–20: Ethical Off-Page Authority & Optional Search Ads Launch
- Publish genuine launch posts & engineering deep dives linking to `https://www.codefab.xyz` on:
  - **GitHub** (repo README, Wiki, releases, topics — already updated)
  - **DEV Community & Hashnode** (republishing technical tutorials with `canonical_url` pointing back to `https://www.codefab.xyz/blog/...`!)
  - **Product Hunt & Hacker News (Show HN)** with real live demo & open-source TaskForge Harbor 0.25 benchmark results
  - **LinkedIn & Hackathon / University Developer Communities**
- Complete Google Ads Advertiser Verification and launch `CodeFab Search Growth` (INR 100–300/day) only with explicit owner approval.

## Days 21–25: Search Console & Search Term Refinement
- Inspect Google Search Console **Coverage / Page Indexing** report to confirm all public pages are indexed and `/app/*`, `/login`, `/register` remain excluded.
- Audit **Search Performance** (impressions, CTR, average position) and refine low-CTR `<title>` / `<meta description>` copy on public pages.
- Review Google Ads Search Terms report (if campaign is active) and expand negative keywords.

## Days 26–30: Measurement, Conversion & Next-Quarter Planning
- Compare sign-up conversion rates across organic search, blog articles, and product hubs.
- Review real-user CrUX / Core Web Vitals metrics once Search Console populates field data.
- Plan Month 2 content clusters (e.g., interactive public problem previews or language-specific practice guides).
