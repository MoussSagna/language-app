import { create } from "zustand";
import { unit1, unit2 } from "@/content/curriculum/level1";

type ProgramState = {
  completedLessonIds: string[];
  completedUnitIds: string[];
  unlockedUnitIds: string[];
  activeLessonId: string | null;
  setActiveLesson: (lessonId: string) => void;
  completeLesson: (lessonId: string) => void;
  completeUnit: (unitId: string) => void;
};

export const useProgramStore = create<ProgramState>((set) => ({
  completedLessonIds: [],
  completedUnitIds: [],
  unlockedUnitIds: [unit1.id],
  activeLessonId: null,
  setActiveLesson: (lessonId) => set({ activeLessonId: lessonId }),
  completeLesson: (lessonId) => set((state) => ({
    completedLessonIds: state.completedLessonIds.includes(lessonId) ? state.completedLessonIds : [...state.completedLessonIds, lessonId],
  })),
  completeUnit: (unitId) => set((state) => ({
    ...(unitId === unit1.id && !unit1.requiredLessonIds.every((id) => state.completedLessonIds.includes(id)) ? {} : {
      completedUnitIds: state.completedUnitIds.includes(unitId) ? state.completedUnitIds : [...state.completedUnitIds, unitId],
      unlockedUnitIds: unitId === unit1.id && !state.unlockedUnitIds.includes(unit2.id) ? [...state.unlockedUnitIds, unit2.id] : state.unlockedUnitIds,
    }),
  })),
}));
