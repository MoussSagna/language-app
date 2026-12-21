# Architecture

## Dossiers

```
language-app/
  mobile/                  app Expo (React Native, TypeScript)
    app/                   écrans (expo-router) : chat, vocabulaire, interro
    src/api/               appel au proxy
    src/features/chat/     bulles, saisie, micro, hook useChat
    src/features/voice/    reconnaissance et synthèse vocale
    src/features/vocab/    stockage du vocabulaire et interro
    src/config/            profil de l'apprenant (niveau, erreurs fréquentes)
  backend/                 proxy serverless (Cloudflare Worker)
    src/index.ts           route POST /chat
    src/prompt.ts          prompt système
    src/schema.ts          validation des requêtes et format des réponses
  agent/                   règles et contexte du projet
```

## Librairies

| Besoin | Choix | Remarque |
|---|---|---|
| App | Expo SDK 58, TypeScript | |
| Navigation | expo-router | |
| Style | NativeWind 4 (Tailwind CSS 3) | NativeWind 4 ne supporte pas encore Tailwind 4 |
| Reconnaissance vocale | expo-speech-recognition (`ko-KR`) | Ne marche pas dans Expo Go : il faut un development build |
| Synthèse vocale | expo-speech | |
| Stockage local | expo-sqlite | Vocabulaire : mots appris, ratés, compteurs |
| Tests | Vitest | Voir [tests.md](tests.md) |

## Backend proxy

- Cloudflare Worker, une route `POST /chat`.
- La clé Anthropic est un secret du Worker (`wrangler secret put ANTHROPIC_API_KEY`).
- L'app envoie un jeton partagé dans l'en-tête `x-app-token` (secret `APP_TOKEN`) pour que personne d'autre n'utilise le proxy.
- Requête : l'historique de la conversation et le profil de l'apprenant.

## Appel à Claude

- Modèle `claude-opus-5-5`, SDK officiel `@anthropic-ai/sdk`, effort `low` pour des réponses rapides.
- Réponse en JSON structuré (sortie structurée validée par un schéma Zod) :
  - `korean` : la réplique en coréen
  - `romanization` : la romanisation
  - `translation` : la traduction française (affichée par « Je n'ai pas compris », sans nouvel appel)
  - `correction` : correction courte en français de ma dernière phrase, ou `null`
  - `newWords` : 0 à 3 mots `{ korean, french }`, ajoutés au vocabulaire
