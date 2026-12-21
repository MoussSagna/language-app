import { useState } from "react";
import { TextInput, View } from "react-native";
import { IconButton } from "@/components/ui/IconButton";
import { colors } from "@/theme/colors";

type Props = {
  onSend: (text: string) => void;
  /** Dictée vocale ko-KR (sprint 4). */
  onMicPress?: () => void;
  disabled?: boolean;
};

/** Barre de saisie : +, champ texte, puis micro (ou envoi quand il y a du texte). */
export function ChatInput({ onSend, onMicPress, disabled }: Props) {
  const [text, setText] = useState("");
  const hasText = text.trim().length > 0;

  const send = () => {
    if (!hasText || disabled) return;
    onSend(text);
    setText("");
  };

  return (
    <View className="flex-row items-center gap-2 px-4 pb-2 pt-1">
      <IconButton icon="add" label="Plus d'options" />
      <TextInput
        value={text}
        onChangeText={setText}
        onSubmitEditing={send}
        placeholder="Écrire en coréen…"
        placeholderTextColor={colors.muted}
        returnKeyType="send"
        className="h-12 min-w-0 flex-1 rounded-full bg-surface px-4 font-inter text-base text-ink"
      />
      {hasText ? (
        <IconButton icon="arrow-up" tone="solid" size={48} label="Envoyer" onPress={send} />
      ) : (
        <IconButton icon="mic" tone="solid" size={48} label="Parler" onPress={onMicPress} />
      )}
    </View>
  );
}
