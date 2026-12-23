import { describe, expect, it } from "vitest";
import type { VocabWord } from "@/types";
import { buildFlashcards, cardFaces, selectWords } from "./flashcards";

const today = new Date(2026, 11, 23, 12);
const word = (id: string, dueAt?: string): VocabWord => ({ id, korean: `k-${id}`, romanization: "", french: `f-${id}`, successCount: 0, failCount: 0, dueAt });
const words = [word("a", "2026-12-30"), word("b", "2026-12-22"), word("c"), word("d", "2026-12-23")];
const fixed = () => 0.9;

describe("selectWords", () => {
  it("garde tous les mots, ceux à revoir ou ceux d'une leçon", () => {
    expect(selectWords(words, { kind: "all" })).toHaveLength(4);
    expect(selectWords(words, { kind: "due" }, today).map((w) => w.id)).toEqual(["b", "d"]);
    expect(selectWords(words, { kind: "korean", korean: ["k-a", "k-c"] }).map((w) => w.id)).toEqual(["a", "c"]);
  });
});

describe("buildFlashcards", () => {
  it("met les mots à revoir en premier et limite la série", () => {
    const cards = buildFlashcards(words, "ko-fr", 3, fixed, today);
    expect(cards).toHaveLength(3);
    expect(cards.slice(0, 2).map((c) => c.word.id).sort()).toEqual(["b", "d"]);
    expect(cards.every((c) => c.direction === "ko-fr")).toBe(true);
  });

  it("tire un sens au hasard en mode mélangé", () => {
    let flip = 0;
    const alternate = () => (flip++ % 2 === 0 ? 0.9 : 0.1);
    const directions = buildFlashcards(words, "mixed", 4, alternate, today).map((c) => c.direction);
    expect(new Set(directions).size).toBe(2);
  });
});

describe("cardFaces", () => {
  it("montre le coréen ou le français selon le sens", () => {
    expect(cardFaces({ word: words[0], direction: "ko-fr" })).toEqual({ question: "k-a", answer: "f-a", questionIsKorean: true });
    expect(cardFaces({ word: words[0], direction: "fr-ko" })).toEqual({ question: "f-a", answer: "k-a", questionIsKorean: false });
  });
});
