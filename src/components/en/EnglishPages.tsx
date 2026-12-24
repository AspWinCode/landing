import Link from "next/link";
import { ArrowRight, BookOpenText, BracketsCurly, CheckCircle, Clock, Code, GitBranch, GlobeHemisphereWest, GraduationCap, Laptop, Lightbulb, Users } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "@/components/ui/Button";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { PROGRAMS, FAQS, type EnglishSection } from "@/lib/english-content";

const title = "text-3xl md:text-4xl font-extrabold tracking-tight mb-4";
const copy = "text-[var(--color-text-secondary)] leading-relaxed";
const card = "min-w-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-6 shadow-[var(--shadow-card)]";
const steps = [
  ["01", "Understand the problem", "Ask what needs to happen, what information is available and what rules the solution must follow."],
  ["02", "Design and code", "Describe the steps as an algorithm, then implement the idea using blocks or real text-based code."],
  ["03", "Test, debug, explain", "Try different inputs, investigate bugs and explain why the result works. Build skills that transfer to new challenges."],
];

export function TrialCta({ location, className }: { location: string; className?: string }) {
  return <TrackedLink eventName="cta_click" eventParams={{ location, language: "en" }} href="/en/trial" className={buttonClass("primary", "lg", `text-center px-4 sm:px-7 max-w-full ${className ?? ""}`)}>Book a free lesson <ArrowRight size={20} aria-hidden="true" className="shrink-0" /></TrackedLink>;
}

function Programs({ programs = PROGRAMS, heading = "One school, a path for every level" }: { programs?: readonly { title: string; detail: string; href?: string; age?: string; tools?: string[] }[]; heading?: string }) {
  return (
    <section className="py-14 md:py-20" id="programmes" aria-labelledby="programmes-title">
      <div className="container">
        <h2 id="programmes-title" className={title}>{heading}</h2>
        <p className={`${copy} mb-8 max-w-3xl`}>Grade labels are a guide, not a strict requirement. We recommend a suitable level after meeting your child and confirm English-speaking mentor availability.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {programs.map((program, i) => <article key={program.title} className={`${card} flex flex-col ${programs.length === 5 && i >= 3 ? "lg:col-span-3" : "lg:col-span-2"}`}>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-sm font-extrabold text-[var(--color-brand)]">0{i + 1}</span>
              {program.age && <span className="rounded-full bg-[var(--color-bg-muted)] text-xs font-bold py-1 px-2.5 text-[var(--color-text-secondary)]">{program.age}</span>}
            </div>
            <h3 className="text-xl font-extrabold mb-3">{program.title}</h3>
            <p className={`text-sm leading-relaxed ${copy} flex-1`}>{program.detail}</p>
            {program.tools && <ul aria-label="Tools" className="flex flex-wrap gap-2 mt-4">{program.tools.map(tool => <li key={tool} className="text-xs px-2 py-1 rounded-md bg-[var(--color-bg-subtle)] text-[var(--color-text-secondary)]">{tool}</li>)}</ul>}
            {program.href && <Link href={program.href} className="inline-flex items-center gap-2 font-semibold text-sm text-[var(--color-brand)] mt-5 min-h-11 underline underline-offset-4">Explore {program.title.toLowerCase()} <ArrowRight size={16} aria-hidden="true" /></Link>}
          </article>)}
        </div>
      </div>
    </section>
  );
}

function TeachingSteps() {
  return (
    <section className="bg-[var(--color-bg-subtle)] py-14 md:py-20" aria-labelledby="approach-title">
      <div className="container">
        <div className="max-w-3xl mb-8">
          <h2 id="approach-title" className={title}>Not just games. The thinking behind every program.</h2>
          <p className={copy}>Building something fun is a powerful motivation. But our main goal is to help children understand algorithms, mathematics and engineering habits they can use in a completely new situation.</p>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(([number, heading, detail]) => <li key={number} className={card}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-bg-muted)] font-extrabold text-[var(--color-brand)] mb-4">{number}</span>
            <h3 className="text-xl font-extrabold mb-2">{heading}</h3>
            <p className={`text-sm ${copy}`}>{detail}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}

