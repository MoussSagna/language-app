import { create } from "zustand";
import { persist } from "zustand/middleware";
import { lessons, unit1, unit2 } from "@/content/curriculum/level1";
import { wordsForLesson } from "@/features/program/lessonWords";
import { useActivityStore } from "./activityStore";
import { persistStorage } from "./storage";
import { useVocabStore } from "./vocabStore";

type ProgramState = {
  completedLessonIds: string[];
  completedUnitIds: string[];
  unlockedUnitIds: string[];
  /** Termine une leçon : ses mots rejoignent le vocabulaire et l'activité est enregistrée. */
  completeLesson: (lessonId: string, result?: { score: number; total: number }) => void;
  completeUnit: (unitId: string) => void;
};

export const useProgramStore = create<ProgramState>()(
  persist(
    (set, get) => ({
      completedLessonIds: [],
      completedUnitIds: [],
      unlockedUnitIds: [unit1.id],
      completeLesson: (lessonId, result) => {
        if (get().completedLessonIds.includes(lessonId)) return;
        set((state) => ({ completedLessonIds: [...state.completedLessonIds, lessonId] }));
        useVocabStore.getState().addWords(wordsForLesson(lessonId));
        const title = lessons.find((l) => l.id === lessonId)?.title ?? lessonId;
        useActivityStore.getState().record({ kind: "lesson", label: title, ...result });
      },
      completeUnit: (unitId) =>
        set((state) => ({
          ...(unitId === unit1.id && !unit1.requiredLessonIds.every((id) => state.completedLessonIds.includes(id))
            ? {}
            : {
                completedUnitIds: state.completedUnitIds.includes(unitId)
                  ? state.completedUnitIds
                  : [...state.completedUnitIds, unitId],
                unlockedUnitIds:
                  unitId === unit1.id && !state.unlockedUnitIds.includes(unit2.id)
                    ? [...state.unlockedUnitIds, unit2.id]
                    : state.unlockedUnitIds,
              }),
        })),
    }),
    { name: "chingu-program", storage: persistStorage },
  ),
);
