import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mergeNewWords } from "@/features/vocab/addWords";
import type { NewWord, VocabWord } from "@/types";
import { createId } from "@/utils/id";
import { persistStorage } from "./storage";

type VocabState = {
  words: VocabWord[];
  /** Ajoute des mots (ceux d'une leçon terminée), sans doublon. */
  addWords: (newWords: NewWord[]) => void;
  /** Met à jour les compteurs d'un mot après une réponse d'interro. */
  recordAnswer: (wordId: string, correct: boolean) => void;
};

export const useVocabStore = create<VocabState>()(
  persist(
    (set) => ({
      words: [],
      addWords: (newWords) => set((state) => ({ words: mergeNewWords(state.words, newWords, () => createId("w")) })),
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
    }),
    { name: "chingu-vocab", storage: persistStorage },
  ),
);
