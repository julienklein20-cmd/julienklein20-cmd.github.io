// Articles publiés. Ajouter un article = ajouter une entrée ici + sa page dans src/pages/blog/.
// `kind: 'reading'` est prévu pour les recommandations externes (aucune pour l'instant).

export interface Post {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  category: 'Growth' | 'AI' | 'Business' | 'Tools' | 'Productivity' | 'Reading';
  date: string; // affichage
  iso: string; // tri et balise <time>
  readTime: string;
  kind: 'article' | 'reading';
}

export const posts: Post[] = [
  {
    slug: 'slope-vs-intercept',
    href: '/blog/slope-vs-intercept/',
    title: 'Slope vs Intercept',
    excerpt: "Deux consultants. Même expérience. Même tarif. Dans 12 mois, l'écart sera abyssal.",
    category: 'AI',
    date: '16 avr. 2026',
    iso: '2026-04-16',
    readTime: '4 min',
    kind: 'article',
  },
  {
    slug: 'le-dogodoro',
    href: '/blog/le-dogodoro/',
    title: 'Le Dogodoro',
    excerpt: "J'ai découvert à 40 ans que j'avais un TDAH. Le Pomodoro n'a jamais marché pour moi. Mon chien, si.",
    category: 'Productivity',
    date: '15 avr. 2026',
    iso: '2026-04-15',
    readTime: '3 min',
    kind: 'article',
  },
  {
    slug: 'meta-ads-probabiliste',
    href: '/blog/meta-ads-probabiliste/',
    title: 'Meta Ads ne fonctionne plus avec des règles. Il parie.',
    excerpt: 'Le passage de Meta à un système probabiliste change la façon de piloter tes campagnes.',
    category: 'Growth',
    date: '8 avr. 2026',
    iso: '2026-04-08',
    readTime: '5 min',
    kind: 'article',
  },
];
