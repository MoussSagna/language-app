import { describe, expect, it } from "vitest";
import { mockVocab } from "@/content/mock/vocab";
import { mergeNewWords } from "./addWords";

let n = 0;
const id = () => `new-${++n}`;

describe("mergeNewWords", () => {
  it("ajoute les mots inconnus avec des compteurs à zéro", () => {
    const result = mergeNewWords(mockVocab, [{ korean: "내일", romanization: "naeil", french: "demain" }], id);
    expect(result).toHaveLength(mockVocab.length + 1);
    expect(result.at(-1)).toMatchObject({ korean: "내일", successCount: 0, failCount: 0 });
  });

  it("ignore les mots déjà connus et les doublons", () => {
    const result = mergeNewWords(
      mockVocab,
      [
        { korean: "운동", romanization: "undong", french: "sport" },
        { korean: "내일", romanization: "naeil", french: "demain" },
        { korean: " 내일 ", romanization: "naeil", french: "demain" },
      ],
      id,
    );
    expect(result).toHaveLength(mockVocab.length + 1);
  });

  it("renvoie la même liste quand rien n'est ajouté", () => {
    expect(mergeNewWords(mockVocab, [], id)).toBe(mockVocab);
  });
});
