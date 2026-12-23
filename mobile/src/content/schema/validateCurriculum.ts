import { z } from "zod";
import {
  curriculumLevelSchema, curriculumUnitSchema, lessonSchema, koreanExampleSchema,
  grammarRuleSchema, koreanVerbSchema, vocabularyWordSchema, readingPassageSchema,
} from "./models";
import { exerciseSchema } from "./exercise";
import { mockExamSchema } from "./mockExam";

const entitySchemas = {
  levels: curriculumLevelSchema, units: curriculumUnitSchema, lessons: lessonSchema,
  examples: koreanExampleSchema, grammarRules: grammarRuleSchema, verbs: koreanVerbSchema,
  vocabulary: vocabularyWordSchema, exercises: exerciseSchema, exams: mockExamSchema,
  readingPassages: readingPassageSchema,
} as const;
export type ContentKind = keyof typeof entitySchemas;
export type ContentSources = { [K in ContentKind]?: { filePath: string; data: unknown } };
export interface ContentValidationIssue { filePath: string; fieldPath: string; code: string; message: string; referenceId?: string }
export interface ContentValidationResult { success: boolean; issues: ContentValidationIssue[] }
type Entity = Record<string, unknown> & { id: string };

/** Parse les documents, puis vérifie leurs identifiants, références et positions globales. */
export function validateCurriculum(sources: ContentSources): ContentValidationResult {
  const issues: ContentValidationIssue[] = [];
  const collections = new Map<ContentKind, Entity[]>();
  const paths = new Map<ContentKind, string>();
  for (const kind of Object.keys(entitySchemas) as ContentKind[]) {
    const source = sources[kind];
    if (!source) { collections.set(kind, []); paths.set(kind, `<${kind}>`); continue; }
    paths.set(kind, source.filePath);
    const result = z.array(entitySchemas[kind]).safeParse(source.data);
    if (!result.success) {
      for (const error of result.error.issues) issues.push({ filePath: source.filePath, fieldPath: error.path.join("."), code: error.code, message: error.message });
      collections.set(kind, []);
    } else collections.set(kind, result.data as Entity[]);
  }
  const get = (kind: ContentKind) => collections.get(kind) ?? [];
  const byId = new Map<ContentKind, Map<string, Entity>>();
  for (const kind of Object.keys(entitySchemas) as ContentKind[]) {
    const index = new Map<string, Entity>();
    get(kind).forEach((item, i) => {
      if (index.has(item.id)) issues.push({ filePath: paths.get(kind)!, fieldPath: `${i}.id`, code: "duplicate_id", message: `Identifiant « ${item.id} » dupliqué.`, referenceId: item.id });
      else index.set(item.id, item);
    });
    byId.set(kind, index);
  }
  const globalIds = new Map<string, { kind: ContentKind; index: number }>();
  for (const kind of Object.keys(entitySchemas) as ContentKind[]) get(kind).forEach((item, index) => {
    const previous = globalIds.get(item.id);
    if (previous && previous.kind !== kind) issues.push({ filePath: paths.get(kind)!, fieldPath: `${index}.id`, code: "duplicate_id", message: `Identifiant « ${item.id} » déjà utilisé dans ${paths.get(previous.kind)}.`, referenceId: item.id });
    else globalIds.set(item.id, { kind, index });
  });
  const ref = (from: ContentKind, item: Entity, field: string, target: ContentKind, id: unknown, index?: number) => {
    if (typeof id !== "string") return;
    if (!byId.get(target)!.has(id)) issues.push({ filePath: paths.get(from)!, fieldPath: `${item.id}.${field}${index === undefined ? "" : `.${index}`}`, code: "missing_reference", message: `Référence « ${id} » absente de ${paths.get(target)}.`, referenceId: id });
  };
  const refs = (kind: ContentKind, item: Entity, field: string, target: ContentKind, values: unknown) => Array.isArray(values) && values.forEach((id, i) => ref(kind, item, field, target, id, i));

  const levelById = byId.get("levels")!;
  const unitById = byId.get("units")!;
  const lessonById = byId.get("lessons")!;
  for (const level of get("levels")) refs("levels", level, "unitIds", "units", level.unitIds);
  for (const unit of get("units")) {
    ref("units", unit, "levelId", "levels", unit.levelId);
    refs("units", unit, "lessonIds", "lessons", unit.lessonIds); refs("units", unit, "prerequisiteUnitIds", "units", unit.prerequisiteUnitIds);
    refs("units", unit, "vocabularyIds", "vocabulary", unit.vocabularyIds); refs("units", unit, "grammarRuleIds", "grammarRules", unit.grammarRuleIds); refs("units", unit, "checkpointExerciseIds", "exercises", unit.checkpointExerciseIds);
    for (const lessonId of Array.isArray(unit.lessonIds) ? unit.lessonIds : []) { const lesson = lessonById.get(String(lessonId)); if (lesson && lesson.unitId !== unit.id) issues.push({ filePath: paths.get("units")!, fieldPath: `${unit.id}.lessonIds`, code: "hierarchy_mismatch", message: `La leçon « ${lessonId} » déclare une autre unité.`, referenceId: String(lessonId) }); }
    refs("units", unit, "requiredLessonIds", "lessons", unit.requiredLessonIds);
  }
  for (const lesson of get("lessons")) {
    ref("lessons", lesson, "unitId", "units", lesson.unitId); ref("lessons", lesson, "levelId", "levels", lesson.levelId);
    const parent = unitById.get(String(lesson.unitId));
    if (parent && parent.levelId !== lesson.levelId) issues.push({ filePath: paths.get("lessons")!, fieldPath: `${lesson.id}.levelId`, code: "level_mismatch", message: `Le niveau de la leçon ne correspond pas à celui de son unité « ${parent.id} ».`, referenceId: parent.id });
    refs("lessons", lesson, "grammarRuleIds", "grammarRules", lesson.grammarRuleIds); refs("lessons", lesson, "vocabularyIds", "vocabulary", lesson.vocabularyIds); refs("lessons", lesson, "exerciseIds", "exercises", lesson.exerciseIds);
    for (const [field, target] of [["grammarRuleIds", "grammarRules"], ["vocabularyIds", "vocabulary"]] as const) {
      const targetMap = byId.get(target)!;
      for (const id of Array.isArray(lesson[field]) ? lesson[field] as unknown[] : []) {
        const content = targetMap.get(String(id));
        if (content && content.levelId !== lesson.levelId) issues.push({ filePath: paths.get("lessons")!, fieldPath: `${lesson.id}.${field}`, code: "level_mismatch", message: `La référence « ${id} » appartient à un autre niveau.`, referenceId: String(id) });
      }
    }
    const sections = Array.isArray(lesson.sections) ? lesson.sections as Entity[] : [];
    sections.forEach((section, index) => { refs("lessons", lesson, `sections.${index}.exampleIds`, "examples", section.exampleIds); refs("lessons", lesson, `sections.${index}.exerciseIds`, "exercises", section.exerciseIds); });
  }
  for (const kind of ["grammarRules", "verbs", "vocabulary"] as const) for (const item of get(kind)) {
    ref(kind, item, "levelId", "levels", item.levelId); refs(kind, item, "exampleIds", "examples", item.exampleIds);
    if (kind === "grammarRules") refs(kind, item, "prerequisiteRuleIds", "grammarRules", item.prerequisiteRuleIds);
  }
  for (const passage of get("readingPassages")) { ref("readingPassages", passage, "levelId", "levels", passage.levelId); refs("readingPassages", passage, "exerciseIds", "exercises", passage.exerciseIds); }
  for (const exercise of get("exercises")) {
    for (const id of Array.isArray(exercise.contentRefs) ? exercise.contentRefs : []) {
      if (typeof id !== "string") continue;
      if (!["lessons", "grammarRules", "verbs", "vocabulary", "examples", "readingPassages"].some((kind) => byId.get(kind as ContentKind)!.has(id))) {
        issues.push({ filePath: paths.get("exercises")!, fieldPath: `${exercise.id}.contentRefs`, code: "missing_reference", message: `Référence pédagogique « ${id} » absente des contenus fournis.`, referenceId: id });
      }
    }
    const payload = exercise.payload as Entity | undefined;
    if (!payload) continue;
    ref("exercises", exercise, "payload.verbId", "verbs", payload.verbId);
    ref("exercises", exercise, "payload.transcriptExampleId", "examples", payload.transcriptExampleId);
    ref("exercises", exercise, "payload.passageId", "readingPassages", payload.passageId);
    refs("exercises", exercise, "payload.questionExerciseIds", "exercises", payload.questionExerciseIds);
  }
  for (const exam of get("exams")) {
    for (const [sectionIndex, section] of (exam.sections as Entity[]).entries()) {
      refs("exams", exam, `sections.${sectionIndex}.exerciseIds`, "exercises", section.exerciseIds);
      if (Array.isArray(section.exerciseIds) && section.exerciseIds.length !== section.questionCount) issues.push({ filePath: paths.get("exams")!, fieldPath: `${exam.id}.sections.${sectionIndex}.exerciseIds`, code: "question_count_mismatch", message: `Le nombre d’exercices ne correspond pas aux ${section.questionCount} questions de la section.` });
    }
    const examSections = exam.sections as Entity[];
    const sectionScores = examSections.map((section) => section.maxPoints);
    if (sectionScores.some((value) => value !== null)) {
      const allKnown = sectionScores.every((value) => typeof value === "number");
      const sum = sectionScores.reduce<number>((total, value) => total + (typeof value === "number" ? value : 0), 0);
      if (!allKnown || sum !== exam.totalMaxPoints) issues.push({ filePath: paths.get("exams")!, fieldPath: `${exam.id}.sections`, code: "score_mismatch", message: "Les points doivent être renseignés pour toutes les sections ou aucune ; leur somme doit correspondre au total de l’examen." });
    }
  }
  // Vérifie que les deux côtés de la relation niveau/unité sont cohérents.
  for (const level of get("levels")) for (const unitId of Array.isArray(level.unitIds) ? level.unitIds : []) { const unit = unitById.get(String(unitId)); if (unit && unit.levelId !== level.id) issues.push({ filePath: paths.get("levels")!, fieldPath: `${level.id}.unitIds`, code: "level_mismatch", message: `L’unité « ${unitId} » déclare un autre niveau.`, referenceId: String(unitId) }); }
  // Des unités/leçons publiées sans parent référent sont orphelines.
  for (const unit of get("units")) if (levelById.has(String(unit.levelId)) && !(Array.isArray(levelById.get(String(unit.levelId))!.unitIds) && (levelById.get(String(unit.levelId))!.unitIds as unknown[]).includes(unit.id))) issues.push({ filePath: paths.get("units")!, fieldPath: `${unit.id}.levelId`, code: "orphan", message: `L’unité « ${unit.id} » n’est pas déclarée dans unitIds de son niveau.`, referenceId: String(unit.levelId) });
  for (const lesson of get("lessons")) if (unitById.has(String(lesson.unitId)) && !(Array.isArray(unitById.get(String(lesson.unitId))!.lessonIds) && (unitById.get(String(lesson.unitId))!.lessonIds as unknown[]).includes(lesson.id))) issues.push({ filePath: paths.get("lessons")!, fieldPath: `${lesson.id}.unitId`, code: "orphan", message: `La leçon « ${lesson.id} » n’est pas déclarée dans lessonIds de son unité.`, referenceId: String(lesson.unitId) });
  const checkOrder = (parentKind: "levels" | "units", childKind: "units" | "lessons", parentId: string, parent: Entity, field: string) => {
    const ids = parent[field]; if (!Array.isArray(ids)) return;
    const ordered = ids.map((id) => (byId.get(childKind)!.get(String(id)))).filter((item): item is Entity => Boolean(item)).sort((a, b) => Number(a.order) - Number(b.order));
    ordered.forEach((item, index) => { if (item.order !== index + 1) issues.push({ filePath: paths.get(childKind)!, fieldPath: `${item.id}.order`, code: "invalid_order", message: `L’ordre doit être continu à partir de 1 pour ${parentId}.` }); });
  };
  for (const level of get("levels")) checkOrder("levels", "units", level.id, level, "unitIds");
  for (const unit of get("units")) checkOrder("units", "lessons", unit.id, unit, "lessonIds");
  return { success: issues.length === 0, issues };
}
