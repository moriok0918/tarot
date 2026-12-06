// Google Analytics (gtag.js) event helper.
//
// The gtag script and its `config` call live in src/layouts/Layout.astro.
// This helper only fires custom events so the reading funnel is measurable:
// select_spread -> card_drawn -> reading_complete, plus share / save_image
// on the result screen. In GA4, mark `reading_complete` as a key event.
//
// Events must never break the reading flow, so failures are swallowed.

export type AnalyticsParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (command: 'event', eventName: string, params?: AnalyticsParams) => void;
  }
}

export function trackEvent(eventName: string, params: AnalyticsParams = {}): void {
  if (typeof window === 'undefined') return;
  try {
    window.gtag?.('event', eventName, params);
  } catch {
    // Analytics is best-effort only.
  }
}
