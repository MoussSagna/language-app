import { MaterialIcons } from "@expo/vector-icons";
import { View } from "react-native";
import type { AssistantMessage, ChatMessage } from "@/types";
import { AppText } from "@/components/ui/AppText";
import { Avatar } from "@/components/ui/Avatar";
import { IconButton } from "@/components/ui/IconButton";
import { colors } from "@/theme/colors";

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
    <View className="gap-2">
      {message.correction ? <CorrectionNote text={message.correction} /> : null}
      <AssistantBubble message={message} onPlay={onPlay} />
    </View>
  );
}

/** Correction de la phrase précédente de l'apprenant, affichée sous sa bulle. */
function CorrectionNote({ text }: { text: string }) {
  return (
    <View className="max-w-[85%] flex-row items-start gap-2 self-end rounded-2xl bg-primary-soft px-3 py-2">
      <MaterialIcons name="lightbulb-outline" size={16} color={colors.primary} style={{ marginTop: 1 }} />
      <AppText variant="caption" className="flex-1 text-ink">
        {text}
      </AppText>
    </View>
  );
}

function AssistantBubble({ message, onPlay }: { message: AssistantMessage; onPlay?: (korean: string) => void }) {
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
