import { z } from "zod";
import { contentIdSchema } from "./models";

const text = z.string().trim().min(1, "Ce champ ne peut pas être vide.");
const sectionBase = z.strictObject({
  id: z.enum(["listening", "reading", "writing"]),
  questionCount: z.number().int().positive(),
  exerciseIds: z.array(contentIdSchema).min(1),
  durationSeconds: z.number().int().positive().nullable(),
  maxPoints: z.number().positive().nullable(),
});
const examBase = z.strictObject({
  id: contentIdSchema,
  title: text,
  formatVerifiedAt: z.iso.date(),
  sections: z.array(sectionBase),
  levelBands: z.array(z.strictObject({
    level: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)]),
    minimumPoints: z.number().nonnegative(),
    maximumPoints: z.number().positive(),
  })).min(1),
  sourceUrl: z.url(),
});

function examSchema(examType: "topik-i" | "topik-ii", format: "pbt" | "ibt", totalDurationSeconds: number, totalMaxPoints: number, sectionSpecs: Array<{ id: "listening" | "reading" | "writing"; questionCount: number; durationSeconds: number | null }>, bandSpecs: Array<[number, number, number]>) {
  const sections = z.array(sectionBase).length(sectionSpecs.length);
  return examBase.extend({
    examType: z.literal(examType), format: z.literal(format), totalDurationSeconds: z.literal(totalDurationSeconds), totalMaxPoints: z.literal(totalMaxPoints), sections,
  }).superRefine((exam, context) => {
    exam.sections.forEach((section, index) => {
      const expected = sectionSpecs[index];
      if (!expected || section.id !== expected.id || section.questionCount !== expected.questionCount || section.durationSeconds !== expected.durationSeconds) {
        context.addIssue({ code: "custom", path: ["sections", index], message: "La section ne correspond pas au format TOPIK documenté." });
      }
    });
    exam.levelBands.forEach((band, index) => {
      if (band.minimumPoints > band.maximumPoints || band.maximumPoints > totalMaxPoints) context.addIssue({ code: "custom", path: ["levelBands", index], message: "La plage de points doit être ordonnée et comprise dans le score maximal de l’examen." });
      if (index > 0 && exam.levelBands[index - 1]!.maximumPoints >= band.minimumPoints) context.addIssue({ code: "custom", path: ["levelBands", index], message: "Les tranches de niveaux doivent être ordonnées et sans chevauchement." });
    });
    if (exam.levelBands.length !== bandSpecs.length || exam.levelBands.some((band, index) => {
      const expected = bandSpecs[index]; return !expected || band.level !== expected[0] || band.minimumPoints !== expected[1] || band.maximumPoints !== expected[2];
    })) context.addIssue({ code: "custom", path: ["levelBands"], message: "Les seuils ne correspondent pas au barème TOPIK documenté." });
    if (format === "pbt" && exam.sections.reduce((sum, section) => sum + (section.durationSeconds ?? 0), 0) !== totalDurationSeconds) context.addIssue({ code: "custom", path: ["sections"], message: "La somme des durées de section doit correspondre à la durée totale." });
  });
}

export const mockExamSchema = z.discriminatedUnion("examType", [
  z.discriminatedUnion("format", [
    examSchema("topik-i", "pbt", 6000, 200, [{ id: "listening", questionCount: 30, durationSeconds: 2400 }, { id: "reading", questionCount: 40, durationSeconds: 3600 }], [[1, 80, 139], [2, 140, 200]]),
    examSchema("topik-i", "ibt", 4200, 400, [{ id: "listening", questionCount: 26, durationSeconds: null }, { id: "reading", questionCount: 26, durationSeconds: null }], [[1, 121, 235], [2, 236, 400]]),
  ]),
  z.discriminatedUnion("format", [
    examSchema("topik-ii", "pbt", 10800, 300, [{ id: "listening", questionCount: 50, durationSeconds: 3600 }, { id: "writing", questionCount: 4, durationSeconds: 3000 }, { id: "reading", questionCount: 50, durationSeconds: 4200 }], [[3, 120, 149], [4, 150, 189], [5, 190, 229], [6, 230, 300]]),
    examSchema("topik-ii", "ibt", 7500, 600, [{ id: "listening", questionCount: 30, durationSeconds: null }, { id: "writing", questionCount: 3, durationSeconds: null }, { id: "reading", questionCount: 30, durationSeconds: null }], [[3, 191, 290], [4, 291, 360], [5, 361, 430], [6, 431, 600]]),
  ]),
]);

export type MockExam = z.infer<typeof mockExamSchema>;
