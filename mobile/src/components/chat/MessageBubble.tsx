import { View } from "react-native";
import type { ChatMessage } from "@/types";
import { AppText } from "@/components/ui/AppText";
import { Avatar } from "@/components/ui/Avatar";
import { IconButton } from "@/components/ui/IconButton";

type Props = {
  message: ChatMessage;
  /** Lecture audio de la réplique (sprint 4). */
  onPlay?: (korean: string) => void;
};

export function MessageBubble({ message, onPlay }: Props) {
  if (message.role === "user") {
    return (
      <View className="max-w-[80%] self-end rounded-2xl rounded-br-md bg-primary px-4 py-3">
        <AppText korean className="text-white">
          {message.text}
        </AppText>
      </View>
    );
  }
  return (
    <View className="max-w-[88%] flex-row items-start gap-2 self-start">
      <Avatar />
      <View className="flex-1 rounded-2xl rounded-tl-md bg-surface px-4 py-3">
        <AppText korean weight="medium">
          {message.korean}
        </AppText>
        <View className="mt-1 flex-row items-end gap-2">
          <AppText variant="caption" className="flex-1 text-muted">
            {message.romanization}
          </AppText>
          <IconButton icon="play" tone="soft" size={28} label="Écouter" onPress={() => onPlay?.(message.korean)} />
        </View>
      </View>
    </View>
  );
}
