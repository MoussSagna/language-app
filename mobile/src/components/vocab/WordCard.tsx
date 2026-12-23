import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import type { VocabWord } from "@/types";
import { AppText } from "@/components/ui/AppText";
import { IconButton } from "@/components/ui/IconButton";
import { isLearned } from "@/features/vocab/vocab";
import { colors } from "@/theme/colors";

export function WordCard({ word, onPlay }: { word: VocabWord; onPlay?: (korean: string) => void }) {
  const learned = isLearned(word);
  return (
    <View className="flex-row items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
      <View className="flex-1">
        <AppText korean weight="bold" className="text-lg">
          {word.korean}
        </AppText>
        {word.romanization ? (
          <AppText variant="caption" className="text-muted">
            {word.romanization}
          </AppText>
        ) : null}
        <AppText variant="caption">{word.french}</AppText>
      </View>
      <IconButton icon="play" tone="soft" size={32} label={`Écouter ${word.korean}`} onPress={() => onPlay?.(word.korean)} />
      <Ionicons
        name={learned ? "checkmark-circle" : "ellipse-outline"}
        size={26}
        color={learned ? colors.success : colors.line}
        accessibilityLabel={learned ? "Appris" : "En cours"}
      />
    </View>
  );
}
