import { describe, expect, it } from "vitest";
import { mockProgram } from "@/content/mock/program";
import { currentLesson, unitProgress } from "./program";

describe("program", () => {
  it("trouve la leçon en cours", () => {
    expect(currentLesson(mockProgram)?.lesson.id).toBe("l3");
  });

  it("renvoie null quand aucune leçon n'est en cours", () => {
    expect(currentLesson([])).toBeNull();
  });

  it("calcule la progression d'une unité", () => {
    expect(unitProgress(mockProgram[0])).toBeCloseTo(2 / 5);
    expect(unitProgress(mockProgram[1])).toBe(0);
  });
});
