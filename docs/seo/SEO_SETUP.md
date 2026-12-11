# Google Search Console & Analytics Setup Guide (`www.codefab.xyz`)

> **Important:** Domain verification, sitemap submission, URL inspection, and GA4/GTM container creation require authenticated access to your Google account. Nothing in this repository fabricates verification tokens.

---

## 1. Google Search Console — Property Verification

### Option A: Domain Property Verification (Recommended — covers `codefab.xyz` and `www.codefab.xyz`)
1. Open [Google Search Console](https://search.google.com/search-console) and select **Add Property → Domain**.
2. Enter `codefab.xyz`.
3. Copy the TXT record provided by Google (`google-site-verification=...`).
4. Add the TXT record on Vercel DNS (since `codefab.xyz` uses Vercel nameservers `ns1.vercel-dns.com` / `ns2.vercel-dns.com`):
   ```powershell
   vercel dns add codefab.xyz "@" TXT "google-site-verification=YOUR_REAL_TOKEN"
   ```
5. Verify DNS propagation (`nslookup -type=TXT codefab.xyz 8.8.8.8`) and click **Verify** in Search Console.

### Option B: URL-Prefix Property (`https://www.codefab.xyz`) via HTML Meta Tag
1. Add URL-prefix property `https://www.codefab.xyz` in Google Search Console.
2. Copy only the `content` token from Google's HTML tag option.
3. Set `VITE_GSC_VERIFICATION` in Vercel Environment Variables (`Settings → Environment Variables`) for Production.
4. Redeploy (`vercel --prod`) so `prerender-seo.mjs` and `SeoHead.tsx` emit `<meta name="google-site-verification" content="..." />` in static HTML.
5. Click **Verify** in Search Console.

---

## 2. Sitemap Submission & Indexing Workflow

1. In Google Search Console → **Sitemaps**, submit:
   `https://www.codefab.xyz/sitemap.xml`
2. Confirm status reads **Success** and discovered URLs match all public routes.
3. Use **URL Inspection** on priority URLs and click **Request Indexing** (especially after initial launch):
   - `https://www.codefab.xyz/`
   - `https://www.codefab.xyz/challenges`
   - `https://www.codefab.xyz/code-editor`
   - `https://www.codefab.xyz/assessment`
   - `https://www.codefab.xyz/practice`
   - `https://www.codefab.xyz/interview-preparation`
   - `https://www.codefab.xyz/certificates`
   - `https://www.codefab.xyz/pricing`
   - `https://www.codefab.xyz/blog`
4. Monitor weekly:
   - **Indexing → Pages** (verify `/app/*`, `/login`, `/register` remain excluded and public routes are indexed)
   - **Core Web Vitals** (real-user CrUX LCP/INP/CLS once traffic accumulates)
   - **Security & Manual Actions** (verify clean status)

---

## 3. Google Analytics 4, Tag Manager & Conversion Setup

1. Create a GA4 property for `https://www.codefab.xyz` (and optionally GTM + Google Ads conversion ID).
2. Add the public IDs to Vercel Environment Variables:
   - `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
   - `VITE_GTM_ID=GTM-XXXXXXX` *(optional)*
   - `VITE_GOOGLE_ADS_ID=AW-XXXXXXXXX` *(optional)*
3. Redeploy (`vercel --prod`).
4. `frontend/src/utils/analytics.ts` tracks only real, PII-free events after consent:
   - `page_view`, `sign_up`, `login`, `challenge_started`, `challenge_completed`, `assessment_started`, `assessment_completed`, `certificate_viewed`, `subscription_started`, `purchase`.
5. In GA4 **Admin → Events**, mark `sign_up`, `assessment_completed`, and `purchase` as **Key Events** (conversions) and import them into Google Ads.
