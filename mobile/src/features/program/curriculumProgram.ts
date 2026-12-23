import { examples, grammarRules, lessons, unit1, unit2, vocabulary } from "@/content/curriculum/level1";
import type { Lesson, Unit } from "@/types";

/** Projette les contrats pédagogiques publiés dans le modèle encore utilisé par les cartes UI. */
export function programUnits(completedLessonIds: readonly string[], unlockedUnitIds: readonly string[]): Unit[] {
  const completed = new Set(completedLessonIds);
  const unlocked = new Set(unlockedUnitIds);
  return [unit1, unit2].map((unit) => {
    const unitLessons = unit.id === unit1.id ? lessons : [];
    let foundCurrent = false;
    const mappedLessons: Lesson[] = unitLessons.map((lesson) => {
      let status: Lesson["status"];
      if (completed.has(lesson.id)) status = "done";
      else if (!foundCurrent && unlocked.has(unit.id)) { status = "current"; foundCurrent = true; }
      else status = "locked";
      const lessonWords = vocabulary.filter((word) => lesson.vocabularyIds.includes(word.id)).map((word) => word.lemma);
      const lessonGrammar = grammarRules.filter((rule) => lesson.grammarRuleIds.includes(rule.id)).flatMap((rule) => rule.formation);
      const lessonExamples = examples.filter((example) => lesson.sections.some((section) => section.exampleIds?.includes(example.id)));
      return {
        id: lesson.id, title: lesson.title, theme: lesson.objectives[0] ?? lessonExamples[0]?.contextFr ?? "",
        status, words: lessonWords, grammar: lessonGrammar,
      };
    });
    return {
      id: unit.id, topikLevel: 1, title: unit.title, goal: unit.objectives.join(" · "), lessons: mappedLessons, locked: !unlocked.has(unit.id),
    };
  });
}
