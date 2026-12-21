import { router } from "expo-router";
import type { ReactNode } from "react";
import { View } from "react-native";
import { AppText } from "./AppText";
import { IconButton } from "./IconButton";

type Props = {
  title: string;
  /** Affiche la flèche retour. */
  back?: boolean;
  right?: ReactNode;
};

export function ScreenHeader({ title, back = true, right }: Props) {
  return (
    <View className="h-14 flex-row items-center px-2">
      <View className="w-12">{back && <IconButton icon="arrow-back" label="Retour" onPress={() => router.back()} />}</View>
      <AppText variant="title" weight="semibold" className="flex-1 text-center">
        {title}
      </AppText>
      <View className="w-12 items-end">{right}</View>
    </View>
  );
}
