import { describe, expect, it } from "vitest";
import {
  curriculumLevelSchema, curriculumUnitSchema, lessonSchema, lessonSectionSchema, koreanExampleSchema,
  grammarRuleSchema, koreanVerbSchema, vocabularyWordSchema, exerciseSchema, mockExamSchema, validateCurriculum,
} from "./index";

const criteria = { minimumScore: 0.8, requiredSkills: ["lecture"] };
const level = { id: "l1", rank: 1, title: "Débutant", descriptionFr: "Niveau initial", objectives: ["Lire"], unitIds: ["u1"], topikTargets: ["topik-i-1"], validation: criteria, contentVersion: "1" };
const unit = { id: "u1", levelId: "l1", order: 1, title: "Unité", objectives: ["Saluer"], lessonIds: ["lesson1"], requiredLessonIds: ["lesson1"], prerequisiteUnitIds: [], vocabularyIds: ["word1"], grammarRuleIds: ["grammar1"], checkpointExerciseIds: ["ex1"], validation: criteria };
const section = { id: "s1", kind: "context", heading: "Contexte", bodyFr: "Dans une rencontre." };
const lesson = { id: "lesson1", unitId: "u1", levelId: "l1", order: 1, title: "Saluer", required: true, objectives: ["Saluer une personne"], sections: [section], grammarRuleIds: ["grammar1"], vocabularyIds: ["word1"], exerciseIds: ["ex1"], estimatedMinutes: 5, validation: criteria, contentVersion: "1", editorialStatus: "draft" };
const example = { id: "example1", korean: "안녕하세요", translationFr: "Bonjour", contextFr: "Salutation", register: "polite" };
const grammar = { id: "grammar1", title: "Salutation", levelId: "l1", explanationFr: "Forme polie", formation: ["안녕하다"], functionFr: ["Saluer"], restrictionsFr: [], commonErrorsFr: [], exampleIds: ["example1"], prerequisiteRuleIds: [], sourceNotes: [], reviewStatus: "draft" };
const verb = { id: "verb1", lemma: "가다", meaningFr: ["aller"], verbClass: "action", irregularity: "none", conjugationPolicy: "regular", levelId: "l1", exampleIds: ["example1"], sourceNotes: [] };
const word = { id: "word1", lemma: "안녕하세요", translations: [{ language: "fr", text: "bonjour" }], partOfSpeech: "expression", topics: ["salutations"], levelId: "l1", exampleIds: ["example1"], tags: [], collocations: [], usageNotesFr: [], sourceNote: "Référence" };
const exercise = { id: "ex1", type: "multiple-choice", prompt: "Choisir", contentRefs: ["word1"], difficulty: 1, estimatedSeconds: 10, tags: [], payload: { options: [{ id: "a", text: "Bonjour" }, { id: "b", text: "Au revoir" }], correctOptionId: "a", explanationFr: "A est correct." } };
const exam = { id: "exam1", title: "TOPIK I PBT", examType: "topik-i", format: "pbt", formatVerifiedAt: "2026-12-23", totalDurationSeconds: 6000, sections: [{ id: "listening", questionCount: 30, exerciseIds: Array.from({ length: 30 }, (_, i) => `listen${i}`), durationSeconds: 2400, maxPoints: null }, { id: "reading", questionCount: 40, exerciseIds: Array.from({ length: 40 }, (_, i) => `read${i}`), durationSeconds: 3600, maxPoints: null }], totalMaxPoints: 200, levelBands: [{ level: 1, minimumPoints: 80, maximumPoints: 139 }, { level: 2, minimumPoints: 140, maximumPoints: 200 }], sourceUrl: "https://example.test/topik" };

