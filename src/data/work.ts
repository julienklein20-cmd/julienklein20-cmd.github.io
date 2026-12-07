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
  {
    slug: 'karnidog',
    client: 'Karnidog',
    logo: '/logo-karnidog.png',
    href: '/usecases/karnidog/',
    category: 'Growth',
    categories: ['Growth', 'Data & CRM', 'AI & Automation'],
    sector: ['B2C', 'E-commerce', 'DTC'],
    type: 'Coaching growth · Site · CRM · IA',
    problem: 'Structurer la croissance d’une jeune marque DTC portée par sa fondatrice.',
    summary: 'Coaching hebdomadaire de la fondatrice : marque, refonte du site Shopify, CRM, fidélisation et agents IA.',
    result: 'CA ×2+',
    resultLabel: 'CA mensuel en deux mois',
    secondary: 'Selon le témoignage de la fondatrice',
    caseStudy: {
      lead: "J'accompagne la fondatrice de Karnidog en coaching hebdomadaire. Mon rôle : l'aider à prioriser et à décider, chiffres à l'appui. Les décisions restent les siennes.",
      context:
        "Karnidog est une marque de friandises naturelles pour chiens, vendue en ligne, avec un calendrier de l'Avent pour chiens en fin d'année. Une marque jeune, portée par sa fondatrice, avec une communauté fidèle.",
      objective: 'Structurer la marque et la croissance, et réussir le lancement du calendrier de l’Avent, en gardant une rentabilité saine.',
      flow: {
        title: 'Le parcours client travaillé',
        intro: 'Le travail a porté sur l’ensemble du parcours, de la découverte de la marque à la recommandation.',
        lanes: [
          { label: 'Le parcours', steps: ['Découvrir', 'Acheter', 'Donner son avis', 'Racheter', 'Recommander'] },
        ],
      },
      phases: [
        { label: 'Étape 1', title: 'Comprendre' },
        { label: 'Étape 2', title: 'Convertir et fidéliser' },
        { label: 'Étape 3', title: 'Affirmer la marque' },
        { label: 'Étape 4', title: 'Travailler avec l’IA' },
      ],
      decisions: [
        { phase: 0, title: 'Partir des données', text: 'Lire les chiffres de la boutique pour comprendre d’où viennent les ventes, et fixer les priorités en conséquence.' },
        { phase: 0, title: 'Des dashboards de pilotage', text: 'Création de dashboards de suivi des performances, côté business comme côté marketing, pour décider sur des chiffres partagés.' },
        { phase: 0, title: 'Simplifier les outils', text: 'Rationaliser l’infrastructure e-commerce pour mieux suivre les ventes et l’acquisition.' },
        { phase: 1, title: 'La refonte du site Shopify', text: 'Refonte du site pour mieux présenter la marque et ses produits, et faciliter le passage à l’achat.' },
        { phase: 1, title: 'Des campagnes qui font commander', text: 'Retravailler les mails de lancement pour transformer l’envie en commande : appels à l’action, urgence, cohérence du ton.' },
        { phase: 1, title: 'Un programme CRM', text: 'Construire les parcours automatisés qui accompagnent le client après son achat, jusqu’à la recommandation.' },
        { phase: 1, title: 'Un cadre promotionnel', text: 'Définir des règles de promotion qui protègent la marge et l’image de la marque.' },
        { phase: 1, title: 'La preuve sociale', text: 'Mieux collecter et mettre en valeur les avis clients.' },
        { phase: 2, title: 'Des ateliers de marque', text: 'Des ateliers avec la fondatrice, à partir des avis clients et de l’analyse concurrentielle, pour affirmer le positionnement.' },
        { phase: 3, title: 'Des agents IA de montage', text: 'Mise en place d’agents IA qui aident à produire et monter les vidéos pour les réseaux sociaux.' },
        { phase: 3, title: 'Des agents IA de service après-vente', text: 'Mise en place d’agents IA qui aident à répondre aux demandes des clients.' },
      ],
      results: [
        { label: 'CA mensuel', value: '×2+ en deux mois' },
      ],
      outcomes: [
        'Plus d’un doublement du CA mensuel en deux mois de collaboration, selon le témoignage de la fondatrice.',
        'Trafic en hausse, réseaux sociaux et communauté réactivés, ventes du calendrier de l’Avent à la hauteur des objectifs.',
      ],
      stack: [
        { name: 'Shopify', role: 'Boutique' },
        { name: 'Klaviyo', role: 'CRM et mails' },
        { name: 'Instagram', role: 'Contenu organique' },
      ],
      learning:
        "Coacher, ce n'est pas avoir raison à la place de la personne qui connaît ses clients. C'est lui donner un cadre et des chiffres pour décider.",
    },
  },
  {
    slug: 'masteur',
    client: 'Masteur',
    logo: '/logo-masteur.svg',
    href: '/usecases/masteur/',
    category: 'Growth',
    categories: ['Growth', 'Data & CRM', 'AI & Automation'],
    sector: ['B2C', 'EdTech', 'Abonnement'],
    type: 'Head of Growth · Ads · Quiz · SEO',
    problem: 'Développer l’acquisition d’une EdTech par abonnement : publicité, landing pages, quiz et SEO.',
    summary: 'Mission de Head of Growth freelance sur le haut du funnel : stratégie créative, Meta et Google Ads, landing pages, quiz, refonte SEO et agents IA.',
    result: '+80 %',
    resultLabel: 'de volume de leads',
    secondary: 'CAC -30 %',
    caseStudy: {
      lead: "En 2026, j'ai pris la growth de Masteur en freelance, avec un focus sur le haut du funnel : publicité, landing pages, quiz, SEO et qualification des demandes. Résultat : 80 % de leads en plus, avec un CAC en baisse de 30 %.",
      context:
        "Masteur propose du soutien scolaire en ligne pour collégiens et lycéens : un tutorat humain enrichi par l'IA, vendu sous forme d'abonnement aux familles. Une startup en croissance, avec une équipe commerciale qui rappelle chaque demande.",
      objective: 'Faire venir plus de familles qualifiées, sans dépendre d’un seul levier d’acquisition.',
      flow: {
        title: 'Le parcours travaillé',
        intro: 'Le travail a porté sur le haut du parcours : faire venir les familles, les engager et qualifier leur demande avant l’échange commercial.',
        lanes: [
          { label: 'Le parcours', steps: ['Publicité et SEO', 'Landing page', 'Quiz', 'Demande qualifiée', 'Échange commercial'] },
        ],
      },
      phases: [
        { label: 'Étape 1', title: 'Poser les bases' },
        { label: 'Étape 2', title: 'Acquisition et création' },
        { label: 'Étape 3', title: 'Engager et qualifier' },
        { label: 'Étape 4', title: 'Travailler avec l’IA' },
      ],
      decisions: [
        { phase: 0, title: 'Un audit complet', text: 'Acquisition, tracking, funnel, reporting et organisation : un état des lieux partagé avant de décider des priorités.' },
        { phase: 0, title: 'Un meilleur signal publicitaire', text: 'Faire remonter aux plateformes les demandes réellement qualifiées, pour qu’elles optimisent sur les bons profils.' },
        { phase: 1, title: 'Une stratégie créative', text: 'La créa est devenue le premier levier de ciblage sur Meta. Un playbook créatif, des briefs structurés et un process de test : chaque publicité part d’un insight parent et d’un angle précis.' },
        { phase: 1, title: 'De nouveaux leviers d’acquisition', text: 'Lancement de campagnes Google Ads ciblées et construction d’un canal d’affiliation.' },
        { phase: 1, title: 'Une refonte SEO', text: 'Refonte SEO de la marque, avec une stratégie pour être aussi cité par les IA génératives.' },
        { phase: 2, title: 'Des landing pages dédiées', text: 'De nouvelles pages d’atterrissage, alignées sur les angles publicitaires et sur les inquiétudes des parents.' },
        { phase: 2, title: 'Un quiz', text: 'Un quiz pour engager les parents dès leur arrivée, comprendre leur besoin et préparer l’échange avec l’équipe commerciale.' },
        { phase: 2, title: 'La qualification des demandes', text: 'Quelques questions bien choisies dans le formulaire pour prioriser les demandes, donner un ordre de traitement à l’équipe commerciale et mieux nourrir les algorithmes.' },
        { phase: 3, title: 'Des agents IA de suivi', text: 'Des agents IA qui surveillent les campagnes chaque matin et font une veille créative chaque semaine, pour réagir plus vite.' },
      ],
      results: [
        { label: 'Volume de leads', value: '+80 %' },
        { label: 'CAC', value: '-30 %' },
      ],
      outcomes: [
        'Volume de leads en hausse de 80 %, avec un CAC en baisse de 30 %.',
        'Une stratégie créative documentée et un process de test des publicités.',
        'De nouveaux leviers d’acquisition au-delà de Meta Ads, dont le SEO.',
        'Un parcours d’entrée retravaillé : landing pages, quiz et qualification des demandes.',
      ],
      stack: [
        { name: 'Meta Ads', role: 'Acquisition' },
        { name: 'Google Ads', role: 'Acquisition search' },
        { name: 'HubSpot', role: 'CRM et qualification' },
        { name: 'Lovable', role: 'Landing pages' },
        { name: 'Claude', role: 'Agents IA de suivi' },
      ],
      learning:
        "Une bonne publicité ne suffit pas si la page d'arrivée ne prend pas le relais. J'ai travaillé la créa, les landing pages, le quiz et la qualification comme un seul parcours.",
    },
  },
];

export const filters: Category[] = ['Growth', 'Data & CRM', 'AI & Automation'];
