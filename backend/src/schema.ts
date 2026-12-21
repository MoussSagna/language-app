import { z } from "zod";

/** Ce que l'app envoie au proxy. */
export const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      }),
    )
    .min(1)
    .max(60)
    .refine((m) => m[0]?.role === "user", "Le premier message doit venir de l'apprenant")
    .refine((m) => m.at(-1)?.role === "user", "Le dernier message doit venir de l'apprenant"),
  learner: z
    .object({
      level: z.string().max(500),
      frequentMistakes: z.array(z.string().max(200)).max(20),
      knownWords: z.array(z.string().max(50)).max(200).optional(),
    })
    .optional(),
  lesson: z
    .object({
      title: z.string().max(200),
      theme: z.string().max(300),
      topikLevel: z.number().int().min(1).max(6),
      words: z.array(z.string().max(50)).max(50).optional(),
      grammar: z.array(z.string().max(200)).max(10).optional(),
    })
    .optional(),
});
export type ChatRequest = z.infer<typeof ChatRequestSchema>;

/** Réponse structurée de Claude (sortie JSON garantie par le schéma). */
export const TutorReplySchema = z.object({
  korean: z.string().describe("La réplique en coréen simple, comme dans une vraie conversation."),
  romanization: z.string().describe("Romanisation révisée de la réplique."),
  translation: z.string().describe("Traduction française de la réplique."),
  correction: z
    .string()
    .nullable()
    .describe("Correction courte en français de la dernière phrase de l'apprenant, ou null si elle était correcte."),
  newWords: z
    .array(z.object({ korean: z.string(), romanization: z.string(), french: z.string() }))
    .describe("0 à 3 mots nouveaux ou importants utilisés dans la réplique."),
});
export type TutorReply = z.infer<typeof TutorReplySchema>;
