import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";
import type { Lesson, Unit } from "@/types";
import { AppText } from "@/components/ui/AppText";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { unitProgress } from "@/features/program/program";
import { colors } from "@/theme/colors";

const lessonIcon: Record<Lesson["status"], { name: keyof typeof Ionicons.glyphMap; color: string }> = {
  done: { name: "checkmark-circle", color: colors.success },
  current: { name: "play-circle", color: colors.primary },
  locked: { name: "lock-closed", color: colors.muted },
};

type Props = {
  unit: Unit;
  index: number;
  onLessonPress?: (lesson: Lesson) => void;
};

export function UnitCard({ unit, index, onLessonPress }: Props) {
  const progress = unitProgress(unit);
  return (
    <View className="rounded-2xl border border-line bg-white p-4">
      <AppText variant="caption" weight="semibold" className="text-primary">
        TOPIK {unit.topikLevel} · Unité {index + 1}
      </AppText>
      <AppText variant="title" weight="semibold" className="mt-0.5">
        {unit.title}
      </AppText>
      <AppText variant="caption" className="mb-3 text-muted">
        {unit.goal}
      </AppText>
      {unit.locked && unit.lessons.length === 0 && <AppText variant="caption" className="mb-3 text-muted">Termine le bilan de l’unité précédente pour débloquer cette étape.</AppText>}
      {!unit.locked && unit.lessons.length === 0 && <AppText variant="caption" className="mb-3 text-muted">Le parcours est débloqué. Le contenu détaillé arrive dans une prochaine étape.</AppText>}
      <View className="mb-3 flex-row items-center gap-3">
        <ProgressBar value={progress} />
        <AppText variant="caption" className="text-muted">
          {Math.round(progress * 100)} %
        </AppText>
      </View>
      {unit.lessons.map((lesson) => {
        const icon = lessonIcon[lesson.status];
        const isCurrent = lesson.status === "current";
        return (
          <Pressable
            key={lesson.id}
            disabled={unit.locked || lesson.status === "locked"}
            onPress={() => onLessonPress?.(lesson)}
            className={`mt-1 flex-row items-center gap-3 rounded-xl px-3 py-2.5 ${isCurrent ? "bg-primary-soft" : ""}`}
          >
            <Ionicons name={icon.name} size={22} color={icon.color} />
            <View className="flex-1">
              <AppText weight={isCurrent ? "semibold" : "medium"} className={lesson.status === "locked" ? "text-muted" : ""}>
                {lesson.title}
              </AppText>
              <AppText variant="caption" className="text-muted">
                {lesson.theme}
              </AppText>
            </View>
            {isCurrent && <Ionicons name="chevron-forward" size={18} color={colors.primary} />}
          </Pressable>
        );
      })}
    </View>
  );
}
