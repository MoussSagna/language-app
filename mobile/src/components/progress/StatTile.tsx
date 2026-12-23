import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/theme/colors";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
};

/** Petite carte de statistique (deux par ligne). */
export function StatTile({ icon, value, label }: Props) {
  return (
    <View className="flex-1 gap-1 rounded-2xl border border-line bg-white p-4">
      <Ionicons name={icon} size={20} color={colors.primary} />
      <AppText variant="title" weight="bold" className="mt-1">
        {value}
      </AppText>
      <AppText variant="caption" className="text-muted">
        {label}
      </AppText>
    </View>
  );
}
