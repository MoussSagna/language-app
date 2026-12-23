import { create } from "zustand";
import { learnerProfile } from "@/config/learner";
import { mockConversation } from "@/content/mock/conversation";
import { programUnits } from "@/features/program/curriculumProgram";
import { currentLesson } from "@/features/program/program";
import { ChatApiError, lessonContext } from "@/services/chatApi";
import { sendChat } from "@/services/chatService";
import type { AssistantMessage, ChatMessage } from "@/types";
import { createId } from "@/utils/id";
import { useVocabStore } from "./vocabStore";
import { useProgramStore } from "./programStore";

type ChatState = {
  messages: ChatMessage[];
  isSending: boolean;
  error: string | null;
  send: (text: string) => Promise<void>;
  lastAssistantMessage: () => AssistantMessage | null;
};

export const useChatStore = create<ChatState>((set, get) => ({
  messages: mockConversation,
  isSending: false,
  error: null,

  send: async (text) => {
    const trimmed = text.trim();
    if (!trimmed || get().isSending) return;
    const history: ChatMessage[] = [...get().messages, { id: createId("m"), role: "user", text: trimmed }];
    set({ messages: history, isSending: true, error: null });

    const progress = useProgramStore.getState();
    const units = programUnits(progress.completedLessonIds, progress.unlockedUnitIds);
    const current = units.flatMap((unit) => unit.lessons.map((lesson) => ({ unit, lesson }))).find(({ lesson }) => lesson.id === progress.activeLessonId)
      ?? currentLesson(units);
    const knownWords = useVocabStore.getState().words.map((w) => w.korean);
    try {
      const reply = await sendChat(history, {
        learner: { ...learnerProfile, knownWords },
        lesson: current ? lessonContext(current.lesson, current.unit.topikLevel) : undefined,
      });
      set({ messages: [...get().messages, { ...reply, id: createId("m") }] });
      if (reply.newWords?.length) useVocabStore.getState().addWords(reply.newWords);
    } catch (err) {
      set({ error: err instanceof ChatApiError ? err.message : "Impossible de joindre Claude. Réessaie." });
    } finally {
      set({ isSending: false });
    }
  },

  lastAssistantMessage: () => {
    const messages = get().messages;
    for (let i = messages.length - 1; i >= 0; i--) {
      const m = messages[i];
      if (m.role === "assistant") return m;
    }
    return null;
  },
}));
