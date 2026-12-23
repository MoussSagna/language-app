# Sprints

Sprints courts (une à deux semaines selon le temps dispo). Chaque sprint se termine par une PR `dev` -> `main`,
un tag de version et une entrée dans `CHANGELOG.md`. Une case cochée = fusionnée dans `dev`.

## Sprint 0 — Fondations · `v0.0.1`

Objectif : un dépôt propre avec des règles claires.

- [x] Dépôt, branches `main` (prod) et `dev`
- [x] Workflow, versions, tests (`CONTRIBUTING.md`)
- [x] Dossier `agent/` : produit, architecture, design, sprints, règles

Fini quand : la PR de doc est fusionnée dans `dev`.

## Sprint 1 — Maquette interactive · `v0.1.0`

Objectif : l'app tourne sur le téléphone (Expo Go) avec tous les écrans de la maquette, sur des données fictives.

- [x] App Expo SDK 58 + TypeScript strict, expo-router, NativeWind (thème de `design.md`), police Inter
- [x] Composants UI de base : `AppText`, `Button`, `Chip`, `IconButton`, `Card`
- [x] Écran d'accueil (« Apprends le coréen en conversation », bouton Commencer)
- [x] Écran de chat : en-tête, puce de niveau, bulles, puces « Je n'ai pas compris » / « Aide », barre de saisie avec micro
- [x] Panneau de traduction
- [x] Écran vocabulaire : onglets Mes mots / À revoir, liste, « Lancer une interro »
- [x] Écran d'interro : progression, QCM, retour bonne / mauvaise réponse, Suivant
- [x] Écran Programme : parcours TOPIK I (unités, leçons, leçon en cours), en données fictives
- [x] Onglets Chat, Vocabulaire, Programme, Profil (Profil vide pour l'instant)
- [x] Stores Zustand avec données fictives
- [x] Vitest + premiers tests (génération des questions d'interro, tri du vocabulaire)
- [x] GitHub Actions : `tsc` + Vitest sur chaque PR

Fini quand : on navigue dans tous les écrans sur le téléphone et la CI est verte.

## Sprint 2 — Conversation avec Claude · `v0.2.0` (retiré)

Objectif : une vraie conversation en coréen, par écrit.

> Retiré le 2026-12-23 (sprint 4) : l'app devient un outil de suivi, sans chat ni serveur.

- [x] Backend proxy Vercel : `POST /api/chat`, validation Zod, jeton `x-app-token`
- [x] Prompt système : niveau, erreurs fréquentes, mots connus, façon de mener la leçon
- [x] Réponse structurée : coréen, romanisation, traduction, correction, mots nouveaux
- [x] Tests Vitest du backend (client Claude simulé)
- [x] Déploiement Vercel, variables `ANTHROPIC_API_KEY` et `APP_TOKEN`
- [x] App : `services/chatApi.ts`, store de conversation, états de chargement et d'erreur
- [x] Affichage de la correction sous ma bulle quand je me trompe

Fini quand : je discute avec Claude depuis le téléphone et la clé n'est jamais dans l'app.

## Sprint 3 — Programme TOPIK I · `v0.3.0`

Objectif : apprendre en suivant un vrai programme, pas seulement en discutant.

- [x] Format du contenu : unité (titre, objectif), leçon (thème, mots, grammaire, scénario, phrases modèles)
- [ ] Relecture pédagogique de la 1re unité de TOPIK I (5 leçons ; contenus rédigés, statut `review-needed`)
- [x] Validation du contenu par un schéma Zod + test Vitest qui charge tout le programme
- [x] Écran Programme branché sur le contenu : unités, leçons, verrouillage et progression
- [x] Écran de leçon : présentation des exemples, des mots et de la grammaire
- [x] Bilan d'unité qui débloque l'unité suivante
- [ ] Contenu des unités suivantes de TOPIK I, au fil des sprints

Fini quand : je suis la 1re unité de bout en bout, leçon par leçon.

## Sprint 4 — Suivi d'apprentissage · `v0.4.0`

Objectif : l'app devient mon carnet de bord, sans chat ni serveur.

- [x] Retirer le chat, le proxy Vercel et la clé API
- [x] Sauvegarde sur le téléphone (Zustand `persist` + AsyncStorage) : programme, vocabulaire, activité
- [x] Terminer une leçon ajoute ses mots au vocabulaire
- [x] Historique des activités : leçons, interros, bilans avec score
- [x] Écran Progrès : série de jours, 7 derniers jours, leçons, mots appris, à revoir, réussite, unité en cours
- [x] Ménage du dépôt : un seul lockfile (npm), plus de `package.json` vide à la racine

Fini quand : je ferme l'app, je la rouvre, et ma progression est toujours là.

## Sprint 4.1 — Écrans conformes à la maquette · `v0.4.1`

Objectif : chaque écran suit la maquette (couleurs, typo, cartes), y compris ceux qu'elle ne montre pas.

- [x] Vocabulaire : romanisation affichée sous chaque mot, comme dans la maquette (calculée si le contenu n'en donne pas)
- [x] Leçon : objectifs en carte, exemples en cartes avec romanisation et bouton écoute, mots en cartes, grammaire en carte, bouton fixé en bas
- [x] Bilan d'unité : même mise en page que l'interro (barre 1 / 5, question en carte, retour vert ou rouge, « Suivant »)
- [x] Résultat d'interro et de bilan : même écran de score
- [ ] Accueil : illustration de la maquette (prévue au sprint 9, à fournir)

Fini quand : posés côte à côte, les écrans et la maquette ont le même style.

## Sprint 5 — Exercices des leçons · `v0.5.0`

Objectif : pratiquer dans chaque leçon, pas seulement lire.

- [x] Jouer les exercices des leçons : QCM, texte à trous, réponse courte, traduction
- [x] Correction tolérante (majuscules, accents, espaces, ponctuation finale, variantes acceptées)
- [x] Score par leçon enregistré dans l'activité, leçon validée à 80 %
- [x] 3 à 4 exercices par leçon de l'unité 1

Fini quand : chaque leçon se termine par ses exercices.

## Sprint 6 — Interrogation des mots et révisions espacées · `v0.6.0`

Objectif : m'interroger sur mes mots dans les deux sens, et revoir chaque mot au bon moment.

- [x] Section « Interrogation » dans l'onglet Vocabulaire : on affiche un mot, je devine ce qu'il veut dire, puis je retourne la carte pour voir la réponse
- [x] Deux sens au choix : coréen → français et français → coréen (plus un mode « mélangé »)
- [x] Après avoir retourné la carte, je dis « Je savais » ou « À revoir » : le mot est compté réussi ou raté, comme dans l'interro
- [x] Choix des mots interrogés : tous mes mots, « À revoir » ou les mots d'une leçon
- [x] Résultat en fin de série (score) et activité enregistrée dans Progrès
- [x] Date de prochaine révision par mot (répétition espacée simple)
- [x] « À revoir » = mots dus aujourd'hui ; interro du jour proposée sur l'écran Programme
- [x] Objectif quotidien (par exemple 1 leçon ou 1 interro) visible dans Progrès

## Sprint 7 — Audio · `v0.7.0`

- [ ] Lecture des mots et des exemples en coréen (expo-speech, fonctionne dans Expo Go)
- [ ] Questions d'écoute dans les interros

## Sprint 8 — Suite du TOPIK I · `v0.8.0`

- [ ] Unités 2 et suivantes du niveau 1, puis niveau 2
- [ ] Examens blancs TOPIK I (schéma `mockExam` déjà prêt)
- [ ] Relecture linguistique des contenus `review-needed`

## Sprint 9 — Finitions et V1 · `v1.0.0`

- [ ] Rappel quotidien (notification locale) pour garder la série
- [ ] Export et import de la progression (sauvegarde)
- [ ] Icône, écran de démarrage, illustration de l'accueil
- [ ] Build EAS installé sur mon téléphone
