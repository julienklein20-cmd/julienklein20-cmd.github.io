// Recommandations affichées sur la page Coaching, section « Ils ont travaillé avec moi ».
// Textes repris mot pour mot depuis Malt et LinkedIn. Ne pas corriger ni reformuler.
// `excerpt` : extrait affiché par défaut, les coupes sont signalées par […].
// `full` : texte complet par paragraphe. Absent = texte intégral indisponible, pas de bouton.
// `original` : texte d'origine quand `full` est une traduction.

export interface Testimonial {
  name: string;
  context: string;
  source: 'Malt' | 'LinkedIn';
  rating?: string;
  excerpt: string;
  full?: string[];
  translated?: boolean;
  original?: string[];
  truncatedNote?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Juliette',
    context: 'Hungry and Foolish',
    source: 'Malt',
    rating: '5/5',
    excerpt: `Julien est un excellent consultant Social Ads, expert en performance qui a formé à plusieurs reprises nos équipes sur le sujet et à chaque fois avec beaucoup de plaisir. […]`,
    full: [
      `Julien est un excellent consultant Social Ads, expert en performance qui a formé à plusieurs reprises nos équipes sur le sujet et à chaque fois avec beaucoup de plaisir.`,
      `Super formateur, plein de conseils et d’outils, c’est génial de pouvoir compter sur lui pour permettre à nos équipes de grandir sur ces sujets média et performance qu’il maîtrise à la perfection !`,
    ],
  },
  {
    name: 'Marie (M 79)',
    context: 'My Loyal K9',
    source: 'Malt',
    excerpt: `[…] La marque s’est restructurée petit à petit grâce à l’expertise de Julien : CRM, site, fiches produits, gestion des avis clients, utilisation de l’IA pour optimiser, organic & paid, positionnement et branding sont des thématiques qui ont été abordées et qui ont été suivies d’un plan d’action clair. […] Julien […] a été capable d’ajuster ses séances de consulting en fonction des problématiques du moment. […]`,
    full: [
      `J’ai eu l’occasion de travailler avec Julien pour deux gros projets : la restructuration de ma marque, et le lancement d’un produit évènementiel avec de gros objectifs.`,
      `Résultats en deux mois de collaboration : j’ai plus que doublé mon CA mensuel, trafic à la hausse, réseaux sociaux et communauté réactivés, ventes du produit évènementiel à la hauteur nos attentes.`,
      `La marque s’est restructurée petit à petit grâce à l’expertise de Julien : CRM, site, fiches produits, gestion des avis clients, utilisation de l’IA pour optimiser, organic & paid, positionnement et branding sont des thématiques qui ont été abordées et qui ont été suivies d’un plan d’action clair.`,
      `Julien est resté disponible et à l’écoute des moindres problématiques rencontrées et a été capable d’ajuster ses séances de consulting en fonction des problématiques du moment.`,
      `Mes attentes ont largement été dépassées concernant cette collaboration qui a été plus que bénéfique pour la marque, et qui est toujours en cours.`,
      `Je recommande ce freelance à toute marque souhaitant à la fois se lancer, mais aussi se restructurer, scaler ou encore surpasser une phase difficile.`,
      `Marie`,
    ],
  },
  {
    name: 'Johanne Bidet',
    context: 'Collaboration chez Chance',
    source: 'Malt',
    excerpt: `[…] Il a largement contribué au succès de la stratégie d’acquisition de Chance et nous a permis de faire d’immenses progrès sur les sujets Paid, CRO et optimisation de funnel. […]`,
    full: [
      `J’ai eu le plaisir de travailler avec Julien pendant plus d’un an chez Chance, au sein de l’équipe Growth.`,
      `C’est un véritable expert growth, qui gère avec une main de maître l’opérationnel mais fait aussi preuve d’une excellente vision business. Julien sait challenger ce qui est en place et ne se repose jamais sur ses acquis. Il s’investit à 200% dans tous ses projets et va constamment chercher l’extra mile. Il a largement contribué au succès de la stratégie d’acquisition de Chance et nous a permis de faire d’immenses progrès sur les sujets Paid, CRO et optimisation de funnel.`,
      `C’est un profil rare que je recommande sans hésitation !`,
    ],
  },
  {
    name: 'Julie De La Porte Des Vaux',
    context: 'Libarti',
    source: 'Malt',
    excerpt: `[…] Julien a joué un rôle clef dans la construction de l’identité de marque de Libarti et de sa stratégie d’acquisition. […] J’ai été particulièrement conquise par sa capacité d’empathie vis-à-vis de la cible et ainsi la justesse de ses publications. […]`,
    full: [
      `#Un excellent atout pour définir votre stratégie social media !`,
      `J’ai eu le plaisir de travailler avec Julien aux débuts de Libarti. Grâce à son expérience personnelle dans la création de start-up, Julien a joué un rôle clef dans la construction de l’identité de marque de Libarti et de sa stratégie d’acquisition. Profil très polyvalent (du fait de son expérience de start-up), Julien est un bon « couteau suisse » pour les projets qui se lancent et qui souhaitent un profil pouvant assumer plusieurs rôles (social media, webmarketing etc.). J’ai été particulièrement conquise par sa capacité d’empathie vis-à-vis de la cible et ainsi la justesse de ses publications. Par ailleurs, Julien est un autodidacte qui, s’il ne sait pas, apprend souvent à faire par ses propres moyens et est force de proposition.`,
    ],
  },
  {
    name: 'Rémi C.',
    context: 'Product designer / UX',
    source: 'Malt',
    excerpt: `[…] C’est son sérieux et sa faculté d’adaptation qui m’ont impressionnés. […] Julien, lui, a tout de suite compris où je voulais en venir et fut force de proposition pour tirer notre collaboration vers le haut. […]`,
    full: [
      `J’ai travaillé avec Julien à de nombreuses occasions, notamment lorsqu’il a lancé sa conciergerie connectée pour particulier en 2016.`,
      `En tant que Product Designer et surtout UX designer, j’ai fortement apprécié collaborer avec Julien. C’est son sérieux et sa faculté d’adaptation qui m’ont impressionnés.`,
      `En tant qu’UX, il est parfois compliqué de se faire comprendre de ses clients, ce qui peut parfois être source de tension.`,
      `Julien, lui, a tout de suite compris où je voulais en venir et fut force de proposition pour tirer notre collaboration vers le haut.`,
      `Pour finir, j’ajouterai que Julien a une forte culture Digitale et Social Media ainsi qu’une grande capacité à écouter et à se remettre en question.`,
    ],
  },
  {
    name: 'Sebastien',
    context: 'Spirtech',
    source: 'Malt',
    rating: '5/5',
    excerpt: `[…] Qu’il s’agisse de partir de 0 ou de développer / ajuster l’existant, Julien saura vous accompagner de la définition à l’analyse des résultats en passant par l’exécution de la stratégie. […]`,
    full: [
      `Je recommande vivement Julien à tout professionnel ayant besoin d’un expert en marketing digital expérimenté et hautement qualifié. Qu’il s’agisse de partir de 0 ou de développer / ajuster l’existant, Julien saura vous accompagner de la définition à l’analyse des résultats en passant par l’exécution de la stratégie.`,
      `Au delà de sa compétence, Julien est également un grand professionnel digne de confiance, fiable, force de proposition, efficace et par dessus tout, à l’écoute.`,
    ],
  },
  {
    name: 'Andrea',
    context: 'Franklin Pet Food',
    source: 'Malt',
    rating: '5/5',
    excerpt: `Merci Julien pour ton aide précieuse sur cette mission ! Julien a effectué une analyse approfondie de nos problématiques digitales, tant sur la partie Growth que sur le site, et a pu identifier rapidement les points de blocages et nous apporter des solutions concrètes et applicables, […]`,
    truncatedNote: 'Extrait. Texte intégral sur Malt.',
  },
  {
    name: 'Carole Zibi',
    context: 'Collaboration en growth marketing',
    source: 'LinkedIn',
    translated: true,
    excerpt: `Sa curiosité, son envie d’apprendre et sa créativité ont fait de lui une personne de référence dans de nombreuses situations. […]`,
    full: [
      `Julien a travaillé avec moi en tant que growth marketer de 2021 à 2023. Sa curiosité, son envie d’apprendre et sa créativité ont fait de lui une personne de référence dans de nombreuses situations. Je recommande Julien de tout cœur et reste à la disposition de quiconque souhaite se renseigner sur ses compétences.`,
    ],
    original: [
      `Julien has worked with me as a growth marketer from 2021 to 2023- his curiosity, eagerness to learn and creativity made him a go to person on many situations. I recommend Julien wholeheartedly and remain at anyone's disposal seeking to enquire about Julien’s skills.`,
    ],
  },
  {
    name: 'Laurent Paoli',
    context: 'Ancien collègue',
    source: 'LinkedIn',
    excerpt: `[…] j'ai infiniment apprécié sa rigueur et son sens de l'organisation dans le travail. En outre, sa créativité et ses capacités d'analyse sur des problématiques de growth hacking […]`,
    full: [
      `Au cours de 2 années d'étroite collaboration avec Julien au sein d'une start-up, j'ai infiniment apprécié sa rigueur et son sens de l'organisation dans le travail. En outre, sa créativité et ses capacités d'analyse sur des problématiques de growth hacking, tout comme son expertise en social media, ont largement contribué à atteindre les objectifs de croissance poursuivis.`,
    ],
  },
];
