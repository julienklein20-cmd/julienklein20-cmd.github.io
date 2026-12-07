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
  /** Schéma détaillé, étape par étape, regroupé par temps. `human` : étape où je décide. */
  pipeline?: { lane: string; steps: { title: string; detail: string; tools: string[]; human?: boolean }[] }[];
  /** La stack, outil par outil, avec son rôle. */
  stack?: { name: string; role: string }[];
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
    human: "Je choisis le sujet et l'angle, je réécris le script avec mes mots et j'enregistre la voix. Je valide le storyboard avant toute génération payante, puis le film. Je choisis la musique et je publie moi-même.",
    tools: ['Claude Code', 'Whisper', 'HyperFrames + GSAP', 'Nano Banana', 'Kling', 'ffmpeg'],
    observed: 'Les décors et les personnages sont réutilisés d’un film à l’autre : chaque épisode vise un budget de 1 à 2 $ en génération.',
    pipeline: [
      {
        lane: 'Écrire',
        steps: [
          { title: 'Sujet', detail: 'Claude cherche des questions de propriétaires et m’en propose trois, argumentées et sourcées. Je choisis le sujet et l’angle.', tools: ['Claude Code'], human: true },
          { title: 'Script', detail: 'Écrit pour être dit, puis relu par un jury de cinq agents IA : angle, accroche, pédagogie, exactitude, oralité. Je le réécris avec mes mots.', tools: ['Claude Code', 'Sous-agents'] },
          { title: 'Voix', detail: 'J’enregistre la voix off en quelques prises. Le nettoyage est automatique : niveaux égalisés, silences coupés, pauses resserrées.', tools: ['Python', 'ffmpeg'], human: true },
          { title: 'Transcription', detail: 'Chaque mot de la voix est horodaté. Cette transcription devient l’horloge du film : tout se cale dessus.', tools: ['Whisper (faster-whisper)'] },
        ],
      },
      {
        lane: 'Fabriquer',
        steps: [
          { title: 'Storyboard', detail: 'Chaque plan est assemblé à partir d’une bibliothèque en papier découpé : Vigo, moi, ses amis, des décors, des objets. Je valide script et storyboard ensemble, avant toute dépense.', tools: ['Bibliothèque + composer', 'Outil de relecture'], human: true },
          { title: 'Images et clips', detail: 'Seulement ce qui manque : une image de départ, puis un ou deux clips de 5 secondes pour les gestes de Vigo. Les personnages sont détourés.', tools: ['Nano Banana (fal)', 'Kling 2.6 Pro', 'Apple Vision'] },
          { title: 'Motion', detail: 'Chiffres, compteurs, cartes et schémas sont animés par le code. Chaque animation part sur un mot précis de la voix, une à la fois.', tools: ['HyperFrames', 'GSAP'] },
          { title: 'Rendu', detail: 'Les scènes sont rendues image par image en 1080 × 1920, puis assemblées avec la voix et les sous-titres.', tools: ['Chrome headless', 'ffmpeg'] },
        ],
      },
      {
        lane: 'Vérifier et livrer',
        steps: [
          { title: 'Contrôles', detail: 'Mesurés, pas supposés : décodage, niveau sonore, transcription comparée au texte, recompte des éléments à l’écran, images isolées aux moments clés.', tools: ['ffmpeg', 'Whisper'] },
          { title: 'Jury film', detail: 'Cinq agents notent le film sur 20 : accroche, pédagogie, exactitude, image, son et montage. Il passe à 16 de moyenne, sans note sous 14. Deux cycles de correction au plus.', tools: ['Sous-agents'] },
          { title: 'Relecture et publication', detail: 'Je pose des points rouges sur le film, les corrections sont intégrées. Je reçois le Reel, la légende et le coût. J’ajoute la musique dans Instagram et je publie.', tools: ['Outil de relecture', 'Instagram'], human: true },
        ],
      },
    ],
    stack: [
      { name: 'Claude Code', role: 'Chef d’orchestre : recherche, scripts, montage, coordination des agents. Un skill dédié porte les recettes de motion.' },
      { name: 'Sous-agents Claude', role: 'Les deux jurys, script et film. Chaque juré a sa spécialité et note séparément.' },
      { name: 'Whisper (faster-whisper)', role: 'Transcription mot à mot de ma voix. Sert à caler les animations et à vérifier les sous-titres.' },
      { name: 'Bibliothèque papier découpé', role: 'Poses de Vigo et de moi, amis, décors et objets, réutilisés d’un épisode à l’autre. Un compositeur assemble une scène décrite en JSON en image 1080 × 1920.' },
      { name: 'Nano Banana (via fal)', role: 'Génération des images de départ, dans le style papier découpé.' },
      { name: 'Kling 2.6 Pro', role: 'Clips de 5 secondes pour les gestes de Vigo, à partir d’une image fidèle au personnage.' },
      { name: 'Apple Vision', role: 'Détourage des personnages, en local et sans coût.' },
      { name: 'HyperFrames + GSAP', role: 'Motion design écrit en HTML et rendu en vidéo : chiffres exacts, aucun texte déformé par une IA.' },
      { name: 'Chrome headless + ffmpeg', role: 'Rendu image par image, assemblage, nettoyage de la voix et contrôles techniques.' },
      { name: 'Outil de relecture', role: 'Storyboard et film commentés par points rouges, puis approuvés.' },
    ],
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
