# Tests

- Tests unitaires avec Vitest, dans `mobile/` et dans `backend/` : `npm test`.
- Chaque PR vers `dev` passe les tests.
- La logique vit dans des fonctions et des hooks testables, les composants d'interface restent fins :
  - backend : validation des requêtes, construction du prompt, gestion des erreurs (client Claude simulé) ;
  - app : client du proxy, gestion de la conversation, vocabulaire, sélection des mots de l'interro.
- On ne désactive jamais un test pour faire passer une PR.
