import type { Metadata } from "next";
import { pairedAlternates } from "./languages";

export function buildBreadcrumbJsonLd(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

interface SeoDefaults {
  title: string;
  description: string;
  keywords?: string[];
  canonical: string;
}

/**
 * Builds Next.js Metadata by merging CMS seo fields with static defaults.
 * CMS fields take priority when non-empty.
 */
export function buildPageMetadata(
  cms: Record<string, unknown>,
  defaults: SeoDefaults
): Metadata {
  const seo = (cms?.seo && typeof cms.seo === "object" ? cms.seo : {}) as Record<string, unknown>;

  const title =
    typeof seo.meta_title === "string" && seo.meta_title.trim()
      ? seo.meta_title.trim()
      : defaults.title;

  const description =
    typeof seo.meta_description === "string" && seo.meta_description.trim()
      ? seo.meta_description.trim()
      : defaults.description;

  const keywords: string[] | undefined =
    typeof seo.keywords === "string" && seo.keywords.trim()
      ? seo.keywords.split(",").map((k) => k.trim()).filter(Boolean)
      : defaults.keywords;

  const ogImage =
    typeof seo.og_image === "string" && seo.og_image.trim()
      ? seo.og_image.trim()
      : undefined;

  const languages = pairedAlternates(defaults.canonical);
  return {
    title: { absolute: title },
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: defaults.canonical, ...(languages ? {languages} : {}) },
    openGraph: {
      title,
      description,
      url: defaults.canonical,
      locale: "ru_RU", type: "website", siteName: "TirSkix Academy",
      images: [{ url: ogImage || "https://tirskix-academy.com/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage || "https://tirskix-academy.com/opengraph-image"],
    },
  };
}
