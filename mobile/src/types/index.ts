/** Mot à ajouter au vocabulaire (par exemple les mots d'une leçon terminée). */
export type NewWord = { korean: string; romanization: string; french: string };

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
  /** Boîte de révision espacée (0 = à revoir tout de suite). Absente tant que le mot n'a jamais été interrogé. */
  box?: number;
  /** Jour de la prochaine révision, au format AAAA-MM-JJ. */
  dueAt?: string;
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

/** Une activité d'apprentissage, enregistrée pour le suivi. */
export type ActivityKind = "lesson" | "quiz" | "checkpoint" | "review";

export type ActivityEvent = {
  id: string;
  kind: ActivityKind;
  /** Date et heure ISO de l'activité. */
  at: string;
  /** Ce qui a été fait, par exemple le titre de la leçon. */
  label: string;
  /** Bonnes réponses, pour une interro ou un bilan. */
  score?: number;
  total?: number;
};
