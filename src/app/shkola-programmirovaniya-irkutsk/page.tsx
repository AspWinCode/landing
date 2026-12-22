import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/Button";
import { ArrowRight, MapPin, Clock, Users, Trophy } from "@phosphor-icons/react/dist/ssr";
import { getCmsPage } from "@/lib/portal";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const revalidate = 3600;

const ADDRESS = "ул. Степана Разина, 6, оф. 505, Иркутск";
const PHONE_DISPLAY = "+7 904 115-83-88";
const PHONE_HREF = "+79041158388";
const EMAIL = "director@academy-wincode.com";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsPage("shkola-programmirovaniya-irkutsk") as unknown as Record<string, unknown>;
  return buildPageMetadata(cms, {
    title: "Курсы программирования для детей в Иркутске | TirSkix Academy",
    description:
      "Онлайн-курсы программирования для детей в Иркутске с 3 класса: Snap!, Roblox, Python, подготовка к ОГЭ и ЕГЭ. Живой ментор, бесплатный пробный урок.",
    keywords: [
      "школа программирования для детей в Иркутске",
      "курсы программирования для детей Иркутск",
      "программирование для детей Иркутск",
      "Python для школьников Иркутск",
      "онлайн-школа программирования Иркутск",
    ],
    canonical: "https://tirskix-academy.com/shkola-programmirovaniya-irkutsk",
  });
}

const COURSES = [
  {
    age: "3–4 класс",
    title: "Snap!",
    description: "Первые алгоритмы без сложного синтаксиса: блоки, события, циклы и условия. Ребёнок создаёт интерактивную историю или игру.",
    link: "/game-studio",
    label: "Программа «Новичок»",
  },
  {
    age: "С 5 класса",
    title: "Python Turtle",
    description: "Первые программы на Python: управляем черепашкой, строим узоры, изучаем координаты и геометрию, учимся искать и исправлять ошибки.",
    link: "/game-studio",
    label: "Программа Turtle",
  },
  {
    age: "С 5 класса",
    title: "Roblox Studio и GDevelop",
    description: "Создаём игровую механику и проверяем, как она работает. В Roblox есть путь с нуля и направление для освоивших Studio, с программированием на Luau.",
    link: "/game-studio",
    label: "Направления разработки игр",
  },
  {
    age: "С 6 класса",
    title: "Python — «Программист»",
    description: "От ввода данных и условий до функций, коллекций и собственных программ. Далее можно изучать анализ данных.",
    link: "/programmist",
    label: "Программа «Программист»",
  },
  {
    age: "7–8 класс и старше",
    title: "«Эксперт»",
    description: "Алгоритмы, ООП, Git и инженерная работа над проектом. Для тех, кто уже знаком с Python и готов к более сложным задачам.",
    link: "/ekspert",
    label: "Программа «Эксперт»",
  },
  {
    age: "8–11 класс",
    title: "ОГЭ и ЕГЭ по информатике",
    description: "План подготовки по уровню знаний: разбор типов заданий, программирование и тренировочные варианты экзамена.",
    link: "/podgotovka-k-oge-po-informatike",
    label: "Курс ОГЭ",
    extra: { link: "/podgotovka-k-ege-po-informatike", label: "Курс ЕГЭ" },
  },
];
const REASONS = [
  {
    icon: MapPin,
    title: "Офис в центре Иркутска",
    desc: "Встречаемся очно на ул. Степана Разина, 6 — для консультаций, встреч и мероприятий школы.",
  },
  {
    icon: Users,
    title: "Онлайн-формат обучения",
    desc: "Основные занятия проходят онлайн в мини-группах — ребёнок учится из дома, в удобное время, с постоянным ментором.",
  },
  {
    icon: Trophy,
    title: "Офлайн-джемы и встречи",
    desc: "Периодически проводим офлайн-джемы и мастер-классы для иркутских учеников — следите за расписанием в разделе мероприятий.",
  },
  {
    icon: Clock,
    title: "Гибкое расписание",
    desc: "Подберём время занятий с учётом школьного расписания ребёнка и часового пояса Иркутска (МСК+5).",
  },
];

