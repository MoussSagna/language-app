import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { ResultSummary } from "@/components/quiz/ResultSummary";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { ChoiceRow } from "@/components/vocab/ChoiceRow";
import { SegmentedTabs } from "@/components/vocab/SegmentedTabs";
import { lessons } from "@/content/curriculum/level1";
import { wordsForLesson } from "@/features/program/lessonWords";
import { buildFlashcards, cardFaces, type DirectionChoice, type Flashcard, selectWords, type WordSource } from "@/features/vocab/flashcards";
import { romanize } from "@/features/vocab/romanize";
import { useActivityStore } from "@/store/activityStore";
import { useProgramStore } from "@/store/programStore";
import { useVocabStore } from "@/store/vocabStore";

type SourceKey = "due" | "all" | `lesson:${string}`;

function toSource(key: SourceKey): WordSource {
  if (key === "due" || key === "all") return { kind: key };
  return { kind: "korean", korean: wordsForLesson(key.slice("lesson:".length)).map((w) => w.korean) };
}

export default function InterrogationScreen() {
  const params = useLocalSearchParams<{ source?: string }>();
  const words = useVocabStore((s) => s.words);
  const recordAnswer = useVocabStore((s) => s.recordAnswer);
  const recordActivity = useActivityStore((s) => s.record);
  const completedLessonIds = useProgramStore((s) => s.completedLessonIds);

  const dueCount = selectWords(words, { kind: "due" }).length;
  const [direction, setDirection] = useState<DirectionChoice>("ko-fr");
  const [sourceKey, setSourceKey] = useState<SourceKey>(params.source === "due" || dueCount > 0 ? "due" : "all");
  const [cards, setCards] = useState<Flashcard[] | null>(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const lessonsWithWords = lessons.filter((l) => completedLessonIds.includes(l.id) && wordsForLesson(l.id).length > 0);
  const selected = selectWords(words, toSource(sourceKey));

  const start = () => {
    setCards(buildFlashcards(selected, direction));
    setIndex(0);
    setRevealed(false);
    setScore(0);
    setFinished(false);
  };

  // Choix du sens et des mots.
  if (!cards) {
    const sourceDetail = (n: number) => `${n} ${n > 1 ? "mots" : "mot"}`;
    return (
      <Screen>
        <ScreenHeader title="Interrogation" />
        <ScrollView contentContainerClassName="gap-6 px-5 pb-4 pt-1">
          <AppText className="text-muted">Un mot s’affiche : devine sa traduction, retourne la carte et dis-moi si tu savais.</AppText>
          <View className="gap-3">
            <AppText variant="title" weight="semibold">
              Sens
            </AppText>
            <SegmentedTabs<DirectionChoice>
              value={direction}
              onChange={setDirection}
              tabs={[
                { key: "ko-fr", label: "한 → FR" },
                { key: "fr-ko", label: "FR → 한" },
                { key: "mixed", label: "Mélangé" },
              ]}
            />
          </View>
          <View className="gap-2.5">
            <AppText variant="title" weight="semibold">
              Mots
            </AppText>
            <ChoiceRow label="À revoir aujourd’hui" detail={sourceDetail(dueCount)} selected={sourceKey === "due"} disabled={dueCount === 0} onPress={() => setSourceKey("due")} />
            <ChoiceRow label="Tous mes mots" detail={sourceDetail(words.length)} selected={sourceKey === "all"} onPress={() => setSourceKey("all")} />
            {lessonsWithWords.map((lesson) => {
              const key: SourceKey = `lesson:${lesson.id}`;
              const count = selectWords(words, toSource(key)).length;
              return <ChoiceRow key={key} label={`Leçon ${lesson.order} · ${lesson.title}`} detail={sourceDetail(count)} selected={sourceKey === key} disabled={count === 0} onPress={() => setSourceKey(key)} />;
            })}
          </View>
        </ScrollView>
        <View className="px-5 pb-2">
          {words.length === 0 && (
            <AppText variant="caption" className="mb-2 text-center text-muted">
              Termine une leçon pour avoir des mots à réviser.
            </AppText>
          )}
          <Button label={`Commencer (${Math.min(selected.length, 10)} cartes)`} icon="arrow-forward" disabled={selected.length === 0} onPress={start} />
        </View>
      </Screen>
    );
  }

  const total = cards.length;

  if (finished) {
    return (
      <Screen className="px-5">
        <ScreenHeader title="Interrogation" back={false} />
        <ResultSummary
          passed={score / total >= 0.8}
          score={score}
          total={total}
          message="Les mots à revoir reviennent aujourd’hui. Les autres reviendront plus tard, de plus en plus espacés."
        />
        <View className="gap-2 pb-2">
          <Button label="Nouvelle série" icon="refresh" onPress={() => setCards(null)} />
          <Button label="Terminer" variant="light" onPress={() => router.back()} />
        </View>
      </Screen>
    );
  }

  const card = cards[index];
  const faces = cardFaces(card);

  const answer = (knew: boolean) => {
    recordAnswer(card.word.id, knew);
    const nextScore = score + (knew ? 1 : 0);
    setScore(nextScore);
    if (index + 1 === total) {
      recordActivity({ kind: "review", label: "Interrogation des mots", score: nextScore, total });
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setRevealed(false);
  };

  return (
    <Screen>
      <ScreenHeader title="Interrogation" />
      <View className="flex-1 px-5">
        <View className="mb-5 flex-row items-center gap-3">
          <ProgressBar value={index / total} />
          <AppText variant="caption" weight="medium">
            {index + 1} / {total}
          </AppText>
        </View>

        <View className="min-h-64 items-center justify-center gap-3 rounded-2xl bg-surface px-5 py-8">
          <AppText variant="caption" weight="semibold" className="text-primary">
            {card.direction === "ko-fr" ? "Que veut dire ce mot ?" : "Comment dit-on en coréen ?"}
          </AppText>
          {faces.questionIsKorean ? (
            <AppText variant="korean-xl" korean weight="bold" className="text-center">
              {faces.question}
            </AppText>
          ) : (
            <AppText weight="bold" className="text-center" style={{ fontSize: 26, lineHeight: 34 }}>
              {faces.question}
            </AppText>
          )}
          {faces.questionIsKorean && <IconButton icon="play" tone="soft" size={36} label={`Écouter ${card.word.korean}`} />}
          {revealed && (
            <View className="mt-2 w-full items-center gap-1 border-t border-line pt-4">
              <AppText korean={!faces.questionIsKorean} weight="semibold" className="text-center text-primary" style={{ fontSize: 24, lineHeight: 34 }}>
                {faces.answer}
              </AppText>
              <AppText variant="caption" className="text-muted">
                {card.word.romanization || romanize(card.word.korean)}
              </AppText>
            </View>
          )}
        </View>
      </View>
      <View className="px-5 pb-2">
        {revealed ? (
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Button label="À revoir" variant="light" icon="refresh" iconPosition="left" onPress={() => answer(false)} />
            </View>
            <View className="flex-1">
              <Button label="Je savais" icon="checkmark" iconPosition="left" onPress={() => answer(true)} />
            </View>
          </View>
        ) : (
          <Button label="Voir la réponse" icon="eye" iconPosition="left" onPress={() => setRevealed(true)} />
        )}
      </View>
    </Screen>
  );
}
