import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/theme/colors";

export type OptionState = "idle" | "correct" | "wrong" | "dimmed";

const boxClass: Record<OptionState, string> = {
  idle: "border-line bg-white active:bg-surface",
  correct: "border-primary bg-primary-soft",
  wrong: "border-danger bg-danger-soft",
  dimmed: "border-line bg-white opacity-60",
};

export function QuizOption({ label, state, onPress }: { label: string; state: OptionState; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={state !== "idle"}
      className={`h-14 flex-row items-center rounded-2xl border-2 px-4 ${boxClass[state]}`}
    >
      <AppText weight={state === "correct" ? "semibold" : "medium"} className="flex-1">
        {label}
      </AppText>
      {state === "correct" && <Ionicons name="checkmark-circle" size={24} color={colors.primary} />}
      {state === "wrong" && <Ionicons name="close-circle" size={24} color={colors.danger} />}
    </Pressable>
  );
}