const FAQ = [
  {
    q: "С какого класса можно начать, если ребёнок ещё не программировал?",
    a: "С 3 класса — визуальные блоки Snap!. С 5 класса можно выбрать Turtle, Roblox Studio или GDevelop, а с 6 класса — изучать Python. На пробном уроке подбираем направление по знаниям и интересам ребёнка.",
  },
  {
    q: "Как узнать стоимость занятий?",
    a: "Стоимость зависит от программы и формата. Актуальные условия указаны на страницах курсов. Бесплатный пробный урок поможет подобрать подходящий вариант до оплаты.",
  },
  {
    q: "Занятия в Иркутске очные или онлайн?",
    a: "Основной формат обучения — онлайн: ребёнок занимается из дома с ментором по видеосвязи. Очно в офисе на ул. Степана Разина, 6 мы проводим консультации для родителей, встречи и отдельные мероприятия школы — это исключение, а не основной формат.",
  },
  {
    q: "Где находится офис TirSkix Academy в Иркутске?",
    a: "Офис расположен по адресу: ул. Степана Разина, 6, офис 505. Здесь можно встретиться с представителем школы или прийти на организованное очное мероприятие.",
  },
  {
    q: "Можно ли прийти на пробный урок очно в Иркутске?",
    a: "Пробный урок в большинстве случаев проходит онлайн — так же, как и всё дальнейшее обучение. Если хотите обсудить формат очно, напишите нам, и мы согласуем встречу в офисе.",
  },
  {
    q: "Проводите ли вы мероприятия и джемы в Иркутске?",
    a: "Да, периодически организуем игровые джемы и мастер-классы для иркутских учеников — иногда в офисе, иногда на других площадках города. Актуальное расписание — в разделе «Мероприятия».",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://tirskix-academy.com/shkola-programmirovaniya-irkutsk#organization",
  name: "TirSkix Academy — Иркутск",
  url: "https://tirskix-academy.com/shkola-programmirovaniya-irkutsk",
  description: "Школа программирования для детей с 3 класса с офисом в Иркутске. Онлайн-обучение, очные встречи и мероприятия для иркутских учеников.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Степана Разина, 6, оф. 505",
    addressLocality: "Иркутск",
    addressRegion: "Иркутская область",
    postalCode: "664025",
    addressCountry: "RU",
  },
  telephone: "+7 904 115-83-88",
  email: "director@academy-wincode.com",
  sameAs: ["https://t.me/academy_wincode", "https://vk.ru/tirskix_academy"],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", url: "https://tirskix-academy.com/" },
  { name: "Иркутск", url: "https://tirskix-academy.com/shkola-programmirovaniya-irkutsk" },
]);

