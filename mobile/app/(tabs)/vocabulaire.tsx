import { router } from "expo-router";
import { useState } from "react";
import { FlatList, View } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { Button } from "@/components/ui/Button";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { SegmentedTabs } from "@/components/vocab/SegmentedTabs";
import { WordCard } from "@/components/vocab/WordCard";
import { wordsToReview } from "@/features/vocab/vocab";
import { useVocabStore } from "@/store/vocabStore";

type Tab = "all" | "review";

export default function VocabularyScreen() {
  const words = useVocabStore((s) => s.words);
  const [tab, setTab] = useState<Tab>("all");
  const toReview = wordsToReview(words);
  const shown = tab === "all" ? words : toReview;

  return (
    <Screen edges={["top"]}>
      <ScreenHeader title="Vocabulaire" back={false} />
      <View className="px-4 pb-3">
        <SegmentedTabs<Tab>
          value={tab}
          onChange={setTab}
          tabs={[
            { key: "all", label: `Mes mots (${words.length})` },
            { key: "review", label: `À revoir (${toReview.length})` },
          ]}
        />
      </View>
      <FlatList
        data={shown}
        keyExtractor={(w) => w.id}
        renderItem={({ item }) => <WordCard word={item} />}
        contentContainerClassName="gap-2 px-4 pb-4"
        ListEmptyComponent={<AppText className="mt-8 text-center text-muted">Aucun mot à revoir. Bravo !</AppText>}
      />
      <View className="px-4 pb-3 pt-1">
        <Button label="Lancer une interro" icon="flash" iconPosition="left" onPress={() => router.push("/quiz")} />
      </View>
    </Screen>
  );
}
