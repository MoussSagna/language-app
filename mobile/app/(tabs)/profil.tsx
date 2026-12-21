import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";

/** Profil : niveau, erreurs fréquentes, réglages de voix (sprint 8). */
export default function ProfileScreen() {
  return (
    <Screen edges={["top"]}>
      <ScreenHeader title="Profil" back={false} />
      <View className="flex-1 items-center justify-center px-8">
        <AppText className="text-center text-muted">Ton niveau, tes erreurs fréquentes et tes réglages arriveront ici.</AppText>
      </View>
    </Screen>
  );
}
