import type { QuizQuestion, VocabWord } from "@/types";
import { shuffle, type RandomFn } from "@/utils/random";
import { needsReview } from "@/features/vocab/vocab";

export const OPTIONS_PER_QUESTION = 4;
/** En dessous, les questions n'auraient pas assez de choix. */
export const MIN_QUIZ_WORDS = OPTIONS_PER_QUESTION;

/**
 * Construit une interro : les mots à revoir passent en premier, puis les autres au hasard.
 * Chaque question propose la bonne traduction et des traductions d'autres mots.
 */
export function buildQuiz(
  words: VocabWord[],
  count = 5,
  random: RandomFn = Math.random,
): QuizQuestion[] {
  const toReview = shuffle(words.filter((w) => needsReview(w)), random);
  const others = shuffle(words.filter((w) => !needsReview(w)), random);
  const picked = [...toReview, ...others].slice(0, count);

  return picked.map((word) => {
    const distractors = shuffle(
      [...new Set(words.filter((w) => w.id !== word.id).map((w) => w.french))].filter(
        (french) => french !== word.french,
      ),
      random,
    ).slice(0, OPTIONS_PER_QUESTION - 1);
    return {
      word,
      answer: word.french,
      options: shuffle([word.french, ...distractors], random),
    };
  });
}
