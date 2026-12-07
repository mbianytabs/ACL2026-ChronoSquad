# Rétrospective – Sprint 0

**Dates :** 30 septembre → 14 octobre 2026 · **Livré :** tag v1
**Front-end :** Manuel, Kaoutar · **Back-end :** Giovana, Navec, Farid

## Où on en est

L'objectif était d'avoir une première version utilisable : créer un compte, se connecter, voir son agenda à la semaine et gérer ses événements. C'est fait, toutes les US prévues (US-0 à US-07) sont livrées et branchées au front. Seul point en suspens : l'accès au serveur depuis un autre PC du réseau local est configuré mais pas encore testé pour de vrai.

En cours de route on a abandonné le stockage en fichiers JSON pour passer à SQLite.

## Ce qui a marché

- Le découpage routes / contrôleurs / repositories. Chacun savait où mettre son code et on l'a gardé ensuite.
- SQLite : on connaissait déjà le SQL, et les liens utilisateur → agenda → événement sont beaucoup plus simples à gérer qu'en JSON.
- On a livré à la date prévue.

## Ce qui a coincé

- **Express et EJS.** Côté back, on a mis du temps à comprendre la différence entre une page EJS, un fichier statique et une route d'API. On n'avait pas prévu de temps pour apprendre l'outil, donc tout a pris du retard au début.
- **Front et back pas synchronisés.** Le front avait déjà des boutons alors que les routes n'existaient pas. Ça donnait l'impression que c'était fini, puis ça plantait aux essais. Il nous manquait un accord écrit sur les routes et les données échangées.
- **Serveur pas relancé.** Plusieurs fois on a testé une vieille version du back, ou le port 3000 restait bloqué par un processus oublié.
- **Le dépôt Git.** Pas de `.gitignore` au départ, donc `node_modules` et la base se sont retrouvés dans le dépôt.
- **Travail en dents de scie.** Beaucoup de commits le premier jour puis le 8 octobre, et assez peu entre les deux.

## Ce qu'on change au sprint 1

| Action | Qui | Comment on saura que c'est fait |
|---|---|---|
| Écrire la route et le format des données avant de coder une fonctionnalité | Le binôme front + back concerné | Chaque US a sa route décrite dans `conception.md` avant le code |
| Une US n'est « finie » que si elle est branchée au front et testée par quelqu'un d'autre | Tout le monde | Rien n'est annoncé comme fini en revue sans ça |
| Utiliser `npm run dev` et noter dans le README comment libérer le port 3000 | Manuel | README à jour |
| Ajouter un `.gitignore` | Navec | Plus de `node_modules` dans les commits |
