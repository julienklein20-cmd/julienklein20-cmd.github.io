// Ressources : les outils externes que j'utilise, plus un dernier groupe pour mes propres skills et petites applications.
// Mes applications principales sont sur la page Systèmes IA (src/data/dash.ts).
// Chaque entrée renvoie vers sa fiche détaillée (pages src/pages/ressources/…) et vers son site officiel.

export interface Resource {
  name: string;
  href: string;
  type: 'Outil' | 'MCP' | 'Skill' | 'App';
  use: string;
  url?: string;
}
export interface ResourceGroup {
  id: string;
  title: string;
  desc: string;
  items: Resource[];
}

export const resourceGroups: ResourceGroup[] = [
  {
    id: 'ia',
    title: 'Intelligence artificielle',
    desc: 'Les agents avec lesquels je construis et je travaille.',
    items: [
      { name: 'Claude Code', type: 'Outil', href: '/ressources/outils/claude-code/', url: 'https://claude.com/product/claude-code', use: 'Mon agent principal : skills, MCP, mémoire persistante, dans le terminal et VS Code.' },
      { name: 'ChatGPT Codex', type: 'Outil', href: '/ressources/outils/codex/', url: 'https://openai.com/codex/', use: 'L’agent de code d’OpenAI : second agent et second regard sur le travail de Claude.' },
      { name: 'Hermes', type: 'Outil', href: '/ressources/outils/hermes/', url: 'https://hermes-agent.nousresearch.com/', use: 'Harness d’agent multi-modèles, pilotable depuis le téléphone.' },
    ],
  },
  {
    id: 'growth',
    title: 'Growth et acquisition',
    desc: 'Piloter les campagnes, surveiller la concurrence, travailler le CRM.',
    items: [
      { name: 'Meta Ads Manager', type: 'Outil', href: '/ressources/outils/meta-ads/', url: 'https://www.facebook.com/business/tools/ads-manager', use: 'Gestion et analyse des campagnes Meta.' },
      { name: 'Google Ads', type: 'MCP', href: '/ressources/mcp/google-ads/', url: 'https://ads.google.com/', use: 'Connecté à Claude : lire et piloter les campagnes, les mots-clés et les termes de recherche.' },
      { name: 'Trendtrack', type: 'MCP', href: '/ressources/mcp/trendtrack/', url: 'https://www.trendtrack.io/', use: 'Veille publicitaire : les pubs des concurrents, leurs landing pages et leurs emails.' },
      { name: 'Klaviyo', type: 'MCP', href: '/ressources/mcp/klaviyo/', url: 'https://www.klaviyo.com/', use: 'Emailing e-commerce : flows, campagnes, segments et leurs résultats.' },
      { name: 'HubSpot', type: 'MCP', href: '/ressources/mcp/hubspot/', url: 'https://www.hubspot.com/', use: 'CRM : contacts, entreprises, deals et campagnes, en langage naturel.' },
    ],
  },
  {
    id: 'data',
    title: 'Data et recherche',
    desc: 'Mesurer, comparer, collecter de la donnée propre.',
    items: [
      { name: 'Google Search Console', type: 'Outil', href: '/ressources/outils/google-search-console/', url: 'https://search.google.com/search-console', use: 'Référencement naturel : requêtes, positions, clics et indexation, vus par Google.' },
      { name: 'Semrush', type: 'MCP', href: '/ressources/mcp/semrush/', url: 'https://www.semrush.com/', use: 'SEO et concurrence : mots-clés, trafic, backlinks, visibilité dans les IA.' },
      { name: 'Firecrawl', type: 'MCP', href: '/ressources/mcp/firecrawl/', url: 'https://www.firecrawl.dev/', use: 'Scraping web et données structurées : articles, pages, entreprises, prix.' },
    ],
  },
  {
    id: 'creation',
    title: 'Création',
    desc: 'Images, vidéos et motion design.',
    items: [
      { name: 'HyperFrames', type: 'Outil', href: '/ressources/outils/hyperframes/', url: 'https://github.com/heygen-com/hyperframes', use: 'Du HTML animé rendu en vidéo : le motion des vidéos Vigo en Forme.' },
      { name: 'Higgsfield', type: 'MCP', href: '/ressources/mcp/higgsfield/', url: 'https://higgsfield.ai/', use: 'Génération d’images et de vidéos publicitaires, avec un choix de modèles.' },
    ],
  },
  {
    id: 'productivite',
    title: 'Développement et productivité',
    desc: 'L’éditeur, les notes et les réunions.',
    items: [
      { name: 'VS Code', type: 'Outil', href: '/ressources/outils/vscode/', url: 'https://code.visualstudio.com/', use: 'Éditeur principal, avec Claude Code intégré.' },
      { name: 'Obsidian', type: 'Outil', href: '/ressources/outils/obsidian/', url: 'https://obsidian.md/', use: 'Le socle de mon Second Brain : notes, Garden, projets, capture.' },
      { name: 'Granola', type: 'Outil', href: '/ressources/outils/granola/', url: 'https://www.granola.ai/', use: 'Prise de notes IA pendant les réunions.' },
      { name: 'Notion', type: 'MCP', href: '/ressources/mcp/notion/', url: 'https://www.notion.com/', use: 'Lecture et écriture dans mes bases Notion.' },
    ],
  },
  {
    id: 'miens',
    title: 'Ce que j’ai construit',
    desc: 'Mes skills Claude Code et mes petites applications, pour mon propre usage.',
    items: [
      { name: 'VoxFlow', type: 'App', href: '/ressources/apps/voxflow/', use: 'Dictée vocale sur le Mac, transcription en local.' },
      { name: 'Storyboarding et montage', type: 'App', href: '/ressources/apps/storyboard-montage/', use: 'Validation plan par plan et commentaires posés sur le film.' },
      { name: '/capture', type: 'Skill', href: '/ressources/skills/capture/', use: 'Range une idée au bon endroit, sans friction.' },
      { name: '/ingest', type: 'Skill', href: '/ressources/skills/ingest/', use: 'Ingère une source dans le Second Brain.' },
      { name: '/angle', type: 'Skill', href: '/ressources/skills/angle/', use: 'Trouve des angles en reliant des concepts du Garden.' },
      { name: '/post-linkedin', type: 'Skill', href: '/ressources/skills/post-linkedin/', use: 'Écrit un post dans mon style à partir d’un angle.' },
      { name: '/score-linkedin', type: 'Skill', href: '/ressources/skills/score-linkedin/', use: 'Un panel de 5 experts note le post. Seuil : 85/100.' },
      { name: '/write', type: 'Skill', href: '/ressources/skills/write/', use: 'Mail, message ou pitch, puis filtre anti-slop.' },
      { name: '/mktg:trend-scout', type: 'Skill', href: '/ressources/skills/mktg-trend-scout/', use: 'Repère les sujets qui montent sur HN, Reddit, Google Trends et X.' },
      { name: '/writing:unslop', type: 'Skill', href: '/ressources/skills/writing-unslop/', use: 'Retire la signature IA d’un texte sans toucher aux idées.' },
    ],
  },
];
