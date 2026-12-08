# ChronoSquad

Application web de gestion d'agendas, réalisée en M1 Informatique à l'Université de Lorraine (UE Analyse et conception de logiciels), en Scrum sur 4 sprints.

## Ce que fait l'application

- Créer un compte, se connecter et se déconnecter
- Créer, modifier et supprimer des agendas et des rendez-vous
- Afficher plusieurs agendas en même temps, en vue Jour, Semaine, Mois ou Année
- Créer des rendez-vous récurrents (quotidien, hebdomadaire, mensuel, annuel, avec ou sans date de fin), et modifier une seule occurrence ou toute la série
- Rechercher un rendez-vous selon plusieurs critères
- Partager un agenda avec un autre utilisateur, puis annuler le partage
- Importer et exporter un agenda au format `.ics`
- Voir les jours fériés de sa zone, choisie dans les paramètres

## Lancer le projet

Il faut **Node.js 22.13.0 ou plus**.

```bash
git clone https://github.com/mbianytabs/ACL2026-ChronoSquad.git
cd ACL2026-ChronoSquad
npm install
npm start
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000). Pour arrêter le serveur, faire **Ctrl+C**.

- `npm run dev` relance le serveur automatiquement à chaque modification.
- `npm test` lance les tests du back-end.
- Depuis un autre PC du même réseau, ouvrir `http://<ip-du-serveur>:3000`.

Les données sont stockées dans `data/chronosquad.sqlite`, aucune base de données à installer.

## Technologies

- **Back-end :** Node.js, Express 5, SQLite, sessions avec mots de passe hachés (argon2)
- **Front-end :** vues EJS, CSS et JavaScript sans framework
- **Import/export :** `node-ical` et `ical-generator`

## Organisation du code

```
backend/
  routes/         routes de l'API et des pages
  controllers/    traitement des requêtes
  services/       récurrence, recherche, iCalendar, jours fériés
  repositories/   accès à la base SQLite
  models/         User, Agenda, Evenement
  storage/        schéma SQL et migrations numérotées
  tests/          tests du back-end
views/            pages EJS
public/           CSS et JavaScript du navigateur
docs/sprintN/     backlog, conception et review de chaque sprint
```

## Les sprints

| Sprint | Contenu principal | Tag |
|---|---|---|
| 0 | Comptes, agendas et rendez-vous, stockage SQLite | v1 |
| 1 | Vue de plusieurs agendas, récurrence, recherche, partage | v2 |
| 2 | Import et export `.ics` | v3 |
| 3 | Vues Jour/Mois/Année, récurrence plus souple, jours fériés, finitions | v4 |

## Équipe

- **Front-end :** Manuel, Kaoutar
- **Back-end :** Giovana, Navec, Farid (aussi Scrum Master)
