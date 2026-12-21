import { describe, expect, it } from "vitest";
import { buildSystemPrompt } from "./prompt.js";

describe("buildSystemPrompt", () => {
  it("utilise un niveau par défaut et la conversation libre", () => {
    const prompt = buildSystemPrompt({});
    expect(prompt).toContain("TOPIK 1");
    expect(prompt).toContain("conversation libre");
  });

  it("inclut le profil de l'apprenant", () => {
    const prompt = buildSystemPrompt({
      learner: { level: "TOPIK 2", frequentMistakes: ["oublie la particule 을/를"], knownWords: ["운동", "오늘"] },
    });
    expect(prompt).toContain("TOPIK 2");
    expect(prompt).toContain("oublie la particule 을/를");
    expect(prompt).toContain("운동, 오늘");
  });

  it("inclut la leçon en cours", () => {
    const prompt = buildSystemPrompt({
      lesson: { title: "Au café", theme: "Commander", topikLevel: 1, words: ["커피"], grammar: ["N 주세요"] },
    });
    expect(prompt).toContain("« Au café »");
    expect(prompt).toContain("- 커피");
    expect(prompt).toContain("- N 주세요");
  });
});
