/**
 * Romanisation révisée du coréen, simplifiée.
 * Gère la liaison avant ㅇ et les assimilations les plus courantes,
 * ce qui suffit pour aider à lire les mots du niveau TOPIK I.
 */
const INITIALS = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"];
const VOWELS = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi", "yu", "eu", "ui", "i"];

/** Son d'une consonne finale devant une consonne ou en fin de mot. */
const FINAL_CLOSED = ["", "k", "k", "k", "n", "n", "n", "t", "l", "k", "m", "l", "l", "l", "p", "l", "m", "p", "p", "t", "t", "ng", "t", "t", "k", "t", "p", "t"];
/** Finale devant une voyelle : [reste en place, passe à la syllabe suivante]. */
const FINAL_LIAISON: [string, string][] = [
  ["", ""], ["", "g"], ["", "kk"], ["k", "s"], ["", "n"], ["n", "j"], ["n", ""], ["", "d"], ["", "r"],
  ["l", "g"], ["l", "m"], ["l", "b"], ["l", "s"], ["l", "t"], ["l", "p"], ["l", ""], ["", "m"], ["", "b"],
  ["p", "s"], ["", "s"], ["", "ss"], ["ng", ""], ["", "j"], ["", "ch"], ["", "k"], ["", "t"], ["", "p"], ["", ""],
];

const FIRST = 0xac00;
const LAST = 0xd7a3;
const IEUNG = 11; // ㅇ initial
const NIEUN = 2; // ㄴ initial
const RIEUL = 5; // ㄹ initial
const MIEUM = 6; // ㅁ initial

type Syllable = { initial: number; vowel: number; final: number };

function decompose(char: string): Syllable | null {
  const code = char.charCodeAt(0);
  if (code < FIRST || code > LAST) return null;
  const index = code - FIRST;
  return { initial: Math.floor(index / 588), vowel: Math.floor((index % 588) / 28), final: index % 28 };
}

/** Son de la finale devant la syllabe suivante, et éventuel changement de l'initiale suivante. */
function joinSounds(final: number, next: Syllable): { coda: string; onset: string } {
  if (next.initial === IEUNG) {
    const [coda, moved] = FINAL_LIAISON[final];
    return { coda, onset: moved };
  }
  const closed = FINAL_CLOSED[final];
  let onset = INITIALS[next.initial];
  let coda = closed;
  const nasalNext = next.initial === NIEUN || next.initial === MIEUM;
  if (nasalNext && closed === "k") coda = "ng";
  else if (nasalNext && closed === "t") coda = "n";
  else if (nasalNext && closed === "p") coda = "m";
  if (next.initial === RIEUL) {
    if (closed === "l" || closed === "n") { coda = "l"; onset = "l"; }
    else onset = "n";
    if (closed === "k") coda = "ng";
    else if (closed === "p") coda = "m";
  } else if (closed === "l" && next.initial === NIEUN) {
    onset = "l";
  }
  return { coda, onset };
}

export function romanize(korean: string): string {
  const chars = [...korean];
  let result = "";
  let pendingOnset: string | null = null;
  chars.forEach((char, i) => {
    const syllable = decompose(char);
    if (!syllable) {
      result += char;
      pendingOnset = null;
      return;
    }
    const onset: string = pendingOnset ?? INITIALS[syllable.initial];
    pendingOnset = null;
    const next = decompose(chars[i + 1] ?? "");
    let coda = FINAL_CLOSED[syllable.final];
    if (next && syllable.final !== 0) {
      const joined = joinSounds(syllable.final, next);
      coda = joined.coda;
      pendingOnset = joined.onset;
    }
    result += onset + VOWELS[syllable.vowel] + coda;
  });
  return result;
}
