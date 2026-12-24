"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizedPath } from "@/lib/languages";
import { useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { List, X, Moon, Sun } from "@phosphor-icons/react";

export interface NavLink {
  label: string;
  href: string;
}

interface HeaderClientProps {
  navLinks: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}

export function HeaderClient({ navLinks, ctaLabel, ctaHref }: HeaderClientProps) {
  const { theme, toggle } = useTheme();
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="TirSkix Academy — главная"
        >
          <img src="/logo.svg" alt="TirSkix Academy" width={405} height={84} className="site-logo h-[18px] sm:h-8 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Основное меню">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-brand)] hover:bg-[var(--color-bg-subtle)] rounded-lg transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Link href={localizedPath(path, "en")} hrefLang="en" lang="en" aria-label="English version" className="rounded-lg text-xs font-extrabold border border-[var(--color-border)] px-2 py-2 hover:text-[var(--color-brand)]">EN</Link>
          <button
            onClick={toggle}
            className="w-8 sm:w-9 h-9 flex items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-brand)] transition-colors"
            aria-label={theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"}
          >
            {theme === "light"
              ? <Moon size={18} weight="fill" />
              : <Sun size={18} weight="fill" />}
          </button>

          <TrackedLink
            href={ctaHref}
            className={buttonClass("primary", "sm", "inline-flex text-xs px-2 sm:text-sm sm:px-4 whitespace-nowrap")}
            eventName="cta_click"
            eventParams={{ location: "header" }}
          >
            {ctaLabel}
          </TrackedLink>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="xl:hidden w-8 h-9 sm:w-9 flex items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)] transition-colors"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "xl:hidden overflow-hidden transition-all duration-300 border-t border-[var(--color-border)]",
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
        aria-hidden={!menuOpen}
      >
        <nav className="container py-4 flex flex-col gap-1" aria-label="Мобильное меню">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-3 text-base font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-brand)] hover:bg-[var(--color-bg-subtle)] rounded-xl transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-[var(--color-border)]">
            <TrackedLink
              href={ctaHref}
              className={buttonClass("primary", "md", "w-full")}
              eventName="cta_click"
              eventParams={{ location: "header_mobile_menu" }}
              onClick={() => setMenuOpen(false)}
            >
              {ctaLabel}
            </TrackedLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
