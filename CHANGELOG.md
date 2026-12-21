# Changelog

Toutes les évolutions notables de l'app sont listées ici.
Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions en [SemVer](https://semver.org/lang/fr/).

## [Non publié]

## [0.1.0] - 2026-12-21

### Ajouté

- L'app s'appelle Chingu (친구).
- App Expo (SDK 58) avec expo-router, NativeWind, Zustand et la police Inter.
- Écrans de la maquette sur données fictives : accueil, chat, panneau de traduction, vocabulaire, interro, programme TOPIK I, profil.
- Logique testée avec Vitest : construction de l'interro, déroulé de l'interro, mots à revoir, progression du programme.
- CI GitHub Actions : typecheck et tests sur chaque PR.

- Workflow de branches (`main`, `dev`, branches de travail) et système de versions.
- Dossier `agent/` avec les règles, le design repris de la maquette et le découpage en sprints, et le programme calé sur le TOPIK I.
