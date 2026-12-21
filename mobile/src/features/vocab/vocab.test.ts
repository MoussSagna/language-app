import { describe, expect, it } from "vitest";
import type { VocabWord } from "@/types";
import { isLearned, needsReview, wordsToReview } from "./vocab";

const word = (id: string, successCount: number, failCount: number): VocabWord => ({
  id,
  korean: id,
  romanization: id,
  french: id,
  successCount,
  failCount,
});

describe("vocab", () => {
  it("un mot jamais raté n'est pas à revoir", () => {
    expect(needsReview(word("a", 0, 0))).toBe(false);
    expect(needsReview(word("a", 3, 0))).toBe(false);
  });

  it("un mot raté autant ou plus que réussi est à revoir", () => {
    expect(needsReview(word("a", 1, 1))).toBe(true);
    expect(needsReview(word("a", 0, 2))).toBe(true);
    expect(needsReview(word("a", 3, 1))).toBe(false);
  });

  it("un mot est appris avec 2 réussites d'avance", () => {
    expect(isLearned(word("a", 2, 0))).toBe(true);
    expect(isLearned(word("a", 2, 1))).toBe(false);
  });

  it("trie les mots à revoir du plus raté au moins raté", () => {
    const words = [word("a", 0, 1), word("b", 5, 0), word("c", 1, 3)];
    expect(wordsToReview(words).map((w) => w.id)).toEqual(["c", "a"]);
  });
});
