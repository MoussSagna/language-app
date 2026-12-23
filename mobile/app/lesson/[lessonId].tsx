import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { examples, grammarRules, lessons, unit1, vocabulary } from "@/content/curriculum/level1";
import { useProgramStore } from "@/store/programStore";

export default function LessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lesson = lessons.find((item) => item.id === lessonId);
  const completeLesson = useProgramStore((state) => state.completeLesson);
  const setActiveLesson = useProgramStore((state) => state.setActiveLesson);
  if (!lesson) return <Screen><ScreenHeader title="Leçon introuvable" /><AppText className="px-5 text-muted">Cette leçon n’existe pas dans le programme publié.</AppText></Screen>;

  const lessonExamples = examples.filter((example) => lesson.sections.some((section) => section.exampleIds?.includes(example.id)));
  const lessonWords = vocabulary.filter((word) => lesson.vocabularyIds.includes(word.id));
  const lessonGrammar = grammarRules.filter((rule) => lesson.grammarRuleIds.includes(rule.id));
  const isFinalLesson = lesson.id === unit1.lessonIds.at(-1);
  const finish = () => {
    completeLesson(lesson.id);
    if (isFinalLesson) router.push("/unit-checkpoint");
    else router.replace("/(tabs)/programme");
  };

  return (
    <Screen>
      <ScreenHeader title={lesson.title} />
      <ScrollView contentContainerClassName="gap-5 px-5 pb-6 pt-2">
        <View className="rounded-2xl bg-primary-soft p-4">
          <AppText variant="caption" weight="semibold" className="text-primary">TOPIK I · Unité 1 · Leçon {lesson.order}</AppText>
          {lesson.objectives.map((objective) => <AppText key={objective} weight="medium" className="mt-2">Objectif : {objective}</AppText>)}
        </View>
        {lesson.sections.map((section) => (
          <View key={section.id} className="gap-2">
            <AppText variant="title" weight="semibold">{section.heading}</AppText>
            <AppText className="leading-6 text-muted">{section.bodyFr}</AppText>
            {section.exampleIds?.map((id) => examples.find((example) => example.id === id)).filter((example) => example !== undefined).map((example) => (
              <View key={example.id} className="rounded-2xl bg-surface p-4">
                <AppText variant="title" korean weight="semibold">{example.korean}</AppText>
                <AppText className="mt-1">{example.translationFr}</AppText>
                <AppText variant="caption" className="mt-1 text-muted">{example.contextFr}</AppText>
              </View>
            ))}
          </View>
        ))}
        {lessonWords.length > 0 && <View className="gap-2"><AppText variant="title" weight="semibold">Mots de la leçon</AppText>{lessonWords.map((word) => <AppText key={word.id} korean>{word.lemma} · {word.translations.map((translation) => translation.text).join(", ")}</AppText>)}</View>}
        {lessonGrammar.map((rule) => <View key={rule.id} className="gap-2 rounded-2xl border border-line p-4"><AppText variant="title" weight="semibold">Grammaire · {rule.title}</AppText><AppText>{rule.explanationFr}</AppText>{rule.formation.map((form) => <AppText key={form} variant="caption" className="text-muted">• {form}</AppText>)}</View>)}
        <Button label="Commencer la conversation" icon="chatbubble-ellipses" onPress={() => { setActiveLesson(lesson.id); router.push("/chat"); }} />
        <Button label={isFinalLesson ? "Terminer et passer au bilan" : "Terminer la leçon"} variant="light" onPress={finish} />
      </ScrollView>
    </Screen>
  );
}
