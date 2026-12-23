import { z } from "zod";

export const contentIdSchema = z.string().trim().min(1, "L’identifiant est obligatoire.");
const textSchema = z.string().trim().min(1, "Ce champ ne peut pas être vide.");
const textListSchema = z.array(textSchema);
const idListSchema = z.array(contentIdSchema);
export const scoreRatioSchema = z.number().finite().min(0, "Le score doit être au moins égal à 0.").max(1, "Le score doit être inférieur ou égal à 1.");

export const validationCriteriaSchema = z.strictObject({
  minimumScore: scoreRatioSchema,
  minimumAttempts: z.number().int().positive().optional(),
  requiredSkills: textListSchema,
  requiredExerciseIds: idListSchema.optional(),
});

export const curriculumLevelSchema = z.strictObject({
  id: contentIdSchema,
  rank: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)]),
  title: textSchema,
  descriptionFr: textSchema,
  objectives: textListSchema,
  unitIds: idListSchema,
  topikTargets: z.array(z.enum(["topik-i-1", "topik-i-2", "topik-ii-3", "topik-ii-4", "topik-ii-5", "topik-ii-6"])),
  validation: validationCriteriaSchema,
  contentVersion: textSchema,
});

export const curriculumUnitSchema = z.strictObject({
  id: contentIdSchema,
  levelId: contentIdSchema,
  order: z.number().int().positive("L’ordre de l’unité doit être un entier positif."),
  title: textSchema,
  objectives: textListSchema,
  lessonIds: idListSchema,
  requiredLessonIds: idListSchema,
  prerequisiteUnitIds: idListSchema,
  vocabularyIds: idListSchema,
  grammarRuleIds: idListSchema,
  checkpointExerciseIds: idListSchema,
  validation: validationCriteriaSchema,
}).superRefine((unit, context) => {
  const lessonIds = new Set(unit.lessonIds);
  unit.requiredLessonIds.forEach((lessonId, index) => {
    if (!lessonIds.has(lessonId)) {
      context.addIssue({
        code: "custom",
        path: ["requiredLessonIds", index],
        message: `La leçon obligatoire « ${lessonId} » n’est pas déclarée dans lessonIds.`,
      });
    }
  });
});

export const lessonSectionSchema = z.strictObject({
  id: contentIdSchema,
  kind: z.enum(["context", "explanation", "examples", "advice", "common-errors", "practice", "recap"]),
  heading: textSchema,
  bodyFr: textSchema,
  exampleIds: idListSchema.optional(),
  exerciseIds: idListSchema.optional(),
});

export const lessonSchema = z.strictObject({
  id: contentIdSchema,
  unitId: contentIdSchema,
  levelId: contentIdSchema,
  order: z.number().int().positive("L’ordre de la leçon doit être un entier positif."),
  title: textSchema,
  required: z.boolean(),
  objectives: textListSchema.min(1, "Une leçon doit avoir au moins un objectif."),
  sections: z.array(lessonSectionSchema).min(1, "Une leçon doit contenir au moins une section."),
  grammarRuleIds: idListSchema,
  vocabularyIds: idListSchema,
  exerciseIds: idListSchema,
  estimatedMinutes: z.number().finite().positive(),
  validation: validationCriteriaSchema,
  contentVersion: textSchema,
  editorialStatus: z.enum(["draft", "review-needed", "reviewed"]),
});

export const koreanExampleSchema = z.strictObject({
  id: contentIdSchema,
  korean: textSchema,
  translationFr: textSchema,
  romanization: z.string().trim().optional(),
  pronunciationNoteFr: z.string().trim().optional(),
  contextFr: textSchema,
  register: z.enum(["informal", "polite", "formal", "written", "context-dependent"]),
  audioAsset: z.string().trim().optional(),
});

export const grammarRuleSchema = z.strictObject({
  id: contentIdSchema,
  title: textSchema,
  levelId: contentIdSchema,
  explanationFr: textSchema,
  formation: textListSchema.min(1),
  functionFr: textListSchema.min(1),
  restrictionsFr: textListSchema,
  commonErrorsFr: textListSchema,
  exampleIds: idListSchema,
  prerequisiteRuleIds: idListSchema,
  sourceNotes: textListSchema,
  reviewStatus: z.enum(["draft", "review-needed", "reviewed"]),
});

export const koreanVerbSchema = z.strictObject({
  id: contentIdSchema,
  lemma: textSchema,
  meaningFr: textListSchema.min(1),
  verbClass: z.enum(["action", "descriptive", "copula", "auxiliary"]),
  irregularity: z.enum(["none", "ㄷ", "ㅂ", "르", "ㅅ", "ㅎ", "ㅡ", "ㄹ", "lexical"]),
  conjugationPolicy: z.enum(["regular", "irregular"]),
  exceptionNoteFr: z.string().trim().optional(),
  levelId: contentIdSchema,
  exampleIds: idListSchema,
  sourceNotes: textListSchema,
}).superRefine((verb, context) => {
  if ((verb.irregularity === "none") !== (verb.conjugationPolicy === "regular")) {
    context.addIssue({
      code: "custom",
      path: ["conjugationPolicy"],
      message: "La politique régulière doit correspondre à irregularity = none, et inversement.",
    });
  }
  if (verb.irregularity === "lexical" && !verb.exceptionNoteFr) {
    context.addIssue({
      code: "custom",
      path: ["exceptionNoteFr"],
      message: "Une irrégularité lexicale doit être documentée dans exceptionNoteFr.",
    });
  }
});

export const vocabularyWordSchema = z.strictObject({
  id: contentIdSchema,
  lemma: textSchema,
  pronunciation: z.string().trim().optional(),
  romanization: z.string().trim().optional(),
  translations: z.array(z.strictObject({
    language: z.enum(["fr", "ko"]),
    text: textSchema,
    sense: z.string().trim().optional(),
  })).min(1, "Un mot doit avoir au moins une traduction."),
  partOfSpeech: textSchema,
  topics: textListSchema,
  levelId: contentIdSchema,
  exampleIds: idListSchema,
  audioAsset: z.string().trim().optional(),
  tags: textListSchema,
  collocations: textListSchema,
  usageNotesFr: textListSchema,
  sourceNote: textSchema,
});

/** Ressource auxiliaire nécessaire aux exercices de lecture. */
export const readingPassageSchema = z.strictObject({
  id: contentIdSchema,
  levelId: contentIdSchema,
  title: textSchema,
  text: textSchema,
  translationFr: textSchema,
  estimatedMinutes: z.number().finite().positive(),
  skills: textListSchema.min(1),
  exerciseIds: idListSchema,
  audioAsset: z.string().trim().nullable().optional(),
  editorialStatus: z.enum(["draft", "review-needed", "reviewed"]),
});

export type ValidationCriteria = z.infer<typeof validationCriteriaSchema>;
export type CurriculumLevel = z.infer<typeof curriculumLevelSchema>;
export type CurriculumUnit = z.infer<typeof curriculumUnitSchema>;
export type LessonSection = z.infer<typeof lessonSectionSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type KoreanExample = z.infer<typeof koreanExampleSchema>;
export type GrammarRule = z.infer<typeof grammarRuleSchema>;
export type KoreanVerb = z.infer<typeof koreanVerbSchema>;
export type VocabularyWord = z.infer<typeof vocabularyWordSchema>;
export type ReadingPassage = z.infer<typeof readingPassageSchema>;
