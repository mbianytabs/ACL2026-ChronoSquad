# Rétrospective – Sprint 1

**Dates :** 15 octobre → 16 novembre 2026 (prévu au 4 novembre) · **Livré :** tag v2
**Front-end :** Manuel, Kaoutar · **Back-end :** Giovana, Navec, Farid

## Retour sur les actions du sprint 0

- Décrire les routes avant de coder : **à moitié.** Fait pour la récurrence, mais la conception a surtout été complétée à la fin du sprint.
- Définition de « fini » : **respectée.** Tout ce qu'on a montré en revue marchait dans l'interface.
- `.gitignore` : **raté.** On a encore dû retirer `node_modules` et `package-lock.json` du dépôt le 2 novembre, et le `.gitignore` a été supprimé par erreur le 16.

## Où on en est

Les cinq US prévues sont livrées : plusieurs agendas affichés ensemble (US-08), récurrence quotidienne / hebdo / mensuelle (US-09), recherche multicritère (US-10), partage et annulation du partage (US-11, US-12).

Par contre on a rendu **12 jours en retard**. On a bien avancé jusqu'au 3 novembre, puis presque rien pendant dix jours, et le partage puis toute la doc ont été faits les 14 et 16 novembre.

## Ce qui a marché

- La récurrence est isolée dans un `RecurrenceService` au lieu d'être éparpillée dans les contrôleurs.
- Les migrations SQL : chacun met sa base à jour sans tout recréer.
- La recherche est arrivée avec ses tests (repository, contrôleur, routes). C'est la première fois qu'on testait vraiment notre code.
- Une membre de l'équipe a dû partir en urgence. Elle a quand même livré sa partie, et le reste de l'équipe a suivi.

## Ce qui a coincé

- **Le retard.** On avait cinq US dont deux grosses, sans les découper en tâches ni faire de point à mi-sprint. Du coup on ne s'est rendu compte du retard qu'à la fin.
- **La récurrence a remis en cause le modèle.** La conception du sprint 0 ne prévoyait que des événements simples. Le back a dû toucher au modèle, à la base et au repository en même temps, et les cas limites sur les dates (date de fin, fin de mois) sont arrivés au fil de l'eau.
- **Une seule personne par fonctionnalité.** Pendant l'absence, personne d'autre ne connaissait bien cette partie du front.
- **La base SQLite dans Git.** Chacun la modifie en local, ce qui donne des conflits sur un fichier binaire et des restaurations à la main.

## Ce qu'on change au sprint 2

| Action | Qui | Comment on saura que c'est fait |
|---|---|---|
| Découper chaque US en petites tâches avec un nom dessus | Tout le monde, en début de sprint | Les tâches sont listées dans le backlog du sprint |
| Faire un point à mi-sprint et couper du périmètre si on est en retard | Manuel | On rend le tag v3 à l'heure |
| Deux personnes par fonctionnalité (un front, un back) | Tout le monde | Deux noms par US dans le backlog |
| Au moins un test automatisé par nouvelle fonctionnalité back | Giovana, Navec, Farid | Un fichier de test par fonctionnalité dans `backend/tests` |
| Remettre le `.gitignore` | Navec | Plus de `node_modules` dans le dépôt |
