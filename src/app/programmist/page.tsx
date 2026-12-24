import { CourseArticleLinks } from "@/components/BlogLearningPath";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TrackPage } from "@/components/tracks/TrackPage";
import { TRACKS, type TrackData } from "@/lib/tracks";
import { getCmsPage } from "@/lib/portal";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsPage("programmist") as unknown as Record<string, unknown>;
  return buildPageMetadata(cms, {
    title: "Python с 6 класса — курс программирования для школьников | TirSkix Academy",
    description:
      "Курс программирования на Python для школьников с 6 класса: основы языка, реальные проекты и анализ данных на NumPy и Pandas. Онлайн, пробный урок бесплатно.",
    keywords: [
      "Python с 6 класса",
      "программирование 6 класс",
      "курс Python для школьников",
      "Python для подростков с нуля",
      "анализ данных для школьников",
      "обучение Python онлайн школьникам",
    ],
    canonical: "https://tirskix-academy.com/programmist",
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Программист",
  url: "https://tirskix-academy.com/programmist/",
  description: "Базовая программа Python с 6 класса и модуль анализа данных: NumPy, Pandas.",
  provider: { "@type": "EducationalOrganization", name: "TirSkix Academy", url: "https://tirskix-academy.com/" },
  educationalLevel: "с 6 класса",
  teaches: "Python, анализ данных, NumPy, Pandas",
  courseMode: "online",
  inLanguage: "ru",
  audience: { "@type": "EducationalAudience", educationalRole: "student" },
  offers: { "@type": "Offer", price: "4950", priceCurrency: "RUB", availability: "https://schema.org/InStock" },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", url: "https://tirskix-academy.com/" },
  { name: "Программирование для детей", url: "https://tirskix-academy.com/programmirovanie-dlya-detej/" },
  { name: "Программист", url: "https://tirskix-academy.com/programmist/" },
]);

export default async function ProgrammistPage() {
  const cms = await getCmsPage('programmist');
  const pageTrack = (Object.keys(cms).length > 0 ? cms : TRACKS["programmist"]) as TrackData;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Header />
      <main>
        <TrackPage track={pageTrack} />
        <CourseArticleLinks links={[
          { href: "/blog/python-dlya-detej-kak-nachat#article-practice", label: "Первый маленький алгоритм на Python" },
          { href: "/blog/cikly-v-programmirovanii-for-i-while-prostymi-slovami-2026#article-practice", label: "Попробовать предсказать результат цикла" },
          { href: "/blog/kak-sozdat-svoyu-pervuyu-igr-u-na-python-poshagovyy-gayd-2026#article-practice", label: "Правила первой игры на Python" },
        ]} />
      </main>
      <Footer />
    </>
  );
}
