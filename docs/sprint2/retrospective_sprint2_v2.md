# Rétrospective – Sprint 2

**Dates :** 16 → 19 novembre 2026 (sprint très court à cause du retard du sprint 1) · **Livré :** tag v3
**Front-end :** Manuel, Kaoutar · **Back-end :** Giovana, Navec, Farid

## Retour sur les actions du sprint 1

- Découper les US en tâches : **pas fait.** Le backlog liste ce qu'on veut obtenir, pas qui fait quoi.
- Point à mi-sprint : **pas vraiment possible**, le sprint a duré trois jours. Le tag est posé, mais on corrigeait encore le 22.
- Deux personnes par fonctionnalité : **pas fait.** L'import/export back a reposé sur Farid.
- Un test par fonctionnalité back : **pas fait.** Aucun test pour l'import/export.
- `.gitignore` : **fait.**

Bref, on a peu appliqué ce qu'on avait décidé. On n'a pas relu les actions au début du sprint, et on a démarré dans l'urgence.

## Où on en est

Import (US-13) et export (US-14) sont livrés : import d'un `.ics` avec aperçu, choix du nom et de la couleur, export d'un agenda ou de tous les agendas en ZIP, le tout regroupé dans une page Paramètres. On gère aussi les événements sur une journée entière. Les récurrences complexes qui viennent d'autres logiciels ne sont pas encore prises en charge.

11 des 15 commits du sprint ont été faits le même jour (le 18).

## Ce qui a marché

- On est passés du JSON à **iCalendar**. Le JSON était plus simple pour nous, mais avec iCalendar l'utilisateur peut récupérer un agenda Google ou Outlook, et c'est ça qui compte.
- On a utilisé des bibliothèques existantes et réutilisé le back sans le refaire.
- Tester avec un vrai export Google Agenda nous a fait découvrir les événements « journée entière » avant la livraison.

## Ce qui a coincé

- **Des tests trop gentils.** On a d'abord testé avec nos propres petits fichiers. Les vrais fichiers ont fait apparaître des cas qu'on n'avait pas prévus.
- **Deux écrans d'import différents.** Le front avait un import dans les Paramètres et un autre à la création d'agenda, qui ne se ressemblaient pas. On a dû les harmoniser à la fin.
- **Tout branché en même temps à la fin.** Des choses qui marchaient seules ont cassé une fois reliées au reste, d'où des corrections après le tag.

## Ce qu'on change au sprint 3

| Action | Qui | Comment on saura que c'est fait |
|---|---|---|
| Relire ces actions au lancement du sprint et à mi-parcours | Manuel | Le suivi apparaît dans la rétro du sprint 3 |
| Tests automatisés pour l'import/export avec de vrais fichiers `.ics` | Farid | Tests dans `backend/tests`, qui passent |
| Fusionner une fonctionnalité dès qu'elle est finie, pas tout à la fin | Tout le monde | Pas plus d'un tiers des commits le même jour |
| Se mettre d'accord sur la maquette avant de créer un nouvel écran | Kaoutar | Chaque nouvel écran a été validé par l'équipe avant d'être codé |
| Ne plus versionner la base SQLite | Navec | Plus de conflit sur `chronosquad.sqlite` |
