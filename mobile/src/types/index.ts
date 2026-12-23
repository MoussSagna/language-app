/** Un message du fil de conversation. */
export type ChatMessage =
  | { id: string; role: "user"; text: string }
  | {
      id: string;
      role: "assistant";
      korean: string;
      romanization: string;
      translation: string;
      correction?: string | null;
      newWords?: NewWord[];
    };

/** Mot nouveau signalé par Claude dans une réplique. */
export type NewWord = { korean: string; romanization: string; french: string };

export type AssistantMessage = Extract<ChatMessage, { role: "assistant" }>;

/** Un mot du vocabulaire de l'apprenant. */
export type VocabWord = {
  id: string;
  korean: string;
  romanization: string;
  french: string;
  /** Nombre de bonnes réponses en interro. */
  successCount: number;
  /** Nombre de mauvaises réponses en interro. */
  failCount: number;
};

/** Question à choix multiples de l'interro. */
export type QuizQuestion = {
  word: VocabWord;
  options: string[];
  answer: string;
};

export type LessonStatus = "done" | "current" | "locked";

export type Lesson = {
  id: string;
  title: string;
  theme: string;
  status: LessonStatus;
  words?: string[];
  grammar?: string[];
};

export type Unit = {
  id: string;
  /** Niveau TOPIK visé (1 à 6). */
  topikLevel: number;
  title: string;
  goal: string;
  lessons: Lesson[];
  locked?: boolean;
};
