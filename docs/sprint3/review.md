# Revue du sprint 3

**Dates :** 19 novembre → 9 décembre 2026 · **Livré :** tag v4 sur `main`

## Objectif du sprint

Rendre l'application agréable au quotidien et livrer une version finale propre.

## Ce qui a été réalisé et validé

| Élément du backlog | Résultat |
|---|---|
| Vues Jour, Semaine, Mois et Année, clic sur un jour en vue Mois | Validé |
| Bouton « Créer » fixe en haut de la barre latérale | Validé |
| Modifier, supprimer ou restaurer une seule occurrence d'une série | Validé |
| Récurrence sans date de fin | Validé |
| Déplacer ou dupliquer plusieurs rendez-vous vers un autre agenda | Validé |
| Importer un `.ics` dans un agenda existant | Validé |
| Jours fériés selon la zone choisie dans les paramètres | Validé |
| Agenda créé automatiquement à l'inscription | Validé |
| Vue et sélection retrouvées après déconnexion ou rafraîchissement | Validé |
| Agendas partagés mis à jour sans recharger la page | Validé |
| Version finale sur `main` avec le tag v4 | Validé |

Les routes de la récurrence sont couvertes par un test d'intégration (`RecurrenceRoutesTest.js`, 5 tests qui passent).

## Ce qui reste à améliorer

- Pas encore de test automatisé pour l'import/export `.ics` ni pour les jours fériés.
- Un événement « journée entière » créé directement par l'API peut s'afficher décalé d'une heure, sur deux jours. À vérifier depuis l'interface.
- Le fichier de base `data/chronosquad.sqlite` est encore suivi par Git, ce qui bloque parfois les `git pull`.

## Contribution de chacun

Estimation de l'équipe, à partir de l'historique Git et du rôle de chacun.

| Membre | Travail réalisé | Part estimée |
|---|---|---|
| Manuel (front) | Occurrences modifiables, déplacer / dupliquer, import dans un agenda existant, documents du sprint | 27 % |
| Giovana (back) | Jours fériés et zone géographique (migration 006), agenda par défaut, correction de l'inscription | 27 % |
| Kaoutar (front) | Sélecteur de vue, vues Jour, Mois et Année, bouton « Créer » fixe | 21 % |
| Navec (back) | Restauration de l'état, partage en direct, corrections des fenêtres de partage et de modification | 15 % |
| Farid (back) | Scrum Master : organisation du sprint, suivi de l'avancement, cérémonies | 10 % |
