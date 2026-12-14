// Offres commerciales et contenus communs aux pages /services/.
// Aucun chiffre ni témoignage inventé : les preuves viennent de work.ts et testimonials.ts.
import { contact, coaching } from './site';
import { missions } from './work';
import { testimonials } from './testimonials';

export const offers = [
  {
    id: 'consulting',
    name: 'Growth Consulting',
    href: '/services/consulting/',
    audience: 'Pour les entreprises, fondateurs et équipes marketing.',
    promise: 'Structurer, piloter et accélérer votre croissance.',
    text: 'Un accompagnement stratégique et opérationnel, de l’acquisition à la rétention, avec un Head of Growth senior à temps partagé.',
    situations: ['Structurer une stratégie Growth', 'Accélérer l’acquisition', 'Améliorer la rentabilité', 'Optimiser la conversion et la rétention'],
  },
  {
    id: 'partners',
    name: 'Growth Partners',
    href: '/services/partners/',
    audience: 'Pour les agences, collectifs et cabinets de recrutement.',
    promise: 'Renforcer vos capacités d’intervention Growth.',
    text: 'Un partenaire senior capable d’intégrer vos équipes, de prendre en charge des problématiques complexes et d’accompagner vos clients.',
    situations: ['Renfort stratégique et opérationnel', 'Gestion de comptes clients', 'Direction Growth externalisée', 'Management de transition'],
  },
  {
    id: 'mentoring',
    name: 'Growth Mentoring',
    href: '/services/mentoring/',
    audience: 'Pour les fondateurs, Growth Managers et responsables marketing.',
    promise: 'Un regard senior sur vos décisions Growth.',
    text: 'Un accompagnement régulier pour challenger votre stratégie, résoudre vos problématiques et développer votre autonomie.',
    situations: ['Prioriser les actions', 'Prendre du recul', 'Challenger une stratégie', 'Monter en compétences'],
  },
];

// Format et tarif du mentoring : test de marché, à valider avant publication. Tout se modifie ici.
export const mentoring = {
  name: 'Growth Mentoring · Monthly',
  price: '400 € HT',
  period: 'par mois',
  items: [
    'Deux sessions individuelles de 60 minutes par mois',
    'Analyse des problématiques et des performances',
    'Challenge stratégique',
    'Aide à la priorisation',
    'Suivi asynchrone limité entre les sessions',
  ],
  oneOff: 'Un besoin ponctuel ? Une session unique reste possible, on en parle lors du premier échange.',
  bookingUrl: coaching.bookingUrl,
};

const mailto = (subject: string) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

// Pas de lien de réservation hors mentoring : ces contacts passent par l'email.
export const links = {
  consulting: mailto('Growth Consulting : planifier un échange'),
  partners: mailto('Growth Partners : échange de 20 minutes'),
  services: mailto('Quel accompagnement Growth choisir ?'),
  email: `mailto:${contact.email}`,
  linkedin: contact.linkedin,
};

export const territories = [
  {
    title: 'Growth Leadership',
    lead: 'Structurer et piloter la croissance.',
    short: 'Audit, stratégie, roadmap, budgets, KPI et coordination des équipes.',
    items: ['Audit et diagnostic', 'Stratégie Growth', 'Roadmap et priorisation', 'Pilotage des budgets et des KPI', 'Coordination des équipes, agences et freelances', 'Organisation des opérations Growth'],
  },
  {
    title: 'Paid Media & Creative Strategy',
    lead: 'Développer une acquisition performante et rentable.',
    short: 'Meta, Google, TikTok Ads, stratégie créative, messaging et creative testing.',
    items: ['Meta Ads, Google Ads, TikTok Ads', 'Architecture des comptes', 'Stratégie de marque et compréhension client', 'Angles marketing et messaging', 'Stratégie créative et creative testing', 'Scaling et rentabilité', 'Collaboration avec les équipes créatives'],
  },
  {
    title: 'Funnel & Lifecycle',
    lead: 'Améliorer la conversion et la valeur client.',
    short: 'Parcours, landing pages, CRO, CRM, segmentation, rétention.',
    items: ['Analyse des parcours', 'Optimisation des landing pages', 'Funnel et CRO', 'CRM et segmentation', 'Activation, rétention, réactivation', 'Automatisation lifecycle'],
  },
  {
    title: 'Growth Systems & AI',
    lead: 'Construire des opérations Growth plus efficaces.',
    short: 'Tracking, data, automatisation, IA appliquée aux opérations marketing.',
    items: ['Tracking', 'Data et activation des données', 'Automatisation des processus', 'Intégration de l’intelligence artificielle', 'Systèmes de production créative', 'Prototypage d’outils métiers', 'Productivité marketing'],
    link: { href: '/ai-systems/', label: 'Voir les systèmes IA : DASH OS' },
  },
];

/** Sélectionne des études de cas existantes et leur ajoute la mise en contexte propre à la page. */
export const proofs = (picks: [slug: string, angle: string][]) =>
  picks.map(([slug, angle]) => ({ ...missions.find((m) => m.slug === slug)!, angle }));

/** Extrait de recommandation, repris mot pour mot depuis testimonials.ts. */
export const quotes = (names: string[]) => names.map((n) => testimonials.find((t) => t.name === n)!);
