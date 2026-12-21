import { describe, expect, it, vi } from "vitest";
import { mockConversation } from "@/content/mock/conversation";
import type { ChatMessage } from "@/types";
import { ChatApiError, MAX_HISTORY, postChat, toApiMessages } from "./chatApi";

const config = { apiUrl: "https://proxy.test", appToken: "secret" };
const reply = { korean: "네!", romanization: "Ne!", translation: "Oui !", correction: null, newWords: [] };
const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

describe("toApiMessages", () => {
  it("commence au premier message de l'apprenant", () => {
    const messages = toApiMessages(mockConversation);
    expect(messages[0]).toEqual({ role: "user", content: "저는 잘 지내요. 그리고 오늘은 운동했어요." });
    expect(messages).toHaveLength(2);
  });

  it("renvoie les répliques de Claude au format JSON", () => {
    const assistant = toApiMessages(mockConversation)[1];
    expect(assistant.role).toBe("assistant");
    expect(JSON.parse(assistant.content)).toMatchObject({ korean: "와! 운동했어요? 무슨 운동을 했어요?", correction: null });
  });

  it("limite la taille de l'historique", () => {
    const long: ChatMessage[] = Array.from({ length: 100 }, (_, i) => ({ id: `${i}`, role: "user", text: `m${i}` }));
    expect(toApiMessages(long)).toHaveLength(MAX_HISTORY);
  });
});

describe("postChat", () => {
  const history: ChatMessage[] = [{ id: "1", role: "user", text: "안녕하세요" }];

  it("envoie le jeton, l'historique et le contexte", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse({ reply }));
    const result = await postChat(config, history, { lesson: { title: "L", theme: "T", topikLevel: 1 } }, fetchFn);

    expect(result).toEqual({ role: "assistant", ...reply });
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe("https://proxy.test/api/chat");
    expect((init?.headers as Record<string, string>)["x-app-token"]).toBe("secret");
    expect(JSON.parse(init?.body as string)).toEqual({
      messages: [{ role: "user", content: "안녕하세요" }],
      lesson: { title: "L", theme: "T", topikLevel: 1 },
    });
  });

  it("remonte le message d'erreur du proxy", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse({ error: "Trop de requêtes" }, 429));
    await expect(postChat(config, history, {}, fetchFn)).rejects.toThrow("Trop de requêtes");
  });

  it("signale l'absence de réseau", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockRejectedValue(new TypeError("Network request failed"));
    await expect(postChat(config, history, {}, fetchFn)).rejects.toBeInstanceOf(ChatApiError);
  });

  it("n'appelle pas le proxy sans message de l'apprenant", async () => {
    const fetchFn = vi.fn<typeof fetch>();
    await expect(postChat(config, [], {}, fetchFn)).rejects.toThrow();
    expect(fetchFn).not.toHaveBeenCalled();
  });
});
