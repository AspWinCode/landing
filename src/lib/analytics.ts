declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    ym?: (...args: unknown[]) => void;
    __YM_ID__?: string;
  }
}

export type EventParams = Record<string, string | number | boolean>;

// Keep a small, short-lived in-memory queue for early interactions, while
// the existing afterInteractive counters initialise. Never persist payloads.
type PendingEvent = { name: string; params: EventParams; expires: number; ga: boolean; ym: boolean };
const pending: PendingEvent[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;

function flushEvents() {
  const now = Date.now();
  for (const event of pending) {
    if (event.expires <= now) continue;
    if (!event.ga && typeof window.gtag === "function") {
      event.ga = true;
      try { window.gtag("event", event.name, event.params); } catch { /* analytics is optional */ }
    }
    if (!event.ym && typeof window.ym === "function" && window.__YM_ID__) {
      event.ym = true;
      try { window.ym(window.__YM_ID__, "reachGoal", event.name, event.params); } catch { /* analytics is optional */ }
    }
  }
  for (let i = pending.length - 1; i >= 0; i--) {
    if (pending[i].expires <= now || (pending[i].ga && pending[i].ym)) pending.splice(i, 1);
  }
  if (pending.length && !timer) {
    timer = setTimeout(() => { timer = undefined; flushEvents(); }, 200);
  }
}

export function trackEvent(name: string, params: EventParams = {}) {
  if (typeof window === "undefined") return;
  if (pending.length >= 100) pending.shift();
  pending.push({ name, params: { ...params }, expires: Date.now() + 5000, ga: false, ym: false });
  flushEvents();
}
