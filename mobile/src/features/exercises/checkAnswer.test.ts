import { describe, expect, it } from "vitest";
import { validatedExercises } from "@/content/curriculum/level1";
import { checkAnswer, expectedAnswer, isPlayable, lessonPassed, normalizeAnswer, type PlayableExercise } from "./checkAnswer";
import { exercisesForLesson } from "./lessonExercises";

const byId = (id: string) => {
  const exercise = validatedExercises.find((item) => item.id === id);
  if (!exercise || !isPlayable(exercise)) throw new Error(id);
  return exercise as PlayableExercise;
};

describe("normalizeAnswer", () => {
  it("ignore majuscules, accents, espaces et ponctuation finale", () => {
    expect(normalizeAnswer("  Enchanté !  ")).toBe("enchante");
    expect(normalizeAnswer("Ravi   de vous\u00a0rencontrer.")).toBe("ravi de vous rencontrer");
  });

  it("garde le coréen intact", () => {
    expect(normalizeAnswer("반가워요.")).toBe("반가워요");
  });
});

describe("checkAnswer", () => {
  it("corrige un QCM par identifiant d'option", () => {
    expect(checkAnswer(byId("ex-vowels-1"), "o1")).toBe(true);
    expect(checkAnswer(byId("ex-vowels-1"), "o2")).toBe(false);
  });

  it("accepte une réponse courte avec espaces et majuscules", () => {
    expect(checkAnswer(byId("ex-syllables-1"), " GA ")).toBe(true);
    expect(checkAnswer(byId("ex-syllables-1"), "ka")).toBe(false);
  });

  it("accepte les variantes d'une traduction", () => {
    expect(checkAnswer(byId("ex-dialogue-1"), "Ravi de faire votre connaissance !")).toBe(true);
    expect(checkAnswer(byId("ex-dialogue-1"), "enchantée")).toBe(true);
    expect(checkAnswer(byId("ex-dialogue-1"), "au revoir")).toBe(false);
  });

  it("corrige un texte à trous", () => {
    expect(checkAnswer(byId("ex-name-1"), "이에요")).toBe(true);
    expect(checkAnswer(byId("ex-name-1"), "예요")).toBe(false);
    expect(checkAnswer(byId("ex-name-2"), "예요")).toBe(true);
  });

  it("refuse une réponse vide", () => {
    expect(checkAnswer(byId("ex-greetings-3"), "   ")).toBe(false);
  });

  it("donne la réponse attendue", () => {
    expect(expectedAnswer(byId("ex-greetings-1"))).toBe("안녕하세요.");
    expect(expectedAnswer(byId("ex-name-1"))).toBe("이에요");
    expect(expectedAnswer(byId("ex-syllables-1"))).toBe("ga");
  });
});

describe("exercisesForLesson", () => {
  it("donne au moins trois exercices jouables à chaque leçon", () => {
    for (const id of ["l1-vowels", "l1-syllables", "l1-greetings", "l1-name", "l1-intro-dialogue"]) {
      expect(exercisesForLesson(id).length).toBeGreaterThanOrEqual(3);
    }
    expect(exercisesForLesson("inconnue")).toEqual([]);
  });
});

describe("lessonPassed", () => {
  it("valide à 80 %", () => {
    expect(lessonPassed(4, 5)).toBe(true);
    expect(lessonPassed(3, 4)).toBe(false);
    expect(lessonPassed(0, 0)).toBe(true);
  });
});
