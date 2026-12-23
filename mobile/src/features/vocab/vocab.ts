import { dayKey } from "@/features/progress/activity";
import type { VocabWord } from "@/types";

/** Intervalle en jours avant la prochaine révision, selon la boîte du mot. */
export const REVIEW_INTERVALS = [0, 1, 3, 7, 14, 30] as const;
export const MAX_BOX = REVIEW_INTERVALS.length - 1;
/** Boîte à partir de laquelle un mot est considéré comme appris. */
export const LEARNED_BOX = 3;

function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

/**
 * Un mot est « à revoir » quand sa date de révision est arrivée.
 * Pour un mot sans date (ancienne sauvegarde), on garde l'ancienne règle :
 * raté au moins autant de fois que réussi.
 */
export function needsReview(word: VocabWord, today: Date = new Date()): boolean {
  if (word.dueAt) return word.dueAt <= dayKey(today);
  return word.failCount > 0 && word.failCount >= word.successCount;
}

/** Un mot est appris quand il atteint la boîte 3 (ou, sans boîte, 2 réussites d'avance). */
export function isLearned(word: VocabWord): boolean {
  if (word.box !== undefined) return word.box >= LEARNED_BOX;
  return word.successCount - word.failCount >= 2;
}

/** Mots à revoir : les plus en retard d'abord, puis les plus ratés. */
export function wordsToReview(words: VocabWord[], today: Date = new Date()): VocabWord[] {
  return words
    .filter((w) => needsReview(w, today))
    .sort((a, b) => (a.dueAt ?? "").localeCompare(b.dueAt ?? "") || b.failCount - a.failCount);
}

/**
 * Révision espacée (boîtes de Leitner) : une bonne réponse fait monter le mot d'une boîte
 * et repousse sa révision (1, 3, 7, 14 puis 30 jours) ; une erreur le renvoie en boîte 0, à revoir aujourd'hui.
 */
export function scheduleReview(word: VocabWord, correct: boolean, today: Date = new Date()): VocabWord {
  const box = correct ? Math.min((word.box ?? 0) + 1, MAX_BOX) : 0;
  return {
    ...word,
    successCount: word.successCount + (correct ? 1 : 0),
    failCount: word.failCount + (correct ? 0 : 1),
    box,
    dueAt: dayKey(addDays(today, REVIEW_INTERVALS[box])),
  };
}
