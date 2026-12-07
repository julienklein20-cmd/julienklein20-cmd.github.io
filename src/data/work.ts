// Missions clients. Source : les pages missions déjà publiées sur le site.
// Aucun chiffre ajouté. Une mission = un objet ; `caseStudy` alimente le modèle d'étude de cas.
// En attente (non affichés tant qu'on n'a pas les éléments) : période, rôle, visuels de réalisations.

export type Category = 'Growth' | 'Data & CRM' | 'AI & Automation';

export interface KeyResult {
  label: string;
  value: string; // affiché dans le bandeau
  before?: number; // graphique avant/après seulement si before ET after sont documentés
  after?: number;
  format?: (n: number) => string;
}

export interface CaseStudy {
  lead: string;
  context: string;
  objective: string;
  flow?: { title: string; intro: string; lanes: { label: string; steps: string[] }[] };
  phases?: { label: string; title: string }[]; // regroupe les décisions par phase
  decisions: { title: string; text: string; phase?: number }[];
  results: KeyResult[];
  outcomes?: string[]; // résultats qualitatifs documentés
  stack: { name: string; role: string }[];
  learning: string;
}

export interface Mission {
  slug: string;
  client: string;
  logo: string;
  href: string;
  category: Category; // catégorie principale (accueil)
  categories: Category[]; // filtres de la page Work
  sector: string[];
  type: string;
  problem: string;
  summary: string;
  result: string;
  resultLabel: string;
  secondary: string;
  caseStudy?: CaseStudy;
}

const keur = (n: number) => `${n}K€`;
const eur = (n: number) => `${n} €`;

