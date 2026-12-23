import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import type { NewWord } from "@/types";
import { AppText } from "@/components/ui/AppText";
import { IconButton } from "@/components/ui/IconButton";
import { romanize } from "@/features/vocab/romanize";
import { colors } from "@/theme/colors";

type Props = {
  word: NewWord;
  /** Affiche la coche « appris » ou « en cours ». Sans valeur, pas de coche. */
  learned?: boolean;
  onPlay?: (korean: string) => void;
};

/** Carte d'un mot, comme dans la maquette : coréen, romanisation, traduction. */
export function WordCard({ word, learned, onPlay }: Props) {
  const romanization = word.romanization || romanize(word.korean);
  return (
    <View className="flex-row items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
      <View className="flex-1">
        <AppText korean weight="bold" className="text-lg">
          {word.korean}
        </AppText>
        <AppText variant="caption" className="text-muted">
          {romanization}
        </AppText>
        <AppText variant="caption">{word.french}</AppText>
      </View>
      <IconButton icon="play" tone="soft" size={32} label={`Écouter ${word.korean}`} onPress={() => onPlay?.(word.korean)} />
      {learned !== undefined && (
        <Ionicons
          name={learned ? "checkmark-circle" : "ellipse-outline"}
          size={26}
          color={learned ? colors.success : colors.line}
          accessibilityLabel={learned ? "Appris" : "En cours"}
        />
      )}
    </View>
  );
}
