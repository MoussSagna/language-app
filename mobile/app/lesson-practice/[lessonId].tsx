import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { AnswerInput } from "@/components/quiz/AnswerInput";
import { ExplanationBanner } from "@/components/quiz/ExplanationBanner";
import { QuizOption, type OptionState } from "@/components/quiz/QuizOption";
import { ResultSummary } from "@/components/quiz/ResultSummary";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { lessons, unit1 } from "@/content/curriculum/level1";
import { checkAnswer, expectedAnswer, LESSON_PASS_RATE, lessonPassed, type PlayableExercise } from "@/features/exercises/checkAnswer";
import { exercisesForLesson } from "@/features/exercises/lessonExercises";
import { useProgramStore } from "@/store/programStore";

const typeLabel: Record<PlayableExercise["type"], string> = {
  "multiple-choice": "Choix multiple",
  "fill-blank": "Texte à trous",
  "short-answer": "Réponse courte",
  translation: "Traduction",
};

/** Choix proposés pour l'exercice : options du QCM ou du texte à trous. */
function choicesOf(exercise: PlayableExercise): { id: string; text: string }[] | null {
  if (exercise.type === "multiple-choice") return exercise.payload.options;
  if (exercise.type === "fill-blank" && exercise.payload.options) return exercise.payload.options.map((text) => ({ id: text, text }));
  return null;
}

export default function LessonPracticeScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lesson = lessons.find((item) => item.id === lessonId);
  const exercises = exercisesForLesson(lessonId ?? "");
  const completeLesson = useProgramStore((state) => state.completeLesson);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);

  if (!lesson || exercises.length === 0) {
    return (
      <Screen>
        <ScreenHeader title="Exercices" />
        <AppText className="px-5 text-muted">Cette leçon n’a pas encore d’exercices.</AppText>
      </Screen>
    );
  }

  const total = exercises.length;
  const isFinalLesson = lesson.id === unit1.lessonIds.at(-1);

  if (finished) {
    const passed = lessonPassed(score, total);
    const restart = () => {
      setIndex(0);
      setScore(0);
      setAnswer("");
      setChecked(null);
      setFinished(false);
    };
    return (
      <Screen className="px-5">
        <ScreenHeader title={lesson.title} back={false} />
        <ResultSummary
          passed={passed}
          score={score}
          total={total}
          message={
            passed
              ? "Leçon validée : ses mots rejoignent ton vocabulaire."
              : `Il faut ${Math.round(LESSON_PASS_RATE * 100)} % de bonnes réponses pour valider la leçon. Relis-la puis recommence.`
          }
        />
        <View className="gap-2 pb-2">
          {passed ? (
            <Button
              label={isFinalLesson ? "Passer au bilan de l’unité" : "Revenir au programme"}
              icon="arrow-forward"
              onPress={() => (isFinalLesson ? router.replace("/unit-checkpoint") : router.replace("/(tabs)/programme"))}
            />
          ) : (
            <>
              <Button label="Recommencer les exercices" icon="refresh" onPress={restart} />
              <Button label="Relire la leçon" variant="light" onPress={() => router.back()} />
            </>
          )}
        </View>
      </Screen>
    );
  }

  const exercise = exercises[index];
  const choices = choicesOf(exercise);
  const answered = checked !== null;

  const verify = (value = answer) => {
    if (answered || value.trim() === "") return;
    const correct = checkAnswer(exercise, value);
    setAnswer(value);
    setChecked(correct);
    if (correct) setScore((current) => current + 1);
  };

  const goNext = () => {
    if (index + 1 === total) {
      setFinished(true);
      if (lessonPassed(score, total)) completeLesson(lesson.id, { score, total });
      return;
    }
    setIndex((current) => current + 1);
    setAnswer("");
    setChecked(null);
  };

  const optionState = (id: string): OptionState => {
    if (!answered) return "idle";
    const correctId = exercise.type === "multiple-choice" ? exercise.payload.correctOptionId : choices?.find((c) => checkAnswer(exercise, c.id))?.id;
    if (id === correctId) return "correct";
    if (id === answer) return "wrong";
    return "dimmed";
  };

  const sentence = exercise.type === "fill-blank" ? exercise.payload.template.replace(/\{\{[^}]+\}\}/g, answered || answer ? ` ${answer || "___"} ` : " ___ ") : null;

  return (
    <Screen>
      <ScreenHeader title={lesson.title} />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerClassName="px-5 pb-4" keyboardShouldPersistTaps="handled">
          <View className="mb-5 flex-row items-center gap-3">
            <ProgressBar value={(index + (answered ? 1 : 0)) / total} />
            <AppText variant="caption" weight="medium">
              {index + 1} / {total}
            </AppText>
          </View>

          <View className="mb-6 min-h-28 justify-center gap-2 rounded-2xl bg-surface px-5 py-5">
            <AppText variant="caption" weight="semibold" className="text-primary">
              {typeLabel[exercise.type]}
            </AppText>
            <AppText korean weight="semibold" className="text-xl leading-8">
              {exercise.prompt}
            </AppText>
            {sentence && (
              <AppText korean weight="bold" className="mt-1 text-2xl leading-9">
                {sentence}
              </AppText>
            )}
            {exercise.type === "translation" && (
              <AppText variant="caption" className="text-muted">
                {exercise.payload.context}
              </AppText>
            )}
          </View>

          {choices ? (
            <View className="gap-2.5">
              {choices.map((choice) => (
                <QuizOption key={choice.id} label={choice.text} state={optionState(choice.id)} onPress={() => verify(choice.id)} />
              ))}
            </View>
          ) : (
            <AnswerInput
              value={answer}
              onChangeText={setAnswer}
              onSubmit={() => verify()}
              placeholder={exercise.type === "translation" ? "Ta traduction en français" : "Ta réponse"}
              result={answered ? (checked ? "correct" : "wrong") : undefined}
            />
          )}

          {answered && (
            <View className="mt-5">
              <ExplanationBanner correct={checked} expected={expectedAnswer(exercise)} explanation={exercise.payload.explanationFr} />
            </View>
          )}
        </ScrollView>
        <View className="px-5 pb-2">
          {answered || choices ? (
            <Button label={index + 1 === total ? "Voir le résultat" : "Suivant"} icon="arrow-forward" disabled={!answered} onPress={goNext} />
          ) : (
            <Button label="Vérifier" icon="checkmark" disabled={answer.trim() === ""} onPress={() => verify()} />
          )}
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
