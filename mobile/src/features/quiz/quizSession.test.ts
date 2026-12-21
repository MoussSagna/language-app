import { describe, expect, it } from "vitest";
import type { QuizQuestion } from "@/types";
import { answer, isFinished, next, startQuiz } from "./quizSession";

const q = (answer: string): QuizQuestion => ({
  word: { id: answer, korean: answer, romanization: answer, french: answer, successCount: 0, failCount: 0 },
  answer,
  options: [answer, "autre"],
});

describe("quizSession", () => {
  it("compte les bonnes réponses et avance", () => {
    let s = startQuiz([q("a"), q("b")]);
    s = answer(s, "a");
    expect(s.score).toBe(1);
    s = next(s);
    s = answer(s, "autre");
    expect(s.score).toBe(1);
    s = next(s);
    expect(isFinished(s)).toBe(true);
  });

  it("ignore une deuxième réponse à la même question", () => {
    let s = startQuiz([q("a")]);
    s = answer(s, "autre");
    s = answer(s, "a");
    expect(s.selected).toBe("autre");
    expect(s.score).toBe(0);
  });
});
