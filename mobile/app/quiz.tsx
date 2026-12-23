import { router } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { FeedbackBanner } from "@/components/quiz/FeedbackBanner";
import { QuizOption, type OptionState } from "@/components/quiz/QuizOption";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { buildQuiz } from "@/features/quiz/buildQuiz";
import { answer, isFinished, next, startQuiz } from "@/features/quiz/quizSession";
import { useActivityStore } from "@/store/activityStore";
import { useVocabStore } from "@/store/vocabStore";

export default function QuizScreen() {
  const words = useVocabStore((s) => s.words);
  const recordAnswer = useVocabStore((s) => s.recordAnswer);
  const recordActivity = useActivityStore((s) => s.record);
  // L'interro est figée au lancement de l'écran.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const questions = useMemo(() => buildQuiz(words, 5), []);
  const [state, setState] = useState(() => startQuiz(questions));

  if (isFinished(state)) {
    return (
      <Screen className="bg-white px-5">
        <ScreenHeader title="Interro vocabulaire" back={false} />
        <View className="flex-1 items-center justify-center gap-2">
          <AppText variant="korean-xl" korean weight="bold">
            잘했어요!
          </AppText>
          <AppText variant="title" weight="semibold">
            {state.score} / {questions.length} bonnes réponses
          </AppText>
          <AppText className="text-center text-muted">Les mots ratés passent dans « À revoir ».</AppText>
        </View>
        <View className="pb-2">
          <Button label="Terminer" onPress={() => router.back()} />
        </View>
      </Screen>
    );
  }

  const question = state.questions[state.index];
  const answered = state.selected !== null;
  const correct = state.selected === question.answer;

  const optionState = (option: string): OptionState => {
    if (!answered) return "idle";
    if (option === question.answer) return "correct";
    if (option === state.selected) return "wrong";
    return "dimmed";
  };

  const goNext = () => {
    if (state.index + 1 === questions.length) {
      recordActivity({ kind: "quiz", label: "Interro de vocabulaire", score: state.score, total: questions.length });
    }
    setState(next);
  };

  const choose = (option: string) => {
    recordAnswer(question.word.id, option === question.answer);
    setState((s) => answer(s, option));
  };

  return (
    <Screen>
      <ScreenHeader title="Interro vocabulaire" />
      <View className="flex-1 px-5">
        <View className="mb-5 flex-row items-center gap-3">
          <ProgressBar value={(state.index + (answered ? 1 : 0)) / questions.length} />
          <AppText variant="caption" weight="medium">
            {state.index + 1} / {questions.length}
          </AppText>
        </View>

        <View className="mb-6 h-28 flex-row items-center justify-center rounded-2xl bg-surface">
          <AppText variant="korean-xl" korean weight="bold">
            {question.word.korean}
          </AppText>
          <View className="absolute right-4">
            <IconButton icon="play" tone="soft" size={36} label="Écouter" />
          </View>
        </View>

        <AppText weight="semibold" className="mb-3 text-lg">
          Que veut dire ce mot ?
        </AppText>
        <View className="gap-2.5">
          {question.options.map((option) => (
            <QuizOption key={option} label={option} state={optionState(option)} onPress={() => choose(option)} />
          ))}
        </View>

        {answered && (
          <View className="mt-5">
            <FeedbackBanner correct={correct} korean={question.word.korean} french={question.word.french} />
          </View>
        )}
      </View>
      <View className="px-5 pb-2">
        <Button label="Suivant" icon="arrow-forward" disabled={!answered} onPress={goNext} />
      </View>
    </Screen>
  );
}
