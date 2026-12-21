import { describe, expect, it, vi } from "vitest";
import type { GetReply } from "./claude.js";
import { handleChat } from "./handler.js";
import type { TutorReply } from "./schema.js";

const reply: TutorReply = {
  korean: "안녕하세요!",
  romanization: "Annyeonghaseyo!",
  translation: "Bonjour !",
  correction: null,
  newWords: [],
};

const post = (body: unknown, token = "secret") =>
  new Request("https://proxy.test/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", "x-app-token": token },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const validBody = { messages: [{ role: "user", content: "안녕하세요" }] };

describe("handleChat", () => {
  it("refuse une requête sans le bon jeton", async () => {
    const getReply = vi.fn<GetReply>();
    const res = await handleChat(post(validBody, "faux"), { appToken: "secret", getReply });
    expect(res.status).toBe(401);
    expect(getReply).not.toHaveBeenCalled();
  });

  it("refuse tout si le jeton n'est pas configuré", async () => {
    const res = await handleChat(post(validBody, ""), { appToken: "", getReply: vi.fn<GetReply>() });
    expect(res.status).toBe(401);
  });

  it("refuse un corps invalide", async () => {
    const getReply = vi.fn<GetReply>();
    for (const body of ["pas du json", {}, { messages: [] }, { messages: [{ role: "assistant", content: "x" }] }]) {
      const res = await handleChat(post(body), { appToken: "secret", getReply });
      expect(res.status).toBe(400);
    }
    expect(getReply).not.toHaveBeenCalled();
  });

  it("renvoie la réplique de Claude", async () => {
    const getReply = vi.fn<GetReply>().mockResolvedValue({ ok: true, reply });
    const body = { ...validBody, lesson: { title: "Bonjour", theme: "Saluer", topikLevel: 1 } };
    const res = await handleChat(post(body), { appToken: "secret", getReply });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply });
    expect(getReply).toHaveBeenCalledWith(expect.objectContaining({ lesson: body.lesson }));
  });

  it("transmet les erreurs avec leur code", async () => {
    const getReply = vi.fn<GetReply>().mockResolvedValue({ ok: false, status: 429, error: "Trop de requêtes" });
    const res = await handleChat(post(validBody), { appToken: "secret", getReply });
    expect(res.status).toBe(429);
    expect(await res.json()).toEqual({ error: "Trop de requêtes" });
  });
});
