import type { GetReply } from "./claude.js";
import { ChatRequestSchema } from "./schema.js";

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

/** Traite POST /api/chat : vérifie le jeton, valide la requête, demande la réplique à Claude. */
export async function handleChat(request: Request, deps: { appToken: string; getReply: GetReply }): Promise<Response> {
  if (!deps.appToken || request.headers.get("x-app-token") !== deps.appToken) {
    return json({ error: "Non autorisé" }, 401);
  }

  const parsed = ChatRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return json({ error: "Requête invalide", details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const result = await deps.getReply(parsed.data);
  if (!result.ok) return json({ error: result.error }, result.status);
  return json({ reply: result.reply });
}
