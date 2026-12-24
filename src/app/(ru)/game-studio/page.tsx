import { CourseArticleLinks } from "@/components/BlogLearningPath";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TrackPage } from "@/components/tracks/TrackPage";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/Button";
import { TRACKS, type TrackData } from "@/lib/tracks";
import { getCmsPage } from "@/lib/portal";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsPage("game-studio") as unknown as Record<string, unknown>;
  return buildPageMetadata(cms, {
    title: "Новичок — программирование для детей с 3 класса | TirSkix Academy",
    description:
      "Первая ступень TirSkix Academy с 3 класса: Snap! (визуальная среда в духе Scratch), GDevelop, Roblox Studio (два направления), Turtle. Подбираем направление по классу и способностям ребёнка. Пробный урок бесплатно.",
    keywords: [
      "программирование для детей 3 класс",
      "программирование для детей с нуля",
      "scratch для детей",
      "scratch программирование для детей",
      "визуальное программирование для школьников",
      "GDevelop для детей",
      "Roblox Studio для детей",
    ],
    canonical: "https://tirskix-academy.com/game-studio",
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Новичок",
  url: "https://tirskix-academy.com/game-studio/",
  description: "Первая ступень TirSkix Academy с 3 класса: Snap!, GDevelop, Roblox Studio, Turtle.",
  provider: { "@type": "EducationalOrganization", name: "TirSkix Academy", url: "https://tirskix-academy.com/" },
  educationalLevel: "с 3 класса",
  teaches: "Snap!, GDevelop, Roblox Studio, Luau, Turtle, визуальное программирование",
  courseMode: "online",
  inLanguage: "ru",
  audience: { "@type": "EducationalAudience", educationalRole: "student" },
  offers: { "@type": "Offer", price: "4200", priceCurrency: "RUB", availability: "https://schema.org/InStock" },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", url: "https://tirskix-academy.com/" },
  { name: "Программирование для детей", url: "https://tirskix-academy.com/programmirovanie-dlya-detej/" },
  { name: "Новичок", url: "https://tirskix-academy.com/game-studio/" },
]);

export default async function GameStudioPage() {
  const cms = await getCmsPage('game-studio');
  const pageTrack = (Object.keys(cms).length > 0 ? cms : TRACKS["game-studio"]) as TrackData;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Header />
      <main>
        <section id="roblox" aria-labelledby="roblox-title" className="scroll-mt-24 py-10 md:py-14">
          <div className="container">
            <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-6 md:p-10">
              <p className="mb-2 text-sm font-semibold text-[var(--color-brand)]">С 5 класса · 45 минут онлайн</p>
              <h2 id="roblox-title" className="mb-3 text-2xl font-extrabold text-[var(--color-text-primary)] md:text-3xl">
                Бесплатный пробный урок в Roblox Studio
              </h2>
              <p className="mb-5 max-w-2xl text-[var(--color-text-secondary)]">
                Ребёнок попробует создать и проверить простую игровую механику. Например, сделать блок лавы, который срабатывает при касании. Ментор поможет выбрать уровень: знакомство со Studio или программирование на Luau.
              </p>
              <TrackedLink
                href="/besplatnyj-probnyj-urok?track=roblox#trial-form"
                eventName="cta_click"
                eventParams={{ location: "roblox_trial_card", track: "roblox" }}
                className={buttonClass("primary", "lg", "h-auto max-w-full whitespace-normal text-center")}
              >
                Записаться на бесплатный урок Roblox
              </TrackedLink>
            </div>
          </div>
        </section>
        <TrackPage track={pageTrack} />
        <CourseArticleLinks links={[
          { href: "/blog/gdevelop-pervaya-igra-bez-opyta#article-practice", label: "События в GDevelop: придумать игровую механику" },
        ]} />
      </main>
      <Footer />
    </>
  );
}
