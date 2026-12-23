import { describe, expect, it } from "vitest";
import { mockVocab } from "@/content/mock/vocab";
import { needsReview } from "@/features/vocab/vocab";
import { buildQuiz, OPTIONS_PER_QUESTION } from "./buildQuiz";

/** Générateur pseudo-aléatoire déterministe pour les tests. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe("buildQuiz", () => {
  it("crée le nombre de questions demandé, sans doublon", () => {
    const quiz = buildQuiz(mockVocab, 5, seeded(1));
    expect(quiz).toHaveLength(5);
    expect(new Set(quiz.map((q) => q.word.id)).size).toBe(5);
  });

  it("propose 4 options uniques, dont la bonne réponse", () => {
    for (const q of buildQuiz(mockVocab, 5, seeded(2))) {
      expect(q.options).toHaveLength(OPTIONS_PER_QUESTION);
      expect(new Set(q.options).size).toBe(OPTIONS_PER_QUESTION);
      expect(q.options).toContain(q.answer);
      expect(q.answer).toBe(q.word.french);
    }
  });

  it("met les mots à revoir en premier", () => {
    const reviewCount = mockVocab.filter((w) => needsReview(w)).length;
    const quiz = buildQuiz(mockVocab, 5, seeded(3));
    expect(quiz.slice(0, reviewCount).every((q) => needsReview(q.word))).toBe(true);
  });

  it("s'adapte quand il y a peu de mots", () => {
    const quiz = buildQuiz(mockVocab.slice(0, 2), 5, seeded(4));
    expect(quiz).toHaveLength(2);
    expect(quiz[0].options).toHaveLength(2);
  });
});