export const missions: Mission[] = [
  {
    slug: 'karnidog',
    client: 'Karnidog',
    logo: '/logo-karnidog.svg',
    href: '/usecases/karnidog/',
    category: 'Growth',
    categories: ['Growth', 'Data & CRM'],
    sector: ['B2C', 'E-commerce', 'DTC'],
    type: 'Coaching growth · Marque · CRM',
    problem: 'Faire grandir une marque portée par une fondatrice seule, sans brûler sa marge en promotions.',
    summary: 'Coaching hebdomadaire de la fondatrice : lecture de la base clients, mails qui font commander, plan CRM et promos, atelier de marque.',
    result: 'CA ×2+',
    resultLabel: 'CA mensuel en deux mois',
    secondary: 'Selon le témoignage de la fondatrice',
    caseStudy: {
      lead: "Je coache Marie, fondatrice de Karnidog, chaque semaine depuis octobre 2026. Je n'opère pas les leviers : je lui donne l'arbitrage et le chiffre qui le fonde. Les décisions restent les siennes.",
      context:
        "Karnidog vend en direct des friandises naturelles pour chiens, et chaque fin d'année un calendrier de l'avent, le Karnidrier. Marie porte seule la marque, avec son chien Buck comme personnage central. Au départ : deux boutiques Shopify séparées, des mails envoyés depuis Shopify, pas encore de publicité Meta.",
      objective: "Restructurer la marque et réussir le lancement du Karnidrier, sans jamais vendre à perte : le coût d'acquisition reste plafonné à la marge produit.",
      flow: {
        title: 'Le parcours client visé',
        intro: "Chaque étape du parcours a son déclencheur dans Klaviyo. L'objectif : qu'un premier achat mène à un avis, puis à un deuxième achat, puis à un abonnement ou à un parrainage.",
        lanes: [
          { label: 'Le parcours', steps: ['Produit découverte', 'Première commande', 'Demande d’avis à J+3', 'Relance de réachat', 'Proposition d’abonnement à la 2e commande'] },
          { label: 'La boucle de recommandation', steps: ['Avis positif', 'Invitation à parrainer', 'Nouveau client', 'Exclu des publicités, suivi en CRM'] },
        ],
      },
      phases: [
        { label: 'Étape 1', title: 'Comprendre la base' },
        { label: 'Étape 2', title: 'Convertir et fidéliser' },
        { label: 'Étape 3', title: 'Construire la marque' },
      ],
      decisions: [
        { phase: 0, title: 'Lire la base avant de promouvoir', text: "Premier constat : l'essentiel des ventes venait de clients qui rachètent. À ce volume, une promotion ne recrute pas, elle fait une remise à des clients déjà acquis. La promo sert donc le panier moyen et la fréquence. L'acquisition passe par le produit d'entrée, l'organique et le parrainage." },
        { phase: 0, title: 'Une seule boutique', text: 'Deux boutiques Shopify, cela voulait dire une attribution cassée, un SEO dilué sur deux domaines et un pixel Meta éclaté. Décision : migrer vers une boutique unique.' },
        { phase: 1, title: 'Des mails qui font commander', text: "Les mails de lancement du Karnidrier donnaient envie, sans faire passer à l'achat. Quatre changements : un bouton dans le premier tiers, un verbe d'achat plutôt que « Découvrir », une date limite réelle répétée dans chaque mail, un registre constant." },
        { phase: 1, title: 'Un plan CRM dans Klaviyo', text: "Migration des mails vers Klaviyo, avec le consentement cadré. Quatre flows : demande d'avis, relance de réachat, proposition d'abonnement à la deuxième commande, invitation à parrainer après un avis positif." },
        { phase: 1, title: 'Des promotions sous contrôle', text: "Deux opérations de remise par an au maximum. Le reste de l'année, un rendez-vous hebdomadaire avec un produit offert dès un seuil, porté par les stories et la communauté. Le mail ne part qu'une semaine sur quatre." },
        { phase: 1, title: 'Les avis clients', text: 'Rendre la fiche Google visible sur la recherche du nom de la marque, puis collecter les avis produit avec Judge.me, dont le plan gratuit suffit, plutôt que Trustpilot.' },
        { phase: 2, title: 'Un atelier de marque', text: "Vue de l'extérieur, Karnidog se lisait comme une boutique bien fournie, pas encore comme une marque : Marie et Buck y apparaissaient peu. Deux séances d'atelier, à partir des avis clients et de la concurrence, pour choisir où planter la marque." },
      ],
      results: [
        { label: 'CA mensuel', value: '×2+ en deux mois' },
      ],
      outcomes: [
        'Plus d’un doublement du CA mensuel en deux mois de collaboration, selon le témoignage de Marie.',
        'Trafic en hausse, réseaux sociaux et communauté réactivés, ventes du Karnidrier à la hauteur des attentes (même source).',
      ],
      stack: [
        { name: 'Shopify', role: 'Boutique' },
        { name: 'Klaviyo', role: 'Mails et flows CRM' },
        { name: 'Judge.me', role: 'Avis produit' },
        { name: 'Google Business Profile', role: 'Avis et recherche de marque' },
        { name: 'Instagram', role: 'Contenu organique' },
      ],
      learning:
        "Marie publie trois à quatre reels par jour. Je lui avais déconseillé ce rythme, et il fonctionne. Coacher, c'est donner un cadre et des chiffres, pas avoir raison à la place de la personne qui connaît ses clients.",
    },
  },
  {
    slug: 'franklin',
    client: 'Franklin',
    logo: '/logo-franklin.png',
    href: '/usecases/franklin/',
    category: 'Growth',
    categories: ['Growth'],
    sector: ['B2C', 'E-commerce'],
    type: 'Paid acquisition · Tracking',
    problem: 'Scaler le paid sans perdre la rentabilité, avec une mesure fiable comme socle.',
    summary: 'Reconstruire la mesure avant de toucher aux leviers, puis augmenter le budget par paliers.',
    result: '60K → 200K€',
    resultLabel: 'budget média mensuel',
    secondary: 'CAC 70 € → 50 €',
    caseStudy: {
      lead: "J'ai fait passer le budget média de 60K à 200K€ par mois tout en faisant baisser le CAC de 70 à 50 €. Ce qui l'a rendu possible : des données fiables avant de toucher aux budgets.",
      context:
        'Franklin arrive avec un budget paid qui performe à 60K€ par mois, mais sans visibilité claire sur ce qui génère réellement les conversions.',
      objective: "Avant de scaler, s'assurer que la data est fiable. Sinon, on scale dans le vide.",
      decisions: [
        { title: 'Server-side Meta', text: 'Passage du tracking navigateur au tracking server-side pour récupérer les événements perdus sur iOS et avec les adblockers. Le signal envoyé à Meta est devenu fiable.' },
        { title: 'Process créatif', text: "Refonte de la relation avec l'agence UGC. Analyse créative via Motion pour identifier les patterns qui convertissent. Vélocité de production ×3." },
        { title: 'Dashboard cross-canal', text: 'Polar pour une vision unifiée Meta, Google et CRM. Plus de décisions au doigt mouillé.' },
        { title: 'Scale progressif', text: "+10 à 15 % de budget par mois, sans coup d'accélérateur brutal. Chaque palier validé avant le suivant." },
        { title: 'Planning annuel', text: 'Identification des temps forts et coordination CRM / Ads : les campagnes email et paid portent le même message au même moment.' },
      ],
      results: [
        { label: 'Budget média mensuel', value: '60K€ → 200K€', before: 60, after: 200, format: keur },
        { label: 'CAC', value: '70 € → 50 €', before: 70, after: 50, format: eur },
      ],
      stack: [
        { name: 'Meta server-side', role: 'Tracking des conversions' },
        { name: 'Motion', role: 'Analyse créative' },
        { name: 'Polar', role: 'Dashboard cross-canal' },
      ],
      learning:
        "On ne scale pas un budget sans savoir exactement ce qui fonctionne et pourquoi. Le server-side n'est pas une optimisation : c'est le prérequis. Sans lui, Meta optimise sur du signal bruité et le CAC dérive.",
    },
  },
  {
    slug: 'les-sherpas',
    client: 'Les Sherpas',
    logo: '/logo-sherpas.png',
    href: '/usecases/les-sherpas/',
    category: 'Data & CRM',
    categories: ['Data & CRM'],
    sector: ['B2C', 'Lead gen', 'EdTech'],
    type: 'Stack data · Funnel',
    problem: 'Reconstruire la stack data et le funnel avant de toucher aux budgets.',
    summary: "Arrivé sans tracking fiable, sans dashboard, sans vision funnel. Stack data reconstruite avant d'optimiser quoi que ce soit.",
    result: '+40 %',
    resultLabel: 'de conversion sur les landing pages',
    secondary: '200 à 250K€ / mois pilotés',
    caseStudy: {
      lead: "Je suis arrivé sans tracking fiable, sans dashboard et sans vision du funnel. J'ai tout reconstruit avant de toucher aux campagnes. C'est dans cet ordre que le CAC a baissé significativement.",
      context:
        'Les Sherpas est une plateforme de soutien scolaire. À mon arrivée : des événements mal configurés dans GTM, pas de data warehouse, des campagnes pilotées sur des métriques partielles.',
      objective: 'Savoir quel canal génère vraiment des inscrits payants. Sans cette réponse, impossible d’optimiser quoi que ce soit.',
      phases: [
        { label: 'Phase 1', title: 'Reconstruire la mesure' },
        { label: 'Phase 2', title: 'Optimiser le funnel' },
      ],
      decisions: [
        { phase: 0, title: 'Audit de la stack', text: 'Cartographie de tous les événements trackés et identification des trous. La moitié des conversions n’étaient pas remontées correctement.' },
        { phase: 0, title: 'Reconstruction GTM + Segment', text: "Refonte complète du plan de taggage. Chaque étape du funnel devient visible, de la visite à l'achat du premier cours." },
        { phase: 0, title: 'Data warehouse', text: "Centralisation de toutes les sources (ads, CRM, paiements) dans un data warehouse. Premier dashboard fiable de l'histoire de l'entreprise." },
        { phase: 1, title: 'Refonte du funnel', text: 'Nouvelles pages Webflow alignées sur les intentions de recherche. Taux de conversion des landing pages +40 %.' },
        { phase: 1, title: 'CRM + Retargeting', text: 'Séquences de nurturing selon le stade dans le funnel. Relances ads coordonnées avec les emails : même message, même timing.' },
      ],
      results: [
        { label: 'Conversion des landing pages', value: '+40 %' },
        { label: 'Budget média piloté', value: '200 à 250K€ / mois' },
      ],
      outcomes: [
        'Chaque étape du funnel visible, de la visite au premier cours acheté.',
        "Premier dashboard fiable de l'histoire de l'entreprise.",
        'CAC en baisse significative.',
      ],
      stack: [
        { name: 'Google Tag Manager', role: 'Plan de taggage' },
        { name: 'Segment', role: 'Collecte des événements' },
        { name: 'Data warehouse', role: 'Ads, CRM et paiements centralisés' },
        { name: 'Webflow', role: 'Landing pages' },
      ],
      learning:
        "Quand la stack n'est pas fiable, optimiser les campagnes, c'est du bruit. Le temps passé à reconstruire la mesure avant de toucher aux budgets est toujours rentabilisé plus vite qu'on ne le pense.",
    },
  },
  {
    slug: 'chance',
    client: 'Chance',
    logo: '/logo-chance-alt.png',
    href: '/usecases/chance/',
    category: 'Growth',
    categories: ['Growth', 'Data & CRM'],
    sector: ['B2C', 'Lead gen', 'PsyTech'],
    type: 'Funnel quiz · CRM → Meta',
    problem: "Convertir des personnes qui ne savent pas encore qu'elles ont le problème.",
    summary: "Un quiz qui éduque avant de convertir, et la boucle CRM → API Conversions fermée avec Hightouch pour que Meta voie les vraies ventes.",
    result: '200K€',
    resultLabel: 'budget média mensuel piloté',
    secondary: 'Boucle CRM → API Conversions',
    caseStudy: {
      lead: "Les gens ne savaient pas forcément qu'ils avaient le problème. J'ai construit un funnel quiz qui éduque avant de convertir, puis fermé la boucle CRM vers Meta pour que l'algorithme voie les vraies conversions.",
      context:
        "Chance accompagne la reconversion professionnelle. La plupart des gens qui en ont besoin ne cherchent pas « reconversion professionnelle » sur Google : ils ne savent pas encore que c'est leur problème. Et entre le premier contact et la vente, le cycle dure plusieurs semaines.",
      objective: 'Meta ne voyait jamais les vraies conversions. Il fallait lui montrer les ventes signées, pas seulement les leads.',
      flow: {
        title: 'Le parcours et la boucle',
        intro: "Le quiz fait entrer des personnes qui ne cherchaient pas encore de solution. La boucle de retour renvoie à Meta ce qui se passe des semaines plus tard, dans le CRM.",
        lanes: [
          { label: 'Le parcours', steps: ['Pub Meta', 'Quiz diagnostic', 'Résultat personnalisé', 'Calendly', 'Vente'] },
          { label: 'La boucle de retour', steps: ['Statuts CRM (SQL, vente signée)', 'Hightouch', 'API Conversions Meta', 'Meta cible des profils d’acheteurs'] },
        ],
      },
      decisions: [
        { title: 'Quiz diagnostic TOFU', text: 'Pub Meta, puis landing quiz (« Êtes-vous fait pour la reconversion ? »), résultat personnalisé et prise de rendez-vous sur Calendly. Le quiz éduque, qualifie et convertit en une seule séquence.' },
        { title: 'Fermer la boucle avec Hightouch', text: "Les statuts CRM (SQL, vente signée) remontent vers l'API Conversions Meta via Hightouch. Meta optimise enfin sur les vrais acheteurs, pas sur les curieux." },
        { title: 'Stack data complète', text: 'GTM, Segment, data warehouse et Hightouch. Chaque étape du parcours est visible, du clic pub à la vente.' },
      ],
      results: [
        { label: 'Budget média mensuel piloté', value: '200K€' },
        { label: 'Signal envoyé à Meta', value: 'Ventes signées' },
      ],
      outcomes: [
        'Le quiz éduque, qualifie et convertit en une seule séquence.',
        'Chaque étape du parcours visible, du clic pub à la vente.',
        'Meta optimise sur les vrais acheteurs, pas sur les curieux.',
        "CAC en baisse progressive, sans toucher à la créa ni aux audiences.",
      ],
      stack: [
        { name: 'Google Tag Manager', role: 'Tracking' },
        { name: 'Segment', role: 'Collecte des événements' },
        { name: 'Data warehouse', role: 'Vue du clic à la vente' },
        { name: 'Hightouch', role: 'Envoi des statuts CRM' },
        { name: 'API Conversions Meta', role: 'Ventes remontées à Meta' },
        { name: 'Calendly', role: 'Prise de rendez-vous' },
      ],
      learning:
        "Sur les cycles de vente longs, Meta optimise sur ce qu'on lui montre. Si on lui montre des leads froids, il trouve des leads froids. Lui montrer les ventes signées change complètement le profil des gens qu'il va chercher.",
    },
  },
];

export const filters: Category[] = ['Growth', 'Data & CRM', 'AI & Automation'];
