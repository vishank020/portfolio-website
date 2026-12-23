// Google Analytics 4. Loads only in production builds that have VITE_GA_ID set.
//
// The site uses HashRouter, so routes live after the "#" (e.g. /#/resume). GA4 drops the
// fragment from page_location, which would count every page as the homepage. Instead we
// send page views by hand with a clean, fragment-free URL for each route.

const GA_ID = import.meta.env.VITE_GA_ID;
const enabled = Boolean(GA_ID) && import.meta.env.PROD;

export function initAnalytics() {
  if (!enabled || window.gtag) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // Page views are sent from trackPageView, so turn off the automatic one.
  window.gtag('config', GA_ID, { send_page_view: false });
}

export function trackPageView(route) {
  if (!enabled || !window.gtag) return;

  const base = window.location.pathname.replace(/\/?(index\.html)?$/, '');
  const path = `${base}${route === '/' ? '/' : route}`;

  window.gtag('event', 'page_view', {
    page_title: document.title,
    page_path: path,
    page_location: `${window.location.origin}${path}`,
  });
}
