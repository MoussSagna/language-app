import type { ActivityEvent } from "@/types";

/** Jour local au format AAAA-MM-JJ. */
export function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function activeDays(events: ActivityEvent[]): Set<string> {
  return new Set(events.map((e) => dayKey(new Date(e.at))));
}

/**
 * Série en cours : nombre de jours consécutifs avec au moins une activité.
 * Elle compte encore si la dernière activité date d'hier (la journée n'est pas finie).
 */
export function currentStreak(events: ActivityEvent[], today: Date = new Date()): number {
  const days = activeDays(events);
  let cursor = days.has(dayKey(today)) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** Les 7 derniers jours (du plus ancien à aujourd'hui) avec le nombre d'activités de chacun. */
export function lastSevenDays(events: ActivityEvent[], today: Date = new Date()): { day: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const e of events) {
    const key = dayKey(new Date(e.at));
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Array.from({ length: 7 }, (_, i) => {
    const day = dayKey(addDays(today, i - 6));
    return { day, count: counts.get(day) ?? 0 };
  });
}

/** Taux de bonnes réponses sur les interros, interrogations et bilans, entre 0 et 1, ou null s'il n'y en a pas. */
export function quizSuccessRate(events: ActivityEvent[]): number | null {
  let score = 0;
  let total = 0;
  for (const e of events) {
    if ((e.kind === "quiz" || e.kind === "checkpoint" || e.kind === "review") && e.total) {
      score += e.score ?? 0;
      total += e.total;
    }
  }
  return total === 0 ? null : score / total;
}

/** Activités les plus récentes d'abord. */
export function recentActivity(events: ActivityEvent[], limit = 10): ActivityEvent[] {
  return [...events].sort((a, b) => b.at.localeCompare(a.at)).slice(0, limit);
}

/** Objectif du jour : au moins une leçon, une interro ou une interrogation terminée aujourd'hui. */
export function dailyGoal(events: ActivityEvent[], today: Date = new Date()): { done: boolean; count: number } {
  const key = dayKey(today);
  const count = events.filter((e) => dayKey(new Date(e.at)) === key).length;
  return { done: count > 0, count };
}
