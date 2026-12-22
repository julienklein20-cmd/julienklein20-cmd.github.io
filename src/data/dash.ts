// DASH OS : l'écosystème de travail que je construis. Page Systèmes IA et section de l'accueil.
// Sources : les projets eux-mêmes (README, documentation d'état, interfaces), inspectés en local le 22 décembre 2026.
// Aucun chiffre de performance ni de gain de productivité : seulement ce qui existe et ce qui a été vérifié.
// Pour ajouter un système : une entrée dans `apps` (avec son `universe`) suffit. La page et l'accueil se composent à partir d'ici.

/** Niveaux de maturité. N'utiliser que ceux qui ont été vérifiés pour l'application concernée. */
export const maturityScale = [
  { key: 'production', label: 'En production', text: 'Disponible et utilisé en conditions réelles, y compris par des tiers.' },
  { key: 'interne', label: 'Utilisé en interne', text: 'Je m’en sers dans mon travail. Pas ouvert au public.' },
  { key: 'prototype', label: 'Prototype fonctionnel', text: 'Il tourne et se démontre, mais pas encore validé en conditions réelles.' },
  { key: 'developpement', label: 'En développement', text: 'En construction.' },
  { key: 'validation', label: 'En validation commerciale', text: 'Testé auprès de premiers utilisateurs avant toute ouverture.' },
] as const;

export type Maturity = (typeof maturityScale)[number]['key'];

export interface Universe {
  id: string;
  num: string;
  name: string;
  /** Une ligne, pour la cartographie. */
  tagline: string;
  /** La problématique métier, écrite pour un dirigeant ou un recruteur. */
  problem: string;
  /** Ce qui distingue ou relie les applications de l'univers, si besoin. */
  note?: { label: string; text: string };
}

export const universes: Universe[] = [
  {
    id: 'acquisition',
    num: '01',
    name: 'Acquisition & Performance',
    tagline: 'Piloter la performance payante.',
    problem:
      'Un compte publicitaire demande une attention constante. Une grande partie du temps part à vérifier des chiffres plutôt qu’à décider où va le budget. Je construis des outils qui font cette vérification et préparent la décision, sans jamais la prendre à ma place.',
    note: {
      label: 'MediaBuyer OS et le modèle d’agent : deux travaux distincts',
      text: 'DASH Media Buying (MediaBuyer OS) est une application avec son interface, démontrée sur des données synthétiques. Le modèle d’agent media buying est autre chose : une doctrine écrite, un fichier de paramètres et une méthode de déploiement, pensés pour un agent qui poste des briefings dans Slack. Tous deux restent en lecture seule sur le compte publicitaire. Je ne les présente pas comme un seul système.',
    },
  },
  {
    id: 'creative',
    num: '02',
    name: 'Creative & Content',
    tagline: 'Produire des créations et des contenus fidèles à une marque.',
    problem:
      'Deux besoins différents. Produire des publicités fidèles à une marque, pensées pour la performance. Produire des contenus éditoriaux, comme des scripts vidéo, pensés pour développer une audience. Dans les deux cas, repartir d’un prompt vide à chaque fois donne des résultats génériques.',
    note: {
      label: 'Deux applications, deux finalités',
      text: 'DASH AdFactory est orientée performance publicitaire : un visuel doit convertir. DASH Studio est orientée production éditoriale : un script doit tenir un spectateur et construire une audience. Elles partagent des méthodes, comme les chartes de marque, les skills écrits et la validation humaine, mais elles répondent à des besoins différents et je ne les ai pas fusionnées.',
    },
  },
  {
    id: 'bizdev',
    num: '03',
    name: 'Business Development',
    tagline: 'Structurer la prospection et le pilotage commercial.',
    problem:
      'Un freelance vend son expertise. Il lui faut repérer les bonnes cibles, tenir ses relances, garder la mémoire de chaque décision et de chaque argument. Sans outil, tout vit dans des onglets, des notes et des conversations avec une IA qu’on ne retrouve plus.',
  },
];

