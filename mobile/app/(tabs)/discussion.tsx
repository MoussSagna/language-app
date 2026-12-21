import { Redirect } from "expo-router";

/** L'onglet Chat ouvre l'écran /chat en plein écran (voir le layout des onglets). */
export default function DiscussionTab() {
  return <Redirect href="/chat" />;
}
