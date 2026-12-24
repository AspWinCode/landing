import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/legal/", "/en/privacy"],
      },
    ],
    sitemap: "https://tirskix-academy.com/sitemap.xml",
  };
}
