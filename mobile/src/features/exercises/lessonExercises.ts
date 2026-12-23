import { lessons, validatedExercises } from "@/content/curriculum/level1";
import { isPlayable, type PlayableExercise } from "./checkAnswer";

/** Exercices jouables d'une leçon, dans l'ordre du programme. */
export function exercisesForLesson(lessonId: string): PlayableExercise[] {
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson) return [];
  return lesson.exerciseIds
    .map((id) => validatedExercises.find((exercise) => exercise.id === id))
    .filter((exercise) => exercise !== undefined)
    .filter(isPlayable);
}
