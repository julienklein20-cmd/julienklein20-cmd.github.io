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
    id: 'contenu-linkedin',
    name: 'Chaîne de contenu LinkedIn',
    status: 'En production',
    problem: "Publier régulièrement sans écrire comme tout le monde, ni comme une IA.",
    inputs: ['Les pages du Garden', 'Une idée brute ou une observation'],
    does: [
      'Trouve des angles en reliant des concepts éloignés',
      'Rédige le post dans mon style',
      'Fait noter le post par un panel de 5 experts',
      'Passe le texte au filtre anti-slop',
    ],
    outputs: ['Un post prêt à publier, avec sa note et les points à corriger'],
    human: 'Rien ne part sans moi : je relis, je corrige et je publie. Un post passe sous le seuil de 85/100 ? Il retourne en réécriture.',
    tools: ['Claude Code', 'Skills /angle, /post-linkedin, /score-linkedin', '/writing:unslop'],
    observed: 'Un seuil de qualité appliqué avant chaque publication.',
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
