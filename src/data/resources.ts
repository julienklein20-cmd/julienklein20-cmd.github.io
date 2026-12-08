// Ressources existantes. Chaque entrée renvoie vers sa fiche détaillée (pages src/pages/ressources/…).

export interface Resource {
  name: string;
  href: string;
  use: string;
}
export interface ResourceGroup {
  id: string;
  type: string;
  title: string;
  desc: string;
  items: Resource[];
}

export const resourceGroups: ResourceGroup[] = [
  {
    id: 'apps',
    type: 'App',
    title: 'Mes apps',
    desc: 'Les applications que j’ai construites pour mon propre travail.',
    items: [
      { name: 'Outil de storyboarding et de montage', href: '/ressources/apps/storyboard-montage/', use: 'Je valide chaque plan et je pose des points rouges sur le film. Claude lit mes retours et corrige. Bâti sur un outil open source.' },
      { name: 'VoxFlow', href: '/ressources/apps/voxflow/', use: 'Outil de dictée vocale. Je maintiens Fn, je parle, le texte se colle là où j’écris. Tout tourne sur le Mac, sans abonnement.' },
    ],
  },
  {
    id: 'outils',
    type: 'Outil',
    title: 'Outils du quotidien',
    desc: 'Les apps qui font tourner mon système.',
    items: [
      { name: 'Claude Code', href: '/ressources/outils/claude-code/', use: 'Mon agent principal : skills, MCP, mémoire persistante, dans le terminal et VS Code.' },
      { name: 'ChatGPT Codex', href: '/ressources/outils/codex/', use: 'L’agent de code d’OpenAI : second agent et second regard sur le travail de Claude.' },
      { name: 'Obsidian', href: '/ressources/outils/obsidian/', use: 'Second Brain : notes, Garden, projets, capture.' },
      { name: 'VS Code', href: '/ressources/outils/vscode/', use: 'Éditeur principal, avec Claude Code intégré.' },
      { name: 'Hermes', href: '/ressources/outils/hermes/', use: 'Harness d’agent multi-modèles, pilotable depuis le téléphone.' },
      { name: 'HyperFrames', href: '/ressources/outils/hyperframes/', use: 'Du HTML animé rendu en vidéo : le motion des vidéos Vigo en Forme.' },
      { name: 'Granola', href: '/ressources/outils/granola/', use: 'Prise de notes IA pendant les réunions.' },
      { name: 'Meta Ads Manager', href: '/ressources/outils/meta-ads/', use: 'Gestion et analyse des campagnes Meta.' },
      { name: 'Google Search Console', href: '/ressources/outils/google-search-console/', use: 'Référencement naturel : requêtes, positions, clics et indexation, vus par Google.' },
    ],
  },
  {
    id: 'skills',
    type: 'Skill',
    title: 'Skills Claude Code',
    desc: 'Mes commandes slash : des workflows réutilisables à copier dans ton Claude Code.',
    items: [
      { name: '/post-linkedin', href: '/ressources/skills/post-linkedin/', use: 'Génère un post LinkedIn dans mon style à partir d’une idée brute ou d’un angle.' },
      { name: '/score-linkedin', href: '/ressources/skills/score-linkedin/', use: 'Un panel de 5 experts note un post avant publication. Seuil : 85/100.' },
      { name: '/capture', href: '/ressources/skills/capture/', use: 'Range une idée, une observation ou un insight au bon endroit, sans friction.' },
      { name: '/ingest', href: '/ressources/skills/ingest/', use: 'Ingère une ressource externe dans le Second Brain avec un résumé structuré.' },
      { name: '/angle', href: '/ressources/skills/angle/', use: 'Trouve des angles éditoriaux en reliant des concepts du Garden.' },
      { name: '/write', href: '/ressources/skills/write/', use: 'Rédige un mail, un message Slack ou un pitch, puis le passe au filtre anti-slop.' },
      { name: '/mktg:trend-scout', href: '/ressources/skills/mktg-trend-scout/', use: 'Scanne HN, Reddit, Google Trends et X pour repérer les sujets qui montent.' },
      { name: '/writing:unslop', href: '/ressources/skills/writing-unslop/', use: 'Retire la signature IA d’un texte sans toucher aux idées.' },
    ],
  },
  {
    id: 'mcp',
    type: 'MCP',
    title: 'Serveurs MCP',
    desc: 'Les connecteurs qui branchent Claude sur mes outils d’acquisition, de CRM et de création.',
    items: [
      { name: 'Google Ads', href: '/ressources/mcp/google-ads/', use: 'Lire et piloter les campagnes, les mots-clés et les termes de recherche.' },
      { name: 'Trendtrack', href: '/ressources/mcp/trendtrack/', use: 'Veille publicitaire : les pubs des concurrents, leurs landing pages et leurs emails.' },
      { name: 'Semrush', href: '/ressources/mcp/semrush/', use: 'SEO et concurrence : mots-clés, trafic, backlinks, visibilité dans les IA.' },
      { name: 'Klaviyo', href: '/ressources/mcp/klaviyo/', use: 'Emailing e-commerce : flows, campagnes, segments et leurs résultats.' },
      { name: 'HubSpot', href: '/ressources/mcp/hubspot/', use: 'CRM : contacts, entreprises, deals et campagnes, en langage naturel.' },
      { name: 'Higgsfield', href: '/ressources/mcp/higgsfield/', use: 'Génération d’images et de vidéos publicitaires, avec un choix de modèles.' },
      { name: 'Firecrawl', href: '/ressources/mcp/firecrawl/', use: 'Scraping web et données structurées : articles, pages, entreprises, prix.' },
      { name: 'Notion', href: '/ressources/mcp/notion/', use: 'Lecture et écriture dans mes bases Notion.' },
    ],
  },
];
