import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { colors } from "@/theme/colors";

type IconName = keyof typeof Ionicons.glyphMap;
const icon = (name: IconName) =>
  function TabIcon({ color, size }: { color: unknown; size: number }) {
    return <Ionicons name={name} size={size} color={color as string} />;
  };

/** Les onglets s'ouvrent sur le programme. */
export const unstable_settings = { initialRouteName: "programme" };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: "Inter_500Medium", fontSize: 12 },
        tabBarStyle: { borderTopColor: colors.line, height: 64, paddingTop: 6 },
      }}
    >
      <Tabs.Screen name="programme" options={{ title: "Programme", tabBarIcon: icon("map-outline") }} />
      <Tabs.Screen name="vocabulaire" options={{ title: "Vocabulaire", tabBarIcon: icon("book-outline") }} />
      <Tabs.Screen name="progres" options={{ title: "Progrès", tabBarIcon: icon("stats-chart-outline") }} />
    </Tabs>
  );
}
