import type { Metadata } from "next";
import { pairedAlternates, SITE_BASE } from "@/lib/languages";

export function englishMetadata(path: string, title: string, description: string, index = true): Metadata {
  const canonical = SITE_BASE + path;
  const languages = pairedAlternates(canonical);
  return {
    title: { absolute: `${title} | TirSkix Academy` }, description,
    alternates: { canonical, ...(languages ? {languages} : {}) },
    openGraph: { type: "website", siteName: "TirSkix Academy", locale: "en_US", url: canonical, title, description, images: [{ url: SITE_BASE + "/en/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [SITE_BASE + "/en/opengraph-image"] },
    robots: { index, follow: index }
  };
}
