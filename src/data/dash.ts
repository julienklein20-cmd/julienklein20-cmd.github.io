// DASH OS : l'environnement de travail que je construis. Page Systèmes IA.
// Uniquement des fonctions réellement disponibles dans les apps (inspectées en local le 10 décembre 2026).
// Les pistes futures sont des concepts : aucune date, aucune promesse.

export const principles = [
  {
    num: '01',
    title: 'Capitaliser sur l’expertise',
    text: 'Mes méthodes, mes connaissances et mes critères de qualité deviennent des systèmes réutilisables. Je ne repars plus de zéro à chaque projet ni à chaque conversation.',
  },
  {
    num: '02',
    title: 'Améliorer la qualité',
    text: 'Un outil spécialisé sait ce qu’un assistant généraliste ignore : la marque, ses interdits, ce qui a déjà été refusé. Les résultats sont plus pertinents et plus proches de ce que j’attends.',
  },
  {
    num: '03',
    title: 'Gagner en autonomie',
    text: 'Je dispose de mon propre environnement de travail, réglé sur mes besoins, au lieu de dépendre seulement des fonctions que les logiciels du marché veulent bien proposer.',
  },
];

// Les briques communes. Une philosophie de conception partagée, pas une plateforme centralisée.
export const bricks = [
  { num: '01', name: 'Human Expertise', fr: 'Mon métier', text: 'Ce que je sais faire, mes méthodes et mes critères de qualité.' },
  { num: '02', name: 'Knowledge & Context', fr: 'Connaissances et contexte', text: 'Chartes de marque, bases de connaissances, références, décisions passées.' },
  { num: '03', name: 'Specialized Skills', fr: 'Compétences écrites', text: 'Des savoir-faire rédigés en instructions précises, un par tâche.' },
  { num: '04', name: 'AI Models', fr: 'Modèles IA', text: 'Le bon modèle pour chaque tâche : texte, image, vidéo, voix.' },
  { num: '05', name: 'Software & Workflows', fr: 'Logiciels et workflows', text: 'Une interface, des contrôles automatiques, un coût affiché avant chaque dépense.' },
  { num: '06', name: 'Human Feedback', fr: 'Mon retour', text: 'Je valide, je refuse, je corrige. Mes retours améliorent la version suivante.' },
];

export interface DashApp {
  id: string;
  code: string;
  product: string;
  territory: string;
  status: string;
  href: string;
  lede: string;
  need: string;
  how: string[];
  features: { name: string; text: string }[];
  work: string;
  benefits: string[];
  human: string[];
  note?: { label: string; text: string };
  shots: { src: string; alt: string; caption: string }[];
}

export const apps: DashApp[] = [
  {
    id: 'adfactory',
    code: 'DASH / ADFACTORY',
    product: 'Content Ads Factory',
    territory: 'Creative & Advertising',
    status: 'En production, en évolution',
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
      { name: 'Static Studio', text: 'Visuels statiques en 1:1, 4:5 et 9:16, en brief guidé ou en prompt libre, texte exact ou rédigé par l’IA.' },
      { name: 'Motion Studio', text: 'Vidéos : script découpé en plans que je modifie, motion design, clips générés, voix off, sous-titres, montage.' },
      { name: 'Asset Vault', text: 'La galerie : chaque création, son prompt, son contrôle qualité, sa note et son coût.' },
    ],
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
    code: 'DASH / SCRIPTSTUDIO',
    product: 'Script Studio',
    territory: 'Editorial Intelligence',
    status: 'En production, en évolution',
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
      { name: 'Export', text: 'Version prompteur (texte seul) ou version production (indications visuelles et sources utilisées).' },
    ],
    work: 'Je l’utilise pour écrire les scripts de Vigo, mon média sur les chiens. Les faits de santé passent par la base de connaissances, et l’app n’invente aucune anecdote : quand il faut une scène vécue, elle me laisse la place.',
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
      { src: '/dash/scriptstudio-project.jpg', alt: 'Atelier de DASH / SCRIPTSTUDIO : un script Vigo dans l’éditeur et le panneau Writing Assistant', caption: 'L’atelier : le script, et l’assistant de réécriture ciblée.' },
      { src: '/dash/scriptstudio-library.jpg', alt: 'Bibliothèque éditoriale de DASH / SCRIPTSTUDIO : les quatre skills et leurs fichiers', caption: 'La bibliothèque : les quatre skills, lus à chaque appel.' },
    ],
  },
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

export const method = [
  { num: '01', name: 'Identify', fr: 'Repérer', text: 'Une friction ou un besoin qui revient dans mon activité.' },
  { num: '02', name: 'Formalize', fr: 'Formaliser', text: 'Mon expertise, mes méthodes, les connaissances nécessaires et mes critères de qualité.' },
  { num: '03', name: 'Build', fr: 'Construire', text: 'Une application ou un workflow spécialisé, avec les technologies qui conviennent.' },
  { num: '04', name: 'Use', fr: 'Utiliser', text: 'En conditions réelles, pour produire de vrais livrables.' },
  { num: '05', name: 'Improve', fr: 'Améliorer', text: 'À partir des problèmes rencontrés et de la qualité des résultats.' },
];

export const concepts = [
  { code: 'DASH / DATA', territory: 'Analytics & Reporting' },
  { code: 'DASH / CRM', territory: 'Lifecycle & Retention' },
];

export const growthDomains = ['Stratégie', 'Branding et création', 'Acquisition', 'Funnel', 'Data et tracking', 'CRM et lifecycle'];
