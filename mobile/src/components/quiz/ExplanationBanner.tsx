import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/theme/colors";

/** Retour après une réponse de bilan, dans le style de FeedbackBanner. */
export function ExplanationBanner({ correct, explanation }: { correct: boolean; explanation: string }) {
  return (
    <View className={`flex-row items-center gap-3 rounded-2xl px-4 py-3 ${correct ? "bg-success-soft" : "bg-danger-soft"}`}>
      <Ionicons name={correct ? "checkmark-circle" : "close-circle"} size={32} color={correct ? colors.success : colors.danger} />
      <View className="flex-1">
        <AppText weight="semibold" className={correct ? "text-success" : "text-danger"}>
          {correct ? "Bonne réponse !" : "Pas tout à fait…"}
        </AppText>
        <AppText variant="caption">{explanation}</AppText>
      </View>
    </View>
  );
}
