import type { Lesson, Unit } from "@/types";

/** Leçon en cours dans le programme, ou null si tout est terminé. */
export function currentLesson(units: Unit[]): { unit: Unit; lesson: Lesson } | null {
  for (const unit of units) {
    const lesson = unit.lessons.find((l) => l.status === "current");
    if (lesson) return { unit, lesson };
  }
  return null;
}

/** Part des leçons terminées dans une unité, entre 0 et 1. */
export function unitProgress(unit: Unit): number {
  if (unit.lessons.length === 0) return 0;
  return unit.lessons.filter((l) => l.status === "done").length / unit.lessons.length;
}