export interface DashApp {
  id: string;
  universe: string;
  code: string;
  /** Nom court affiché dans la cartographie et sur l'accueil. */
  name: string;
  product: string;
  territory: string;
  maturity: Maturity;
  /** Précision sur le statut, affichée sous le libellé. */
  statusNote?: string;
  /** Fiche détaillée existante. Vide : la présentation complète est sur la page elle-même. */
  href?: string;
  lede: string;
  need: string;
  how: string[];
  features: { name: string; text: string }[];
  /** Un exemple concret d'utilisation. */
  example: { label: string; text: string };
  /** Le rôle de l'IA dans l'application. */
  ai: string;
  inputs: string[];
  outputs: string[];
  stack: string[];
  work: string;
  benefits: string[];
  human: string[];
  note?: { label: string; text: string };
  shots: { src: string; alt: string; caption: string }[];
}

export const apps: DashApp[] = [
  {
    id: 'mediabuying',
    universe: 'acquisition',
    code: 'DASH / MEDIABUYING',
    name: 'DASH Media Buying',
    product: 'MediaBuyer OS',
    territory: 'Paid Media',
    maturity: 'prototype',
    statusNote: 'Local, démontré sur un jeu de données synthétiques. Aucun compte publicitaire réel n’est encore connecté.',
    lede: 'Mon poste de pilotage du media buying sur Meta Ads, avec un agent d’analyse intégré. Il lit les chiffres, les calcule, diagnostique et recommande. Je décide.',
    need: 'Piloter un compte publicitaire, c’est vérifier sans cesse : dépense, coût par résultat, campagnes qui décrochent, données incomplètes. Je voulais un outil qui fasse cette vérification, dise quand il n’est pas sûr de lui, et laisse la décision au media buyer.',
    how: [
      'La page Performances montre les indicateurs clés, l’écart à l’objectif et un bandeau « À regarder en premier ». Chaque campagne est détaillée, avec la qualité des données.',
      'Je lance une analyse. La synthèse « En bref » dit ce qui change, ce qui peut l’expliquer et ce qu’on recommande.',
      'Chaque recommandation affiche trois niveaux séparés : la priorité d’intervention, la fiabilité des données et la confiance dans le diagnostic. Une hypothèse tirée des seuls chiffres reste au plus de confiance moyenne.',
      'Je peux ajouter un contexte, par exemple une rupture de stock. L’analyse est réévaluée et la version précédente est conservée.',
      'J’accepte ou je rejette avec un motif, puis je déclare l’action que j’ai réalisée moi-même. Le suivi mesure ensuite l’évolution, de façon indicative et jamais causale.',
      'Un journal garde chaque ligne avec sa provenance. Je peux aussi discuter d’une recommandation avec l’agent.',
    ],
    features: [
      { name: 'Performances', text: 'Indicateurs, variation, écart à l’objectif, graphique multi-axes avec événements annotés, tableau de campagnes.' },
      { name: 'Analyses', text: 'Diagnostics et recommandations, avec preuves, formules, règles et traçabilité dans des sections dépliables.' },
      { name: 'Doctrine', text: 'Des règles communes versionnées, plus des adaptations propres à chaque compte.' },
      { name: 'Journal et conversation', text: 'L’historique complet des décisions, et des questions posées à l’agent sur une campagne ou une recommandation.' },
      { name: 'Connexion Meta', text: 'Lecture seule, écrite et testée contre un faux serveur. Pas encore validée sur un vrai compte.' },
      { name: 'Rapports Slack', text: 'Rapport quotidien et alertes planifiés, testés contre un faux Slack. Pas encore validés sur un vrai espace.' },
    ],
    example: {
      label: 'Exemple sur la démonstration, données synthétiques',
      text: 'Une campagne a dépensé 251,50 € en 7 jours sans aucun résultat, alors que la campagne en produit ailleurs. L’agent signale le défaut, précise que la cause est une hypothèse de confiance moyenne et recommande d’examiner la publicité. La décision de la couper ou de la remplacer m’appartient.',
    },
    ai: 'Le moteur par défaut est une démonstration déterministe, sans modèle de langage. Un modèle réel se branche avec une clé locale : l’analyse a été validée une fois ainsi, sur le jeu synthétique. Les chiffres sont toujours calculés par le code, jamais par le modèle.',
    inputs: ['Les données publicitaires d’un compte (import JSON ou CSV, connexion Meta en lecture seule)', 'Les objectifs du compte et un contexte daté'],
    outputs: ['Un diagnostic et des recommandations chiffrées', 'Un journal des décisions', 'Un rapport quotidien, destiné à Slack'],
    stack: ['Python', 'SQLite', 'Claude (modèle réel facultatif)', 'API Meta en lecture seule', 'Slack'],
    work: 'Aujourd’hui, je le démontre et je le fais évoluer sur un jeu de données synthétique, signalé comme tel partout dans l’interface. La prochaine étape est de le brancher à un premier compte réel et de rapprocher ses chiffres de ceux d’Ads Manager.',
    benefits: [
      'Des chiffres vérifiables : calculés par du code, avec leurs formules visibles.',
      'Des recommandations qui disent leur niveau de confiance, au lieu d’affirmer.',
      'Une trace de chaque décision, avec son motif.',
    ],
    human: [
      'L’agent ne modifie jamais un compte publicitaire. Accepter une recommandation n’est pas l’exécuter.',
      'Je décide, avec un motif, et je réalise moi-même l’action dans Ads Manager.',
      'L’envoi de données réelles vers un modèle externe est bloqué par défaut.',
      'Un compte réel ne sera analysé qu’une fois ses chiffres rapprochés de ceux de la plateforme.',
    ],
    note: {
      label: 'Où en est-il vraiment',
      text: 'C’est un prototype local, mono-utilisateur, démontré sur des données synthétiques. Les connexions à Meta et à Slack sont intégrées et testées contre de faux serveurs, mais n’ont encore jamais été exécutées sur de vrais services. Je préfère le dire que le laisser croire.',
    },
    shots: [
      { src: '/dash/mediabuying-performances.jpg', alt: 'Page Performances de DASH Media Buying : indicateurs clés, campagnes à regarder en premier et badge Données synthétiques', caption: 'Performances : ce qu’il faut regarder en premier. Données synthétiques de démonstration.' },
      { src: '/dash/mediabuying-recommandation.jpg', alt: 'Recommandation de DASH Media Buying : ce qui change, ce qui peut l’expliquer, ce qu’on recommande, avec priorité, fiabilité et confiance', caption: 'Une recommandation : trois niveaux de lecture, et la décision reste la mienne.' },
    ],
  },
  {
    id: 'adfactory',
    universe: 'creative',
    code: 'DASH / ADFACTORY',
    name: 'DASH AdFactory',
    product: 'Content Ads Factory',
    territory: 'Creative & Advertising',
    maturity: 'interne',
    statusNote: 'Utilisée pour produire des créations pour mes clients. Une version en ligne existe en bêta privée, sur invitation seulement, et n’est pas ouverte au public.',
    href: '/ressources/apps/content-ads-factory/',
    lede: 'Mon application de conception et de production publicitaire. Elle met au service de la création ce que je sais de l’acquisition, de la stratégie créative et du branding.',
    need: 'Produire des publicités fidèles à une marque, sans repartir d’un prompt vide à chaque visuel. Mon premier prototype, fait en no-code pendant ma formation Product Builder IA, éparpillait la logique entre huit outils. Je l’ai reconstruit en vraie application.',
    how: [
      'Je colle l’URL d’une marque. L’app lit le site et en tire une première charte : positionnement, ton, couleurs, typographies, style. Je la corrige et j’ajoute le logo.',
      'La charte est rangée en trois niveaux : les fondations qui ne bougent pas, le langage artistique, et les composants qu’un brief peut remplacer.',
      'J’écris un brief et je verrouille les textes : accroche, offre, mention produit, adresse du site. Le modèle ne peut ni les reformuler ni en ajouter.',
      'L’image est générée à partir des vraies photos du produit, de la mascotte et de références artistiques. Le logo officiel est posé ensuite par le code.',
      'Un contrôle qualité vérifie chaque visuel : textes exacts et sans doublon, aucune promesse ni prix inventés, exclusions du brief respectées, espace réel mesuré sous le logo. Une revue critique note ensuite la création.',
      'Je valide ou je rejette avec une raison. Les raisons repartent dans les briefs suivants.',
    ],
    features: [
      { name: 'Brand DNA', text: 'Profil et charte de la marque, tirés du site puis corrigés à la main.' },
      { name: 'Products', text: 'Les vraies photos des produits, utilisées comme références à chaque génération.' },
      { name: 'Copy Lab', text: 'Stratégie créative, propositions de textes, un jury qui les note, puis validation mot pour mot.' },
      { name: 'Static Studio', text: 'Visuels statiques en 1:1, 4:5 et 9:16, en brief guidé ou en prompt libre, texte exact ou rédigé par l’IA.' },
      { name: 'Script Lab', text: 'Scripts vidéo à partir d’un brief : accroches, traitements, réécriture ciblée, diagnostic.' },
      { name: 'Asset Vault', text: 'La galerie : chaque création, son prompt, son contrôle qualité, sa note et son coût.' },
      { name: 'Motion Studio', text: 'En développement. Un moteur de montage vidéo calé sur la voix est prouvé en local. Le module reste fermé dans l’application.' },
    ],
    example: {
      label: 'Exemple concret',
      text: 'Pour une campagne, je colle l’adresse du site de la marque, je corrige la charte, j’ajoute les photos des vrais produits, puis j’écris un brief avec des textes verrouillés. Le visuel généré est contrôlé, noté, et je le valide ou le rejette avec une raison.',
    },
    ai: 'L’IA génère les images, rédige les propositions de textes quand je le demande et note les créations. Elle ne reformule pas les textes que j’ai verrouillés et n’invente ni offre ni prix.',
    inputs: ['L’adresse du site d’une marque', 'Les vraies photos des produits et les références artistiques', 'Un brief avec des textes verrouillés'],
    outputs: ['Des visuels statiques de 1:1 à 9:16, notés, avec leur coût réel', 'Des scripts vidéo'],
    stack: ['Next.js', 'GPT Image', 'Claude', 'ffmpeg'],
    work: 'Je l’utilise pour explorer des directions artistiques et produire les visuels de campagnes, y compris pour mes clients. Elle me sert aussi à tester une hypothèse créative avant de la présenter.',
    benefits: [
      'Une marque respectée d’une création à l’autre, sans tout réexpliquer.',
      'Plusieurs directions artistiques explorées avant d’en choisir une.',
      'Un coût réel enregistré pour chaque image et chaque revue.',
    ],
    human: [
      'J’écris le brief et je fixe les textes, l’offre et les interdits.',
      'Je choisis les références : produits, mascotte, inspirations.',
      'Le coût est affiché avant toute génération payante, et rien n’est relancé automatiquement.',
      'Je choisis la direction artistique et je valide chaque visuel avant diffusion.',
    ],
    shots: [
      { src: '/dash/adfactory-studio.jpg', alt: 'Interface Static Studio de DASH / ADFACTORY : brief guidé, choix du template, du produit et du mode de rédaction', caption: 'Static Studio : le brief guidé, avant toute génération.' },
      { src: '/dash/adfactory-brand.jpg', alt: 'Interface Brand DNA de DASH / ADFACTORY : identité et plateforme de la marque Vigo en Forme', caption: 'Brand DNA : la charte tirée du site, puis corrigée à la main.' },
    ],
  },
  {
    id: 'scriptstudio',
    universe: 'creative',
    code: 'DASH / STUDIO',
    name: 'DASH Studio',
    product: 'Script Studio',
    territory: 'Editorial Intelligence',
    maturity: 'interne',
    statusNote: 'Application locale, mono-utilisateur, sans déploiement.',
    href: '/ressources/apps/script-studio/',
    lede: 'Mon atelier d’écriture et de révision de scripts vidéo courts, de 15 à 90 secondes. L’IA propose, je compare et je décide.',
    need: 'Les assistants généralistes écrivent des scripts de qualité irrégulière, souvent génériques et mal ajustés à l’identité d’une marque. En relisant les miens, j’ai vu que le problème venait souvent d’avant la phrase : une intention floue, un chiffre mal cadré, une promesse non tenue.',
    how: [
      'Je crée un projet : marque, sujet, intention, format et durée visée.',
      'Hook Architect propose cinq entrées aux mécaniques différentes, pas forcément des questions.',
      'Narrative Architecture propose deux ou trois façons de traiter le sujet, en séparant sujet, angle, propos et progression.',
      'Oral Writing retravaille un passage sélectionné : plus oral, mot juste, plus court, plus clair. Le reste du texte n’est pas touché.',
      'Script Doctor relit le script de façon indépendante, classe les défauts par gravité et liste les affirmations à vérifier.',
      'Chaque proposition passe par une comparaison avant et après. J’accepte, je modifie ou je refuse, et une version est enregistrée avant chaque changement.',
    ],
    features: [
      { name: 'Chartes éditoriales', text: 'Le socle de chaque marque et le statut de chaque consigne.' },
      { name: 'Knowledge Base', text: 'Études, guides sourcés, articles et réservoirs de sujets. Quelques extraits utiles sont choisis pour chaque action.' },
      { name: 'Quatre skills', text: 'Hook Architect, Narrative Architecture, Oral Writing, Script Doctor. Des fichiers lisibles et modifiables, avec historique.' },
      { name: 'Éditeur', text: 'Passages verrouillés que l’IA ne peut pas modifier, durée estimée au débit de ma voix, mode concentration.' },
      { name: 'Versions et modèles', text: 'Historique, comparaison, restauration. Modèle d’écriture au choix, relecteur distinct possible.' },
      { name: 'Préparation de production', text: 'Direction créative, storyboard et export d’un brief pour l’animation. Expérimental, testé en démonstration.' },
    ],
    example: {
      label: 'Exemple concret',
      text: 'Pour un script de Vigo, je choisis le sujet et l’intention. L’outil propose cinq accroches, je retiens la meilleure, puis je fais réécrire un seul passage trop écrit. Script Doctor relit l’ensemble et me liste ce qu’il faut vérifier avant de tourner.',
    },
    ai: 'L’IA propose des accroches, des structures et des reformulations ciblées, puis relit le script de façon indépendante. Elle n’invente aucune anecdote : quand il faut une scène vécue, elle me laisse la place.',
    inputs: ['Un sujet, une intention, un format et une marque', 'La base de connaissances sourcée et la charte éditoriale'],
    outputs: ['Un script validé, en version prompteur ou version production', 'Un historique de versions'],
    stack: ['Next.js', 'Claude', 'Fichiers Markdown lisibles'],
    work: 'Je l’utilise pour écrire les scripts de Vigo, mon média sur les chiens. Les faits de santé passent par la base de connaissances, et l’app n’invente aucune anecdote.',
    benefits: [
      'Des scripts construits à partir d’une méthode, pas d’un prompt du moment.',
      'Une réécriture ciblée qui garde ce qui fonctionne déjà.',
      'Des faits sourcés et des passages verrouillés qui ne bougent pas.',
    ],
    human: [
      'Je choisis le sujet, l’intention et le hook.',
      'J’accepte, je modifie ou je refuse chaque proposition.',
      'Je verrouille les phrases auxquelles l’IA ne doit pas toucher.',
      'J’apporte les scènes vécues et je tranche les affirmations à vérifier.',
    ],
    note: {
      label: 'Retour d’expérience',
      text: 'Sur mes premiers tests, je juge les scripts plus profonds, plus intéressants et mieux construits que ceux que j’obtenais avec un assistant généraliste. C’est mon appréciation personnelle, pas une performance mesurée.',
    },
    shots: [
      { src: '/dash/scriptstudio-project.jpg', alt: 'Atelier de DASH / STUDIO : un script Vigo dans l’éditeur et le panneau Writing Assistant', caption: 'L’atelier : le script, et l’assistant de réécriture ciblée.' },
      { src: '/dash/scriptstudio-library.jpg', alt: 'Bibliothèque éditoriale de DASH / STUDIO : les quatre skills et leurs fichiers', caption: 'La bibliothèque : les quatre skills, lus à chaque appel.' },
    ],
  },
  {
    id: 'sales',
    universe: 'bizdev',
    code: 'DASH / SALES',
    name: 'DASH Sales',
    product: 'Personal Growth Revenue OS',
    territory: 'Business Development',
    maturity: 'interne',
    statusNote: 'Mon CRM personnel de prospection. Application locale, pas un SaaS.',
    lede: 'Mon CRM de prospection et de pilotage commercial. Il centralise mes cibles, mes campagnes, mes relances, ma stratégie et mes décisions, et sait recevoir les recherches structurées de ChatGPT et de Claude.',
    need: 'Mon activité de freelance repose sur une prospection régulière. Sans système, les cibles, les relances et les arguments se dispersent entre des documents et des conversations avec des assistants IA que je ne retrouve plus. Je voulais une base unique, qui garde la mémoire de mes décisions.',
    how: [
      'Je constitue une base d’entreprises et de contacts, avec une priorité, un statut de relation et un niveau de qualification : identifiée, à vérifier ou vérifiée, avec sa source.',
      'Je regroupe des cibles dans une campagne, avec son argumentaire, sa proposition de valeur et sa séquence de relance.',
      'Une opportunité suit un pipeline, de la détection à la signature, avec sa valeur potentielle et sa valeur pondérée.',
      'Le tableau de bord répond à une question : « Que faire aujourd’hui ? ». Il liste les rendez-vous proches, les priorités et les relances du jour.',
      'Je demande à ChatGPT ou à Claude une recherche au format attendu. Je la colle dans l’Import Center, je contrôle l’aperçu ligne par ligne, puis je valide.',
      'Le Sales Playbook garde mes documents de stratégie et un historique des décisions avec leur justification et leur date de réévaluation.',
    ],
    features: [
      { name: 'Prospects', text: 'Entreprises et contacts, qualification, filtres, export en Markdown, JSON ou CSV.' },
      { name: 'Campagnes', text: 'Argumentaire, séquence de relance en jours ouvrés, modèles de messages à copier.' },
      { name: 'Pipeline', text: 'Opportunités en kanban ou en tableau, valeur potentielle et valeur pondérée.' },
      { name: 'Actions', text: 'Relances et tâches. Une réponse annule les relances en attente.' },
      { name: 'Sales Playbook', text: 'Stratégie, offres, cibles, arguments, preuves, expériences et décisions.' },
      { name: 'Import Center', text: 'JSON, CSV, TSV ou Markdown. Détection des doublons, aperçu corrigeable, sauvegarde avant écriture.' },
      { name: 'Revenue', text: 'Revenu signé, facturé et encaissé, suivis séparément. Jamais montré ici.' },
    ],
    example: {
      label: 'Exemple concret',
      text: 'Je demande à Claude de rechercher des agences marketing et de répondre au format de DASH Sales, que l’app me donne en un clic. Je colle le résultat dans l’Import Center. Les doublons sont repérés, une sauvegarde est créée, et je valide ligne par ligne avant que quoi que ce soit n’entre dans la base.',
    },
    ai: 'L’IA ne vit pas dans l’application. ChatGPT et Claude font la recherche, DASH Sales fournit le format et contrôle l’import. Il n’y a pas de connexion automatique : je copie et je colle.',
    inputs: ['Des recherches structurées par ChatGPT ou Claude, des fichiers CSV ou JSON', 'Mes décisions et mes documents de stratégie'],
    outputs: ['Une base de prospection qualifiée', 'Des actions et des relances à faire aujourd’hui', 'Un historique des décisions'],
    stack: ['Next.js', 'React', 'Tailwind', 'SQLite'],
    work: 'Je l’utilise pour mon activité de Growth freelance. La base tourne sur mon Mac, avec une sauvegarde automatique par jour et une sauvegarde avant chaque import. Rien n’est envoyé : les messages sont à copier puis à envoyer à la main.',
    benefits: [
      'Une seule base pour la prospection, les relances et la stratégie.',
      'Des recherches IA qui entrent dans la base sans doublon et sans rien écraser.',
      'La mémoire de chaque décision et de sa justification.',
    ],
    human: [
      'Je choisis les cibles et je valide chaque ligne importée.',
      'Aucun message n’est envoyé par l’application : j’écris et j’envoie moi-même.',
      'Une information inconnue reste inconnue : les imports ne devinent ni email ni fonction.',
      'Les données restent sur mon Mac, sans service externe à l’exécution.',
    ],
    note: {
      label: 'Confidentialité',
      text: 'Cette application contient mes vraies cibles, mes opportunités et mes revenus. Les captures de cette présentation montrent une base de démonstration, avec des entreprises fictives, et non mes données.',
    },
    shots: [
      { src: '/dash/sales-prospects.jpg', alt: 'Page Prospects de DASH Sales : base d’entreprises fictives avec priorité, statut, angle commercial et prochaine action', caption: 'Prospects : la base commerciale. Entreprises fictives de démonstration.' },
      { src: '/dash/sales-import.jpg', alt: 'Import Center de DASH Sales : un résultat structuré collé, avec correspondance des colonnes et aperçu avant import', caption: 'Import Center : une recherche IA structurée, contrôlée avant d’entrer dans la base.' },
    ],
  },
];

