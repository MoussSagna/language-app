import { beforeEach, describe, expect, it } from "vitest";
import { unit1 } from "@/content/curriculum/level1";
import { useActivityStore } from "./activityStore";
import { useProgramStore } from "./programStore";
import { useVocabStore } from "./vocabStore";

describe("programStore.completeLesson", () => {
  beforeEach(() => {
    useProgramStore.setState({ completedLessonIds: [], completedUnitIds: [], unlockedUnitIds: [unit1.id] });
    useVocabStore.setState({ words: [] });
    useActivityStore.setState({ events: [] });
  });

  it("ajoute les mots de la leçon au vocabulaire et enregistre l'activité", () => {
    useProgramStore.getState().completeLesson("l1-greetings");
    expect(useVocabStore.getState().words.map((w) => w.korean)).toContain("안녕하세요");
    const events = useActivityStore.getState().events;
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ kind: "lesson", label: "Saluer selon la situation" });
  });

  it("ne compte pas deux fois une leçon déjà terminée", () => {
    useProgramStore.getState().completeLesson("l1-greetings");
    useProgramStore.getState().completeLesson("l1-greetings");
    expect(useActivityStore.getState().events).toHaveLength(1);
    expect(useVocabStore.getState().words).toHaveLength(3);
  });

  it("enregistre le score des exercices de la leçon", () => {
    useProgramStore.getState().completeLesson("l1-name", { score: 4, total: 4 });
    expect(useActivityStore.getState().events[0]).toMatchObject({ kind: "lesson", score: 4, total: 4 });
  });
});
