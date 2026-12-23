import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ActivityEvent } from "@/types";
import { createId } from "@/utils/id";
import { persistStorage } from "./storage";

type ActivityState = {
  events: ActivityEvent[];
  record: (event: Omit<ActivityEvent, "id" | "at">) => void;
};

export const useActivityStore = create<ActivityState>()(
  persist(
    (set) => ({
      events: [],
      record: (event) =>
        set((state) => ({ events: [...state.events, { ...event, id: createId("a"), at: new Date().toISOString() }] })),
    }),
    { name: "chingu-activity", storage: persistStorage },
  ),
);
