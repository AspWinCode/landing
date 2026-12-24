import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenText, Clock, Code, GlobeHemisphereEast, Users } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TrialForm } from "@/components/forms/TrialForm";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/Button";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { getCmsPage } from "@/lib/portal";

export const revalidate = 3600;

const SLUG = "programmirovanie-na-russkom-za-rubezhom";
const URL = "https://tirskix-academy.com/" + SLUG;

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsPage(SLUG) as unknown as Record<string, unknown>;
  return buildPageMetadata(cms, {
    title: "Программирование на русском для детей за рубежом | TirSkix Academy",
    description: "Живые онлайн-уроки программирования на русском для детей, живущих за границей, с 3 класса: алгоритмы, Snap!, Roblox, Python. Бесплатный пробный урок 45 минут.",
    canonical: URL,
  });
}

const breadcrumb = buildBreadcrumbJsonLd([
  { name: "Главная", url: "https://tirskix-academy.com/" },
  { name: "Программирование для детей", url: "https://tirskix-academy.com/programmirovanie-dlya-detej" },
  { name: "Обучение на русском за рубежом", url: URL },
]);

const TRACKS = [
  {
    age: "3–4 класс",
    title: "Начать с нуля",
    detail: "Snap! помогает ребёнку понять, что такое алгоритм, событие, условие и цикл, не отвлекаясь на сложный синтаксис.",
    href: "/game-studio",
    label: "Программа «Новичок»",
  },
  {
    age: "С 5 класса",
    title: "От идеи к работающему проекту",
    detail: "Можно выбрать Turtle и изучать Python через графику, создавать игровую механику в GDevelop или осваивать Roblox Studio и Luau.",
    href: "/game-studio",
    label: "Направления для новичков",
  },
  {
    age: "С 6 класса",
    title: "Писать программы на Python",
    detail: "Учиться решать задачи, работать с данными, использовать условия, циклы, функции и коллекции. Код становится инструментом решения задач, а не только создания игры.",
    href: "/programmist",
    label: "Программа «Программист»",
  },
  {
    age: "7–8 класс и старше",
    title: "Расти в инженерии",
    detail: "После основ Python — алгоритмы, ООП, Git и самостоятельная работа над проектами. Для старших школьников есть веб-разработка.",
    href: "/ekspert",
    label: "Программа «Эксперт»",
  },
];

const FAQ = [
  {
    q: "На каком языке проходит обучение?",
    a: "Ментор объясняет задания и общается с ребёнком на русском языке. Команды и синтаксис языков программирования остаются настоящими, как в реальных программах.",
  },
  {
    q: "Как подберёте программу, если ребёнок учится не в российской школе?",
    a: "Нам важно не название класса в местной системе, а возраст ребёнка, школьная ступень, опыт и то, что он уже умеет. Начинаем обучение с уровня, соответствующего российскому 3 классу, а точное направление подбираем после знакомства.",
  },
  {
    q: "Как согласовать время занятий из другой страны?",
    a: "При записи укажите страну и город или ваш часовой пояс, а также удобное местное время. Мы проверим доступные часы с учётом расписания ментора и предложим подходящий вариант. Не все часы могут быть доступны.",
  },
  {
    q: "Что нужно для пробного урока?",
    a: "Компьютер или ноутбук с интернетом. Урок длится 45 минут онлайн с ментором: ребёнок познакомится с форматом и попробует практическое задание.",
  },
  {
    q: "Как оплачивать занятия, если мы живём за границей?",
    a: "Актуальные условия зависят от выбранной программы. При записи уточним доступные способы оплаты для вашей страны. Пробный урок бесплатный.",
  },
  {
    q: "Как оставить заявку без российского номера телефона?",
    a: "В этой форме достаточно электронной почты родителя. Если удобнее связаться по иностранному телефону, добавьте его с кодом страны в комментарий, вместе со страной и местным временем. Если у вас нет e-mail, обратитесь через контакты академии.",
  },
];

