/**
 * Variables lues au build (fichier mobile/.env, voir .env.example).
 * Sans EXPO_PUBLIC_API_URL, l'app utilise des réponses fictives.
 */
export const env = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "") ?? "",
  appToken: process.env.EXPO_PUBLIC_APP_TOKEN ?? "",
};
