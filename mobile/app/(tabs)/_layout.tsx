import Ionicons from "@expo/vector-icons/Ionicons";
import { router, Tabs } from "expo-router";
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
      <Tabs.Screen
        name="discussion"
        options={{ title: "Chat", tabBarIcon: icon("chatbubble-outline") }}
        listeners={{
          // Le chat s'ouvre en plein écran, au-dessus des onglets.
          tabPress: (e) => {
            e.preventDefault();
            router.push("/chat");
          },
        }}
      />
      <Tabs.Screen name="vocabulaire" options={{ title: "Vocabulaire", tabBarIcon: icon("book-outline") }} />
      <Tabs.Screen name="programme" options={{ title: "Programme", tabBarIcon: icon("map-outline") }} />
      <Tabs.Screen name="profil" options={{ title: "Profil", tabBarIcon: icon("person-outline") }} />
    </Tabs>
  );
}
