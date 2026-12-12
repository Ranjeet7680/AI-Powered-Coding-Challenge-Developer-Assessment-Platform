import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG, resolveRouteSeo, type BreadcrumbItem } from '../../seo/seoConfig';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildWebPageSchema,
  buildWebsiteSchema,
} from '../../seo/structuredData';

interface SeoHeadProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  robots?: 'index, follow' | 'noindex, nofollow' | 'noindex, follow';
  ogType?: 'website' | 'article';
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
}

const EMPTY_SCHEMAS: Record<string, unknown>[] = [];

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  if (typeof document === 'undefined') return;
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  canonicalPath,
  robots,
  ogType,
  ogImage,
  breadcrumbs,
  schemas = EMPTY_SCHEMAS,
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const baseMeta = resolveRouteSeo(pathname);
    const finalTitle = title || baseMeta.title;
    const finalDesc = description || baseMeta.description;
    const finalCanonicalPath = canonicalPath || baseMeta.canonicalPath;
    const finalCanonicalUrl = `${SITE_CONFIG.canonicalOrigin}${finalCanonicalPath}`;
    const finalRobots = robots || baseMeta.robots;
    const finalOgType = ogType || baseMeta.ogType || 'website';
    const finalImage = ogImage || SITE_CONFIG.ogImageUrl;
    const finalBreadcrumbs = breadcrumbs ?? baseMeta.breadcrumbs;

    document.title = finalTitle;
    document.documentElement.lang = SITE_CONFIG.language;

    upsertMeta('name', 'description', finalDesc);
    upsertMeta('name', 'robots', finalRobots);
    upsertMeta('name', 'theme-color', SITE_CONFIG.themeColor);
    upsertMeta('name', 'application-name', SITE_CONFIG.brandName);
    upsertMeta('name', 'apple-mobile-web-app-title', SITE_CONFIG.brandName);

    upsertLink('canonical', finalCanonicalUrl);
    upsertLink('alternate', finalCanonicalUrl, 'en');
    upsertLink('alternate', finalCanonicalUrl, 'x-default');

    upsertMeta('property', 'og:type', finalOgType);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:locale', SITE_CONFIG.locale);
    upsertMeta('property', 'og:title', finalTitle);
    upsertMeta('property', 'og:description', finalDesc);
    upsertMeta('property', 'og:url', finalCanonicalUrl);
    upsertMeta('property', 'og:image', finalImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', finalTitle);
    upsertMeta('name', 'twitter:description', finalDesc);
    upsertMeta('name', 'twitter:image', finalImage);

    const gscToken = (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim();
    if (gscToken) {
      upsertMeta('name', 'google-site-verification', gscToken);
    }

    // Remove previous dynamic JSON-LD nodes managed by SeoHead
    document.head
      .querySelectorAll('script[data-codefab-seo-ld="true"]')
      .forEach((node) => node.remove());

    if (finalRobots.startsWith('index')) {
      const payloadList: Record<string, unknown>[] = [buildOrganizationSchema()];
      if (finalCanonicalPath === '/') {
        payloadList.push(buildWebsiteSchema());
      }
      payloadList.push(
        buildWebPageSchema({ ...baseMeta, title: finalTitle, description: finalDesc, canonicalPath: finalCanonicalPath })
      );

      if (finalBreadcrumbs?.length) {
        payloadList.push(buildBreadcrumbSchema(finalBreadcrumbs));
      }
      for (const extra of schemas) {
        payloadList.push(extra);
      }

      payloadList.forEach((schemaObj) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-codefab-seo-ld', 'true');
        script.text = JSON.stringify(schemaObj);
        document.head.appendChild(script);
      });
    }
  }, [pathname, title, description, canonicalPath, robots, ogType, ogImage, breadcrumbs, schemas]);

  return null;
};
