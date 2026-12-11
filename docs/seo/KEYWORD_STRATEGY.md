# CodeFab — Keyword Research & Page Mapping Strategy

**Primary Markets:** India & Global (English)  
**Domain:** `https://www.codefab.xyz`  
**Note:** No external paid keyword volume API was connected during this implementation; search volume/difficulty figures are intentionally omitted rather than invented. Prioritization below is based on search intent, commercial alignment, and CodeFab's actual implemented features.

---

## 1. Keyword Clusters by Search Intent

| Cluster | Representative Keywords | Intent | Priority |
| :--- | :--- | :--- | :--- |
| **Branded** | `CodeFab`, `CodeFab AI`, `codefab.xyz`, `CodeFab coding platform`, `CodeFab developer assessment` | Navigational | P0 |
| **Coding Challenges** | `AI coding challenges`, `AI-powered coding challenge platform`, `coding practice platform for beginners`, `Python coding challenges for beginners` | Commercial / Informational | P1 |
| **Code Editor & Sandbox** | `AI code editor`, `online Python TypeScript C++ code editor`, `automated code evaluation` | Commercial / Product | P1 |
| **Developer Assessment** | `developer assessment platform`, `coding assessment software`, `automated coding assessment`, `online developer evaluation`, `technical assessment platform`, `AI developer skills assessment software` | High Commercial | P1 |
| **Interview Preparation** | `coding interview preparation`, `technical interview practice platform`, `Java DSA interview preparation` | Commercial / Informational | P1 |
| **Credentials & Learning** | `verified coding certificates`, `machine learning coding LMS`, `AI coding platform` | Commercial / Trust | P2 |

---

## 2. Keyword-to-Page Mapping Matrix

| Target URL | Primary Keyword Target | Secondary Keywords | Funnel Stage |
| :--- | :--- | :--- | :--- |
| `/` | `CodeFab`, `CodeFab AI` | `AI coding platform`, `developer assessment platform` | Brand / Awareness |
| `/challenges` | `AI coding challenges` | `AI-powered coding challenge platform`, `multi-language coding challenges` | Discovery |
| `/code-editor` | `AI code editor` | `automated code evaluation`, `Python TypeScript C++ sandbox` | Evaluation |
| `/assessment` | `developer assessment platform` | `coding assessment software`, `automated coding assessment`, `online developer evaluation` | High Commercial |
| `/practice` | `online programming practice` | `coding practice platform for beginners`, `machine learning LMS` | Acquisition |
| `/interview-preparation` | `coding interview preparation` | `technical interview practice platform`, `DSA interview practice` | Consideration |
| `/certificates` | `verified coding certificates` | `SHA-256 PDF coding credential`, `verifiable developer portfolio` | Trust / Retention |
| `/features` | `AI coding platform features` | `Harbor 0.25 benchmark`, `isolated code runner` | Evaluation |
| `/pricing` | `CodeFab pricing` | `developer assessment pricing`, `coding platform plans` | Conversion |
| `/blog/how-to-prepare-for-coding-interviews` | `how to prepare for coding interviews` | `coding interview patterns`, `Big-O complexity` | Top-of-Funnel |
| `/blog/python-coding-challenges-for-beginners` | `Python coding challenges for beginners` | `Python coding assessment platform` | Top-of-Funnel |
| `/blog/how-ai-is-transforming-developer-assessments` | `AI developer skills assessment` | `automated coding assessment`, `proctoring privacy` | Mid-Funnel |
| `/blog/understanding-automated-code-evaluation` | `automated code evaluation` | `sandboxed code runner`, `multi-language test harness` | Technical Authority |
| `/blog/best-practices-for-technical-assessments` | `best practices for technical assessments` | `technical screening design` | Commercial Support |
| `/blog/how-to-build-a-developer-portfolio` | `how to build a developer portfolio` | `verified engineering credentials` | Mid-Funnel |
| `/blog/ai-powered-coding-practice-explained` | `AI-powered coding practice` | `automated coding challenge generation` | Top-of-Funnel |

---

## 3. Content & On-Page Rules Enforced

1. **One canonical topic per URL** — No keyword cannibalization across `/challenges`, `/code-editor`, `/assessment`, `/practice`, and `/interview-preparation`.
2. **Unique `<title>` and `<meta name="description">`** verified automatically by `scripts/seo_check.py`.
3. **No thin doorway pages** — Every public page includes technical explanations, structured capability cards, internal links, and clear CTAs into the workbench.
