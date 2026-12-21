import type { VocabWord } from "@/types";

/** Un mot est « à revoir » s'il a été raté au moins autant de fois que réussi. */
export function needsReview(word: VocabWord): boolean {
  return word.failCount > 0 && word.failCount >= word.successCount;
}

/** Un mot est considéré comme appris après 2 bonnes réponses de plus que de ratés. */
export function isLearned(word: VocabWord): boolean {
  return word.successCount - word.failCount >= 2;
}

/** Mots à revoir, les plus ratés d'abord. */
export function wordsToReview(words: VocabWord[]): VocabWord[] {
  return words.filter(needsReview).sort((a, b) => b.failCount - a.failCount);
}
