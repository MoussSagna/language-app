import { describe, expect, it } from "vitest";
import { wordsForLesson } from "./lessonWords";

describe("wordsForLesson", () => {
  it("renvoie les mots d'une leçon avec leur traduction", () => {
    const words = wordsForLesson("l1-greetings");
    expect(words.map((w) => w.korean)).toEqual(["안녕하세요", "안녕히 가세요", "안녕히 계세요"]);
    expect(words[0].french).toBe("bonjour");
    expect(words[0].romanization).toBe("annyeonghaseyo");
  });

  it("renvoie une liste vide pour une leçon sans mots ou inconnue", () => {
    expect(wordsForLesson("l1-vowels")).toEqual([]);
    expect(wordsForLesson("inconnue")).toEqual([]);
  });
});
