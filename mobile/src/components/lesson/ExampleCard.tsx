import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { IconButton } from "@/components/ui/IconButton";
import { romanize } from "@/features/vocab/romanize";

/** Phrase d'exemple d'une leçon, dans le style des bulles de la maquette. */
type Example = { korean: string; translationFr: string; contextFr: string; romanization?: string };

export function ExampleCard({ example }: { example: Example }) {
  return (
    <View className="rounded-2xl bg-surface px-4 py-3">
      <View className="flex-row items-start gap-3">
        <View className="flex-1">
          <AppText korean weight="semibold" className="text-lg leading-7">
            {example.korean}
          </AppText>
          <AppText variant="caption" className="text-muted">
            {example.romanization ?? romanize(example.korean)}
          </AppText>
        </View>
        <IconButton icon="play" tone="soft" size={32} label={`Écouter ${example.korean}`} />
      </View>
      <AppText weight="medium" className="mt-2">
        {example.translationFr}
      </AppText>
      <AppText variant="caption" className="mt-1 text-muted">
        {example.contextFr}
      </AppText>
    </View>
  );
}
