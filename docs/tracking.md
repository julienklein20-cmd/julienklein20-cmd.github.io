# Mesure du site

## Solution
Umami Cloud, plan Hobby : gratuit, 100 000 événements par mois, 1 site, 6 mois d'historique, sans accès API. Sans cookie, sans traceur publicitaire. Conditions vérifiées le 14/12/2026 sur umami.is/pricing.

## État
- Instrumentation : en place (`src/scripts/track.ts`).
- Collecte : inactive tant que `websiteId` est vide.
- Réception par la plateforme : non vérifiée.

## Activer
1. Créer un compte sur cloud.umami.is et y ajouter le site `julienklein20-cmd.github.io`.
2. Copier le « Website ID » dans `src/data/analytics.ts` (`websiteId`). Ce n'est pas un secret.
3. Déployer.

## Événements
| Événement | Déclencheur |
|---|---|
| `page_view` | Page vue native d'Umami (rubrique Pages, pas Events) |
| `service_view` | Arrivée sur Consulting, Partners ou Mentoring |
| `partner_segment_view` | Arrivée sur Partners avec #agences, #collectifs ou #recruteurs |
| `partner_segment_click` | Clic vers un de ces segments |
| `contact_click` | Clic sur un lien email |
| `booking_click` | Clic vers Calendly |
| `case_study_view` | Consultation d'une étude de cas |
| `linkedin_click` | Clic vers LinkedIn |

`booking_completed` n'est pas émis : la réservation se termine sur calendly.com. Un clic n'est pas une réservation. Compter les rendez-vous confirmés dans Calendly.

## Propriétés
`page_path`, `service`, `partner_segment`, `cta_location`, `cta_label`, `case_study`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`. Aucune adresse email ni contenu saisi.

## Liens de campagne
`https://julienklein20-cmd.github.io/services/partners/?utm_source=linkedin&utm_medium=outreach&utm_campaign=growth_partners_2027&utm_content=agence#agences`

`utm_content` : agence, collectif, recruteur, headhunter, consulting, mentoring. Les paramètres se placent avant l'ancre.

Les UTM sont gardés dans `sessionStorage` (onglet en cours) pour suivre la visite, et ajoutés aux liens Calendly. Calendly les affiche dans le détail de la réservation.

## Vérifier
1. Ajouter `?debug_tracking` à une adresse : chaque événement s'affiche dans la console.
2. Après activation, ouvrir le lien de campagne sur le site en ligne, cliquer sur les boutons, puis contrôler « Realtime » et « Events » dans Umami. Désactiver son bloqueur de publicité pour ce test.

## Limites
- Les bloqueurs de publicité peuvent empêcher la collecte : les chiffres sont des minimums.
- Aucune collecte en local (`data-domains`).
- Confidentialité : solution sans cookie ni donnée personnelle transmise volontairement. Une courte mention sur le site reste conseillée ; ce document n'est pas un avis juridique.

## Avant d'activer la collecte

1. Mettre à jour la page `/confidentialite/` (outil, événements, durée de conservation, région d'hébergement) et la faire valider.
2. Renseigner ensuite `websiteId`.

## Lien de réservation Growth Collaboration

Une seule valeur à remplir : `booking.collaboration` dans `src/data/site.ts`. Vide, les boutons ouvrent un email. Remplie, ils affichent « Planifier un échange de 20 minutes » et ouvrent le lien. Mettre aussi à jour la page `/confidentialite/` si l'outil n'est pas Calendly.
