# Tests

- Tests unitaires avec Vitest, dans `mobile/` : `npm test`.
- Chaque PR vers `dev` passe les tests.
- La logique vit dans des fonctions et des hooks testables, les composants d'interface restent fins :
  - programme (déverrouillage, mots des leçons), vocabulaire, interro, statistiques de progression ;
  - stores Zustand (AsyncStorage est remplacé par une version en mémoire dans les tests).
- On ne désactive jamais un test pour faire passer une PR.
