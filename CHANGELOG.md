# Changelog

Toutes les évolutions notables de l'app sont listées ici.
Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions en [SemVer](https://semver.org/lang/fr/).

## [Non publié]

### Ajouté

- Interrogation des mots : une carte montre un mot, je devine sa traduction, je retourne la carte et je dis « Je savais » ou « À revoir ». Sens coréen → français, français → coréen ou mélangé ; mots à revoir, tous les mots ou ceux d'une leçon.
- Révisions espacées (boîtes de Leitner) : chaque réponse programme la prochaine révision du mot (aujourd'hui, 1, 3, 7, 14 puis 30 jours).
- Carte « Révision du jour » sur l'écran Programme et objectif du jour dans Progrès.

### Modifié

- « À revoir » contient les mots dont la révision est due aujourd'hui ; un mot est appris à partir de la boîte 3.
- Le taux de réussite de Progrès compte aussi les interrogations.

## [0.5.0] - 2026-12-23

### Ajouté

- Exercices jouables à la fin de chaque leçon : choix multiple, texte à trous, réponse courte et traduction, avec la bonne réponse et l'explication après chaque essai.
- Correction tolérante : majuscules, accents, espaces et ponctuation finale ne comptent pas, plusieurs réponses acceptées.
- 3 à 4 exercices par leçon dans l'unité 1.

### Modifié

- Une leçon n'est validée qu'avec 80 % de bonnes réponses à ses exercices ; le score est enregistré dans l'activité.

## [0.4.1] - 2026-12-23 (non publiée, incluse dans 0.5.0)

### Modifié

- Écrans alignés sur la maquette : Leçon (objectifs, exemples, mots et grammaire en cartes), Bilan d'unité (même mise en page que l'interro), écran de résultat commun à l'interro et au bilan.
- La romanisation s'affiche sous chaque mot du vocabulaire et sous les exemples des leçons.
- Changement de cap : Chingu devient une app de suivi d'apprentissage. Onglets Programme, Vocabulaire et Progrès ; l'accueil est mis à jour.
- Le vocabulaire démarre vide et se remplit avec les mots des leçons terminées.

### Ajouté

- Programme TOPIK I : référentiel (`docs/KOREAN_CURRICULUM.md`), schémas de contenu validés avec Zod, 1re unité « Sons et premières rencontres » (5 leçons), écran Leçon et bilan d'unité qui débloque la suite.
- Écran Progrès : série de jours d'affilée, 7 derniers jours, leçons terminées, mots appris et à revoir, réussite aux interros, unité en cours, activité récente.
- Sauvegarde sur le téléphone du programme, du vocabulaire et de l'historique d'activité (Zustand `persist` + AsyncStorage).
- Les interros et les bilans d'unité enregistrent leur score.

### Supprimé

- Le chat, le proxy Vercel (`backend/`), la clé API et l'onglet Profil.
- Les fichiers en double : `pnpm-lock.yaml`, `package.json` vide à la racine, `.vscode/`.

## [0.2.0] - 2026-12-21

### Ajouté

- Proxy serverless Vercel `POST /api/chat` : jeton `x-app-token`, validation Zod, prompt système (profil, mots connus, leçon en cours), réponse structurée de Claude (coréen, romanisation, traduction, correction, mots nouveaux).
- Le chat de l'app appelle le proxy quand `EXPO_PUBLIC_API_URL` est configurée (sinon réponses fictives), avec gestion du chargement et des erreurs.
- Les corrections de Claude s'affichent sous la phrase de l'apprenant, et les mots nouveaux rejoignent le vocabulaire.
- Tests Vitest du backend et du client du proxy, job backend dans la CI.

## [0.1.0] - 2026-12-21

### Ajouté

- L'app s'appelle Chingu (친구).
- App Expo (SDK 58) avec expo-router, NativeWind, Zustand et la police Inter.
- Écrans de la maquette sur données fictives : accueil, chat, panneau de traduction, vocabulaire, interro, programme TOPIK I, profil.
- Logique testée avec Vitest : construction de l'interro, déroulé de l'interro, mots à revoir, progression du programme.
- CI GitHub Actions : typecheck et tests sur chaque PR.

- Workflow de branches (`main`, `dev`, branches de travail) et système de versions.
- Dossier `agent/` avec les règles, le design repris de la maquette et le découpage en sprints, et le programme calé sur le TOPIK I.
