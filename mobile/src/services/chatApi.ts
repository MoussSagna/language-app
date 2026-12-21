import type { AssistantMessage, ChatMessage, Lesson, NewWord } from "@/types";

/** Ce que le proxy attend (voir backend/src/schema.ts). */
export type ApiMessage = { role: "user" | "assistant"; content: string };

export type ChatContext = {
  learner?: { level: string; frequentMistakes: string[]; knownWords?: string[] };
  lesson?: { title: string; theme: string; topikLevel: number; words?: string[]; grammar?: string[] };
};

export type AssistantReply = Omit<AssistantMessage, "id">;

/** Nombre maximum de messages envoyés, pour limiter le coût. */
export const MAX_HISTORY = 40;

/**
 * Convertit le fil de l'app en messages pour l'API :
 * - les répliques de Claude sont renvoyées dans le même format JSON que ses réponses ;
 * - la conversation envoyée commence toujours par un message de l'apprenant.
 */
export function toApiMessages(history: ChatMessage[]): ApiMessage[] {
  const messages: ApiMessage[] = history.slice(-MAX_HISTORY).map((m) =>
    m.role === "user"
      ? { role: "user", content: m.text }
      : {
          role: "assistant",
          content: JSON.stringify({
            korean: m.korean,
            romanization: m.romanization,
            translation: m.translation,
            correction: m.correction ?? null,
            newWords: m.newWords ?? [],
          }),
        },
  );
  const firstUser = messages.findIndex((m) => m.role === "user");
  return firstUser === -1 ? [] : messages.slice(firstUser);
}

export function lessonContext(lesson: Lesson, topikLevel: number): ChatContext["lesson"] {
  return { title: lesson.title, theme: lesson.theme, topikLevel, words: lesson.words, grammar: lesson.grammar };
}

type ProxyResponse = {
  reply?: { korean: string; romanization: string; translation: string; correction: string | null; newWords: NewWord[] };
  error?: string;
};

export class ChatApiError extends Error {}

/** Appelle POST /api/chat sur le proxy. */
export async function postChat(
  config: { apiUrl: string; appToken: string },
  history: ChatMessage[],
  context: ChatContext,
  fetchFn: typeof fetch = fetch,
): Promise<AssistantReply> {
  const messages = toApiMessages(history);
  if (messages.length === 0) throw new ChatApiError("Écris d'abord un message.");

  let res: Response;
  try {
    res = await fetchFn(`${config.apiUrl}/api/chat`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-app-token": config.appToken },
      body: JSON.stringify({ messages, ...context }),
    });
  } catch {
    throw new ChatApiError("Pas de connexion au serveur. Vérifie ton réseau.");
  }

  const data = (await res.json().catch(() => ({}))) as ProxyResponse;
  if (!res.ok || !data.reply) {
    throw new ChatApiError(data.error ?? `Erreur du serveur (${res.status})`);
  }
  return { role: "assistant", ...data.reply };
}
