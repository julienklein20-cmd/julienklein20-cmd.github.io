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
    observed: 'Le Garden compte environ 150 pages reliées. Avant un travail de fond sur le growth, l’IA ou le contenu, Claude lit l’index, ouvre les pages utiles et réutilise ce qui s’y trouve. Mes angles de posts LinkedIn partent aussi de ces pages.',
    pipeline: [
      {
        lane: 'Capter',
        steps: [
          { title: 'Capture web', detail: 'Un clic dans le navigateur enregistre l’article, la vidéo ou le post dans le vault, avec le statut « en attente ».', tools: ['Obsidian Web Clipper'] },
          { title: 'Capture rapide', detail: 'Une idée ou une observation se tape en une ligne avec /capture. Claude détecte de quoi il s’agit et la range au bon endroit.', tools: ['/capture'] },
          { title: 'File d’attente', detail: 'Une vue Obsidian liste toutes les captures en attente. Les sources brutes restent en lecture seule : rien ne les modifie, sauf leur statut.', tools: ['Obsidian'] },
        ],
      },
      {
        lane: 'Digérer',
        steps: [
          { title: 'Choix', detail: 'Je choisis la capture à ingérer. Une source à la fois, jamais tout le vault d’un coup.', tools: ['/ingest'], human: true },
          { title: 'Contrôles', detail: 'Doublons d’abord : même URL, même vidéo. Puis cloisonnement : tout ce qui est propre à un client m’est listé et exclu. Seule la connaissance générique entre.', tools: ['/ingest'] },
          { title: 'Ingestion', detail: 'Claude résume la source, en tire les concepts, les méthodes et les entités (outils, entreprises, personnes), puis crée ou met à jour les pages du Garden et les relie entre elles.', tools: ['Claude Code', '/ingest'] },
          { title: 'Index et journal', detail: 'Chaque nouvelle page entre dans l’index. Chaque opération laisse une ligne dans un journal qu’on ne réécrit jamais.', tools: ['index.md', 'log.md'] },
        ],
      },
      {
        lane: 'Réutiliser',
        steps: [
          { title: 'Consultation', detail: 'Avant tout travail de fond, Claude lit l’index du Garden et ouvre au plus cinq pages utiles. Il cite celles qu’il a utilisées.', tools: ['CLAUDE.md'] },
          { title: 'Angles', detail: 'Avec /angle, Claude croise des concepts éloignés et note chaque angle sur 100 : résonance, originalité, profondeur, maturité, potentiel de conversation.', tools: ['/angle'] },
          { title: 'Posts LinkedIn', detail: 'Le post est écrit dans mon style à partir d’un angle, puis noté par un panel de cinq experts. Il part à partir de 85 sur 100, et c’est moi qui publie.', tools: ['/post-linkedin', '/score-linkedin'], human: true },
          { title: 'Bilan de la semaine', detail: 'Ce qui est entré dans le Garden, les actions ouvertes, les angles prêts à écrire.', tools: ['/weekly'] },
        ],
      },
    ],
    stack: [
      { name: 'Obsidian', role: 'Le vault : des fichiers Markdown reliés par des liens, organisés par activité. Tout reste en local, lisible sans outil.' },
      { name: 'Obsidian Web Clipper', role: 'La porte d’entrée : capture d’une page web en un clic, au bon format.' },
      { name: 'Claude Code', role: 'Lancé depuis le vault, il lit et écrit les pages, applique les workflows et tient l’index et le journal.' },
      { name: 'Commandes', role: '/capture, /ingest, /angle, /post-linkedin, /score-linkedin, /weekly, /write : chaque workflow tient dans une commande écrite.' },
      { name: 'CLAUDE.md', role: 'Les règles du vault : structure, sources en lecture seule, cloisonnement des clients, consultation du Garden avant tout travail de fond.' },
      { name: 'Index et journal', role: 'L’index catalogue les pages pour ne jamais tout relire. Le journal trace chaque opération, en ajout seul.' },
      { name: 'Mémoire de Claude', role: 'Mes préférences et mes décisions de fonctionnement, reprises d’une session à l’autre.' },
    ],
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
    name: 'Agent media buying',
    status: 'En production',
    problem: "Piloter un compte publicitaire demande une attention constante : rythme de dépense, campagnes qui décrochent, budgets à réallouer, tests à lancer. Un media buyer y passe des heures, souvent à vérifier plutôt qu'à décider.",
    inputs: ['Les comptes publicitaires, connectés par API', 'Les objectifs de l’entreprise : budget, coût d’acquisition ou ROAS cible, seuils d’alerte', 'Les questions de l’équipe, posées dans Slack'],
    does: [
      'Surveille le compte en continu : dépense, rythme, tracking, anomalies',
      'Diagnostique ce qui progresse, ce qui décroche et pourquoi',
      'Propose des arbitrages chiffrés : budgets, pauses, montée en charge, tests',
      'Exécute ce qui a été validé et journalise chaque action',
    ],
    outputs: ['Des alertes et un point quotidien dans Slack', 'Des actions prêtes à valider', 'Un bilan hebdomadaire lisible par un dirigeant'],
    human: "L'agent propose, je valide. Aucune action qui engage du budget ne part sans accord dans Slack. La stratégie, les objectifs et la création publicitaire restent humains.",
    tools: ['Claude', 'Slack', 'API Meta Ads', 'API Google Ads'],
    observed: 'Déployé une première fois pour un client. J’en fais un modèle réutilisable : la méthode se copie, les chiffres se remesurent pour chaque compte.',
    pipeline: [
      {
        lane: 'Surveiller',
        steps: [
          { title: 'Cadrage', detail: 'Pour chaque entreprise, un fichier de paramètres fixe les objectifs, le budget, les seuils d’alerte et ce que l’agent a le droit de faire.', tools: ['Fichier de paramètres', 'Doctrine écrite'], human: true },
          { title: 'Monitoring', detail: 'Plusieurs fois par jour : rythme de dépense face au budget, coût d’acquisition et ROAS par campagne, remontée des conversions, campagnes à l’arrêt, publicités refusées.', tools: ['API Meta Ads', 'API Google Ads'] },
          { title: 'Alertes', detail: 'Une anomalie part tout de suite dans Slack, avec le chiffre, la cause probable et l’action proposée.', tools: ['Slack'] },
        ],
      },
      {
        lane: 'Décider',
        steps: [
          { title: 'Diagnostic', detail: 'Campagne par campagne : ce qui progresse, ce qui décroche, les publicités qui s’usent, les audiences qui saturent, le bon niveau de budget.', tools: ['Claude'] },
          { title: 'Recommandations', detail: 'Des arbitrages chiffrés : réallouer, couper, monter en charge, tester une audience ou une stratégie d’enchères. Chaque proposition dit pourquoi et ce qu’elle risque.', tools: ['Claude', 'Slack'] },
          { title: 'Validation', detail: 'Je valide, j’ajuste ou je refuse depuis Slack. Je peux aussi lui poser une question : pourquoi le coût d’acquisition a monté hier, quelle campagne mérite plus de budget.', tools: ['Slack'], human: true },
        ],
      },
      {
        lane: 'Agir et rendre compte',
        steps: [
          { title: 'Exécution', detail: 'L’agent applique sur le compte ce qui a été validé, et rien d’autre. Chaque action est inscrite dans un journal.', tools: ['API Meta Ads', 'API Google Ads', 'Journal des actions'] },
          { title: 'Suivi', detail: 'Il mesure l’effet de chaque changement les jours suivants et le dit, y compris quand ça ne marche pas.', tools: ['Claude'] },
          { title: 'Bilan', detail: 'Un point quotidien court dans Slack, et un bilan hebdomadaire écrit pour un dirigeant non spécialiste.', tools: ['Slack'] },
        ],
      },
    ],
    stack: [
      { name: 'Claude', role: 'Le raisonnement : diagnostic, arbitrages, rédaction des alertes et des bilans.' },
      { name: 'Slack', role: 'L’interface : alertes, validation des actions, questions de l’équipe, points quotidiens.' },
      { name: 'API Meta Ads', role: 'Lecture des performances et exécution des actions validées sur Facebook et Instagram.' },
      { name: 'API Google Ads', role: 'Lecture des performances et exécution des actions validées sur Google.' },
      { name: 'Doctrine écrite', role: 'Le rôle de l’agent, sa frontière d’action, ses garde-fous et ses règles d’écriture. Identique d’une entreprise à l’autre.' },
      { name: 'Fichier de paramètres', role: 'Objectifs, budgets et seuils propres à chaque entreprise. La seule pièce qui change d’un compte à l’autre.' },
      { name: 'Journal des actions', role: 'Chaque proposition, chaque validation et chaque changement, horodatés.' },
    ],
  },
];
