import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";

/** Règle de grammaire d'une leçon : explication puis formation. */
type Rule = { title: string; explanationFr: string; formation: string[] };

export function GrammarCard({ rule }: { rule: Rule }) {
  return (
    <View className="gap-3 rounded-2xl border border-line bg-white p-4">
      <View className="self-start rounded-full bg-primary-soft px-3 py-1">
        <AppText variant="caption" weight="semibold" className="text-primary">
          Grammaire
        </AppText>
      </View>
      <AppText weight="semibold" className="text-lg">
        {rule.title}
      </AppText>
      <AppText className="text-muted">{rule.explanationFr}</AppText>
      <View className="gap-2">
        {rule.formation.map((form) => (
          <View key={form} className="flex-row items-start gap-2.5">
            <View className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
            <AppText className="flex-1">{form}</AppText>
          </View>
        ))}
      </View>
    </View>
  );
}