export function LicenseInfo() {
  return <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-8 min-w-0" aria-labelledby="license-title">
    <GraduationCap size={30} weight="duotone" className="text-[var(--color-brand)] mb-3" aria-hidden="true" />
    <h2 id="license-title" className="text-xl font-extrabold mb-2">Licensed supplementary education provider in Russia</h2>
    <p className={`text-sm ${copy} mb-4`}>TirSkix Academy operates through individual entrepreneur Kirill Sergeevich Tirskikh. The supplementary education licence was issued by the Ministry of Education of the Irkutsk Region on 6 February 2024. This is a Russian licence, not US or other foreign school accreditation.</p>
    <p className="font-bold break-words mb-3">Licence No. <span lang="ru">Л035-01220-38/01046753</span></p>
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--color-brand)]">
      <li><a href="/documents/license-extract-public.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Public extract (PDF, Russian)</a></li>
      <li><a href="https://islod.obrnadzor.gov.ru/rlic/details/248be10f-bccc-4089-46da-90db986ac6f7/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Official registry (Russian)</a></li>
    </ul>
  </section>;
}

export function EnglishHome() {
  return <main id="main-content">
    <section className="relative overflow-hidden py-12 md:py-20 lg:py-24 bg-gradient-to-br from-[var(--color-bg)] to-[var(--color-bg-subtle)]">
      <div className="container grid gap-10 lg:grid-cols-[1.05fr_.95fr] items-center">
        <div className="min-w-0">
          <p className="inline-flex items-center flex-wrap gap-2 rounded-full bg-[var(--color-bg-muted)] text-sm font-bold text-[var(--color-brand)] px-4 py-2 mb-5"><GlobeHemisphereWest size={18} aria-hidden="true" /> Live online · Grade 3+ · English &amp; Russian</p>
          <h1 className="font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl mb-6 leading-[1.08]">Learn to code.<br /><span className="text-[var(--color-brand)]">Think like an engineer.</span></h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6 max-w-xl">At TirSkix Academy, children learn to reason mathematically, solve problems and create real programs. From the first visual blocks to Python, algorithms and software projects, each step builds toward independent thinking.</p>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <TrialCta location="en_home_hero" />
            <Link href="/en/courses" className={buttonClass("outline", "lg", "text-center px-4 sm:px-6")}>Explore courses</Link>
          </div>
          <p className="text-sm text-[var(--color-text-muted)] flex flex-wrap gap-x-3 gap-y-1"><span>✓ Free 45-minute introductory lesson</span><span>✓ No obligation to continue</span></p>
        </div>
        {/* An educational example, not a stock photograph or a false student outcome. */}
        <div className="min-w-0 rounded-3xl border border-[var(--color-border-strong)] bg-[#160d2b] text-white shadow-[var(--shadow-card-hover)] p-5 sm:p-8 overflow-hidden">
          <div className="flex items-center justify-between gap-2 text-xs sm:text-sm text-violet-200 mb-5">
            <span className="inline-flex gap-1.5" aria-hidden="true"><i className="w-2.5 h-2.5 rounded-full bg-red-400" /><i className="w-2.5 h-2.5 rounded-full bg-amber-400" /><i className="w-2.5 h-2.5 rounded-full bg-green-400" /></span>
            <span>Example learning challenge</span>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-5 mb-4">
            <p className="text-xs font-bold text-violet-200 uppercase tracking-wider mb-3">Mission · Count the stars</p>
            <p className="text-white font-semibold mb-4">How can a program count the stars in a list?</p>
            <pre className="whitespace-pre-wrap break-words text-sm sm:text-base leading-relaxed font-mono text-green-200"><code>{'stars = ["★", "·", "★", "★"]\ncount = 0\nfor item in stars:\n    if item == "★":\n        count += 1\nprint(count)'}</code></pre>
            <p className="mt-4 text-xs text-violet-200 font-mono">Output: <span className="text-white font-bold">3</span></p>
          </div>
          <div className="grid grid-cols-3 gap-2" aria-label="The skills practised in this example">
            {[["Plan", Lightbulb], ["Code", Code], ["Test", CheckCircle]].map(([label, Icon]) => {
              const ItemIcon = Icon as typeof Lightbulb;
              return <div key={String(label)} className="rounded-xl border border-white/15 bg-white/5 text-center p-2.5"><ItemIcon size={20} className="mx-auto mb-2 text-violet-200" aria-hidden="true"/><p className="text-sm font-bold text-white">{String(label)}</p></div>;
            })}
          </div>
        </div>
      </div>
    </section>
    <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]" aria-label="Learning format">
      <div className="container py-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[[Users,"Live mentor","Real feedback"],[BracketsCurly,"Real code","From blocks to Python"],[GitBranch,"Three stages","A connected pathway"],[Clock,"Your time zone","Schedule by arrangement"]].map(([Icon, heading, sub]) => {
          const ItemIcon = Icon as typeof Users;
          return <div key={String(heading)} className="flex gap-2.5 items-center min-w-0"><ItemIcon size={26} weight="duotone" className="text-[var(--color-brand)] shrink-0" aria-hidden="true" /><div className="min-w-0"><p className="font-bold text-sm">{String(heading)}</p><p className="text-xs text-[var(--color-text-muted)]">{String(sub)}</p></div></div>;
        })}
      </div>
    </section>
    <Programs />
    <TeachingSteps />
    <section className="py-14 md:py-20" aria-labelledby="international-title">
      <div className="container grid gap-8 lg:grid-cols-2 items-start">
        <div>
          <p className="text-sm font-bold text-[var(--color-brand)] mb-3 uppercase tracking-wide">For families abroad</p>
          <h2 id="international-title" className={title}>Start from anywhere, learn with a real person</h2>
          <p className={`${copy} mb-6`}>We can arrange English- or Russian-language instruction. Let us know your child’s age and experience, country, time zone and preferred lesson times. We will confirm a suitable mentor and class before enrollment.</p>
          <div className="space-y-4">
            {[[Laptop,"What you need","A laptop or desktop computer, internet connection and a browser."], [BookOpenText,"Where to start","A practical 45-minute trial to explore the learning format and find your level."], [Clock,"Times and payment","We confirm available slots, ongoing course fees and payment methods for your country before you decide."]].map(([Icon, label, detail]) => {
              const ItemIcon = Icon as typeof Laptop;
              return <div key={String(label)} className="flex gap-3 items-start"><ItemIcon size={24} className="text-[var(--color-brand)] mt-1 shrink-0" weight="duotone" aria-hidden="true" /><div><h3 className="font-extrabold mb-1">{String(label)}</h3><p className={`text-sm ${copy}`}>{String(detail)}</p></div></div>;
            })}
          </div>
        </div>
        <LicenseInfo />
      </div>
    </section>
    <section className="py-14 bg-[var(--color-bg-subtle)]" aria-labelledby="home-faq-title">
      <div className="container max-w-4xl">
        <h2 id="home-faq-title" className={title}>Questions before the first lesson</h2>
        <FaqItems items={FAQS.slice(0, 6)} />
        <Link href="/en/faq" className="text-[var(--color-brand)] font-bold underline underline-offset-4 mt-6 inline-block">All frequently asked questions →</Link>
      </div>
    </section>
    <ClosingCta location="en_home_end" />
  </main>;
}

