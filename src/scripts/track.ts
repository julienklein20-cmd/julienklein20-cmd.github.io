// Événements de mesure. Aucun cookie, aucune donnée personnelle : ni adresse email, ni saisie.
// Ajouter ?debug_tracking à une adresse pour voir les événements dans la console.
declare global {
  interface Window {
    umami?: { track: (...args: unknown[]) => void };
    __events?: { name: string; data: Record<string, string> }[];
  }
}

const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
const SEGMENTS = ['agences', 'collectifs', 'recruteurs'];
const url = new URL(location.href);
const debug = url.searchParams.has('debug_tracking');

// Les UTM de la page d'arrivée suivent la visite (onglet en cours uniquement, effacés à sa fermeture).
let utm: Record<string, string> = {};
try {
  utm = JSON.parse(sessionStorage.getItem('utm') || '{}');
  const found = Object.fromEntries(UTM.flatMap((k) => (url.searchParams.get(k) ? [[k, url.searchParams.get(k)!]] : [])));
  if (Object.keys(found).length) sessionStorage.setItem('utm', JSON.stringify((utm = found)));
} catch { /* stockage indisponible : les UTM restent ceux de l'adresse */ }

const service = document.body.dataset.service || '';
const caseStudy = location.pathname.match(/^\/usecases\/([^/]+)\/?$/)?.[1] || '';
const segmentOf = (hash: string) => (SEGMENTS.includes(hash.slice(1)) ? hash.slice(1) : '');

function send(name: string, data: Record<string, string> = {}) {
  const payload = Object.fromEntries(
    Object.entries({ page_path: location.pathname, service, partner_segment: segmentOf(location.hash), case_study: caseStudy, ...utm, ...data }).filter(([, v]) => v),
  );
  (window.__events ||= []).push({ name, data: payload });
  if (debug) console.log('[tracking]', name, payload);
  // page_view = page vue native d'Umami (elle n'est pas envoyée une seconde fois comme événement).
  if (name === 'page_view') window.umami?.track();
  else window.umami?.track(name, payload);
}

function views() {
  send('page_view');
  if (service && service !== 'services') send('service_view');
  if (service === 'partners' && segmentOf(location.hash)) send('partner_segment_view');
  if (caseStudy) send('case_study_view');
}

// Umami se charge en différé : on attend sa disponibilité avant d'envoyer les vues.
const loader = document.querySelector<HTMLScriptElement>('script[data-website-id]');
if (loader && !window.umami) {
  loader.addEventListener('load', views);
  loader.addEventListener('error', views);
} else views();

function onClick(e: Event) {
  const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a) return;
  const raw = a.getAttribute('href')!;
  const text = (a.textContent || '').replace(/[↗↘←]/g, '').replace(/\s+/g, ' ').trim();
  const data = {
    cta_location: a.closest<HTMLElement>('[data-loc]')?.dataset.loc || (a.closest('header') && 'header') || (a.closest('footer') && 'footer') || 'content',
    cta_label: text.includes('@') ? 'email' : text.slice(0, 80),
    ...(a.dataset.offer ? { service: a.dataset.offer } : {}),
  };
  const segment = segmentOf(a.hash || '');
  if (segment && a.pathname === '/services/partners/') send('partner_segment_click', { ...data, partner_segment: segment });
  else if (raw.startsWith('mailto:')) send('contact_click', data);
  else if (a.hostname === 'calendly.com') {
    // Calendly reçoit les UTM de la campagne.
    const to = new URL(a.href);
    for (const [k, v] of Object.entries(utm)) to.searchParams.set(k, v);
    a.href = to.href;
    send('booking_click', data);
  } else if (a.hostname.endsWith('linkedin.com')) send('linkedin_click', data);
}
document.addEventListener('click', onClick);
document.addEventListener('auxclick', (e) => (e as MouseEvent).button === 1 && onClick(e));

export {};
