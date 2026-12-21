import type { VocabWord } from "@/types";

/** Vocabulaire fictif du sprint 1, remplacé par expo-sqlite au sprint 6. */
export const mockVocab: VocabWord[] = [
  { id: "w1", korean: "운동", romanization: "undong", french: "sport, exercice", successCount: 3, failCount: 0 },
  { id: "w2", korean: "기분", romanization: "gibun", french: "humeur, état d'esprit", successCount: 2, failCount: 1 },
  { id: "w3", korean: "지내다", romanization: "jinaeda", french: "se porter, aller (comment ça va)", successCount: 2, failCount: 0 },
  { id: "w4", korean: "오늘", romanization: "oneul", french: "aujourd'hui", successCount: 4, failCount: 0 },
  { id: "w5", korean: "하다", romanization: "hada", french: "faire", successCount: 5, failCount: 0 },
  { id: "w6", korean: "휴식", romanization: "hyusik", french: "repos", successCount: 0, failCount: 2 },
  { id: "w7", korean: "여행", romanization: "yeohaeng", french: "voyage", successCount: 1, failCount: 2 },
  { id: "w8", korean: "일", romanization: "il", french: "travail", successCount: 0, failCount: 1 },
  { id: "w9", korean: "커피", romanization: "keopi", french: "café", successCount: 3, failCount: 0 },
  { id: "w10", korean: "친구", romanization: "chingu", french: "ami", successCount: 2, failCount: 0 },
];
