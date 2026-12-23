import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/theme/colors";

type Props = { label: string; detail?: string; selected: boolean; disabled?: boolean; onPress: () => void };

/** Ligne à choisir (bouton radio), dans le style des options d'interro. */
export function ChoiceRow({ label, detail, selected, disabled, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`min-h-14 flex-row items-center gap-3 rounded-2xl border-2 px-4 py-3 ${
        selected ? "border-primary bg-primary-soft" : "border-line bg-white active:bg-surface"
      } ${disabled ? "opacity-50" : ""}`}
    >
      <View className="flex-1">
        <AppText weight={selected ? "semibold" : "medium"}>{label}</AppText>
        {detail ? (
          <AppText variant="caption" className="text-muted">
            {detail}
          </AppText>
        ) : null}
      </View>
      <Ionicons name={selected ? "checkmark-circle" : "ellipse-outline"} size={24} color={selected ? colors.primary : colors.line} />
    </Pressable>
  );
}
