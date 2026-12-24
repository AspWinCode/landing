import Image from "next/image";
import Link from "next/link";

const LINKS: readonly [string, string][] = [
  ["Coding courses", "/en/courses"], ["Beginner", "/en/beginner"], ["Python", "/en/programmer"],
  ["Advanced", "/en/advanced"], ["Web development", "/en/development"], ["Individual lessons", "/en/individual"],
  ["About us", "/en/about"], ["Student results", "/en/results"], ["Free trial", "/en/trial"],
  ["FAQ", "/en/faq"], ["Contact", "/en/contact"],
];

export function EnglishFooter({ email }: { email: string }) {
  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
      <div className="container py-10 md:py-14">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1.5fr_1fr] mb-10">
          <div className="min-w-0">
            <Link href="/en" aria-label="TirSkix Academy home"><Image src="/logo-en.svg" alt="TirSkix Academy" width={405} height={84} className="site-logo w-auto h-8 mb-4" /></Link>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-sm">Live online programming for school students from Grade 3. Mathematical reasoning, problem-solving, engineering and real projects.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="text-sm uppercase tracking-wide font-extrabold mb-4">Explore</h2>
            <ul className="grid grid-cols-2 gap-3 text-sm text-[var(--color-text-secondary)]">
              {LINKS.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-[var(--color-brand)] hover:underline">{label}</Link></li>)}
            </ul>
          </nav>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold uppercase tracking-wide mb-4">Get in touch</h2>
            <a href={`mailto:${email}`} className="text-sm break-all text-[var(--color-brand)] underline underline-offset-4">{email}</a>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">Based in Irkutsk, Russia. Online lessons for families abroad.</p>
            <Link href="/programmirovanie-na-russkom-za-rubezhom" hrefLang="ru" lang="ru" className="text-sm inline-block text-[var(--color-brand)] underline underline-offset-4 mt-3">Обучение на русском за рубежом</Link>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-3 justify-between text-xs text-[var(--color-text-muted)] pt-6 border-t border-[var(--color-border)]">
          <p>© {new Date().getFullYear()} TirSkix Academy. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/en/privacy" className="hover:underline">Privacy information</Link>
            <Link href="/legal/terms" hrefLang="ru" className="hover:underline">Terms (Russian)</Link>
            <Link href="/legal/oferta" hrefLang="ru" className="hover:underline">Public offer (Russian)</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
