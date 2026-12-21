/** Générateur de nombres dans [0, 1[, injectable pour rendre les tests déterministes. */
export type RandomFn = () => number;

/** Mélange une copie du tableau (Fisher-Yates). */
export function shuffle<T>(items: readonly T[], random: RandomFn = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
