# Proxy Chingu

Fonction serverless Vercel qui garde la clé API Anthropic et appelle Claude. Route : `POST /api/chat`.

## Déployer (une seule fois)

1. Crée un compte sur [vercel.com](https://vercel.com) et une clé API sur la [console Anthropic](https://platform.claude.com/).
2. Dans Vercel : **Add New > Project**, importe le dépôt `language-app` et choisis `backend` comme **Root Directory**.
3. Dans **Settings > Environment Variables**, ajoute :
   - `ANTHROPIC_API_KEY` : ta clé Anthropic
   - `APP_TOKEN` : une longue chaîne aléatoire (par exemple `openssl rand -hex 32`)
4. Déploie, puis copie l'adresse du projet (`https://....vercel.app`).
5. Dans `mobile/`, copie `.env.example` en `.env` et remplis `EXPO_PUBLIC_API_URL` et `EXPO_PUBLIC_APP_TOKEN` (même valeur que `APP_TOKEN`).
6. Relance `npx expo start`.

## Tester à la main

```bash
curl -X POST https://ton-projet.vercel.app/api/chat \
  -H "content-type: application/json" -H "x-app-token: $APP_TOKEN" \
  -d '{"messages":[{"role":"user","content":"안녕하세요!"}]}'
```

## Développer

```bash
npm install
npm test           # tests Vitest (Claude est simulé)
npm run typecheck
```
