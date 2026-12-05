import { BLOG_ARTICLES } from "~/shared/blog-data"
import {
  CONTACT_EMAIL,
  DEFAULT_LOGO,
  DEFAULT_OG_IMAGE,
  FEATURED_PROJECTS,
  GITHUB_PROFILE_URL,
  LEGAL_NAME,
  LINKEDIN_URL,
  RESUX_DOCS_URL,
  RESUX_NPM_URL,
  RESUX_REPO_URL,
  RESUX_VERSION,
  SITE_NAME,
  SITE_URL,
  RESUX_FAQS,
  SERVICES_FAQS,
  CONTACT_FAQS,
  getOrganizationSchema,
  getWebSiteSchema,
  getSoftwareApplicationSchema,
  getBreadcrumbSchema,
  getFaqSchema,
  getServicesSchema,
  getCaseStudiesSchema,
  getContactPageSchema,
  getRouteSchemas,
  normalizeBasePath
} from "~/shared/site-data"

const ROUTE_OG_IMAGES: Record<string, string> = {
  "/resux": `${SITE_URL}/images/og-resux.jpg`,
  "/services": `${SITE_URL}/images/og-services.jpg`,
  "/work": `${SITE_URL}/images/og-work.jpg`,
  "/blog": `${SITE_URL}/images/og-blog.jpg`,
  "/contact": `${SITE_URL}/images/og-contact.jpg`
}

export function resolveRouteOgImage(path: string, locale?: string): string {
  const base = normalizeBasePath(path)
  if (ROUTE_OG_IMAGES[base]) {
    return ROUTE_OG_IMAGES[base]
  }
  return locale === "ar" ? `${SITE_URL}/images/og-ar.jpg` : DEFAULT_OG_IMAGE
}

/** Preloads only above-the-fold webfonts for the active locale to prevent CLS while secondary fonts lazy-load. */
export function getLocaleFontPreloads(locale?: string) {
  const fonts =
    locale === "ar"
      ? [
          "/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2",
          "/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2",
          "/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2",
          "/fonts/bricolage-grotesque-latin-wght-normal.woff2",
          "/fonts/ibm-plex-sans-arabic-latin-400-normal.woff2"
        ]
      : [
          "/fonts/bricolage-grotesque-latin-wght-normal.woff2",
          "/fonts/ibm-plex-sans-arabic-latin-400-normal.woff2",
          "/fonts/ibm-plex-sans-arabic-latin-500-normal.woff2",
          "/fonts/ibm-plex-sans-arabic-latin-600-normal.woff2"
        ]

  return fonts.map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossorigin: "anonymous"
  }))
}

export {
  BLOG_ARTICLES,
  CONTACT_EMAIL,
  DEFAULT_LOGO,
  DEFAULT_OG_IMAGE,
  FEATURED_PROJECTS,
  GITHUB_PROFILE_URL,
  LEGAL_NAME,
  LINKEDIN_URL,
  RESUX_DOCS_URL,
  RESUX_NPM_URL,
  RESUX_REPO_URL,
  RESUX_VERSION,
  SITE_NAME,
  SITE_URL,
  RESUX_FAQS,
  SERVICES_FAQS,
  CONTACT_FAQS,
  getOrganizationSchema,
  getWebSiteSchema,
  getSoftwareApplicationSchema,
  getBreadcrumbSchema,
  getFaqSchema,
  getServicesSchema,
  getCaseStudiesSchema,
  getContactPageSchema,
  getRouteSchemas
}

export interface PageSeoOptions {
  title: string
  description: string
  path: string
  locale?: string
  keywords?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  ogImageAlt?: string
  ogType?: "website" | "article"
  noindex?: boolean
}

/**
 * Pure builder for useSeoMeta + bot directive head tags.
 * Canonical and hreflang links are emitted automatically by resux:i18n.
 */
export function buildPageSeo(options: PageSeoOptions) {
  const localizedPath = options.path === "/" ? "" : options.path
  const ogUrl = `${SITE_URL}${localizedPath}`
  const ogImageUrl = options.ogImage || resolveRouteOgImage(options.path, options.locale)
  const ogImageAlt = options.ogImageAlt || `${SITE_NAME} — Web Engineering Studio & Resux Framework`
  const robotsDirective = options.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"

  return {
    seoMeta: {
      title: options.title,
      description: options.description,
      keywords:
        options.keywords ||
        "Ruxio, Resux framework, web engineering studio, Core Web Vitals, technical SEO, resumable web framework, bilingual Arabic English web engineering, Vue Nuxt",
      robots: robotsDirective,
      ogTitle: options.ogTitle || options.title,
      ogDescription: options.ogDescription || options.description,
      ogUrl,
      ogType: options.ogType || "website",
      ogSiteName: SITE_NAME,
      ogLocale: options.locale === "ar" ? "ar_AR" : "en_US",
      ogImage: ogImageUrl,
      ogImageAlt,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      twitterCard: "summary_large_image" as const,
      twitterTitle: options.title,
      twitterDescription: options.ogDescription || options.description,
      twitterImage: ogImageUrl,
      twitterImageAlt: ogImageAlt,
      author: "Mahmoud Abdelrahman — Ruxio Studio"
    },
    head: {
      link: getLocaleFontPreloads(options.locale),
      meta: [
        { name: "googlebot", content: robotsDirective },
        { name: "bingbot", content: robotsDirective }
      ],
      script: options.noindex
        ? []
        : [
            {
              type: "application/ld+json",
              innerHTML: JSON.stringify(getRouteSchemas(options.path))
            }
          ]
    }
  }
}
