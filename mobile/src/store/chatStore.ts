import { create } from "zustand";
import { mockConversation } from "@/content/mock/conversation";
import { sendChat } from "@/services/chatService";
import type { AssistantMessage, ChatMessage } from "@/types";
import { createId } from "@/utils/id";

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
    try {
      const reply = await sendChat(history);
      set({ messages: [...get().messages, { ...reply, id: createId("m") }] });
    } catch {
      set({ error: "Impossible de joindre Claude. Réessaie." });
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
