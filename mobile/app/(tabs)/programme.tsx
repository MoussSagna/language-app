import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import { UnitCard } from "@/components/program/UnitCard";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { Button } from "@/components/ui/Button";
import { programUnits } from "@/features/program/curriculumProgram";
import { currentLesson } from "@/features/program/program";
import { unit1 } from "@/content/curriculum/level1";
import { wordsToReview } from "@/features/vocab/vocab";
import { useProgramStore } from "@/store/programStore";
import { useVocabStore } from "@/store/vocabStore";

export default function ProgramScreen() {
  const completedLessonIds = useProgramStore((state) => state.completedLessonIds);
  const completedUnitIds = useProgramStore((state) => state.completedUnitIds);
  const unlockedUnitIds = useProgramStore((state) => state.unlockedUnitIds);
  const program = programUnits(completedLessonIds, unlockedUnitIds);
  const current = currentLesson(program);
  const dueCount = wordsToReview(useVocabStore((state) => state.words)).length;
  return (
    <Screen edges={["top"]}>
      <ScrollView contentContainerClassName="gap-4 px-4 pb-6 pt-4">
        <View>
          <AppText variant="caption" weight="semibold" className="text-primary">
            Programme TOPIK I
          </AppText>
          <AppText variant="hero" weight="bold" className="text-[28px] leading-9">
            Ton parcours
          </AppText>
        </View>

        {current && (
          <View className="rounded-2xl bg-primary p-4">
            <AppText variant="caption" className="text-white/80">
              Leçon en cours
            </AppText>
            <AppText variant="title" weight="semibold" className="text-white">
              {current.lesson.title}
            </AppText>
            <AppText variant="caption" className="mb-4 text-white/80">
              {current.lesson.theme}
            </AppText>
            <Button label="Continuer la leçon" variant="light" icon="arrow-forward" onPress={() => router.push({ pathname: "/lesson/[lessonId]", params: { lessonId: current.lesson.id } })} />
          </View>
        )}

        {dueCount > 0 && (
          <View className="flex-row items-center gap-3 rounded-2xl bg-primary-soft p-4">
            <View className="flex-1">
              <AppText variant="caption" weight="semibold" className="text-primary">
                Révision du jour
              </AppText>
              <AppText weight="semibold">
                {dueCount} {dueCount > 1 ? "mots à revoir" : "mot à revoir"} aujourd’hui
              </AppText>
            </View>
            <View className="w-32">
              <Button label="Réviser" icon="albums" iconPosition="left" onPress={() => router.push({ pathname: "/interrogation", params: { source: "due" } })} />
            </View>
          </View>
        )}

        {!current && unit1.requiredLessonIds.every((id) => completedLessonIds.includes(id)) && !completedUnitIds.includes(unit1.id) && (
          <View className="rounded-2xl bg-primary-soft p-4">
            <AppText variant="title" weight="semibold">Le bilan de l’unité t’attend</AppText>
            <AppText variant="caption" className="mb-4 mt-1 text-muted">Valide les acquis de l’unité pour ouvrir la suite du parcours.</AppText>
            <Button label="Passer le bilan" icon="arrow-forward" onPress={() => router.push("/unit-checkpoint")} />
          </View>
        )}

        {program.map((unit, i) => (
          <UnitCard key={unit.id} unit={unit} index={i} onLessonPress={(lesson) => router.push({ pathname: "/lesson/[lessonId]", params: { lessonId: lesson.id } })} />
        ))}
      </ScrollView>
    </Screen>
  );
}
