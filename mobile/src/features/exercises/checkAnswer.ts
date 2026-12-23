import type { Exercise } from "@/content/schema/exercise";

/** Exercices jouables dans une leçon. */
export type PlayableExercise = Extract<Exercise, { type: "multiple-choice" | "fill-blank" | "short-answer" | "translation" }>;

export function isPlayable(exercise: Exercise): exercise is PlayableExercise {
  return ["multiple-choice", "fill-blank", "short-answer", "translation"].includes(exercise.type);
}

/**
 * Normalisation tolérante : majuscules, accents, espaces en trop,
 * apostrophes typographiques et ponctuation finale ne comptent pas.
 * Le coréen n'a ni majuscules ni accents, il passe tel quel (forme NFC).
 */
export function normalizeAnswer(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFC")
    .replace(/[\s.!?。,;:…]+$/u, "")
    .replace(/\s+/g, " ")
    .trim();
}

function matches(answer: string, accepted: readonly string[]): boolean {
  const given = normalizeAnswer(answer);
  return given.length > 0 && accepted.some((candidate) => normalizeAnswer(candidate) === given);
}

/** Bonne réponse attendue, à afficher après une erreur. */
export function expectedAnswer(exercise: PlayableExercise): string {
  switch (exercise.type) {
    case "multiple-choice":
      return exercise.payload.options.find((option) => option.id === exercise.payload.correctOptionId)?.text ?? "";
    case "fill-blank":
      return exercise.payload.gaps.map((gap) => gap.acceptedAnswers[0]).join(" · ");
    default:
      return exercise.payload.acceptedAnswers[0];
  }
}

/**
 * Corrige une réponse. Pour un QCM, `answer` est l'identifiant de l'option ;
 * pour un texte à trous, c'est le texte du trou (un seul trou par exercice pour l'instant,
 * plusieurs trous séparés par « | »).
 */
export function checkAnswer(exercise: PlayableExercise, answer: string): boolean {
  switch (exercise.type) {
    case "multiple-choice":
      return answer === exercise.payload.correctOptionId;
    case "fill-blank": {
      const parts = answer.split("|");
      return exercise.payload.gaps.every((gap, index) => matches(parts[index] ?? "", gap.acceptedAnswers));
    }
    case "short-answer":
    case "translation":
      return matches(answer, exercise.payload.acceptedAnswers);
  }
}

/** Seuil de réussite d'une leçon. */
export const LESSON_PASS_RATE = 0.8;

export function lessonPassed(score: number, total: number): boolean {
  return total === 0 || score / total >= LESSON_PASS_RATE;
}
