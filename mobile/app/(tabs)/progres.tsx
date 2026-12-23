import Ionicons from "@expo/vector-icons/Ionicons";
import { ScrollView, View } from "react-native";
import { StatTile } from "@/components/progress/StatTile";
import { WeekStrip } from "@/components/progress/WeekStrip";
import { AppText } from "@/components/ui/AppText";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Screen } from "@/components/ui/Screen";
import { lessons, unit1 } from "@/content/curriculum/level1";
import { currentStreak, dailyGoal, lastSevenDays, quizSuccessRate, recentActivity } from "@/features/progress/activity";
import { isLearned, wordsToReview } from "@/features/vocab/vocab";
import { useActivityStore } from "@/store/activityStore";
import { useProgramStore } from "@/store/programStore";
import { useVocabStore } from "@/store/vocabStore";
import { colors } from "@/theme/colors";
import type { ActivityEvent } from "@/types";

const kindIcon: Record<ActivityEvent["kind"], keyof typeof Ionicons.glyphMap> = {
  lesson: "book",
  quiz: "flash",
  checkpoint: "ribbon",
  review: "albums",
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
}

export default function ProgressScreen() {
  const events = useActivityStore((s) => s.events);
  const words = useVocabStore((s) => s.words);
  const completedLessonIds = useProgramStore((s) => s.completedLessonIds);

  const streak = currentStreak(events);
  const rate = quizSuccessRate(events);
  const doneInUnit = unit1.lessonIds.filter((id) => completedLessonIds.includes(id)).length;
  const recent = recentActivity(events, 8);
  const goal = dailyGoal(events);

  return (
    <Screen edges={["top"]}>
      <ScrollView contentContainerClassName="gap-4 px-4 pb-6 pt-4">
        <View>
          <AppText variant="caption" weight="semibold" className="text-primary">
            Suivi
          </AppText>
          <AppText variant="hero" weight="bold" style={{ fontSize: 28, lineHeight: 36 }}>
            Ta progression
          </AppText>
        </View>

        <View className="gap-4 rounded-2xl bg-primary p-4">
          <View className="flex-row items-center gap-3">
            <Ionicons name="flame" size={32} color={colors.white} />
            <View>
              <AppText variant="title" weight="bold" className="text-white">
                {streak} {streak > 1 ? "jours" : "jour"} d'affilée
              </AppText>
              <AppText variant="caption" className="text-white/80">
                {streak === 0 ? "Fais une leçon ou une interro aujourd'hui pour lancer ta série." : "Continue aujourd'hui pour garder ta série."}
              </AppText>
            </View>
          </View>
          <View className="rounded-2xl bg-white p-3">
            <WeekStrip days={lastSevenDays(events)} />
          </View>
        </View>

        <View className={`flex-row items-center gap-3 rounded-2xl px-4 py-3 ${goal.done ? "bg-success-soft" : "border border-line bg-white"}`}>
          <Ionicons name={goal.done ? "checkmark-circle" : "radio-button-off"} size={28} color={goal.done ? colors.success : colors.primary} />
          <View className="flex-1">
            <AppText weight="semibold">Objectif du jour</AppText>
            <AppText variant="caption" className="text-muted">
              {goal.done
                ? `Atteint : ${goal.count} ${goal.count > 1 ? "activités" : "activité"} aujourd’hui.`
                : "Une leçon, une interro ou une interrogation aujourd’hui."}
            </AppText>
          </View>
        </View>

        <View className="flex-row gap-3">
          <StatTile icon="book-outline" value={`${completedLessonIds.length}`} label="leçons terminées" />
          <StatTile icon="checkmark-circle-outline" value={`${words.filter(isLearned).length} / ${words.length}`} label="mots appris" />
        </View>
        <View className="flex-row gap-3">
          <StatTile icon="refresh-outline" value={`${wordsToReview(words).length}`} label="mots à revoir" />
          <StatTile icon="flash-outline" value={rate === null ? "—" : `${Math.round(rate * 100)} %`} label="réussite aux révisions" />
        </View>

        <View className="rounded-2xl border border-line bg-white p-4">
          <AppText variant="caption" weight="semibold" className="text-primary">
            TOPIK I · Unité 1
          </AppText>
          <AppText weight="semibold" className="mb-3">
            {unit1.title}
          </AppText>
          <View className="flex-row items-center gap-3">
            <ProgressBar value={doneInUnit / lessons.length} />
            <AppText variant="caption" className="text-muted">
              {doneInUnit} / {lessons.length}
            </AppText>
          </View>
        </View>

        <View className="gap-2">
          <AppText variant="title" weight="semibold">
            Activité récente
          </AppText>
          {recent.length === 0 ? (
            <AppText className="text-muted">Rien pour l'instant. Ta première leçon t'attend dans Programme.</AppText>
          ) : (
            recent.map((e) => (
              <View key={e.id} className="flex-row items-center gap-3 rounded-2xl bg-surface px-4 py-3">
                <Ionicons name={kindIcon[e.kind]} size={20} color={colors.primary} />
                <View className="flex-1">
                  <AppText weight="medium">{e.label}</AppText>
                  <AppText variant="caption" className="text-muted">
                    {formatDate(e.at)}
                  </AppText>
                </View>
                {e.total ? (
                  <AppText weight="semibold" className={(e.score ?? 0) / e.total >= 0.8 ? "text-success" : "text-ink"}>
                    {e.score} / {e.total}
                  </AppText>
                ) : null}
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}
