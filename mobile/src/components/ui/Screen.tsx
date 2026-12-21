import type { ReactNode } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  children: ReactNode;
  /** Bords à protéger (encoche, barre du bas). Par défaut : haut et bas. */
  edges?: ("top" | "bottom")[];
  className?: string;
};

/** Conteneur d'écran qui respecte les zones sûres et accepte className. */
export function Screen({ children, edges = ["top", "bottom"], className = "bg-white" }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className={`flex-1 ${className}`}
      style={{
        paddingTop: edges.includes("top") ? insets.top : 0,
        paddingBottom: edges.includes("bottom") ? insets.bottom : 0,
      }}
    >
      {children}
    </View>
  );
}
