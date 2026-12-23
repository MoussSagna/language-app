import type { VocabWord } from "@/types";
import { type RandomFn, shuffle } from "@/utils/random";
import { needsReview } from "./vocab";

/** Sens de l'interrogation : on montre le coréen et on devine le français, ou l'inverse. */
export type Direction = "ko-fr" | "fr-ko";
export type DirectionChoice = Direction | "mixed";

/** Mots interrogés : tous, ceux à revoir, ou ceux d'une liste (les mots d'une leçon). */
export type WordSource = { kind: "all" } | { kind: "due" } | { kind: "korean"; korean: readonly string[] };

export type Flashcard = { word: VocabWord; direction: Direction };

export const DEFAULT_SERIES_LENGTH = 10;

export function selectWords(words: VocabWord[], source: WordSource, today: Date = new Date()): VocabWord[] {
  switch (source.kind) {
    case "all":
      return words;
    case "due":
      return words.filter((w) => needsReview(w, today));
    case "korean": {
      const wanted = new Set(source.korean);
      return words.filter((w) => wanted.has(w.korean));
    }
  }
}

/** Prépare une série de cartes, mots à revoir en premier, dans le sens demandé. */
export function buildFlashcards(
  words: VocabWord[],
  direction: DirectionChoice,
  count = DEFAULT_SERIES_LENGTH,
  random: RandomFn = Math.random,
  today: Date = new Date(),
): Flashcard[] {
  const due = shuffle(words.filter((w) => needsReview(w, today)), random);
  const others = shuffle(words.filter((w) => !needsReview(w, today)), random);
  return [...due, ...others].slice(0, count).map((word) => ({
    word,
    direction: direction === "mixed" ? (random() < 0.5 ? "ko-fr" : "fr-ko") : direction,
  }));
}

/** Face visible et face cachée d'une carte. */
export function cardFaces(card: Flashcard): { question: string; answer: string; questionIsKorean: boolean } {
  return card.direction === "ko-fr"
    ? { question: card.word.korean, answer: card.word.french, questionIsKorean: true }
    : { question: card.word.french, answer: card.word.korean, questionIsKorean: false };
}
