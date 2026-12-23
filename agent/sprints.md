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

## Sprint 2 — Conversation avec Claude · `v0.2.0`

Objectif : une vraie conversation en coréen, par écrit.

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
- [x] Écran de leçon : présentation des mots et de la grammaire, puis « Commencer la conversation »
- [x] Le prompt système reçoit la leçon en cours : Claude fait pratiquer ses mots et sa grammaire
- [x] Bilan d'unité qui débloque l'unité suivante
- [ ] Contenu des unités suivantes de TOPIK I, au fil des sprints

Fini quand : je suis la 1re unité de bout en bout, leçon par leçon.

## Sprint 4 — La voix · `v0.4.0`

Objectif : parler et écouter.

- [ ] Development build (EAS) installé sur le téléphone (nécessaire pour la reconnaissance vocale)
- [ ] Synthèse vocale coréenne (expo-speech) sur les boutons ▶ des bulles et du vocabulaire
- [ ] Lecture automatique des réponses (réglable)
- [ ] Micro : reconnaissance vocale `ko-KR` (expo-speech-recognition), texte reconnu affiché en direct puis envoyé
- [ ] Permissions micro, messages d'erreur clairs

Fini quand : je fais une conversation entière à la voix.

## Sprint 5 — Aide pendant la conversation · `v0.5.0`

Objectif : ne jamais rester bloqué.

- [ ] « Je n'ai pas compris » : panneau de traduction de la dernière réplique (sans nouvel appel)
- [ ] « Aide » : Claude propose une phrase que je pourrais dire, avec traduction
- [ ] Écrire en français quand je bloque : Claude donne la phrase coréenne et continue

Fini quand : je peux débloquer chaque situation sans quitter l'app.

## Sprint 6 — Vocabulaire local · `v0.6.0`

Objectif : garder une trace des mots.

- [ ] expo-sqlite : table des mots (coréen, romanisation, traduction, vus, réussis, ratés, dates)
- [ ] Mots nouveaux des réponses de Claude ajoutés automatiquement
- [ ] Écran vocabulaire branché sur la base : Mes mots / À revoir, lecture audio
- [ ] Mots connus et mots ratés envoyés dans le prompt pour être réutilisés
- [ ] Tests du dépôt de données (repository) avec Vitest

Fini quand : les mots survivent à un redémarrage de l'app et reviennent dans la conversation.

## Sprint 7 — Interro de fin de séance · `v0.7.0`

Objectif : réviser à la fin de chaque séance.

- [ ] Notion de séance (début, fin, mots vus)
- [ ] Interro de 5 questions : mots de la leçon ou de la séance + mots ratés en priorité
- [ ] Types de questions : coréen -> français (QCM), écoute -> français
- [ ] Mise à jour des compteurs réussis / ratés, liste « À revoir »
- [ ] Écran de résultat

Fini quand : chaque séance se termine par une interro qui met à jour mon vocabulaire.

## Sprint 8 — Progrès et profil · `v0.8.0`

Objectif : voir ma progression et régler mon niveau.

- [ ] Profil : niveau, erreurs fréquentes, lecture auto, voix
- [ ] Le profil alimente le prompt système
- [ ] Progrès : niveau TOPIK visé, leçons terminées, mots appris, séances, série de jours, réussite aux interros
- [ ] Historique des conversations conservé localement

Fini quand : le profil change vraiment la façon dont Claude me parle.

## Sprint 9 — Finitions et V1 · `v1.0.0`

Objectif : une app que j'utilise tous les jours.

- [ ] Accueil avec illustration, icône et écran de démarrage
- [ ] Ergonomie à une main vérifiée sur chaque écran, mode sombre si le temps le permet
- [ ] Gestion hors ligne et des erreurs réseau
- [ ] Limite de coût côté proxy (taille de l'historique, nombre de requêtes)
- [ ] Build EAS installé sur mon téléphone

Fini quand : la V1 est taguée `v1.0.0` sur `main`.
