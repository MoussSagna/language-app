import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { ExplanationBanner } from "@/components/quiz/ExplanationBanner";
import { QuizOption, type OptionState } from "@/components/quiz/QuizOption";
import { ResultSummary } from "@/components/quiz/ResultSummary";
import { unit1, validatedExercises } from "@/content/curriculum/level1";
import { useActivityStore } from "@/store/activityStore";
import { useProgramStore } from "@/store/programStore";
import { colors } from "@/theme/colors";

const questions = validatedExercises.filter((exercise) => unit1.checkpointExerciseIds.includes(exercise.id) && exercise.type === "multiple-choice");
const passingScore = Math.ceil(questions.length * unit1.validation.minimumScore);

export default function UnitCheckpointScreen() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<number | null>(null);
  const completeUnit = useProgramStore((state) => state.completeUnit);
  const recordActivity = useActivityStore((state) => state.record);
  const completedLessonIds = useProgramStore((state) => state.completedLessonIds);
  const lessonsReady = unit1.requiredLessonIds.every((id) => completedLessonIds.includes(id));
  const question = questions[index];

  if (!lessonsReady) {
    return (
      <Screen>
        <ScreenHeader title="Bilan de l’unité" />
        <View className="flex-1 items-center justify-center gap-4 px-5">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-primary-soft">
            <Ionicons name="lock-closed" size={40} color={colors.primary} />
          </View>
          <AppText variant="title" weight="semibold" className="text-center">
            Bilan verrouillé
          </AppText>
          <AppText className="text-center text-muted">Termine d’abord les cinq leçons de l’unité.</AppText>
        </View>
        <View className="px-5 pb-2">
          <Button label="Retour au programme" onPress={() => router.replace("/(tabs)/programme")} />
        </View>
      </Screen>
    );
  }

  if (result !== null) {
    const passed = result >= passingScore;
    return (
      <Screen className="px-5">
        <ScreenHeader title="Bilan de l’unité" back={false} />
        <ResultSummary
          passed={passed}
          score={result}
          total={questions.length}
          message={passed ? "L’unité est validée et la suivante est débloquée." : `Il faut au moins ${passingScore} bonnes réponses. Reprends les leçons puis retente le bilan.`}
        />
        <View className="gap-2 pb-2">
          {!passed && <Button label="Recommencer le bilan" icon="refresh" onPress={() => { setIndex(0); setScore(0); setSelected(null); setResult(null); }} />}
          <Button label="Retour au programme" variant={passed ? "primary" : "light"} onPress={() => router.replace("/(tabs)/programme")} />
        </View>
      </Screen>
    );
  }
  if (!question || question.type !== "multiple-choice") return <Screen><ScreenHeader title="Bilan indisponible" /><AppText className="px-5">Aucune question de bilan n’est disponible.</AppText></Screen>;

  const correct = selected === question.payload.correctOptionId;
  const optionState = (optionId: string): OptionState => selected === null ? "idle" : optionId === question.payload.correctOptionId ? "correct" : optionId === selected ? "wrong" : "dimmed";
  const nextQuestion = () => {
    const nextScore = score + (correct ? 1 : 0);
    if (index + 1 === questions.length) {
      setResult(nextScore);
      recordActivity({ kind: "checkpoint", label: `Bilan · ${unit1.title}`, score: nextScore, total: questions.length });
      if (nextScore >= passingScore) completeUnit(unit1.id);
      return;
    }
    setScore(nextScore); setIndex((value) => value + 1); setSelected(null);
  };

  return (
    <Screen>
      <ScreenHeader title="Bilan de l’unité" />
      <View className="flex-1 px-5">
        <View className="mb-5 flex-row items-center gap-3">
          <ProgressBar value={(index + (selected === null ? 0 : 1)) / questions.length} />
          <AppText variant="caption" weight="medium">
            {index + 1} / {questions.length}
          </AppText>
        </View>
        <View className="mb-6 min-h-28 justify-center gap-2 rounded-2xl bg-surface px-5 py-5">
          <AppText variant="caption" weight="semibold" className="text-primary">
            TOPIK I · {unit1.title}
          </AppText>
          <AppText korean weight="semibold" className="text-xl leading-8">
            {question.prompt}
          </AppText>
        </View>
        <View className="gap-2.5">
          {question.payload.options.map((option) => (
            <QuizOption key={option.id} label={option.text} state={optionState(option.id)} onPress={() => selected === null && setSelected(option.id)} />
          ))}
        </View>
        {selected !== null && (
          <View className="mt-5">
            <ExplanationBanner correct={correct} explanation={question.payload.explanationFr} />
          </View>
        )}
      </View>
      <View className="px-5 pb-2">
        <Button label={index + 1 === questions.length ? "Voir le résultat" : "Suivant"} icon="arrow-forward" disabled={selected === null} onPress={nextQuestion} />
      </View>
    </Screen>
  );
}