describe("schémas de contenus", () => {
  it.each([
    ["CurriculumLevel", curriculumLevelSchema, level], ["CurriculumUnit", curriculumUnitSchema, unit], ["Lesson", lessonSchema, lesson],
    ["LessonSection", lessonSectionSchema, section], ["KoreanExample", koreanExampleSchema, example], ["GrammarRule", grammarRuleSchema, grammar],
    ["KoreanVerb", koreanVerbSchema, verb], ["VocabularyWord", vocabularyWordSchema, word], ["Exercise", exerciseSchema, exercise], ["MockExam", mockExamSchema, exam],
  ])("accepte %s", (_name, schema, value) => expect(schema.safeParse(value).success).toBe(true));

  it.each([
    [curriculumLevelSchema, { ...level, rank: 7 }], [curriculumUnitSchema, { ...unit, order: 0 }],
    [lessonSchema, { ...lesson, objectives: [] }], [lessonSectionSchema, { ...section, kind: "unknown" }],
    [koreanExampleSchema, { ...example, korean: " " }], [grammarRuleSchema, { ...grammar, levelId: "" }],
    [koreanVerbSchema, { ...verb, irregularity: "ㅂ", conjugationPolicy: "regular" }],
    [vocabularyWordSchema, { ...word, translations: [] }], [exerciseSchema, { ...exercise, type: "multiple-choice", payload: { ...exercise.payload, correctOptionId: "missing" } }],
    [mockExamSchema, { ...exam, totalDurationSeconds: 2 }],
  ])("rejette les données invalides", (schema, value) => expect(schema.safeParse(value).success).toBe(false));

  it.each([
    ["multiple-choice", { options: [{ id: "a", text: "A" }, { id: "b", text: "B" }], correctOptionId: "a", explanationFr: "ok" }],
    ["fill-blank", { template: "나는 {{g1}}", gaps: [{ id: "g1", acceptedAnswers: ["학생"] }], explanationFr: "ok" }],
    ["translation", { direction: "fr-ko", context: "salut", acceptedAnswers: ["안녕"], normalization: ["trim"] }],
    ["conjugation", { verbId: "verb1", target: "present-polite", acceptedAnswers: ["가요"] }],
    ["word-order", { tokens: ["저는", "가요"], acceptedOrders: [["저는", "가요"]] }],
    ["listening", { audioAsset: "audio/1.mp3", transcriptExampleId: "example1", questionExerciseIds: ["q1"] }],
    ["reading", { passageId: "passage1", questionExerciseIds: ["q1"] }],
    ["matching", { leftItems: [{ id: "l1", text: "un" }, { id: "l2", text: "deux" }], rightItems: [{ id: "r1", text: "one" }, { id: "r2", text: "two" }], correctPairs: [{ leftId: "l1", rightId: "r1" }, { leftId: "l2", rightId: "r2" }] }],
  ])("valide la variante d’exercice %s", (type, payload) => expect(exerciseSchema.safeParse({ ...exercise, id: `e-${type}`, type, payload }).success).toBe(true));
  it.each(["multiple-choice", "fill-blank", "translation", "conjugation", "word-order", "listening", "reading", "matching"])(
    "rejette la charge utile incomplète de %s", (type) => expect(exerciseSchema.safeParse({ ...exercise, type, payload: {} }).success).toBe(false),
  );

  it.each([
    ["topik-i", "ibt", 4200, 400, [["listening", 26, null], ["reading", 26, null]], [[1, 121, 235], [2, 236, 400]]],
    ["topik-ii", "pbt", 10800, 300, [["listening", 50, 3600], ["writing", 4, 3000], ["reading", 50, 4200]], [[3, 120, 149], [4, 150, 189], [5, 190, 229], [6, 230, 300]]],
    ["topik-ii", "ibt", 7500, 600, [["listening", 30, null], ["writing", 3, null], ["reading", 30, null]], [[3, 191, 290], [4, 291, 360], [5, 361, 430], [6, 431, 600]]],
  ])("valide également le format TOPIK %s %s", (examType, format, duration, points, specs, bands) => {
    const sections = (specs as [string, number, number | null][]).map(([id, questionCount, durationSeconds]) => ({ id, questionCount, durationSeconds, maxPoints: null, exerciseIds: Array.from({ length: questionCount }, (_, i) => `${id}${i}`) }));
    const levelBands = (bands as [number, number, number][]).map(([levelNumber, minimumPoints, maximumPoints]) => ({ level: levelNumber, minimumPoints, maximumPoints }));
    expect(mockExamSchema.safeParse({ ...exam, examType, format, totalDurationSeconds: duration, totalMaxPoints: points, sections, levelBands }).success).toBe(true);
  });

  it("refuse les références manquantes, incohérences de hiérarchie et IDs dupliqués avec leur provenance", () => {
    const result = validateCurriculum({
      levels: { filePath: "levels.json", data: [level, { ...level }] },
      units: { filePath: "units.json", data: [unit] }, lessons: { filePath: "lessons.json", data: [{ ...lesson, levelId: "l2", vocabularyIds: ["absent"] }] },
      examples: { filePath: "examples.json", data: [example] }, grammarRules: { filePath: "grammar.json", data: [grammar] }, vocabulary: { filePath: "vocabulary.json", data: [word] },
    });
    expect(result.success).toBe(false);
    expect(result.issues.some((issue) => issue.code === "duplicate_id" && issue.filePath === "levels.json")).toBe(true);
    expect(result.issues.some((issue) => issue.code === "missing_reference" && issue.referenceId === "absent" && issue.filePath === "lessons.json")).toBe(true);
    expect(result.issues.some((issue) => issue.code === "level_mismatch")).toBe(true);
  });

  it("détecte l’ordre et la configuration d’examen invalides", () => {
    const badExam = { ...exam, sections: exam.sections.map((entry) => ({ ...entry, exerciseIds: ["missing"] })) };
    const result = validateCurriculum({ levels: { filePath: "levels.json", data: [level] }, units: { filePath: "units.json", data: [{ ...unit, order: 2 }] }, exams: { filePath: "exams.json", data: [badExam] } });
    expect(result.issues.some((issue) => issue.code === "invalid_order")).toBe(true);
    expect(result.issues.some((issue) => issue.code === "question_count_mismatch")).toBe(true);
    expect(result.issues.some((issue) => issue.code === "missing_reference")).toBe(true);
  });
});