/** Les fondations : des principes qui traversent les applications. Ce ne sont pas des applications. */
export const foundations = [
  {
    id: 'knowledge',
    num: '01',
    name: 'Knowledge Management',
    sub: 'Second Brain',
    text: 'Je lis et je capte beaucoup. Second Brain est le système qui transforme ces sources en connaissances réutilisables : capturer, structurer, capitaliser, réutiliser. Avant tout travail de fond, l’IA lit l’index de mes connaissances et en réutilise les pages utiles.',
    points: ['Capture', 'Structuration', 'Capitalisation', 'Réutilisation'],
    href: '#second-brain',
    cta: 'Voir le système Second Brain',
  },
  {
    id: 'data',
    num: '02',
    name: 'Data & Analytics',
    sub: 'La place de la donnée',
    text: 'Chaque application décrit ses données une seule fois, et les chiffres sont calculés par du code dont les formules sont visibles, pas par un modèle de langage. Le tracking, l’analyse et l’activation sont le cœur de mon métier de consultant : je les documente dans mes études de cas plutôt que dans une application.',
    points: ['Structurer', 'Tracker', 'Analyser', 'Mesurer', 'Activer'],
    href: '/usecases/',
    cta: 'Mes études de cas',
  },
  {
    id: 'ai',
    num: '03',
    name: 'Intelligence artificielle & automatisation',
    sub: 'Mon approche',
    text: 'Je n’utilise pas un assistant unique pour tout. Je construis des assistants spécialisés, des skills écrits et des workflows, avec une validation humaine à chaque décision qui compte, un coût affiché avant toute dépense et un contrôle des résultats.',
    points: ['Assistants spécialisés', 'Workflows', 'Skills', 'Automatisation', 'Outils métiers', 'Validation humaine', 'Contrôle des coûts et des résultats'],
    href: '#skills',
    cta: 'Mes skills',
  },
];

