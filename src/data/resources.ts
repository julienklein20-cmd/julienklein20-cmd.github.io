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
    desc: 'Les connecteurs qui relient Claude à mes outils.',
    items: [
      { name: 'Firecrawl', href: '/ressources/mcp/firecrawl/', use: 'Scraping web avancé : articles, pages Notion, sites derrière authentification.' },
      { name: 'Slack', href: '/ressources/mcp/slack/', use: 'Lire et poster dans mes channels depuis Claude.' },
      { name: 'Figma', href: '/ressources/mcp/figma/', use: 'Accès aux designs, composants et variables de mes fichiers.' },
      { name: 'Google Drive', href: '/ressources/mcp/google-drive/', use: 'Lecture et création de fichiers dans mes drives.' },
      { name: 'Notion', href: '/ressources/mcp/notion/', use: 'Lecture et écriture dans mes bases Notion.' },
      { name: 'n8n', href: '/ressources/mcp/n8n/', use: 'Déclenchement de workflows d’automatisation depuis Claude.' },
    ],
  },
  {
    id: 'outils',
    type: 'Outil',
    title: 'Outils du quotidien',
    desc: 'Les apps qui font tourner mon système.',
    items: [
      { name: 'Claude Code', href: '/ressources/outils/claude-code/', use: 'IA dans le terminal : agents, skills, MCP, mémoire persistante.' },
      { name: 'Obsidian', href: '/ressources/outils/obsidian/', use: 'Second Brain : notes, Garden, projets, capture.' },
      { name: 'VSCode', href: '/ressources/outils/vscode/', use: 'Éditeur principal, avec Claude Code intégré.' },
      { name: 'Wispr Flow', href: '/ressources/outils/wispr-flow/', use: 'Dictée vocale IA : parler au lieu de taper, partout sur le Mac.' },
      { name: 'Granola', href: '/ressources/outils/granola/', use: 'Prise de notes IA pendant les réunions.' },
      { name: 'Figma', href: '/ressources/outils/figma-outil/', use: 'Design, maquettes et composants visuels.' },
      { name: 'Meta Ads Manager', href: '/ressources/outils/meta-ads/', use: 'Gestion et analyse des campagnes Meta.' },
    ],
  },
];
