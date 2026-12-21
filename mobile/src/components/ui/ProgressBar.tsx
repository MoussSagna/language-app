import { View } from "react-native";

/** Barre de progression, value entre 0 et 1. */
export function ProgressBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <View className="h-2 flex-1 overflow-hidden rounded-full bg-primary-soft">
      <View className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
    </View>
  );
}
