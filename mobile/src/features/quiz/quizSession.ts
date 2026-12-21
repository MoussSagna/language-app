import type { QuizQuestion } from "@/types";

/** État d'une interro en cours, sans dépendance à React pour rester testable. */
export type QuizState = {
  questions: QuizQuestion[];
  index: number;
  selected: string | null;
  score: number;
};

export function startQuiz(questions: QuizQuestion[]): QuizState {
  return { questions, index: 0, selected: null, score: 0 };
}

/** Enregistre la réponse choisie (une seule fois par question). */
export function answer(state: QuizState, option: string): QuizState {
  if (state.selected !== null) return state;
  const correct = option === state.questions[state.index].answer;
  return { ...state, selected: option, score: state.score + (correct ? 1 : 0) };
}

export function isFinished(state: QuizState): boolean {
  return state.index >= state.questions.length;
}

export function next(state: QuizState): QuizState {
  return { ...state, index: state.index + 1, selected: null };
}
