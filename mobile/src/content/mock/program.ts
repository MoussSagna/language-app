import type { Unit } from "@/types";

/** Programme fictif du sprint 1. Le vrai contenu TOPIK I arrive au sprint 3. */
export const mockProgram: Unit[] = [
  {
    id: "u1",
    topikLevel: 1,
    title: "Premiers pas",
    goal: "Se présenter et saluer",
    lessons: [
      { id: "l1", title: "Bonjour !", theme: "Saluer, dire son nom", status: "done" },
      { id: "l2", title: "D'où viens-tu ?", theme: "Pays, nationalité", status: "done" },
      {
        id: "l3",
        title: "Comment ça va ?",
        theme: "Humeur, activités du jour",
        status: "current",
        words: ["기분", "오늘", "운동", "지내다", "하다"],
        grammar: ["Présent poli -아요/어요", "Passé poli -았어요/었어요"],
      },
      { id: "l4", title: "Ma famille", theme: "Membres de la famille", status: "locked" },
      { id: "l5", title: "Bilan de l'unité", theme: "Révision et interro", status: "locked" },
    ],
  },
  {
    id: "u2",
    topikLevel: 1,
    title: "La vie de tous les jours",
    goal: "Parler de sa journée",
    lessons: [
      { id: "l6", title: "Au café", theme: "Commander, les nombres", status: "locked" },
      { id: "l7", title: "Ma journée", theme: "Heures, verbes du quotidien", status: "locked" },
      { id: "l8", title: "Le week-end", theme: "Loisirs, passé en -었어요", status: "locked" },
    ],
  },
];
