# CodeFab — Internal Linking & Canonical Architecture Report

## 1. Sitelink-Optimized Hierarchy

```text
https://www.codefab.xyz/ (Priority 1.0)
├── /challenges (Priority 0.9) ──► /code-editor, /interview-preparation, /app/challenges
├── /code-editor (Priority 0.9) ──► /challenges, /security, /app/workspace/c2-lru-cache
├── /assessment (Priority 0.9) ──► /certificates, /pricing, /app/assessments
├── /practice (Priority 0.85) ──► /challenges, /certificates, /app/lms
├── /interview-preparation (Priority 0.85) ──► /blog/how-to-prepare-for-coding-interviews, /challenges
├── /certificates (Priority 0.85) ──► /verify/:credentialId, /app/certificates
├── /features (Priority 0.8) ──► /wiki, /challenges, /assessment
├── /pricing (Priority 0.8) ──► /register, /contact-us, /cancellations-and-refunds
├── /blog (Priority 0.85) ──► 8 canonical /blog/:slug articles
├── /help (Priority 0.75) ──► /contact-us, /security, /wiki
├── /wiki (Priority 0.75) ──► /wiki/:section
├── /security (Priority 0.7) ──► /privacy-policy, /wiki/security-credentials
├── /about-us (Priority 0.7)
├── /contact-us (Priority 0.7)
└── Legal (/privacy-policy, /terms-and-conditions, /cancellations-and-refunds, /shipping-policy, /cookie-policy, /disclaimer, /grievance-redressal)
```

---

## 2. Canonical Redirect Map (`vercel.json` + React Router)

| Legacy / Alias Path | HTTP Redirect | Canonical Target |
| :--- | :--- | :--- |
| `https://codefab.xyz/*` | `308` (Vercel Domain) | `https://www.codefab.xyz/*` |
| `/about` | `308` | `/about-us` |
| `/contact` | `308` | `/contact-us` |
| `/privacy` | `308` | `/privacy-policy` |
| `/terms` | `308` | `/terms-and-conditions` |
| `/refund-policy` | `308` | `/cancellations-and-refunds` |
| `/shipping` | `308` | `/shipping-policy` |
| `/cookies` | `308` | `/cookie-policy` |
| `/grievance` | `308` | `/grievance-redressal` |
| `/*/` (trailing slash) | `308` (`trailingSlash: false`) | `/*` |

---

## 3. Non-Indexed & Disallowed Routes (`robots.txt` + `X-Robots-Tag` + `<meta name="robots">`)

- `/app/*` (authenticated user workbench)
- `/api/*` (JSON/API endpoints)
- `/login`, `/register`, `/forgot-password`, `/onboarding`
- Unknown 404 paths (`NotFoundPage.tsx` + `404.html`)