export default function IrkutskPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[var(--color-violet-100)] opacity-30 blur-3xl" />
          </div>
          <div className="container relative max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] mb-8" aria-label="Хлебные крошки">
              <Link href="/" className="hover:text-[var(--color-brand)] transition-colors">Главная</Link>
              <span>/</span>
              <span aria-current="page" className="text-[var(--color-brand)] font-medium">Иркутск</span>
            </nav>
            <div className="inline-flex max-w-full items-center gap-2 px-3 py-1.5 rounded-2xl bg-[var(--color-surface-raised)] border border-[var(--color-border)] text-xs font-medium mb-6" style={{ color: "var(--color-brand)" }}>
              <MapPin size={14} weight="fill" className="shrink-0" aria-hidden="true" />
              {ADDRESS}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text-primary)] leading-tight mb-5">
              Курсы программирования
              для детей в <span className="text-[var(--color-brand)]">Иркутске</span>
            </h1>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-8">
              TirSkix Academy — школа программирования для детей с 3 класса. Регулярные занятия проходят онлайн с ментором. Учим не только создавать игры, но и мыслить алгоритмически, разбирать задачи, писать и проверять код. В Иркутске есть офис для очных встреч, консультаций и мероприятий.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <TrackedLink href="/besplatnyj-probnyj-urok#trial-form" eventName="cta_click" eventParams={{ location: "irkutsk_trial" }} className={buttonClass("primary", "lg", "group inline-flex max-w-full text-center px-4")}>
                Бесплатный пробный урок
                <ArrowRight size={20} weight="bold" className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </TrackedLink>
              <Link href="#courses" className={buttonClass("outline", "lg", "max-w-full text-center px-4")}>
                Выбрать курс
              </Link>
            </div>
          </div>
        </section>

        {/* Выбор программы */}
        <section id="courses" aria-labelledby="courses-title" className="scroll-mt-24 py-14 md:py-20 border-t border-[var(--color-border)]">
          <div className="container">
            <h2 id="courses-title" className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-3">
              Какой курс подойдёт вашему ребёнку?
            </h2>
            <p className="max-w-3xl text-[var(--color-text-secondary)] leading-relaxed mb-8">
              Начинаем с возраста и уровня подготовки, а не с модного языка. Все направления проходят онлайн с живым ментором. Расписание, продолжительность и стоимость уточняйте на страницах соответствующих программ.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COURSES.map((course) => (
                <article key={course.title} className="min-w-0 flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-6 shadow-[var(--shadow-card)]">
                  <p className="self-start rounded-full bg-[var(--color-bg-subtle)] px-3 py-1 mb-3 text-xs font-semibold text-[var(--color-text-secondary)]">{course.age}</p>
                  <h3 className="font-extrabold text-xl text-[var(--color-text-primary)] mb-2">{course.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] mb-5 flex-1">{course.description}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <Link href={course.link} className="inline-flex items-center gap-2 min-h-11 font-semibold text-sm text-[var(--color-brand)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                      {course.label}<ArrowRight size={16} aria-hidden="true" className="shrink-0" />
                    </Link>
                    {course.extra && (
                      <Link href={course.extra.link} className="inline-flex items-center min-h-11 font-semibold text-sm text-[var(--color-brand)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                        {course.extra.label}
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-[var(--color-text-secondary)]">
              Для старших школьников также есть <Link className="font-semibold text-[var(--color-brand)] underline underline-offset-4" href="/napravleniya-razrabotki">Frontend и Backend-разработка</Link>. Посмотрите <Link href="/programmirovanie-dlya-detej" className="font-semibold text-[var(--color-brand)] underline underline-offset-4">всю траекторию обучения</Link> от новичка до эксперта.
            </p>
          </div>
        </section>

        <section aria-labelledby="progress-title" className="py-14 md:py-20">
          <div className="container max-w-5xl">
            <h2 id="progress-title" className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-4">От первых алгоритмов к самостоятельным проектам</h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-7">
              Мы связываем программирование с математикой и инженерным мышлением. Например, в Turtle ребёнок применяет углы и координаты, в игровой разработке продумывает условия и правила, а в Python учится превращать идею в алгоритм и проверять результат. Цель — понимать, почему программа работает, а не просто повторять код.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl p-5 border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
                <h3 className="text-2xl font-extrabold text-[var(--color-text-primary)]">19 из 21</h3>
                <p className="text-sm text-[var(--color-text-secondary)] mt-2">Результат ОГЭ по информатике ученицы, начавшей без опыта.</p>
              </div>
              <div className="rounded-2xl p-5 border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
                <h3 className="text-2xl font-extrabold text-[var(--color-text-primary)]">98 баллов</h3>
                <p className="text-sm text-[var(--color-text-secondary)] mt-2">Результат ЕГЭ по информатике ученика программы «Эксперт».</p>
              </div>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] mt-4 mb-5">Примеры опубликованных результатов учеников, а не гарантия конкретного балла.</p>
            <Link href="/dostizheniya-uchenikov" className={buttonClass("outline", "md", "max-w-full text-center")}>Истории и достижения учеников <ArrowRight size={16} aria-hidden="true" className="shrink-0" /></Link>
          </div>
        </section>

        <section aria-labelledby="trial-title" className="py-14 md:py-20 bg-[var(--color-bg-subtle)]">
          <div className="container max-w-5xl">
            <h2 id="trial-title" className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-3">Как начать обучение</h2>
            <p className="text-[var(--color-text-secondary)] mb-6">Бесплатное пробное занятие длится 45 минут онлайн. Можно подключиться из Иркутска или другого города; нужен компьютер или ноутбук с интернетом.</p>
            <ol className="grid sm:grid-cols-3 gap-4 mb-7">
              {[
                ["1. Заполните заявку", "Расскажите о классе ребёнка и его интересах."],
                ["2. Попробуйте программировать", "Ребёнок выполнит пробное задание с ментором и познакомится с форматом."],
                ["3. Выберите программу", "Обсудим уровень, подходящий курс и расписание с учётом времени Иркутска."],
              ].map(([title, desc]) => (
                <li key={title} className="rounded-2xl border border-[var(--color-border)] p-5 bg-[var(--color-surface)]">
                  <h3 className="font-extrabold mb-2 text-[var(--color-text-primary)]">{title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)]">{desc}</p>
                </li>
              ))}
            </ol>
            <TrackedLink href="/besplatnyj-probnyj-urok#trial-form" eventName="cta_click" eventParams={{ location: "irkutsk_trial_steps" }} className={buttonClass("primary", "lg", "max-w-full text-center px-4")}>
              Записаться бесплатно <ArrowRight size={20} aria-hidden="true" className="shrink-0" />
            </TrackedLink>
          </div>
        </section>
        {/* Почему TirSkix в Иркутске */}
        <section className="py-16 bg-[var(--color-bg-subtle)]">
          <div className="container">
            <h2 className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-10 text-center">
              Как устроено обучение в Иркутске
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
              {REASONS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-[var(--color-surface)] rounded-2xl p-6 border border-[var(--color-border)] shadow-[var(--shadow-card)]">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-violet-100)] flex items-center justify-center mb-4">
                    <Icon size={20} weight="fill" className="text-[var(--color-brand)]" />
                  </div>
                  <h3 className="font-extrabold text-[var(--color-text-primary)] mb-2">{title}</h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Адрес и карта */}
        <section className="py-16 md:py-24">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-3 text-center">
              Наш офис в Иркутске
            </h2>
            <p className="text-[var(--color-text-secondary)] text-center mb-2 max-w-lg mx-auto">
              {ADDRESS}
            </p>
            <p className="text-sm text-[var(--color-text-secondary)] text-center mb-4">Регулярное обучение проходит онлайн. О визите в офис договоритесь заранее.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center mb-10 break-all">
              <a href={`tel:${PHONE_HREF}`} className="text-[var(--color-brand)] font-medium hover:underline">
                {PHONE_DISPLAY}
              </a>
              <a href={`mailto:${EMAIL}`} className="text-[var(--color-brand)] font-medium hover:underline">
                {EMAIL}
              </a>
            </div>
            <div className="rounded-3xl overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-card)]">
              <iframe
                title="Офис TirSkix Academy на карте — ул. Степана Разина, 6, Иркутск"
                src="https://yandex.ru/map-widget/v1/?text=Иркутск%2C%20улица%20Степана%20Разина%2C%206&z=16"
                width="100%"
                height="400"
                loading="lazy"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-[var(--color-bg-subtle)]">
          <div className="container max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--color-text-primary)] mb-8 text-center">
              Частые вопросы
            </h2>
            <div className="space-y-4">
              {FAQ.map((f) => (
                <div key={f.q} className="bg-[var(--color-surface)] rounded-2xl p-6 border border-[var(--color-border)]">
                  <h3 className="font-extrabold text-[var(--color-text-primary)] mb-2">{f.q}</h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24">
          <div className="container max-w-xl text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--color-text-primary)] mb-4">
              Начните обучение из Иркутска
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8">
              Запишитесь на бесплатный пробный урок — обсудим формат, уровень ребёнка и подберём курс.
            </p>
            <TrackedLink href="/besplatnyj-probnyj-urok#trial-form" eventName="cta_click" eventParams={{ location: "irkutsk_trial_bottom" }} className={buttonClass("primary", "lg", "group inline-flex max-w-full text-center px-4")}>
              Бесплатный пробный урок
              <ArrowRight size={20} weight="bold" className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </TrackedLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
