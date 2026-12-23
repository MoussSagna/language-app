import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import { ExampleCard } from "@/components/lesson/ExampleCard";
import { GrammarCard } from "@/components/lesson/GrammarCard";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { WordCard } from "@/components/vocab/WordCard";
import { examples, grammarRules, lessons, unit1 } from "@/content/curriculum/level1";
import { exercisesForLesson } from "@/features/exercises/lessonExercises";
import { wordsForLesson } from "@/features/program/lessonWords";
import { useProgramStore } from "@/store/programStore";
import { colors } from "@/theme/colors";

function SectionTitle({ children }: { children: string }) {
  return (
    <AppText variant="title" weight="semibold">
      {children}
    </AppText>
  );
}

export default function LessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lesson = lessons.find((item) => item.id === lessonId);
  const completeLesson = useProgramStore((state) => state.completeLesson);
  const done = useProgramStore((state) => (lesson ? state.completedLessonIds.includes(lesson.id) : false));
  if (!lesson) {
    return (
      <Screen>
        <ScreenHeader title="Leçon introuvable" />
        <AppText className="px-5 text-muted">Cette leçon n’existe pas dans le programme publié.</AppText>
      </Screen>
    );
  }

  const lessonWords = wordsForLesson(lesson.id);
  const lessonGrammar = grammarRules.filter((rule) => lesson.grammarRuleIds.includes(rule.id));
  const isFinalLesson = lesson.id === unit1.lessonIds.at(-1);
  const exerciseCount = exercisesForLesson(lesson.id).length;
  const finish = () => {
    completeLesson(lesson.id);
    if (isFinalLesson) router.push("/unit-checkpoint");
    else router.replace("/(tabs)/programme");
  };

  return (
    <Screen>
      <ScreenHeader title={`Leçon ${lesson.order}`} />
      <ScrollView contentContainerClassName="gap-6 px-5 pb-6 pt-1">
        <View className="gap-3">
          <Chip tone="soft" label={`TOPIK I · Unité 1 · ${lesson.estimatedMinutes} min`} />
          <AppText variant="hero" weight="bold" className="text-center text-[28px] leading-9">
            {lesson.title}
          </AppText>
          <View className="gap-2 rounded-2xl bg-primary-soft p-4">
            <AppText variant="caption" weight="semibold" className="text-primary">
              Objectifs
            </AppText>
            {lesson.objectives.map((objective) => (
              <View key={objective} className="flex-row items-start gap-2.5">
                <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
                <AppText weight="medium" className="flex-1">
                  {objective}
                </AppText>
              </View>
            ))}
          </View>
        </View>

        {lesson.sections.map((section) => (
          <View key={section.id} className="gap-3">
            <SectionTitle>{section.heading}</SectionTitle>
            <AppText className="text-muted">{section.bodyFr}</AppText>
            {section.exampleIds
              ?.map((id) => examples.find((example) => example.id === id))
              .filter((example) => example !== undefined)
              .map((example) => <ExampleCard key={example.id} example={example} />)}
          </View>
        ))}

        {lessonWords.length > 0 && (
          <View className="gap-3">
            <SectionTitle>Mots de la leçon</SectionTitle>
            {lessonWords.map((word) => (
              <WordCard key={word.korean} word={word} />
            ))}
          </View>
        )}

        {lessonGrammar.map((rule) => (
          <GrammarCard key={rule.id} rule={rule} />
        ))}
      </ScrollView>
      <View className="border-t border-line bg-white px-5 pb-2 pt-3">
        {done ? (
          <Button label="Revenir au programme" icon="arrow-forward" onPress={() => router.replace("/(tabs)/programme")} />
        ) : exerciseCount > 0 ? (
          <Button
            label={`Passer aux exercices (${exerciseCount})`}
            icon="arrow-forward"
            onPress={() => router.push({ pathname: "/lesson-practice/[lessonId]", params: { lessonId: lesson.id } })}
          />
        ) : (
          <Button label={isFinalLesson ? "Terminer et passer au bilan" : "Terminer la leçon"} icon="checkmark" onPress={finish} />
        )}
      </View>
    </Screen>
  );
}