export function FaqItems({ items }: { items: readonly { title: string; detail: string }[] }) {
  return <div className="space-y-3">{items.map(item => <details key={item.title} className={card}><summary className="font-bold cursor-pointer">{item.title}</summary><p className={`mt-3 text-sm ${copy}`}>{item.detail}</p></details>)}</div>;
}

export function ClosingCta({ location }: { location: string }) {
  return <section aria-labelledby="start-title" className="py-12 md:py-20">
    <div className="container">
      <div className="rounded-3xl bg-[var(--color-bg-muted)] border border-[var(--color-border)] px-5 py-10 md:p-12 text-center">
        <h2 id="start-title" className={title}>Find out what your child can create.</h2>
        <p className={`${copy} max-w-xl mx-auto mb-6`}>Book a free 45-minute introductory lesson with a mentor. No commitment to continue.</p>
        <TrialCta location={location} />
      </div>
    </div>
  </section>;
}

export function EnglishContentPage({ slug, section }: { slug: string; section: EnglishSection }) {
  return <main id="main-content">
    <section className="py-12 md:py-20 bg-gradient-to-br from-[var(--color-bg)] to-[var(--color-bg-subtle)]">
      <div className="container max-w-5xl">
        <nav className="text-sm mb-7 text-[var(--color-text-muted)] flex flex-wrap gap-2" aria-label="Breadcrumb"><Link className="hover:underline" href="/en">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{section.kicker}</span></nav>
        <p className="text-sm font-bold uppercase tracking-wide text-[var(--color-brand)] mb-4">{section.kicker}</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 max-w-4xl">{section.title}</h1>
        <p className={`text-lg ${copy} max-w-3xl mb-6`}>{section.intro}</p>
        <ul className="flex flex-wrap gap-2 mb-7">{section.highlights.map(value => <li key={value} className="rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-text-secondary)]">{value}</li>)}</ul>
        <TrialCta location={`en_${slug}_hero`} />
      </div>
    </section>
    {slug === "courses" ? <Programs programs={section.cards} heading={section.heading} /> :
      <section className="py-14 md:py-20" aria-labelledby="details-title">
        <div className="container max-w-5xl">
          <h2 className={title} id="details-title">{section.heading}</h2>
          {slug === "faq" ? <FaqItems items={section.cards} /> :
            <div className="grid gap-4 sm:grid-cols-2">
              {section.cards.map((item, index) => <article key={item.title} className={`${card} flex flex-col`}>
                <p className="text-xs font-bold text-[var(--color-brand)] mb-3 uppercase tracking-wide">{item.age || `0${index + 1}`}</p>
                <h3 className="text-xl font-extrabold mb-3">{item.title}</h3><p className={`${copy} text-sm flex-1`}>{item.detail}</p>
                {item.tools && <ul aria-label="Tools" className="flex flex-wrap gap-2 mt-4">{item.tools.map(tool => <li key={tool} className="bg-[var(--color-bg-subtle)] text-xs rounded-md px-2 py-1">{tool}</li>)}</ul>}
                {item.href && <Link href={item.href} className="inline-flex items-center gap-2 min-h-11 text-[var(--color-brand)] font-semibold underline underline-offset-4 mt-3">Explore the course <ArrowRight size={16} aria-hidden="true" /></Link>}
              </article>)}
            </div>}
          {slug === "results" && <p className={`mt-5 text-sm ${copy}`}>These are individual examples from the academy in Russia, not guarantees of similar results or foreign school qualifications.</p>}
        </div>
      </section>}
    {section.project && <section className="bg-[var(--color-bg-subtle)] py-14 md:py-20" aria-labelledby="project-title"><div className="container max-w-5xl">
      <p className="text-xs uppercase tracking-wide font-bold text-[var(--color-brand)] mb-3">Example learning project</p>
      <h2 id="project-title" className={title}>{section.project.title}</h2>
      <p className={`${copy} mb-6`}>{section.project.detail}</p>
      <ol className="grid gap-3 md:grid-cols-3">{section.project.steps.map((step, index) => <li key={step} className={card}><span className="font-extrabold text-[var(--color-brand)] block mb-3">Step {index+1}</span><p className={copy}>{step}</p></li>)}</ol>
    </div></section>}
    {slug === "about" && <div className="container max-w-5xl"><LicenseInfo /></div>}
    {section.next && <div className="container max-w-5xl pt-8"><Link href={section.next.href} className={buttonClass("outline", "md", "max-w-full text-center px-4")}>{section.next.label} <ArrowRight size={16} aria-hidden="true" className="shrink-0"/></Link></div>}
    <ClosingCta location={`en_${slug}_end`} />
  </main>;
}
