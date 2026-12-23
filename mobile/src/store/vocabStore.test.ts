import { beforeEach, describe, expect, it } from "vitest";
import { dayKey } from "@/features/progress/activity";
import { useVocabStore } from "./vocabStore";

describe("vocabStore.recordAnswer", () => {
  beforeEach(() => {
    useVocabStore.setState({ words: [] });
    useVocabStore.getState().addWords([{ korean: "학생", romanization: "", french: "étudiant" }]);
  });

  it("programme la prochaine révision après une réponse", () => {
    const id = useVocabStore.getState().words[0].id;
    useVocabStore.getState().recordAnswer(id, false);
    expect(useVocabStore.getState().words[0]).toMatchObject({ box: 0, dueAt: dayKey(new Date()), failCount: 1 });
    useVocabStore.getState().recordAnswer(id, true);
    expect(useVocabStore.getState().words[0]).toMatchObject({ box: 1, successCount: 1 });
    expect(useVocabStore.getState().words[0].dueAt! > dayKey(new Date())).toBe(true);
  });
});
