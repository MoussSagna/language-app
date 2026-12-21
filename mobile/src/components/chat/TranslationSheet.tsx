import { Modal, Pressable, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { AssistantMessage } from "@/types";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { colors } from "@/theme/colors";

type Props = {
  message: AssistantMessage | null;
  visible: boolean;
  onClose: () => void;
};

/** Panneau du bas « Je n'ai pas compris » : la dernière réplique et sa traduction. */
export function TranslationSheet({ message, visible, onClose }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-night/40" onPress={onClose} accessibilityLabel="Fermer" />
      <View className="rounded-t-3xl bg-white px-5 pt-4" style={{ paddingBottom: insets.bottom + 16 }}>
        <View className="mb-4 flex-row items-center gap-2">
          <MaterialIcons name="translate" size={22} color={colors.primary} />
          <AppText variant="title" weight="semibold" className="flex-1">
            Traduction
          </AppText>
          <IconButton icon="close" label="Fermer" onPress={onClose} />
        </View>

        <AppText variant="caption" className="mb-2 text-muted">
          Dernière réplique de Claude
        </AppText>
        <View className="mb-5 rounded-2xl bg-surface px-4 py-3">
          <AppText korean weight="medium">
            {message?.korean ?? "—"}
          </AppText>
        </View>

        <AppText variant="caption" className="mb-2 text-muted">
          Traduction en français
        </AppText>
        <View className="mb-6 rounded-2xl bg-surface px-4 py-3">
          <AppText>{message?.translation ?? "—"}</AppText>
        </View>

        <Button label="Compris !" onPress={onClose} />
      </View>
    </Modal>
  );
}
