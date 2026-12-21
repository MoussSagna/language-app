import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { Button } from "@/components/ui/Button";
import { colors } from "@/theme/colors";

/** Écran d'accueil. L'illustration de la maquette ira dans assets/images/welcome.png. */
export default function WelcomeScreen() {
  return (
    <LinearGradient colors={["#8E6CF0", colors.primary, colors.night]} locations={[0, 0.45, 1]} style={{ flex: 1 }}>
      <StatusBar style="light" />
      <Screen className="px-6">
        <View className="flex-1 items-center justify-center">
          <AppText korean weight="bold" className="text-white/90" style={{ fontSize: 96, lineHeight: 112 }}>
            안녕
          </AppText>
          <AppText korean className="text-white/60" style={{ fontSize: 22, lineHeight: 30 }}>
            한국어로 이야기해요
          </AppText>
        </View>

        <AppText variant="hero" weight="bold" className="text-white">
          Apprends le coréen en conversation
        </AppText>
        <AppText className="mb-8 mt-3 text-lg leading-7 text-white/85">
          Discute, pratique, progresse avec Claude, ton partenaire de conversation.
        </AppText>

        <Button label="Commencer" variant="light" icon="arrow-forward" onPress={() => router.replace("/programme")} />

        <View className="mb-2 mt-5 flex-row justify-center gap-2">
          <View className="h-2 w-2 rounded-full bg-white" />
          <View className="h-2 w-2 rounded-full bg-white/40" />
          <View className="h-2 w-2 rounded-full bg-white/40" />
        </View>
      </Screen>
    </LinearGradient>
  );
}
