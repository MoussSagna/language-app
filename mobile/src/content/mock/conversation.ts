import type { ChatMessage } from "@/types";

/** Début de conversation fictif, repris de la maquette. */
export const mockConversation: ChatMessage[] = [
  {
    id: "m1",
    role: "assistant",
    korean: "안녕하세요! 오늘 기분이 어때요? 😊",
    romanization: "Annyeonghaseyo! Oneul gibuni eottaeyo?",
    translation: "Bonjour ! Comment te sens-tu aujourd'hui ?",
  },
  { id: "m2", role: "user", text: "저는 잘 지내요. 그리고 오늘은 운동했어요." },
  {
    id: "m3",
    role: "assistant",
    korean: "와! 운동했어요? 무슨 운동을 했어요?",
    romanization: "Wa! Undonghaesseoyo? Museun undongeul haesseoyo?",
    translation: "Wa ! Tu as fait du sport ? Quel sport as-tu fait ?",
  },
];
