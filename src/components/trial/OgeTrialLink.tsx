import type { ReactNode } from "react";

export function OgeTrialLink({ children, className }: { children: ReactNode; className: string }) {
  // Start directly at the preselected form, including its fragment, on a fresh page load.
  return <a className={className} href="/besplatnyj-probnyj-urok?track=oge#trial-form">{children}</a>;
}
