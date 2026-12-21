import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import { UnitCard } from "@/components/program/UnitCard";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { Button } from "@/components/ui/Button";
import { mockProgram } from "@/content/mock/program";
import { currentLesson } from "@/features/program/program";

export default function ProgramScreen() {
  const current = currentLesson(mockProgram);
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
            <Button label="Continuer la conversation" variant="light" icon="chatbubble-ellipses" onPress={() => router.push("/chat")} />
          </View>
        )}

        {mockProgram.map((unit, i) => (
          <UnitCard key={unit.id} unit={unit} index={i} onLessonPress={() => router.push("/chat")} />
        ))}
      </ScrollView>
    </Screen>
  );
}
