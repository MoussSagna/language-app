import { z } from "zod";
import { contentIdSchema } from "./models";

const text = z.string().trim().min(1, "Ce champ ne peut pas être vide.");
const ids = z.array(contentIdSchema);
const difficultySchema = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]);
const normalizationSchema = z.array(z.enum(["trim", "unicode-nfc", "ignore-final-punctuation"]));

const exerciseBaseSchema = z.strictObject({
  id: contentIdSchema,
  prompt: text,
  contentRefs: ids,
  difficulty: difficultySchema,
  estimatedSeconds: z.number().int().positive(),
  tags: z.array(text),
  points: z.number().finite().positive().optional(),
});

const multipleChoiceSchema = exerciseBaseSchema.extend({
  type: z.literal("multiple-choice"),
  payload: z.strictObject({
    options: z.array(z.strictObject({ id: contentIdSchema, text })).min(2),
    correctOptionId: contentIdSchema,
    explanationFr: text,
  }).superRefine((payload, context) => {
    if (new Set(payload.options.map((option) => option.id)).size !== payload.options.length) {
      context.addIssue({ code: "custom", path: ["options"], message: "Les identifiants des options doivent être uniques." });
    }
    if (!payload.options.some((option) => option.id === payload.correctOptionId)) {
      context.addIssue({ code: "custom", path: ["correctOptionId"], message: "La bonne option doit être présente dans options." });
    }
  }),
});

const fillBlankSchema = exerciseBaseSchema.extend({
  type: z.literal("fill-blank"),
  payload: z.strictObject({
    template: text,
    gaps: z.array(z.strictObject({ id: contentIdSchema, acceptedAnswers: z.array(text).min(1) })).min(1),
    options: z.array(text).optional(),
    explanationFr: text,
  }).superRefine((payload, context) => {
    const gapIds = payload.gaps.map((gap) => gap.id);
    if (new Set(gapIds).size !== gapIds.length) {
      context.addIssue({ code: "custom", path: ["gaps"], message: "Les identifiants des trous doivent être uniques." });
    }
    for (const gapId of gapIds) {
      if (!payload.template.includes(`{{${gapId}}}`)) {
        context.addIssue({ code: "custom", path: ["template"], message: `Le gabarit doit contenir le marqueur {{${gapId}}}.` });
      }
    }
  }),
});

const translationSchema = exerciseBaseSchema.extend({
  type: z.literal("translation"),
  payload: z.strictObject({
    direction: z.enum(["fr-ko", "ko-fr"]),
    context: text,
    acceptedAnswers: z.array(text).min(1),
    normalization: normalizationSchema,
    explanationFr: text.optional(),
  }),
});

const conjugationSchema = exerciseBaseSchema.extend({
  type: z.literal("conjugation"),
  payload: z.strictObject({
    verbId: contentIdSchema,
    target: z.enum(["present-polite", "past-polite", "future", "present-formal", "negative", "progressive"]),
    acceptedAnswers: z.array(text).min(1),
    explanationFr: text.optional(),
  }),
});

const wordOrderSchema = exerciseBaseSchema.extend({
  type: z.literal("word-order"),
  payload: z.strictObject({
    tokens: z.array(text).min(2),
    acceptedOrders: z.array(z.array(text).min(2)).min(1),
  }).superRefine((payload, context) => {
    const sortedTokens = [...payload.tokens].sort();
    payload.acceptedOrders.forEach((order, index) => {
      if (order.length !== payload.tokens.length || [...order].sort().some((token, tokenIndex) => token !== sortedTokens[tokenIndex])) {
        context.addIssue({ code: "custom", path: ["acceptedOrders", index], message: "Chaque ordre accepté doit utiliser exactement les segments fournis." });
      }
    });
  }),
});

const listeningSchema = exerciseBaseSchema.extend({
  type: z.literal("listening"),
  payload: z.strictObject({ audioAsset: text, transcriptExampleId: contentIdSchema, questionExerciseIds: ids }),
});

const readingSchema = exerciseBaseSchema.extend({
  type: z.literal("reading"),
  payload: z.strictObject({ passageId: contentIdSchema, questionExerciseIds: ids }),
});

const matchingSchema = exerciseBaseSchema.extend({
  type: z.literal("matching"),
  payload: z.strictObject({
    leftItems: z.array(z.strictObject({ id: contentIdSchema, text })).min(2),
    rightItems: z.array(z.strictObject({ id: contentIdSchema, text })).min(2),
    correctPairs: z.array(z.strictObject({ leftId: contentIdSchema, rightId: contentIdSchema })).min(2),
  }).superRefine((payload, context) => {
    const leftIds = new Set(payload.leftItems.map((item) => item.id));
    const rightIds = new Set(payload.rightItems.map((item) => item.id));
    const pairedLeft = new Set<string>();
    const pairedRight = new Set<string>();
    payload.correctPairs.forEach((pair, index) => {
      if (!leftIds.has(pair.leftId) || !rightIds.has(pair.rightId)) {
        context.addIssue({ code: "custom", path: ["correctPairs", index], message: "Chaque paire doit référencer un élément gauche et droit existant." });
      }
      if (pairedLeft.has(pair.leftId) || pairedRight.has(pair.rightId)) {
        context.addIssue({ code: "custom", path: ["correctPairs", index], message: "Chaque élément ne peut apparaître qu’une fois dans les associations correctes." });
      }
      pairedLeft.add(pair.leftId);
      pairedRight.add(pair.rightId);
    });
    if (payload.correctPairs.length !== payload.leftItems.length || payload.leftItems.length !== payload.rightItems.length) {
      context.addIssue({ code: "custom", path: ["correctPairs"], message: "Le nombre de paires doit couvrir les deux colonnes." });
    }
  }),
});

const legacyFillSchema = exerciseBaseSchema.extend({
  type: z.enum(["fill-gap", "particle-choice"]),
  payload: z.strictObject({
    sentenceTemplate: text,
    options: z.array(text).min(2),
    acceptedAnswers: z.array(text).min(1),
    explanationFr: text,
  }),
});

const legacyTranslationSchema = exerciseBaseSchema.extend({
  type: z.enum(["translate-fr-ko", "translate-ko-fr"]),
  payload: z.strictObject({
    acceptedAnswers: z.array(text).min(1),
    normalization: normalizationSchema,
    explanationFr: text.optional(),
  }),
});

const shortAnswerSchema = exerciseBaseSchema.extend({
  type: z.literal("short-answer"),
  payload: z.strictObject({
    acceptedAnswers: z.array(text).min(1),
    normalization: normalizationSchema,
    explanationFr: text.optional(),
  }),
});

const freeProductionSchema = exerciseBaseSchema.extend({
  type: z.literal("free-production"),
  payload: z.strictObject({
    rubric: z.array(z.strictObject({ criterion: text, maxPoints: z.number().finite().positive() })).min(1),
    requiresHumanReview: z.boolean(),
  }),
});

export const exerciseSchema = z.discriminatedUnion("type", [
  multipleChoiceSchema,
  fillBlankSchema,
  translationSchema,
  conjugationSchema,
  wordOrderSchema,
  listeningSchema,
  readingSchema,
  matchingSchema,
  legacyFillSchema,
  legacyTranslationSchema,
  shortAnswerSchema,
  freeProductionSchema,
]);

export type Exercise = z.infer<typeof exerciseSchema>;
export type ExerciseType = Exercise["type"];
