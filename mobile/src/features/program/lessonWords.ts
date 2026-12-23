import { lessons, vocabulary } from "@/content/curriculum/level1";
import type { NewWord } from "@/types";

/** Mots d'une leçon du programme, au format du vocabulaire de l'apprenant. */
export function wordsForLesson(lessonId: string): NewWord[] {
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return [];
  return vocabulary
    .filter((word) => lesson.vocabularyIds.includes(word.id))
    .map((word) => ({
      korean: word.lemma,
      romanization: "",
      french: word.translations.map((t) => t.text).join(", "),
    }));
}
