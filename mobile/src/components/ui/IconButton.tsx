import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable } from "react-native";
import { colors } from "@/theme/colors";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  label: string;
  /** "ghost" : sans fond, "soft" : rond violet clair, "solid" : rond violet. */
  tone?: "ghost" | "soft" | "solid";
  size?: number;
};

export function IconButton({ icon, onPress, label, tone = "ghost", size = 40 }: Props) {
  const bg = tone === "solid" ? "bg-primary active:bg-primary-dark" : tone === "soft" ? "bg-primary-soft" : "active:bg-surface";
  const color = tone === "solid" ? colors.white : tone === "soft" ? colors.primary : colors.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={8}
      style={{ width: size, height: size }}
      className={`items-center justify-center rounded-full ${bg}`}
    >
      <Ionicons name={icon} size={Math.round(size * 0.5)} color={color} />
    </Pressable>
  );
}