/** Les principes de conception, chacun relié à une preuve réelle. */
export const philosophy = [
  { num: '01', title: 'Partir d’un besoin opérationnel réel', text: 'Je ne développe pas pour le plaisir de développer. Une application n’existe que si un besoin revient assez souvent dans mon activité pour la justifier : DASH Sales répond à ma prospection, MediaBuyer OS à mon métier de media buyer, AdFactory à mes campagnes.' },
  { num: '02', title: 'Comprendre le métier avant d’automatiser', text: 'Je formalise d’abord mon expertise, mes méthodes et mes critères de qualité. Les règles de calcul et les seuils sont écrits par quelqu’un qui a fait le métier : l’outil les applique, il ne les invente pas.' },
  { num: '03', title: 'Construire des systèmes simples et réutilisables', text: 'Une base locale, un schéma unique, aucun service externe à l’exécution quand ce n’est pas nécessaire. Un nouveau champ ajouté au schéma de DASH Sales crée sa colonne au démarrage.' },
  { num: '04', title: 'Garder l’humain dans la boucle', text: 'L’agent de MediaBuyer OS ne modifie jamais un compte publicitaire. AdFactory affiche le coût avant chaque génération. Les imports de DASH Sales passent par un aperçu.' },
  { num: '05', title: 'Mesurer la valeur réellement produite', text: 'Je distingue ce qui est mesuré de ce qui est mon appréciation. Sur Script Studio, mon jugement est personnel, pas une performance. Je n’affiche aucun gain de productivité que je n’ai pas mesuré.' },
  { num: '06', title: 'Améliorer progressivement les workflows', text: 'Je l’utilise en conditions réelles, pour de vrais livrables, puis j’améliore à partir des problèmes rencontrés et de la qualité des résultats. Chaque application affiche son niveau de maturité, et un outil ne reste que s’il me sert vraiment.' },
];

