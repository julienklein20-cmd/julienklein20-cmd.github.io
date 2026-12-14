// Données de la homepage. Uniquement des informations déjà publiées sur le site
// ou fournies par Julien. Tout ce qui manque est marqué « à fournir ».

export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  {
    label: 'Services', href: '/services/',
    children: [
      { label: 'Growth Consulting', href: '/services/consulting/' },
      { label: 'Growth Partners', href: '/services/partners/' },
      { label: 'Growth Mentoring', href: '/services/mentoring/' },
    ],
  },
  { label: 'Portfolio', href: '/usecases/' },
  { label: 'Systèmes IA', href: '/ai-systems/' },
  { label: 'Side Projects', href: '/ventures/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Ressources IA', href: '/ressources/' },
  { label: 'À propos', href: '/about/' },
];

// Portrait de l'accueil : déposer le fichier dans public/ (ex. /portrait.jpg)
// et renseigner son chemin ici. Vide = emplacement « à fournir ».
export const portrait = {
  src: '/portrait.jpg',
  alt: 'Portrait de Julien Klein',
};

// Liens de réservation. Renseigner `collaboration` avec le Calendly « 20 minutes » :
// tous les boutons Consulting, Partners, Services et Contact basculent alors de l'email vers la réservation.
export const booking = {
  collaboration: '',
  mentoring: 'https://calendly.com/julienklein/appel-de-decouverte-coaching',
};

// Mentoring (ex-coaching) : lien de l'événement Calendly (appel découverte) et textes de l'encadré.
// Les 3 questions se posent dans l'événement Calendly.
export const coaching = {
  bookingUrl: booking.mentoring,
  discovery: '30 min offertes, en visio individuelle.',
  after: "On choisit ensemble le format : une session ponctuelle ou un accompagnement régulier, avec sa durée et son tarif. Tu décides ensuite, sans engagement.",
};

export const contact = {
  email: 'julienklein20@gmail.com',
  linkedin: 'https://linkedin.com/in/julien-klein',
};

export const universe = [
  { num: '01', label: 'Portfolio', href: '/usecases/', desc: 'Mon approche, mes convictions et mes études de cas.' },
  { num: '02', label: 'Articles', href: '/blog/', desc: 'Articles et retours terrain.' },
  { num: '03', label: 'Ressources', href: '/ressources/', desc: 'Les outils externes que j’utilise au quotidien.' },
  { num: '04', label: 'Systèmes IA', href: '/ai-systems/', desc: 'DASH OS : les applications et les systèmes que je construis.' },
];

// Parcours affiché sur About. Vide = section masquée. Format : { dates: '2019 à 2022', role: 'Head of Growth', company: 'Entreprise' }
export const career: { dates: string; role: string; company: string }[] = [];
