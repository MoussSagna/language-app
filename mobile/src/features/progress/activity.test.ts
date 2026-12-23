import { describe, expect, it } from "vitest";
import type { ActivityEvent } from "@/types";
import { currentStreak, dailyGoal, dayKey, lastSevenDays, quizSuccessRate, recentActivity } from "./activity";

const today = new Date(2026, 11, 23, 19, 0);
const daysAgo = (n: number, hour = 12) => new Date(2026, 11, 23 - n, hour).toISOString();
const ev = (at: string, extra: Partial<ActivityEvent> = {}): ActivityEvent => ({
  id: at,
  kind: "lesson",
  at,
  label: "Leçon",
  ...extra,
});

describe("activity", () => {
  it("formate le jour local", () => {
    expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  });

  it("compte la série de jours consécutifs jusqu'à aujourd'hui", () => {
    expect(currentStreak([ev(daysAgo(0)), ev(daysAgo(1)), ev(daysAgo(2)), ev(daysAgo(4))], today)).toBe(3);
  });

  it("garde la série si la dernière activité date d'hier", () => {
    expect(currentStreak([ev(daysAgo(1)), ev(daysAgo(2))], today)).toBe(2);
  });

  it("remet la série à zéro après un jour sans activité", () => {
    expect(currentStreak([ev(daysAgo(2)), ev(daysAgo(3))], today)).toBe(0);
    expect(currentStreak([], today)).toBe(0);
  });

  it("résume les 7 derniers jours", () => {
    const week = lastSevenDays([ev(daysAgo(0)), ev(daysAgo(0, 8)), ev(daysAgo(6)), ev(daysAgo(7))], today);
    expect(week).toHaveLength(7);
    expect(week[6]).toEqual({ day: "2026-12-23", count: 2 });
    expect(week[0]).toEqual({ day: "2026-12-17", count: 1 });
    expect(week.reduce((sum, d) => sum + d.count, 0)).toBe(3);
  });

  it("calcule le taux de réussite des interros et bilans", () => {
    expect(quizSuccessRate([ev(daysAgo(0))])).toBeNull();
    const events = [
      ev(daysAgo(0), { kind: "quiz", score: 4, total: 5 }),
      ev(daysAgo(1), { kind: "checkpoint", score: 2, total: 5 }),
      ev(daysAgo(1, 9)),
    ];
    expect(quizSuccessRate(events)).toBeCloseTo(0.6);
  });

  it("liste les activités récentes en premier", () => {
    const events = [ev(daysAgo(3)), ev(daysAgo(0)), ev(daysAgo(1))];
    expect(recentActivity(events, 2).map((e) => e.at)).toEqual([daysAgo(0), daysAgo(1)]);
  });
});

describe("dailyGoal", () => {
  it("est atteint dès qu'une activité a lieu aujourd'hui", () => {
    expect(dailyGoal([ev(daysAgo(1))], today)).toEqual({ done: false, count: 0 });
    expect(dailyGoal([ev(daysAgo(1)), ev(daysAgo(0, 9)), ev(daysAgo(0, 10), { kind: "review" })], today)).toEqual({ done: true, count: 2 });
  });

  it("compte les interrogations dans la réussite", () => {
    expect(quizSuccessRate([ev(daysAgo(0), { kind: "review", score: 3, total: 4 })])).toBe(0.75);
  });
});
