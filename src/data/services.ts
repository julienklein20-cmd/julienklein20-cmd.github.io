// Offres commerciales et contenus communs aux pages /services/.
// Aucun chiffre ni témoignage inventé : les preuves viennent de work.ts et testimonials.ts.
import { contact, booking } from './site';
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
    'Analyse de vos problématiques Growth',
    'Challenge stratégique',
    'Aide à la priorisation',
    'Développement de votre autonomie',
    'Suivi asynchrone limité',
  ],
  async: 'Entre les sessions, un suivi asynchrone permet de clarifier les points abordés et de répondre à des questions ponctuelles liées à l’accompagnement.',
  excluded: ['L’exécution opérationnelle des campagnes', 'La gestion quotidienne des comptes publicitaires', 'La production de livrables complexes', 'Une disponibilité illimitée'],
  oneOff: 'Un besoin ponctuel ? Une session unique reste possible, on en parle lors du premier échange.',
  bookingUrl: booking.mentoring,
};

const mailto = (subject: string) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

export const links = {
  email: `mailto:${contact.email}`,
  linkedin: contact.linkedin,
};

/** Bouton de prise de contact : réservation si le lien existe, sinon email avec un libellé qui le dit. */
export function collaboration(offer: 'services' | 'consulting' | 'partners', label: string) {
  const subject = { services: 'Quel accompagnement Growth choisir ?', consulting: 'Growth Consulting : parlons de ma croissance', partners: 'Growth Partners : une collaboration' }[offer];
  return booking.collaboration
    ? { href: booking.collaboration, label: 'Planifier un échange de 20 minutes', external: true }
    : { href: mailto(subject), label, external: false };
}

export const territories = [
  {
    title: 'Growth Leadership',
    lead: 'Structurer et piloter la croissance.',
    short: 'Audit, stratégie, roadmap, budgets, KPI et coordination des équipes.',
    items: ['Audit et diagnostic', 'Stratégie Growth', 'Roadmap et priorisation', 'Pilotage des budgets et des KPI', 'Coordination des équipes, agences et freelances', 'Organisation des opérations Growth'],
  },
  {
    title: 'Brand, Creative Strategy & Paid Media',
    lead: 'Comprendre l’audience, trouver le bon message, le tester puis le diffuser.',
    short: 'Audiences, proposition de valeur, positionnement, messaging et angles, traduits en publicités, testés puis diffusés sur Meta, Google et TikTok.',
    items: ['Compréhension des audiences et des problématiques clients', 'Proposition de valeur et positionnement de marque', 'Messaging et angles marketing', 'Stratégie créative et production publicitaire', 'Creative testing', 'Meta Ads, Google Ads, TikTok Ads', 'Architecture des comptes', 'Scaling et rentabilité', 'Collaboration avec les équipes créatives'],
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

/** Sélectionne des études de cas existantes, avec l'angle qu'elles démontrent pour la page. */
export const proofs = (picks: [slug: string, angle: string][]) =>
  picks.map(([slug, angle]) => ({ ...missions.find((m) => m.slug === slug)!, angle }));

/** Extrait de recommandation, repris mot pour mot depuis testimonials.ts. */
export const quotes = (names: string[]) => names.map((n) => testimonials.find((t) => t.name === n)!);
