import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { AppText } from "./AppText";

type Props = {
  label: string;
  icon?: ReactNode;
  onPress?: () => void;
  /** "soft" : fond violet clair, "outline" : bordure grise. */
  tone?: "soft" | "outline";
};

export function Chip({ label, icon, onPress, tone = "outline" }: Props) {
  const box =
    tone === "soft" ? "bg-primary-soft" : "border border-line bg-white active:bg-surface";
  const content = (
    <>
      {icon}
      <AppText variant="caption" weight="medium" className={tone === "soft" ? "text-primary" : ""}>
        {label}
      </AppText>
    </>
  );
  if (!onPress) {
    return <View className={`flex-row items-center gap-1.5 self-center rounded-full px-3 py-1.5 ${box}`}>{content}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={`h-10 flex-row items-center gap-1.5 rounded-full px-4 ${box}`}
    >
      {content}
    </Pressable>
  );
}