// Plus petites, construites pour mon propre usage. Fiches conservées à leurs adresses.
export const smallApps = [
  { name: 'VoxFlow', href: '/ressources/apps/voxflow/', text: 'Dictée vocale sur le Mac, transcription en local.' },
  { name: 'Outil de storyboarding et de montage', href: '/ressources/apps/storyboard-montage/', text: 'Validation plan par plan et commentaires posés sur le film.' },
];

// Mes skills Claude Code : des workflows écrits, réutilisables. Fiches conservées à leurs adresses.
export const skills = [
  { name: '/capture', href: '/ressources/skills/capture/', text: 'Range une idée au bon endroit, sans friction.' },
  { name: '/ingest', href: '/ressources/skills/ingest/', text: 'Ingère une source dans le Second Brain.' },
  { name: '/angle', href: '/ressources/skills/angle/', text: 'Trouve des angles en reliant des concepts du Garden.' },
  { name: '/post-linkedin', href: '/ressources/skills/post-linkedin/', text: 'Écrit un post dans mon style à partir d’un angle.' },
  { name: '/score-linkedin', href: '/ressources/skills/score-linkedin/', text: 'Un panel de 5 experts note le post. Seuil : 85/100.' },
  { name: '/write', href: '/ressources/skills/write/', text: 'Mail, message ou pitch, puis filtre anti-slop.' },
  { name: '/mktg:trend-scout', href: '/ressources/skills/mktg-trend-scout/', text: 'Repère les sujets qui montent sur HN, Reddit, Google Trends et X.' },
  { name: '/writing:unslop', href: '/ressources/skills/writing-unslop/', text: 'Retire la signature IA d’un texte sans toucher aux idées.' },
];

export const maturityLabel = (key: Maturity) => maturityScale.find((m) => m.key === key)!.label;
