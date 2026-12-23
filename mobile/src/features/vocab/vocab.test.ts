import { describe, expect, it } from "vitest";
import type { VocabWord } from "@/types";
import { isLearned, needsReview, scheduleReview, wordsToReview } from "./vocab";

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

  describe("révisions espacées", () => {
    const today = new Date(2026, 11, 23, 12);

    it("une bonne réponse monte d'une boîte et repousse la révision", () => {
      const first = scheduleReview(word("a", 0, 0), true, today);
      expect(first).toMatchObject({ box: 1, dueAt: "2026-12-24", successCount: 1 });
      const second = scheduleReview(first, true, today);
      expect(second).toMatchObject({ box: 2, dueAt: "2026-12-26" });
    });

    it("une erreur renvoie le mot en boîte 0, à revoir aujourd'hui", () => {
      const missed = scheduleReview({ ...word("a", 3, 0), box: 4, dueAt: "2027-01-01" }, false, today);
      expect(missed).toMatchObject({ box: 0, dueAt: "2026-12-23", failCount: 1 });
      expect(needsReview(missed, today)).toBe(true);
    });

    it("un mot est à revoir quand sa date est arrivée", () => {
      expect(needsReview({ ...word("a", 0, 0), dueAt: "2026-12-24" }, today)).toBe(false);
      expect(needsReview({ ...word("a", 0, 0), dueAt: "2026-12-23" }, today)).toBe(true);
    });

    it("un mot est appris à partir de la boîte 3", () => {
      expect(isLearned({ ...word("a", 0, 0), box: 3 })).toBe(true);
      expect(isLearned({ ...word("a", 5, 0), box: 2 })).toBe(false);
    });
  });
});
