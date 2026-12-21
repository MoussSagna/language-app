import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable } from "react-native";
import { colors } from "@/theme/colors";
import { AppText } from "./AppText";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "light";
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: "left" | "right";
  disabled?: boolean;
};

/** Bouton principal pleine largeur, posé en bas d'écran (zone du pouce). */
export function Button({ label, onPress, variant = "primary", icon, iconPosition = "right", disabled }: Props) {
  const isPrimary = variant === "primary";
  const iconColor = isPrimary ? colors.white : colors.primary;
  const iconNode = icon ? <Ionicons name={icon} size={20} color={iconColor} /> : null;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      className={`h-14 flex-row items-center justify-center gap-2 rounded-2xl ${
        isPrimary ? "bg-primary active:bg-primary-dark" : "bg-primary-soft active:opacity-80"
      } ${disabled ? "opacity-50" : ""}`}
    >
      {iconPosition === "left" && iconNode}
      <AppText weight="semibold" className={isPrimary ? "text-white" : "text-primary"}>
        {label}
      </AppText>
      {iconPosition === "right" && iconNode}
    </Pressable>
  );
}
