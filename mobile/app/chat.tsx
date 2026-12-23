import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Alert, FlatList, KeyboardAvoidingView, Platform, View } from "react-native";
import { ChatInput } from "@/components/chat/ChatInput";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { TranslationSheet } from "@/components/chat/TranslationSheet";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import { IconButton } from "@/components/ui/IconButton";
import { programUnits } from "@/features/program/curriculumProgram";
import { currentLesson } from "@/features/program/program";
import { useChatStore } from "@/store/chatStore";
import { useProgramStore } from "@/store/programStore";
import { colors } from "@/theme/colors";

const soon = (what: string) => Alert.alert("Bientôt", `${what} arrive dans un prochain sprint.`);

export default function ChatScreen() {
  const messages = useChatStore((s) => s.messages);
  const isSending = useChatStore((s) => s.isSending);
  const error = useChatStore((s) => s.error);
  const send = useChatStore((s) => s.send);
  const lastAssistant = useChatStore((s) => s.lastAssistantMessage);
  const [showTranslation, setShowTranslation] = useState(false);
  const listRef = useRef<FlatList>(null);
  const completedLessonIds = useProgramStore((state) => state.completedLessonIds);
  const unlockedUnitIds = useProgramStore((state) => state.unlockedUnitIds);
  const activeLessonId = useProgramStore((state) => state.activeLessonId);
  const program = programUnits(completedLessonIds, unlockedUnitIds);
  const lesson = program.flatMap((unit) => unit.lessons.map((item) => ({ unit, lesson: item }))).find(({ lesson: item }) => item.id === activeLessonId)
    ?? currentLesson(program);

  return (
    <Screen>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View className="h-16 flex-row items-center gap-2 px-2">
          <IconButton icon="arrow-back" label="Retour" onPress={() => (router.canGoBack() ? router.back() : router.replace("/programme"))} />
          <Avatar size={40} />
          <View className="flex-1">
            <AppText weight="semibold">Claude</AppText>
            <AppText variant="caption" className="text-muted">
              Partenaire de conversation
            </AppText>
          </View>
          <IconButton icon="ellipsis-vertical" label="Options" onPress={() => soon("Le menu")} />
        </View>

        {lesson && <Chip tone="soft" label={`${lesson.lesson.title} · TOPIK ${lesson.unit.topikLevel}`} />}

        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => <MessageBubble message={item} onPlay={() => soon("La lecture audio")} />}
          contentContainerClassName="gap-4 px-4 py-4"
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={
            isSending ? (
              <AppText variant="caption" className="ml-12 text-muted">
                Claude écrit…
              </AppText>
            ) : error ? (
              <AppText variant="caption" className="text-danger">
                {error}
              </AppText>
            ) : undefined
          }
        />

        <View className="flex-row justify-center gap-2 pb-2">
          <Chip
            label="Je n'ai pas compris"
            icon={<MaterialIcons name="translate" size={16} color={colors.primary} />}
            onPress={() => setShowTranslation(true)}
          />
          <Chip
            label="Aide"
            icon={<MaterialIcons name="lightbulb-outline" size={16} color="#E8A317" />}
            onPress={() => soon("L'aide")}
          />
        </View>

        <ChatInput onSend={send} disabled={isSending} onMicPress={() => soon("La dictée vocale")} />
      </KeyboardAvoidingView>

      <TranslationSheet message={lastAssistant()} visible={showTranslation} onClose={() => setShowTranslation(false)} />
    </Screen>
  );
}
