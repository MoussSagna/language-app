import { create } from "zustand";
import { mockVocab } from "@/content/mock/vocab";
import { mergeNewWords } from "@/features/vocab/addWords";
import type { NewWord, VocabWord } from "@/types";
import { createId } from "@/utils/id";

type VocabState = {
  words: VocabWord[];
  /** Ajoute les mots nouveaux d'une réplique de Claude (en mémoire jusqu'au sprint 6). */
  addWords: (newWords: NewWord[]) => void;
  /** Met à jour les compteurs d'un mot après une réponse d'interro. */
  recordAnswer: (wordId: string, correct: boolean) => void;
};

export const useVocabStore = create<VocabState>((set) => ({
  words: mockVocab,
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
}));
