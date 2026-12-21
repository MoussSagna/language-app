import { create } from "zustand";
import { mockVocab } from "@/content/mock/vocab";
import type { VocabWord } from "@/types";

type VocabState = {
  words: VocabWord[];
  /** Met à jour les compteurs d'un mot après une réponse d'interro. */
  recordAnswer: (wordId: string, correct: boolean) => void;
};

export const useVocabStore = create<VocabState>((set) => ({
  words: mockVocab,
  recordAnswer: (wordId, correct) =>
    set((state) => ({
      words: state.words.map((w) =>
        w.id !== wordId
          ? w
          : correct
            ? { ...w, successCount: w.successCount + 1 }
            : { ...w, failCount: w.failCount + 1 },
      ),
    })),
}));
