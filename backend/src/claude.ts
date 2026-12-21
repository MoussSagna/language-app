import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { buildSystemPrompt } from "./prompt.js";
import { TutorReplySchema, type ChatRequest, type TutorReply } from "./schema.js";

export const MODEL = "claude-opus-5-5";

export type ReplyResult =
  | { ok: true; reply: TutorReply }
  | { ok: false; status: number; error: string };

/** Fonction qui obtient une réplique de Claude : injectée dans le handler pour pouvoir la simuler en test. */
export type GetReply = (request: ChatRequest) => Promise<ReplyResult>;

export function createClaudeReply(apiKey: string): GetReply {
  const client = new Anthropic({ apiKey });

  return async ({ messages, learner, lesson }) => {
    try {
      const response = await client.beta.messages.parse({
        model: MODEL,
        max_tokens: 4000,
        // Si Claude refuse, l'API relance la requête sur un modèle de secours.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        // Conversation légère : effort bas = réponses rapides et peu coûteuses.
        output_config: { effort: "low", format: betaZodOutputFormat(TutorReplySchema) },
        system: buildSystemPrompt({ learner, lesson }),
        messages,
      });
      if (response.stop_reason === "refusal" || !response.parsed_output) {
        return { ok: false, status: 502, error: "Pas de réponse exploitable de Claude" };
      }
      return { ok: true, reply: response.parsed_output };
    } catch (err) {
      if (err instanceof Anthropic.RateLimitError) {
        return { ok: false, status: 429, error: "Trop de requêtes, réessaie dans un instant" };
      }
      if (err instanceof Anthropic.APIError) {
        return { ok: false, status: 502, error: `Erreur de l'API Claude (${err.status ?? "?"})` };
      }
      return { ok: false, status: 500, error: "Erreur interne" };
    }
  };
}
