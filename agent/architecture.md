# Architecture

## Vue d'ensemble

App mobile (React Native + Expo) -> Backend proxy (fonction serverless, garde la clé) -> API Claude (Anthropic).

## Dossiers

```
language-app/
  mobile/                    app Expo (TypeScript)
    app/                     routes expo-router (écrans)
    src/
      components/            composants UI réutilisables (ui/, chat/, vocab/, quiz/)
      features/              logique métier par fonctionnalité (chat, vocab, quiz)
      services/              accès extérieur : appel au proxy, stockage
      hooks/                 hooks (voix, stockage, ...)
      store/                 état global (Zustand)
      utils/                 helpers (format, ...)
      types/                 types TypeScript partagés
      theme/                 couleurs et typo exportées pour le code (miroir du thème Tailwind)
    assets/                  images, sons, polices
  backend/                   proxy serverless
    api/chat.ts              route POST /api/chat (fonction Vercel)
    src/handler.ts           jeton, validation, réponse (testé sans appeler Claude)
    src/claude.ts            appel à l'API Claude
    src/prompt.ts            prompt système
    src/schema.ts            validation des requêtes et format des réponses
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
| État global | Zustand | Un store par domaine (`chatStore`, `vocabStore`) |
| Reconnaissance vocale | expo-speech-recognition (`ko-KR`) | Ne marche pas dans Expo Go : il faut un development build |
| Synthèse vocale | expo-speech | |
| Stockage local | expo-sqlite | Vocabulaire : mots appris, ratés, compteurs |
| Tests | Vitest | Voir [tests.md](tests.md) |

## Backend proxy

- Fonction serverless Vercel, une route `POST /api/chat`.
- La clé Anthropic est une variable d'environnement Vercel (`ANTHROPIC_API_KEY`), jamais dans l'app.
- L'app envoie un jeton partagé dans l'en-tête `x-app-token` (variable `APP_TOKEN`) pour que personne d'autre n'utilise le proxy.
- Requête : l'historique de la conversation (40 messages max), le profil de l'apprenant et la leçon en cours.
- Côté app : `EXPO_PUBLIC_API_URL` et `EXPO_PUBLIC_APP_TOKEN` dans `mobile/.env`. Sans URL, l'app reste sur des réponses fictives.

## Appel à Claude

- Modèle `claude-opus-5-5`, SDK officiel `@anthropic-ai/sdk`, effort `low` pour des réponses rapides.
- Réponse en JSON structuré (sortie structurée validée par un schéma Zod) :
  - `korean` : la réplique en coréen
  - `romanization` : la romanisation
  - `translation` : la traduction française (affichée par « Je n'ai pas compris », sans nouvel appel)
  - `correction` : correction courte en français de ma dernière phrase, ou `null`
  - `newWords` : 0 à 3 mots `{ korean, french }`, ajoutés au vocabulaire