export default function AbroadPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Header />
      <main>
        <section className="relative overflow-hidden py-12 md:py-20">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-32 -right-32 h-[440px] w-[440px] rounded-full bg-[var(--color-violet-100)] opacity-30 blur-3xl" />
          </div>
          <div className="container relative">
            <nav aria-label="Хлебные крошки" className="flex flex-wrap gap-2 text-sm text-[var(--color-text-secondary)] mb-8">
              <Link href="/" className="hover:underline">Главная</Link><span aria-hidden="true">/</span>
              <Link href="/programmirovanie-dlya-detej" className="hover:underline">Программирование для детей</Link><span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-[var(--color-brand)]">За рубежом</span>
            </nav>
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 rounded-2xl bg-[var(--color-bg-subtle)] px-3 py-2 text-sm font-semibold text-[var(--color-brand)] mb-4"><GlobeHemisphereEast size={20} aria-hidden="true" /> Русский язык · онлайн · с 3 класса</p>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-[var(--color-text-primary)] mb-5">
                  Программирование на русском для детей <span className="text-[var(--color-brand)]">за рубежом</span>
                </h1>
                <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
                  Живёте в другой стране, а ребёнку удобнее разбирать сложные задачи на русском? В TirSkix Academy мы развиваем математическое, алгоритмическое и инженерное мышление через настоящие программы и проекты. Занятия проходят онлайн с живым ментором.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <TrackedLink href="#trial" eventName="cta_click" eventParams={{ location: "abroad_hero" }} className={buttonClass("primary", "lg", "px-4 max-w-full text-center")}>Бесплатный пробный урок <ArrowRight size={20} aria-hidden="true" className="shrink-0" /></TrackedLink>
                  <a href="#tracks" className={buttonClass("outline", "lg", "px-4 max-w-full text-center")}>Как выбрать курс</a>
                </div>
                <p className="mt-4 text-sm text-[var(--color-text-secondary)]">Ребёнку удобнее заниматься на английском? <Link href="/en" hrefLang="en" lang="en" className="font-bold text-[var(--color-brand)] underline underline-offset-4">English-language programmes →</Link></p>
              </div>
              <div className="min-w-0 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-8 shadow-[var(--shadow-card)]">
                <h2 className="text-2xl font-extrabold mb-5 text-[var(--color-text-primary)]">Подходит семье, если важно</h2>
                <ul className="space-y-5">
                  {[
                    [BookOpenText, "Понимать по-русски", "Ребёнку не нужно сначала осваивать незнакомый язык объяснения, чтобы разобраться в алгоритмах."],
                    [Users, "Учиться с человеком", "Ментор видит, где ученик затрудняется, задаёт вопросы и помогает найти ошибку."],
                    [Clock, "Учитывать местное время", "При записи сообщите часовой пояс и удобное время. Согласуем слот с учётом доступности."],
                  ].map(([Icon, title, detail]) => {
                    const ItemIcon = Icon as typeof BookOpenText;
                    return <li key={String(title)} className="flex gap-3 items-start"><ItemIcon size={22} weight="duotone" aria-hidden="true" className="shrink-0 text-[var(--color-brand)] mt-1" /><div><h3 className="font-bold text-[var(--color-text-primary)] mb-1">{String(title)}</h3><p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">{String(detail)}</p></div></li>;
                  })}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-bg-subtle)] py-14 md:py-20" aria-labelledby="thinking-title">
          <div className="container max-w-5xl">
            <h2 id="thinking-title" className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-4">Не только игры: учим думать как разработчик</h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">Важен навык, который ребёнок может перенести в другую задачу и язык программирования. Например, чтобы персонаж игры дошёл до цели, нужно представить задачу, выбрать алгоритм, написать команды, проверить результат и объяснить свой выбор.</p>
            <ol className="grid gap-4 sm:grid-cols-3">
              {[
                ["1. Разобрать задачу", "Понять данные и ограничения, спланировать решение. Геометрия, логика и вычисления связываются с реальной задачей."],
                ["2. Реализовать", "Перевести идею в блоки или текстовый код, постепенно научиться работать с условиями, циклами и функциями."],
                ["3. Проверить и объяснить", "Найти ошибку, испытать решение на других данных, понять, почему результат получился именно таким."],
              ].map(([title, detail]) => (
                <li key={title} className="min-w-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <h3 className="font-extrabold mb-2 text-[var(--color-text-primary)]">{title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="tracks" aria-labelledby="track-title" className="scroll-mt-24 py-14 md:py-20">
          <div className="container max-w-5xl">
            <h2 id="track-title" className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-3">Как выбрать программу, если ребёнок учится за границей?</h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">Классы в разных системах образования могут не совпадать. Ориентируемся на школьную ступень, опыт и понимание ребёнком задач, а не только цифру в дневнике. Вот примеры траекторий по российским классам.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {TRACKS.map((t) => (
                <article key={t.title} className="min-w-0 flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-6 shadow-[var(--shadow-card)]">
                  <p className="self-start rounded-full bg-[var(--color-bg-subtle)] px-3 py-1 mb-3 text-xs font-semibold text-[var(--color-text-secondary)]">{t.age}</p>
                  <h3 className="font-extrabold text-xl text-[var(--color-text-primary)] mb-2">{t.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] mb-4 flex-1">{t.detail}</p>
                  <Link href={t.href} className="inline-flex items-center gap-2 min-h-11 font-semibold text-sm text-[var(--color-brand)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">{t.label}<ArrowRight size={16} aria-hidden="true" className="shrink-0" /></Link>
                </article>
              ))}
            </div>
            <p className="mt-6 text-[var(--color-text-secondary)]">Если ребёнок готовится именно к российским экзаменам, у нас есть <Link href="/podgotovka-k-oge-po-informatike" className="text-[var(--color-brand)] underline underline-offset-4 font-semibold">ОГЭ</Link> и <Link href="/podgotovka-k-ege-po-informatike" className="text-[var(--color-brand)] underline underline-offset-4 font-semibold">ЕГЭ по информатике</Link>. Для старших школьников есть <Link href="/napravleniya-razrabotki" className="text-[var(--color-brand)] underline underline-offset-4 font-semibold">Frontend и Backend</Link>. Все условия и цены — на <Link href="/programmirovanie-dlya-detej" className="text-[var(--color-brand)] underline underline-offset-4 font-semibold">страницах программ</Link>.</p>
          </div>
        </section>

        <section className="bg-[var(--color-bg-subtle)] py-14 md:py-20" aria-labelledby="outcomes-title">
          <div className="container max-w-5xl">
            <h2 id="outcomes-title" className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-4">К чему может привести системное обучение</h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">Мы ценим самостоятельное решение задач: от первых работающих проектов до олимпиад и экзаменов. Среди опубликованных результатов наших учеников — 98 баллов ЕГЭ по информатике, 19 из 21 на ОГЭ с нулевого уровня, поступления без вступительных испытаний на основании олимпиад.</p>
            <p className="text-sm text-[var(--color-text-secondary)] mb-6">Это конкретные примеры, а не обещание такого же результата каждому ученику.</p>
            <Link href="/dostizheniya-uchenikov" className={buttonClass("outline", "md", "max-w-full text-center")}>Истории и достижения учеников <ArrowRight size={16} aria-hidden="true" className="shrink-0" /></Link>
          </div>
        </section>

        <section id="trial" aria-labelledby="trial-title" className="scroll-mt-24 py-14 md:py-20">
          <div className="container max-w-5xl grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand)] mb-3"><Code size={20} aria-hidden="true" /> 45 минут онлайн</p>
              <h2 id="trial-title" className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-4">Познакомьтесь с академией на бесплатном уроке</h2>
              <ol className="space-y-4 text-[var(--color-text-secondary)] leading-relaxed mb-6 list-decimal pl-5">
                <li>Оставьте e-mail родителя. В комментарии сообщите страну, город или часовой пояс, удобное местное время и при желании телефон с кодом страны.</li>
                <li>Мы свяжемся с вами по указанному контакту и согласуем доступный слот с ментором. Для занятия нужен компьютер или ноутбук с интернетом.</li>
                <li>Ребёнок попробует практическое задание на русском языке. После урока обсудим направление, расписание и условия дальнейшего обучения.</li>
              </ol>
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-5 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                <h3 className="font-bold text-[var(--color-text-primary)] mb-2">Если вы не в России</h3>
                <p>Пробный урок бесплатный. При записи уточним доступные способы оплаты для вашей страны. Не указывайте данные банковских карт в форме.</p>
              </div>
              <p className="mt-5 text-sm text-[var(--color-text-secondary)]">Можно также обратиться через <Link href="/kontakty" className="text-[var(--color-brand)] underline underline-offset-4 font-semibold">контакты академии</Link>.</p>
            </div>
            <div className="min-w-0 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-8 shadow-[var(--shadow-card)]">
              <h3 className="text-xl font-extrabold text-[var(--color-text-primary)] mb-5">Записаться на пробный урок</h3>
              <TrialForm international />
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="py-14 md:py-20 bg-[var(--color-bg-subtle)]">
          <div className="container max-w-3xl">
            <h2 id="faq-title" className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-6">Вопросы семей за рубежом</h2>
            <div className="space-y-3">
              {FAQ.map((item) => (
                <details key={item.q} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <summary className="cursor-pointer font-semibold text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4">{item.q}</summary>
                  <p className="pt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">{item.a}</p>
                </details>
              ))}
            </div>
            <TrackedLink href="#trial" eventName="cta_click" eventParams={{ location: "abroad_faq" }} className={buttonClass("primary", "md", "mt-6 max-w-full text-center")}>Записаться бесплатно <ArrowRight size={16} aria-hidden="true" className="shrink-0" /></TrackedLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
