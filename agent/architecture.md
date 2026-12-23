# Architecture

## Vue d'ensemble

App mobile (React Native + Expo) autonome : pas de serveur, pas d'API. Les données (programme, vocabulaire, activité) sont sur le téléphone.

## Dossiers

```
language-app/
  mobile/                    app Expo (TypeScript)
    app/                     routes expo-router : onglets Programme, Vocabulaire, Progrès ; leçon, bilan, interro
    src/
      components/            composants UI réutilisables (ui/, vocab/, quiz/, program/, progress/)
      content/               programme TOPIK (curriculum/) et schémas de contenu (schema/)
      features/              logique pure par fonctionnalité (program, vocab, quiz, progress), testée avec Vitest
      store/                 état global Zustand, sauvegardé sur le téléphone (AsyncStorage)
      hooks/, utils/, types/, theme/
    assets/                  images, sons, polices
  docs/                      référentiel pédagogique
  agent/                     règles et contexte du projet
```

Règle : les écrans (`app/`) assemblent des composants et appellent des hooks ou le store.
La logique pure (sélection des mots, construction des questions...) vit dans `features/` et est testée avec Vitest.

## Librairies

| Besoin | Choix | Remarque |
|---|---|---|
| App | Expo SDK 58, TypeScript | |
| Navigation | expo-router | |
| Style | NativeWind 4 (Tailwind CSS 3) | Thème dans [design.md](design.md). NativeWind 4 ne supporte pas encore Tailwind 4 |
| État global | Zustand | Un store par domaine (`programStore`, `vocabStore`, `activityStore`) |
| Synthèse vocale | expo-speech (à venir) | Lecture des mots coréens |
| Stockage local | AsyncStorage + `persist` de Zustand | Programme, vocabulaire, activité |
| Tests | Vitest | Voir [tests.md](tests.md) |

## Données sur le téléphone

Trois stores Zustand, chacun sauvegardé avec `persist` + AsyncStorage :

| Store | Clé | Contenu |
|---|---|---|
| `programStore` | `chingu-program` | Leçons et unités terminées, unités débloquées |
| `vocabStore` | `chingu-vocab` | Mots appris, compteurs de réussites et d'échecs, boîte et date de prochaine révision (`box`, `dueAt`) |
| `activityStore` | `chingu-activity` | Historique : leçons, interros et bilans, avec date et score |

Terminer une leçon ajoute ses mots au vocabulaire et enregistre une activité. Les interros et les bilans enregistrent leur score.
Les statistiques de l'écran Progrès sont calculées à partir de ces données (`features/progress/activity.ts`).
