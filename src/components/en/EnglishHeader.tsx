"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { List, X, Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { buttonClass } from "@/components/ui/Button";
import { localizedPath } from "@/lib/languages";
import { TrackedLink } from "@/components/analytics/TrackedLink";

const NAV = [
  ["Courses", "/en/courses"], ["How we teach", "/en/about"],
  ["Student results", "/en/results"], ["FAQ", "/en/faq"], ["Contact", "/en/contact"],
];

export function EnglishHeader() {
  const path = usePathname();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-md">
      <div className="container flex items-center justify-between min-h-16 gap-2">
        <Link href="/en" onClick={() => setOpen(false)} aria-label="TirSkix Academy home" className="shrink-0">
          <Image src="/logo-en.svg" alt="TirSkix Academy" width={405} height={84} priority className="site-logo w-auto h-8 hidden sm:block" />
          <span className="flex sm:hidden items-center gap-1.5" aria-hidden="true"><Image src="/icon.svg" alt="" width={24} height={24} priority /><span className="font-extrabold text-[11px] leading-[1.1]">TirSkix<br/>Academy</span></span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV.map(([label, href]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-brand)]">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <Link href={localizedPath(path, "ru")} hrefLang="ru" lang="ru" aria-label="Русская версия" className="rounded-lg text-xs font-extrabold border border-[var(--color-border)] px-2 py-2 hover:text-[var(--color-brand)]">RU</Link>
          <button type="button" onClick={toggle} aria-label={theme === "light" ? "Use dark theme" : "Use light theme"} className="w-8 h-9 sm:w-9 rounded-lg flex justify-center items-center text-[var(--color-text-muted)] hover:text-[var(--color-brand)]">{theme === "light" ? <Moon size={18} weight="fill" /> : <Sun size={18} weight="fill" />}</button>
          <TrackedLink eventName="cta_click" eventParams={{ location: "en_header", language: "en" }} href="/en/trial" className={buttonClass("primary", "sm", "text-xs px-2 sm:text-sm sm:px-4 whitespace-nowrap")}>Free trial</TrackedLink>
          <button type="button" className="lg:hidden w-8 h-9 sm:w-9 flex items-center justify-center rounded-lg hover:bg-[var(--color-bg-subtle)]" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="english-mobile-menu" onClick={() => setOpen(v => !v)}>{open ? <X size={20} /> : <List size={20} />}</button>
        </div>
      </div>
      {open && <nav id="english-mobile-menu" className="lg:hidden border-t border-[var(--color-border)] container py-3 flex flex-col gap-1" aria-label="Mobile navigation">{NAV.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold hover:bg-[var(--color-bg-subtle)]" aria-current={path === href ? "page" : undefined}>{label}</Link>)}</nav>}
    </header>
  );
}
