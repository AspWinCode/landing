import { notFound } from "next/navigation";
import { EnglishContentPage } from "@/components/en/EnglishPages";
import { SECTIONS, getEnglishSection } from "@/lib/english-content";
import { englishMetadata } from "@/lib/english-seo";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { TrialPage, ContactPage, PrivacyPage } from "@/components/en/EnglishSpecialPages";

type Props = { params: Promise<{ section: string }> };
const SPECIAL = {
  trial: { title: "Free introductory coding lesson for kids", description: "Request a free 45-minute live introductory programming lesson in English or Russian. We arrange a suitable time and level for your child." },
  contact: { title: "Contact our coding academy", description: "Get in touch with TirSkix Academy about online English-language programming lessons, enrollment, schedules and partnerships." },
  privacy: { title: "Privacy information", description: "Read how TirSkix Academy handles parent inquiries and optional analytics on its English-language site." },
} as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return [...Object.keys(SECTIONS), ...Object.keys(SPECIAL)].map(section => ({section}));
}
export async function generateMetadata({ params }: Props) {
  const {section: slug} = await params;
  const special = Object.prototype.hasOwnProperty.call(SPECIAL, slug) ? SPECIAL[slug as keyof typeof SPECIAL] : undefined;
  const content = special ?? getEnglishSection(slug);
  if (!content) return {};
  return englishMetadata(`/en/${slug}`, content.title, content.description, slug !== "privacy");
}

export default async function Page({ params }: Props) {
  const {section: slug} = await params;
  if (slug === "trial") return <TrialPage />;
  if (slug === "contact") return <ContactPage />;
  if (slug === "privacy") return <PrivacyPage />;
  const section = getEnglishSection(slug);
  if (!section) notFound();
  const crumbs = buildBreadcrumbJsonLd([{name: "Home", url: "https://tirskix-academy.com/en"},{name: section.title, url: `https://tirskix-academy.com/en/${slug}`}]);
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumbs)}} /><EnglishContentPage slug={slug} section={section} /></>;
}
