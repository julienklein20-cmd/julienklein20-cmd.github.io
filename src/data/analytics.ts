// Mesure d'audience (Umami, sans cookie). Voir docs/tracking.md.
// Avant de renseigner websiteId : mettre à jour src/pages/confidentialite.astro.
// Tant que websiteId est vide, aucun script externe n'est chargé et rien n'est envoyé.
export const analytics = {
  websiteId: '',
  scriptUrl: 'https://cloud.umami.is/script.js',
  // Seul ce domaine envoie des données : le local et les préversions ne polluent pas les chiffres.
  domain: 'julienklein20-cmd.github.io',
};
