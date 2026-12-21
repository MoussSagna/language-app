import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/theme/colors";

export function FeedbackBanner({ correct, korean, french }: { correct: boolean; korean: string; french: string }) {
  return (
    <View className={`flex-row items-center gap-3 rounded-2xl px-4 py-3 ${correct ? "bg-success-soft" : "bg-danger-soft"}`}>
      <Ionicons
        name={correct ? "checkmark-circle" : "close-circle"}
        size={32}
        color={correct ? colors.success : colors.danger}
      />
      <View className="flex-1">
        <AppText weight="semibold" className={correct ? "text-success" : "text-danger"}>
          {correct ? "Bonne réponse !" : "Pas tout à fait…"}
        </AppText>
        <AppText variant="caption">
          {korean} = {french}
        </AppText>
      </View>
    </View>
  );
}
