"""
Automated Technical SEO & Build Verification Script for CodeFab.
Validates:
- Favicon & manifest assets
- robots.txt & sitemap.xml validity and private-route exclusion
- Pre-rendered HTML files in frontend/dist (unique titles/descriptions, canonicals, JSON-LD, H1, noindex)
- Absence of fabricated platform stats in source code
"""
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT / "frontend" / "public"
DIST_DIR = ROOT / "frontend" / "dist"


class SeoHtmlInspector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.in_h1 = False
        self.in_ld = False
        self.title_parts = []
        self.h1_parts = []
        self.ld_chunks = []
        self.current_ld = []
        self.meta_by_name = {}
        self.meta_by_prop = {}
        self.canonical = None

    def handle_starttag(self, tag, attrs):
        attr_map = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "h1":
            self.in_h1 = True
        elif tag == "meta":
            if "name" in attr_map and "content" in attr_map:
                self.meta_by_name[attr_map["name"].lower()] = attr_map["content"]
            if "property" in attr_map and "content" in attr_map:
                self.meta_by_prop[attr_map["property"].lower()] = attr_map["content"]
        elif tag == "link":
            if attr_map.get("rel", "").lower() == "canonical":
                self.canonical = attr_map.get("href")
        elif tag == "script" and attr_map.get("type") == "application/ld+json":
            self.in_ld = True
            self.current_ld = []

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "h1":
            self.in_h1 = False
        elif tag == "script" and self.in_ld:
            self.in_ld = False
            self.ld_chunks.append("".join(self.current_ld))

    def handle_data(self, data):
        if self.in_title:
            self.title_parts.append(data)
        elif self.in_h1:
            self.h1_parts.append(data)
        elif self.in_ld:
            self.current_ld.append(data)


def main() -> int:
    errors = []

    required_public = [
        "robots.txt",
        "sitemap.xml",
        "llms.txt",
        "site.webmanifest",
        "favicon.ico",
        "favicon.svg",
        "favicon-48x48.png",
        "favicon-96x96.png",
        "favicon-144x144.png",
        "apple-touch-icon.png",
        "android-chrome-192x192.png",
        "android-chrome-512x512.png",
        "logo.svg",
        "og-card.svg",
        "og-card.png",
    ]
    for fname in required_public:
        p = PUBLIC_DIR / fname
        if not p.is_file() or p.stat().st_size == 0:
            errors.append(f"Missing or empty public asset: {p}")

    robots_txt = (PUBLIC_DIR / "robots.txt").read_text(encoding="utf-8")
    for required_line in ("Disallow: /app/", "Disallow: /api/", "Sitemap: https://www.codefab.xyz/sitemap.xml"):
        if required_line not in robots_txt:
            errors.append(f"robots.txt missing directive: {required_line}")

    manifest_data = json.loads((PUBLIC_DIR / "site.webmanifest").read_text(encoding="utf-8"))
    if manifest_data.get("name") != "CodeFab":
        errors.append("site.webmanifest name must be CodeFab")

    sitemap_path = DIST_DIR / "sitemap.xml" if (DIST_DIR / "sitemap.xml").is_file() else (PUBLIC_DIR / "sitemap.xml")
    tree = ET.parse(sitemap_path)
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    locs = [el.text.strip() for el in tree.findall(".//sm:loc", ns) if el.text]
    if len(locs) < 25:
        errors.append(f"sitemap.xml expected >=25 URLs, got {len(locs)}")
    for loc in locs:
        if not loc.startswith("https://www.codefab.xyz"):
            errors.append(f"Invalid non-canonical sitemap URL: {loc}")
        if any(bad in loc for bad in ("/app/", "/login", "/forgot-password", "/onboarding")):
            errors.append(f"Private/auth route leaked into sitemap.xml: {loc}")

    if not DIST_DIR.is_dir():
        errors.append("frontend/dist missing; run frontend build before seo_check.py")
    else:
        seen_titles = {}
        seen_descs = {}
        html_files = sorted(DIST_DIR.rglob("*.html"))
        if len(html_files) < 20:
            errors.append(f"Expected >=20 pre-rendered HTML files in frontend/dist, found {len(html_files)}")

        for html_file in html_files:
            rel = html_file.relative_to(DIST_DIR).as_posix()
            inspector = SeoHtmlInspector()
            inspector.feed(html_file.read_text(encoding="utf-8"))

            title = "".join(inspector.title_parts).strip()
            desc = inspector.meta_by_name.get("description", "").strip()
            robots = inspector.meta_by_name.get("robots", "").strip()
            h1 = "".join(inspector.h1_parts).strip()

            if not title:
                errors.append(f"{rel}: missing <title>")
            if not desc:
                errors.append(f"{rel}: missing meta description")
            if not inspector.canonical:
                errors.append(f"{rel}: missing canonical link")
            if not h1:
                errors.append(f"{rel}: missing <h1> fallback")

            if rel in ("login.html", "forgot-password.html"):
                if "noindex" not in robots:
                    errors.append(f"{rel}: expected noindex directive, got {robots!r}")
            else:
                if "index" not in robots or "noindex" in robots:
                    errors.append(f"{rel}: expected index directive, got {robots!r}")
                if not inspector.ld_chunks:
                    errors.append(f"{rel}: missing JSON-LD structured data")
                has_website_schema = False
                for raw_ld in inspector.ld_chunks:
                    try:
                        parsed_ld = json.loads(raw_ld)
                        if "@context" not in parsed_ld or "@type" not in parsed_ld:
                            errors.append(f"{rel}: JSON-LD missing @context or @type")
                        if parsed_ld.get("@type") == "WebSite":
                            has_website_schema = True
                    except json.JSONDecodeError as exc:
                        errors.append(f"{rel}: invalid JSON-LD ({exc})")
                if rel == "index.html" and not has_website_schema:
                    errors.append("index.html: missing WebSite JSON-LD schema for Google Site Name")
                if rel != "index.html" and has_website_schema:
                    errors.append(f"{rel}: WebSite JSON-LD should only appear on homepage")

                if title in seen_titles:
                    errors.append(f"Duplicate <title> between {seen_titles[title]} and {rel}: {title}")
                seen_titles[title] = rel
                if desc in seen_descs:
                    errors.append(f"Duplicate meta description between {seen_descs[desc]} and {rel}")
                seen_descs[desc] = rel

    # Guard against fabricated platform statistics
    for scan_dir in (ROOT / "frontend" / "src", ROOT / "backend" / "app"):
        for py_or_ts in scan_dir.rglob("*"):
            if py_or_ts.is_file() and py_or_ts.suffix in {".py", ".ts", ".tsx"}:
                content = py_or_ts.read_text(encoding="utf-8", errors="ignore")
                for forbidden in ("14,200+", "182,500+"):
                    if forbidden in content:
                        errors.append(f"Fabricated statistic {forbidden!r} found in {py_or_ts}")

    if errors:
        print("SEO CHECK FAILED:")
        for e in errors:
            print(f"  - {e}")
        return 1

    print(f"SEO CHECK PASSED: {len(locs)} sitemap URLs, all favicons, robots.txt, and pre-rendered HTML verified.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
