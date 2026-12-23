import { beforeEach, describe, expect, it } from "vitest";
import { examples, exercises, grammarRules, lessons, level1, unit1, unit2, validatedExercises, vocabulary } from "@/content/curriculum/level1";
import { programUnits } from "./curriculumProgram";
import { useProgramStore } from "@/store/programStore";

describe("programme TOPIK I initial", () => {
  beforeEach(() => useProgramStore.setState({ completedLessonIds: [], completedUnitIds: [], unlockedUnitIds: [unit1.id] }));

  it("charge une unité 1 complète et valide ses références de contenu", () => {
    expect(level1.unitIds).toContain(unit1.id);
    expect(lessons).toHaveLength(5);
    expect(unit1.vocabularyIds).toHaveLength(8);
    expect(validatedExercises).toHaveLength(exercises.length);
    expect(unit1.lessonIds).toEqual(lessons.map((lesson) => lesson.id));
    expect(unit1.vocabularyIds.every((id) => vocabulary.some((word) => word.id === id))).toBe(true);
    expect(grammarRules.every((rule) => rule.exampleIds.every((id) => examples.some((example) => example.id === id)))).toBe(true);
  });

  it("présente la première leçon comme active et déverrouille les suivantes dans l’ordre", () => {
    const first = programUnits([], [unit1.id])[0]!;
    expect(first.lessons.map((lesson) => lesson.status)).toEqual(["current", "locked", "locked", "locked", "locked"]);
    expect(programUnits(["l1-vowels"], [unit1.id])[0]!.lessons.map((lesson) => lesson.status)).toEqual(["done", "current", "locked", "locked", "locked"]);
  });

  it("débloque l’unité suivante après validation du bilan", () => {
    useProgramStore.setState({ completedLessonIds: [...unit1.requiredLessonIds] });
    useProgramStore.getState().completeUnit(unit1.id);
    expect(useProgramStore.getState().unlockedUnitIds).toContain(unit2.id);
    expect(programUnits([], useProgramStore.getState().unlockedUnitIds)[1]!.locked).toBe(false);
  });

  it("refuse de débloquer la suite avant la fin des leçons obligatoires", () => {
    useProgramStore.getState().completeUnit(unit1.id);
    expect(useProgramStore.getState().unlockedUnitIds).not.toContain(unit2.id);
  });
});
