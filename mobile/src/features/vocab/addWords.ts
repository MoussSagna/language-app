import type { NewWord, VocabWord } from "@/types";

/** Ajoute les mots nouveaux qui ne sont pas déjà dans la liste (comparaison sur le coréen). */
export function mergeNewWords(words: VocabWord[], newWords: NewWord[], createId: () => string): VocabWord[] {
  const known = new Set(words.map((w) => w.korean));
  const added: VocabWord[] = [];
  for (const w of newWords) {
    const korean = w.korean.trim();
    if (!korean || known.has(korean)) continue;
    known.add(korean);
    added.push({ id: createId(), korean, romanization: w.romanization, french: w.french, successCount: 0, failCount: 0 });
  }
  return added.length ? [...words, ...added] : words;
}
