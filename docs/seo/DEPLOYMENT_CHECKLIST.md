# CodeFab — SEO & Production Deployment Checklist

## 1. Automated Pre-Deploy Checks (Run Locally & in CI)
- [ ] `cd frontend && npm run lint` (`0` errors, `0` warnings)
- [ ] `cd frontend && npx tsc --noEmit` (`0` type errors)
- [ ] `cd frontend && npm run build` (runs Vite build + `scripts/prerender-seo.mjs`)
- [ ] `python scripts/seo_check.py` (verifies favicons, `robots.txt`, `sitemap.xml`, canonicals, unique titles/descriptions, JSON-LD, `noindex` on auth/404)
- [ ] `python -m pytest backend/tests/ -v` (all backend & SEO endpoint tests passing)

## 2. Vercel Environment & Deployment (`https://www.codefab.xyz`)
- [ ] Confirm `VITE_GSC_VERIFICATION`, `VITE_GA_MEASUREMENT_ID` (and optional `VITE_GTM_ID` / `VITE_GOOGLE_ADS_ID`) are set in Vercel Environment Variables if using Google Search Console HTML tag / GA4.
- [ ] Confirm `PUBLIC_APP_URL=https://www.codefab.xyz` and `JWT_SECRET_KEY` are set securely in Vercel Production.
- [ ] Deploy with `vercel --prod --yes`.
- [ ] Confirm `https://codefab.xyz/` returns `308` → `https://www.codefab.xyz/`.

## 3. Live Production Verification
- [ ] `https://www.codefab.xyz/robots.txt` returns `200 OK` with `Sitemap: https://www.codefab.xyz/sitemap.xml`
- [ ] `https://www.codefab.xyz/sitemap.xml` returns `200 OK` valid XML
- [ ] `https://www.codefab.xyz/llms.txt` and `/site.webmanifest` return `200 OK`
- [ ] `https://www.codefab.xyz/favicon.ico` and `/favicon-48x48.png` return `200 OK`
- [ ] `https://www.codefab.xyz/challenges`, `/code-editor`, `/assessment`, `/practice`, `/blog`, `/pricing` return unique `<title>`, `<link rel="canonical">`, and JSON-LD in raw `curl` HTML
- [ ] `https://www.codefab.xyz/about` redirects (`308`) to `/about-us`
- [ ] `https://www.codefab.xyz/login` and `/app/dashboard` return `X-Robots-Tag: noindex, nofollow`
- [ ] Security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) present on responses
- [ ] Validate live URLs in Google Rich Results Test & Lighthouse

## 4. Legal & Owner Sign-Off Reminders
- [ ] Review [LegalPolicyPage.tsx](../../frontend/src/pages/LegalPolicyPage.tsx) (`Privacy Policy`, `Terms`, `Refunds`, `Disclaimer`, `Grievance Redressal`) for jurisdiction & merchant accuracy before paid launch.
- [ ] Complete Google Search Console verification & Google Ads Advertiser Verification before activating paid campaigns.
