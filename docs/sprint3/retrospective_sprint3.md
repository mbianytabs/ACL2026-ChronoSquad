# Rétrospective – Sprint 3

**Dates :** 19 novembre → 9 décembre 2026 (rédigée le 7 décembre, avant la clôture) · **À livrer :** tag v4 + release
**Front-end :** Manuel, Kaoutar · **Back-end :** Giovana, Navec, Farid

## Retour sur les actions du sprint 2

- Relire les actions : **fait**, la preuve c'est cette section.
- Tests import/export avec de vrais `.ics` : **pas fait.** Il n'y a toujours pas de test pour cette partie.
- Ne pas tout fusionner à la fin : **presque.** 11 commits sur une trentaine ont été faits le 4 décembre, un peu plus que le tiers qu'on s'était fixé.
- Maquette avant chaque écran : **à moitié.** Les nouvelles vues ont suivi le style existant, mais sans validation formelle.
- Retirer la base de Git : **à moitié.** `data/*.sqlite` est dans le `.gitignore`, mais le fichier est toujours suivi, donc il continue de bloquer les `git pull`.

## Où on en est

Tout le product backlog était déjà livré, donc ce sprint a servi aux extras et à la qualité :

- **Front :** sélecteur de vue avec vues Jour, Mois (sans scroll, clic sur un jour) et Année (Kaoutar), corrections sur l'import et la récurrence (Manuel).
- **Back :** jours fériés selon la zone géographique, avec une migration numérotée `006` et un agenda créé par défaut à l'inscription (Giovana) ; l'application retrouve l'état de l'utilisateur après déconnexion ou rafraîchissement, et les agendas partagés se mettent à jour sans recharger la page (Navec).

Il reste avant le 9 : la revue, le README final, le tag v4 et la release.

## Ce qui a marché

- On a enfin pensé à l'usage de tous les jours : changer de vue, voir les jours fériés, retrouver son écran là où on l'a laissé. Ce sont de petites choses, mais l'appli est beaucoup plus agréable à utiliser.
- Le partage se met à jour en direct, ce qui corrige un vrai défaut du sprint 1.
- La migration `006` est numérotée et annoncée : la règle du sprint 1 est rentrée dans les habitudes.

## Ce qui a coincé

- **Toujours pas de tests sur les nouveautés.** Ni pour l'import/export, ni pour les jours fériés. On en parle à chaque rétro et ça passe toujours après les fonctionnalités.
- **Charge mal répartie dans le temps.** Une grosse vague fin novembre, puis presque rien jusqu'au 3 décembre, puis tout le reste en trois jours.
- **Pas de backlog écrit pour ce sprint.** Comme c'étaient des « extras », chacun a choisi sa fonctionnalité, sans objectif commun noté nulle part. Ça a marché, mais c'est difficile à présenter en revue.
- **La base dans Git**, encore. Même ce document a dû être poussé depuis une copie à part du dépôt à cause de ça.

## Ce qu'on retient pour la suite

| Action | Qui | Comment on saura que c'est fait |
|---|---|---|
| Écrire le backlog et la revue du sprint 3 avant le tag v4 | Manuel | Les deux fichiers sont dans `docs/sprint3` |
| Ajouter un test pour l'import `.ics` et un pour les jours fériés avant la release | Farid, Giovana | Les tests passent avec `node --test backend/tests` |
| `git rm --cached data/chronosquad.sqlite` et générer la base à partir des migrations | Navec | `git pull` passe sans conflit chez tout le monde |
| Vérifier le parcours complet sur un PC qui n'a jamais lancé le projet, en suivant le README | Kaoutar | L'appli tourne en suivant le README à la lettre |
