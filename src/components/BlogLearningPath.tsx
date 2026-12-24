import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "@/components/ui/Button";
import type { BlogLearningPath as LearningPath } from "@/lib/blog-learning-paths";
import type { PortalPostSummary } from "@/lib/portal";

export function BlogPractice({ path }: { path: LearningPath }) {
  return (
    <section id="article-practice" aria-labelledby="article-practice-title" className="scroll-mt-24 mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-4 sm:p-6 space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand)]">Попробуй сам</p>
      <h2 id="article-practice-title" className="text-xl font-extrabold text-[var(--color-text-primary)]">{path.title}</h2>
      <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed break-words">{path.task}</p>
      <details className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-3">
        <summary className="cursor-pointer text-sm font-bold text-[var(--color-brand)] focus-visible:outline-2 focus-visible:outline-offset-2">Проверить решение</summary>
        <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed break-words">{path.answer}</p>
      </details>
      <div className="flex flex-wrap gap-x-4 gap-y-2 items-center">
        <Link href={path.trialHref} className="inline-flex items-center gap-1 text-sm font-bold text-[var(--color-brand)] underline underline-offset-4">{path.trialLabel} <ArrowRight size={14} className="shrink-0" aria-hidden="true" /></Link>
        <a href="#article-learning" className="text-sm font-semibold text-[var(--color-text-secondary)] underline underline-offset-4">Как продолжить обучение</a>
      </div>
    </section>
  );
}

export function BlogNextSteps({ path, related }: { path: LearningPath; related: PortalPostSummary[] }) {
  return (
    <section id="article-learning" aria-labelledby="article-learning-title" className="scroll-mt-24 py-10 md:py-12 border-t border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-brand)_5%,transparent)]">
      <div className="container max-w-2xl space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand)] mb-2">От задачи к навыку</p>
          <h2 id="article-learning-title" className="text-2xl font-extrabold text-[var(--color-text-primary)] mb-3">Продолжи с тренером</h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">{path.continuation}</p>
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <Link href={path.trialHref} className={buttonClass("primary", "md", "inline-flex justify-center text-center whitespace-normal")}>
            {path.trialLabel} <ArrowRight size={16} weight="bold" className="shrink-0" aria-hidden="true" />
          </Link>
          <Link href={path.course.href} className={buttonClass("secondary", "md", "inline-flex justify-center text-center whitespace-normal")}>{path.course.label}</Link>
        </div>
        {related.length > 0 && (
          <div className="border-t border-[var(--color-border)] pt-5">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">Продолжить самостоятельно</h3>
            <ul className="list-none space-y-3">
              {related.map((post) => (
                <li key={post.slug}><Link href={`/blog/${post.slug}`} className="text-sm font-semibold text-[var(--color-brand)] underline underline-offset-4 break-words">{post.title}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export function CourseArticleLinks({ links }: { links: readonly { href: string; label: string }[] }) {
  return (
    <section aria-labelledby="course-article-title" className="py-10 border-t border-[var(--color-border)]">
      <div className="container max-w-3xl">
        <h2 id="course-article-title" className="text-2xl font-extrabold text-[var(--color-text-primary)] mb-3">Попробуйте свои силы до занятия</h2>
        <p className="text-[var(--color-text-secondary)] mb-4">Откройте статью, решите небольшую задачу и самостоятельно проверьте ответ.</p>
        <ul className="space-y-3">
          {links.map(({ href, label }) => <li key={href}><Link href={href} className="font-semibold text-[var(--color-brand)] underline underline-offset-4 break-words">{label}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
