// Données de la homepage. Uniquement des informations déjà publiées sur le site
// ou fournies par Julien. Tout ce qui manque est marqué « à fournir ».

export const nav = [
  { label: 'Missions', href: '/usecases/' },
  { label: 'Articles', href: '/blog/' },
  { label: 'Ressources', href: '/ressources/' },
  { label: 'Outils et automatisations IA', href: '/ai-systems/' },
  { label: 'Vigo', href: '/ventures/' },
  { label: 'Coaching', href: '/coaching/' },
  { label: 'À propos', href: '/about/' },
];

// Portrait de l'accueil : déposer le fichier dans public/ (ex. /portrait.jpg)
// et renseigner son chemin ici. Vide = emplacement « à fournir ».
export const portrait = {
  src: '/portrait.jpg',
  alt: 'Portrait de Julien Klein',
};

// Coaching : lien de l'événement Calendly (appel découverte) et textes de l'encadré.
// Les 3 questions se posent dans l'événement Calendly.
export const coaching = {
  bookingUrl: 'https://calendly.com/julienklein/appel-de-decouverte-coaching',
  discovery: '30 min offertes, en visio individuelle.',
  after: "Si une séance de coaching peut t'aider, on convient ensemble du format, de la durée et du tarif. Tu décides ensuite, sans engagement.",
};

export const contact = {
  email: 'julienklein20@gmail.com',
  linkedin: 'https://linkedin.com/in/julien-klein',
};

export const universe = [
  { num: '01', label: 'Missions', href: '/usecases/', desc: 'Missions, contextes et résultats.' },
  { num: '02', label: 'Articles', href: '/blog/', desc: 'Articles et retours terrain.' },
  { num: '03', label: 'Ressources', href: '/ressources/', desc: 'Skills, templates et outils à réutiliser.' },
  { num: '04', label: 'Outils et automatisations IA', href: '/ai-systems/', desc: 'Les outils et automatisations que je construis.' },
];

// Parcours affiché sur About. Vide = section masquée. Format : { dates: '2019 à 2022', role: 'Head of Growth', company: 'Entreprise' }
export const career: { dates: string; role: string; company: string }[] = [];
