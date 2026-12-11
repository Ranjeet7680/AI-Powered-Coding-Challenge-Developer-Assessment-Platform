"""
Technical SEO router for CodeFab:
- Serves dynamic XML sitemap (/api/sitemap.xml and /sitemap.xml)
- Serves robots.txt (/robots.txt) and llms.txt (/llms.txt) for standalone deployments
- Exposes public route SEO manifest (/api/seo/routes)
"""
import datetime
import os
from typing import Dict, List

from fastapi import APIRouter
from fastapi.responses import PlainTextResponse, Response

router = APIRouter(tags=["SEO"])

CANONICAL_ORIGIN = (
    os.getenv("PUBLIC_APP_URL")
    or os.getenv("VERCEL_PROJECT_PRODUCTION_URL")
    or "https://www.codefab.xyz"
).strip()
if not CANONICAL_ORIGIN.startswith("http"):
    CANONICAL_ORIGIN = f"https://{CANONICAL_ORIGIN}"
CANONICAL_ORIGIN = CANONICAL_ORIGIN.rstrip("/")

PUBLIC_SITEMAP_ROUTES: List[Dict[str, str]] = [
    {"path": "/", "changefreq": "weekly", "priority": "1.0"},
    {"path": "/challenges", "changefreq": "weekly", "priority": "0.9"},
    {"path": "/code-editor", "changefreq": "weekly", "priority": "0.9"},
    {"path": "/assessment", "changefreq": "weekly", "priority": "0.9"},
    {"path": "/practice", "changefreq": "weekly", "priority": "0.85"},
    {"path": "/interview-preparation", "changefreq": "weekly", "priority": "0.85"},
    {"path": "/certificates", "changefreq": "weekly", "priority": "0.85"},
    {"path": "/features", "changefreq": "monthly", "priority": "0.8"},
    {"path": "/pricing", "changefreq": "monthly", "priority": "0.8"},
    {"path": "/blog", "changefreq": "weekly", "priority": "0.85"},
    {"path": "/blog/how-to-prepare-for-coding-interviews", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/blog/python-coding-challenges-for-beginners", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/blog/how-ai-is-transforming-developer-assessments", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/blog/how-to-improve-problem-solving-skills", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/blog/understanding-automated-code-evaluation", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/blog/best-practices-for-technical-assessments", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/blog/how-to-build-a-developer-portfolio", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/blog/ai-powered-coding-practice-explained", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/wiki", "changefreq": "weekly", "priority": "0.75"},
    {"path": "/help", "changefreq": "monthly", "priority": "0.75"},
    {"path": "/security", "changefreq": "monthly", "priority": "0.7"},
    {"path": "/about-us", "changefreq": "monthly", "priority": "0.7"},
    {"path": "/contact-us", "changefreq": "monthly", "priority": "0.7"},
    {"path": "/privacy-policy", "changefreq": "yearly", "priority": "0.4"},
    {"path": "/terms-and-conditions", "changefreq": "yearly", "priority": "0.4"},
    {"path": "/cancellations-and-refunds", "changefreq": "yearly", "priority": "0.4"},
    {"path": "/shipping-policy", "changefreq": "yearly", "priority": "0.3"},
    {"path": "/cookie-policy", "changefreq": "yearly", "priority": "0.3"},
    {"path": "/disclaimer", "changefreq": "yearly", "priority": "0.3"},
    {"path": "/grievance-redressal", "changefreq": "yearly", "priority": "0.3"},
]

COURSE_SHARE_TRACKS = ("ml", "dl", "ds", "biz", "agentic", "llm", "econ", "r", "javadsa")


def build_sitemap_xml() -> str:
    today = datetime.date.today().isoformat()
    url_nodes: List[str] = []
    for entry in PUBLIC_SITEMAP_ROUTES:
        loc = f"{CANONICAL_ORIGIN}{entry['path']}"
        url_nodes.append(
            f"  <url>\n"
            f"    <loc>{loc}</loc>\n"
            f"    <lastmod>{today}</lastmod>\n"
            f"    <changefreq>{entry['changefreq']}</changefreq>\n"
            f"    <priority>{entry['priority']}</priority>\n"
            f"  </url>"
        )
    for track in COURSE_SHARE_TRACKS:
        loc = f"{CANONICAL_ORIGIN}/share/course/{track}"
        url_nodes.append(
            f"  <url>\n"
            f"    <loc>{loc}</loc>\n"
            f"    <lastmod>{today}</lastmod>\n"
            f"    <changefreq>monthly</changefreq>\n"
            f"    <priority>0.65</priority>\n"
            f"  </url>"
        )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(url_nodes)
        + "\n</urlset>\n"
    )


@router.get("/api/sitemap.xml", include_in_schema=False)
@router.get("/sitemap.xml", include_in_schema=False)
def get_sitemap_xml():
    return Response(
        content=build_sitemap_xml(),
        media_type="application/xml; charset=utf-8",
        headers={"Cache-Control": "public, max-age=3600"},
    )


@router.get("/robots.txt", include_in_schema=False)
def get_robots_txt():
    body = "\n".join(
        [
            "User-agent: *",
            "Allow: /",
            "Disallow: /app/",
            "Disallow: /api/",
            "Disallow: /login",
            "Disallow: /register",
            "Disallow: /forgot-password",
            "Disallow: /onboarding",
            "",
            "Allow: /share/course/",
            "Allow: /verify/",
            "",
            f"Sitemap: {CANONICAL_ORIGIN}/sitemap.xml",
            "",
        ]
    )
    return PlainTextResponse(content=body, headers={"Cache-Control": "public, max-age=3600"})


@router.get("/api/seo/routes")
def list_public_seo_routes():
    return {
        "canonical_origin": CANONICAL_ORIGIN,
        "count": len(PUBLIC_SITEMAP_ROUTES) + len(COURSE_SHARE_TRACKS),
        "routes": PUBLIC_SITEMAP_ROUTES,
        "course_share_tracks": list(COURSE_SHARE_TRACKS),
    }
