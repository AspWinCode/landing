import type { ReactNode } from "react";

export function OgeTrialLink({ children, className }: { children: ReactNode; className: string }) {
  // Full navigation preserves the course query and reliably jumps to the form on mobile.
  // eslint-disable-next-line @next/next/no-html-link-for-pages
  return <a className={className} href="/besplatnyj-probnyj-urok?track=oge#trial-form">{children}</a>;
}
