const BASE = "https://tirskix-academy.com";

/** Only equivalent public pages are paired. Country-specific offerings and
 * the Russian-only blog are intentionally not advertised as translations. */
export const LANGUAGE_PAIRS = [
  ["/", "/en"],
  ["/programmirovanie-dlya-detej", "/en/courses"],
  ["/game-studio", "/en/beginner"],
  ["/programmist", "/en/programmer"],
  ["/ekspert", "/en/advanced"],
  ["/napravleniya-razrabotki", "/en/development"],
  ["/frontend-razrabotka", "/en/frontend"],
  ["/backend-razrabotka", "/en/backend"],
  ["/individualnye-zanyatiya", "/en/individual"],
  ["/besplatnyj-probnyj-urok", "/en/trial"],
  ["/o-nas", "/en/about"],
  ["/dostizheniya-uchenikov", "/en/results"],
  ["/faq", "/en/faq"],
  ["/kontakty", "/en/contact"],
] as const;

export function localizedPath(path: string, language: "ru" | "en") {
  const clean = path.replace(/\/$/, "") || "/";
  const pair = LANGUAGE_PAIRS.find(([ru, en]) => ru === clean || en === clean);
  return pair?.[language === "ru" ? 0 : 1] ?? (language === "ru" ? "/" : "/en");
}

export function pairedAlternates(url: string) {
  const clean = url.replace(BASE, "").replace(/\/$/, "") || "/";
  const pair = LANGUAGE_PAIRS.find(([ru, en]) => ru === clean || en === clean);
  if (!pair) return undefined;
  return { ru: BASE + pair[0], en: BASE + pair[1], "x-default": BASE + pair[0] };
}

export const SITE_BASE = BASE;
