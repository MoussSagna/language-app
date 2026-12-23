import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";

const DAY_LETTERS = ["D", "L", "M", "M", "J", "V", "S"];

/** Les 7 derniers jours : un rond violet par jour avec au moins une activité. */
export function WeekStrip({ days }: { days: { day: string; count: number }[] }) {
  return (
    <View className="flex-row justify-between">
      {days.map(({ day, count }, i) => {
        const [y, m, d] = day.split("-").map(Number);
        const letter = DAY_LETTERS[new Date(y, m - 1, d).getDay()];
        const isToday = i === days.length - 1;
        return (
          <View key={day} className="items-center gap-1.5">
            <View
              className={`h-9 w-9 items-center justify-center rounded-full ${
                count > 0 ? "bg-primary" : "bg-surface"
              } ${isToday ? "border-2 border-primary" : ""}`}
            >
              <AppText variant="caption" weight="semibold" className={count > 0 ? "text-white" : "text-muted"}>
                {count > 0 ? String(count) : ""}
              </AppText>
            </View>
            <AppText variant="caption" weight={isToday ? "semibold" : "regular"} className={isToday ? "text-primary" : "text-muted"}>
              {letter}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}
