"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";

const KEY = "tirskix_en_analytics";
type Consent = "accepted" | "declined" | "unset";

/** International pages load optional analytics only after a choice. No ad
 * pixels or session recording on this version. All teaching/lead functions
 * work equally well without optional analytics. */
export function EnglishAnalytics({ ga, ym }: { ga: string | null; ym: string | null }) {
  const validGa = ga && /^G-[A-Z0-9]+$/i.test(ga) ? ga : null;
  const validYm = ym && /^\d+$/.test(ym) ? ym : null;
  const [consent, setConsent] = useState<Consent>("unset");
  const [ready, setReady] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      // The preference is a browser-side setting, unavailable to the server.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (stored === "accepted" || stored === "declined") setConsent(stored);
    } catch { /* storage may be unavailable */ }
    setReady(true);
  }, []);

  const choose = (choice: Exclude<Consent, "unset">) => {
    try { localStorage.setItem(KEY, choice); } catch { /* keep this choice in memory */ }
    if (consent === "accepted" && choice === "declined") {
      // Disable future page loads of trackers. Destroy the running Metrica
      // counter and deny GA consent before refreshing the page.
      try { window.gtag?.("consent", "update", {analytics_storage: "denied", ad_storage: "denied"}); } catch {}
      try { if (validYm) window.ym?.(validYm, "destruct"); } catch {}
      window.location.reload();
      return;
    }
    setConsent(choice);
    setExpanded(false);
  };

  if (!ready || (!validGa && !validYm)) return null;
  return (
    <>
      {consent === "accepted" && validGa && <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${validGa}`} strategy="afterInteractive" />
        <Script id="en-ga-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config',${JSON.stringify(validGa)},{allow_google_signals:false,allow_ad_personalization_signals:false});`}
        </Script>
      </>}
      {consent === "accepted" && validYm && <Script id="en-ym-init" strategy="afterInteractive">
        {`window.__YM_ID__=${JSON.stringify(validYm)};(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${validYm},"init",{clickmap:false,trackLinks:false,webvisor:false,accurateTrackBounce:true});`}
      </Script>}
      <aside className="bg-[var(--color-bg-subtle)] border-b border-[var(--color-border)]" aria-label="Privacy preferences">
        <div className="container py-2 text-xs text-[var(--color-text-secondary)]">
          {consent === "unset" || expanded ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between py-2">
              <p>Optional analytics help us understand site use. You can decline without affecting lessons or the trial form. <Link className="underline underline-offset-2" href="/en/privacy">Privacy information</Link>.</p>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button type="button" className="px-3 py-2 rounded-lg border border-[var(--color-border-strong)] font-bold" onClick={() => choose("declined")}>Decline analytics</button>
                <button type="button" className="px-3 py-2 rounded-lg bg-[var(--color-brand)] text-white font-bold" onClick={() => choose("accepted")}>Allow analytics</button>
              </div>
            </div>
          ) : <button type="button" onClick={() => setExpanded(true)} className="underline underline-offset-2 font-semibold">Analytics preferences ({consent})</button>}
        </div>
      </aside>
    </>
  );
}
