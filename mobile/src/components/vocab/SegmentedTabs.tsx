import { Pressable, View } from "react-native";
import { AppText } from "@/components/ui/AppText";

type Props<T extends string> = {
  tabs: { key: T; label: string }[];
  value: T;
  onChange: (key: T) => void;
};

export function SegmentedTabs<T extends string>({ tabs, value, onChange }: Props<T>) {
  return (
    <View className="flex-row rounded-2xl bg-surface p-1">
      {tabs.map((tab) => {
        const active = tab.key === value;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(tab.key)}
            className={`h-10 flex-1 items-center justify-center rounded-xl ${active ? "bg-primary" : ""}`}
          >
            <AppText variant="caption" weight="semibold" className={active ? "text-white" : "text-ink"}>
              {tab.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
