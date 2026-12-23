import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { colors } from "@/theme/colors";

type Props = {
  passed: boolean;
  score: number;
  total: number;
  message: string;
};

/** Résultat d'une interro ou d'un bilan. */
export function ResultSummary({ passed, score, total, message }: Props) {
  return (
    <View className="flex-1 items-center justify-center gap-4">
      <View className={`h-24 w-24 items-center justify-center rounded-full ${passed ? "bg-success-soft" : "bg-primary-soft"}`}>
        <Ionicons name={passed ? "trophy" : "refresh"} size={44} color={passed ? colors.success : colors.primary} />
      </View>
      <AppText variant="korean-xl" korean weight="bold">
        {passed ? "잘했어요!" : "다시 해 봐요!"}
      </AppText>
      <View className="w-full gap-2 rounded-2xl bg-surface p-4">
        <View className="flex-row items-baseline justify-between">
          <AppText weight="semibold">Bonnes réponses</AppText>
          <AppText weight="bold" className={`text-lg ${passed ? "text-success" : "text-primary"}`}>
            {score} / {total}
          </AppText>
        </View>
        <View className="flex-row">
          <ProgressBar value={total === 0 ? 0 : score / total} />
        </View>
      </View>
      <AppText className="text-center text-muted">{message}</AppText>
    </View>
  );
}
