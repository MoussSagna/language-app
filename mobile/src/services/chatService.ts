import { env } from "@/config/env";
import type { ChatMessage } from "@/types";
import { postChat, type AssistantReply, type ChatContext } from "./chatApi";

/** Réponse fictive, utilisée tant que EXPO_PUBLIC_API_URL n'est pas configurée. */
async function mockReply(): Promise<AssistantReply> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return {
    role: "assistant",
    korean: "좋아요! 내일도 운동할 거예요?",
    romanization: "Joayo! Naeildo undonghal geoyeyo?",
    translation: "Super ! Tu vas aussi faire du sport demain ?",
    correction: null,
    newWords: [{ korean: "내일", romanization: "naeil", french: "demain" }],
  };
}

/** Obtient la prochaine réplique de Claude, via le proxy si il est configuré. */
export function sendChat(history: ChatMessage[], context: ChatContext): Promise<AssistantReply> {
  if (!env.apiUrl) return mockReply();
  return postChat(env, history, context);
}
