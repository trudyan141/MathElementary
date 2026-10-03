const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: Gtag;
  }
}

let visitTracked = false;

/** Count one Game visit per app launch; never send child, level, screen, or answer data. */
export function trackGameVisit() {
  if (visitTracked || typeof window === 'undefined' || !/^G-[A-Z0-9]+$/i.test(GA_ID)) return;
  visitTracked = true;

  window.dataLayer ||= [];
  window.gtag ||= function (...args: unknown[]) { window.dataLayer!.push(args); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: `${window.location.origin}/`,
  });
  window.gtag('event', 'game_visit', { page_location: `${window.location.origin}/` });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}
