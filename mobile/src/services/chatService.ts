import type { AssistantMessage, ChatMessage } from "@/types";

/**
 * Sprint 1 : réponse fictive. Au sprint 2, cette fonction appellera le proxy (POST /api/chat)
 * sans changer sa signature, donc sans toucher aux écrans.
 */
export async function sendChat(history: ChatMessage[]): Promise<Omit<AssistantMessage, "id">> {
  void history;
  await new Promise((resolve) => setTimeout(resolve, 700));
  return {
    role: "assistant",
    korean: "좋아요! 내일도 운동할 거예요?",
    romanization: "Joayo! Naeildo undonghal geoyeyo?",
    translation: "Super ! Tu vas aussi faire du sport demain ?",
    correction: null,
  };
}
