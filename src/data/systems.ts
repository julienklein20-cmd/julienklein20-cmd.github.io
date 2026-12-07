// Systèmes IA réellement construits. Source : la documentation du Second Brain (vault Obsidian).
// Un système non documenté n'apparaît pas ici.

export interface AISystem {
  id: string;
  name: string;
  status: 'En production' | 'En construction';
  problem: string;
  inputs: string[];
  does: string[];
  outputs: string[];
  human: string;
  tools: string[];
  observed: string;
  next?: string;
}

export const systems: AISystem[] = [
  {
    id: 'second-brain',
    name: 'Second Brain',
    status: 'En production',
    problem: "Je lis et je capte beaucoup. Sans système, ces sources restent dans des onglets et je ne les réutilise jamais.",
    inputs: ['Captures web (Obsidian Web Clipper)', 'Notes rapides et idées', 'Articles, vidéos, transcriptions'],
    does: [
      'Met chaque capture en file d’attente',
      'Ingère une source à la fois : résumé, concepts, entités',
      'Crée ou met à jour les pages du Garden et leurs liens',
      'Tient un index des pages et un journal des opérations',
    ],
    outputs: ['Un Garden de connaissances reliées', 'Un index consultable avant tout travail de fond'],
    human: "Je choisis quoi ingérer. Les sources brutes restent en lecture seule et chaque opération est journalisée.",
    tools: ['Obsidian', 'Claude Code', 'Skills /capture et /ingest'],
    observed: 'Avant un travail de fond sur le growth, l’IA ou le contenu, Claude lit l’index du Garden, ouvre les pages utiles et réutilise ce qui s’y trouve. Mes angles de posts LinkedIn partent aussi de ces pages.',
  },
  {
    id: 'animation-vigo',
    name: 'Studio d’animation Vigo en Forme',
    status: 'En production',
    problem: "Produire des vidéos pédagogiques courtes sur la santé du chien, avec une vraie identité visuelle, sans studio ni budget de production.",
    inputs: ['Un sujet et un chiffre vérifié à la source', 'Mon script, réécrit avec mes mots', 'Ma voix, enregistrée en quelques prises'],
    does: [
      'Assemble chaque plan à partir d’une bibliothèque de décors et de personnages en papier découpé, dont Vigo',
      'Anime les chiffres et les schémas par le code : aucun texte déformé par une IA',
      'Cale chaque animation et chaque sous-titre sur les mots de la voix',
      'Fait relire le film par un jury d’agents IA (mise en page, compréhension sans le son, synchronisation) avant de me le montrer',
    ],
    outputs: ['Un Reel vertical de 25 à 30 secondes, prêt à publier', 'Un storyboard validé avant toute dépense'],
    human: "J'écris le script, j'enregistre la voix et je valide le storyboard avant toute génération payante. Je choisis la musique et je publie moi-même.",
    tools: ['Claude Code', 'Génération d’images et de clips', 'Montage par le code', 'Transcription Whisper'],
    observed: 'Les décors et les personnages sont réutilisés d’un film à l’autre : chaque épisode vise un budget de 1 à 2 $ en génération.',
  },
  {
    id: 'agent-ads',
    name: 'Agent Ads',
    status: 'En construction',
    problem: "Suivre un compte Meta Ads au quotidien et en tirer un briefing qu'un dirigeant non spécialiste comprend.",
    inputs: ['Données du compte Meta Ads, en lecture seule', 'Un fichier de paramètres propre à chaque entreprise'],
    does: [
      'Applique une doctrine écrite : rôle, frontière d’action, garde-fous',
      'Analyse la performance du compte',
      'Rédige un briefing',
    ],
    outputs: ['Un briefing écrit pour un dirigeant non spécialiste'],
    human: "Lecture seule stricte : l'agent ne touche jamais au compte publicitaire. Les décisions restent humaines.",
    tools: ['Claude', 'Compte Meta Ads en lecture seule'],
    observed: 'Doctrine et méthode de déploiement écrites. Le système n’est pas encore en service.',
    next: 'Cadence (quotidienne ou hebdomadaire), hébergement du déclenchement, arbres de décision.',
  },
];
