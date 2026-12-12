import { SITE_CONFIG, BreadcrumbItem, RouteSeoMeta } from './seoConfig';
import { BlogPost } from '../data/blogPosts';

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.canonicalOrigin}/#organization`,
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.alternateName,
    url: `${SITE_CONFIG.canonicalOrigin}/`,
    logo: {
      '@type': 'ImageObject',
      url: SITE_CONFIG.logoUrl,
      width: 512,
      height: 512,
    },
    sameAs: [SITE_CONFIG.githubUrl, `${SITE_CONFIG.canonicalOrigin}/`],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SITE_CONFIG.supportEmail,
        url: `${SITE_CONFIG.canonicalOrigin}/contact-us`,
        availableLanguage: ['English'],
      },
    ],
  };
}

export function buildWebsiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.canonicalOrigin}/#website`,
    name: SITE_CONFIG.brandName,
    alternateName: [SITE_CONFIG.alternateName, SITE_CONFIG.apexDomain],
    url: `${SITE_CONFIG.canonicalOrigin}/`,
    publisher: {
      '@id': `${SITE_CONFIG.canonicalOrigin}/#organization`,
    },
    inLanguage: 'en',
  };
}

export function buildSoftwareApplicationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.alternateName,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web, Linux, macOS, Windows',
    url: SITE_CONFIG.canonicalOrigin,
    image: SITE_CONFIG.ogImageUrl,
    description:
      'Multi-language AI coding challenge platform, Monaco IDE, timed developer assessments, 9 structured academies, and SHA-256 verifiable PDF certificates.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      url: `${SITE_CONFIG.canonicalOrigin}/pricing`,
    },
  };
}

export function buildWebPageSchema(meta: RouteSeoMeta): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': meta.pageType || 'WebPage',
    name: meta.title,
    description: meta.description,
    url: `${SITE_CONFIG.canonicalOrigin}${meta.canonicalPath}`,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_CONFIG.canonicalOrigin}/#website`,
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.canonicalOrigin}/`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.canonicalOrigin}${item.path}`,
    })),
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildBlogPostingSchema(post: BlogPost): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.canonicalOrigin}/blog/${post.slug}`,
    },
    image: SITE_CONFIG.ogImageUrl,
    author: {
      '@type': 'Person',
      name: post.authorName,
      jobTitle: post.authorRole,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      logo: {
        '@type': 'ImageObject',
        url: SITE_CONFIG.logoUrl,
      },
    },
    keywords: post.keywords.join(', '),
  };
}

export function buildCourseSchemas(
  courses: Array<{ name: string; description: string; path: string }>
): Record<string, unknown>[] {
  return courses.map((course) => ({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    url: `${SITE_CONFIG.canonicalOrigin}${course.path}`,
    provider: {
      '@type': 'Organization',
      name: 'CodeFab Academy',
      sameAs: SITE_CONFIG.canonicalOrigin,
    },
  }));
}

export function buildPricingOfferCatalogSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'CodeFab Pricing & Plans',
    url: `${SITE_CONFIG.canonicalOrigin}/pricing`,
    mainEntity: {
      '@type': 'OfferCatalog',
      name: 'CodeFab Plans',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'CodeFab Free',
          price: '0',
          priceCurrency: 'INR',
          url: `${SITE_CONFIG.canonicalOrigin}/register`,
        },
        {
          '@type': 'Offer',
          name: 'CodeFab Pro (Monthly)',
          price: '1499',
          priceCurrency: 'INR',
          url: `${SITE_CONFIG.canonicalOrigin}/pricing`,
        },
        {
          '@type': 'Offer',
          name: 'CodeFab Team (Monthly)',
          price: '3999',
          priceCurrency: 'INR',
          url: `${SITE_CONFIG.canonicalOrigin}/pricing`,
        },
      ],
    },
  };
}
