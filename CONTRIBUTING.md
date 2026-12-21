# Workflow et versions

## Branches

- `main` : la prod. On n'y commite jamais directement.
- `dev` : la branche d'intégration. On n'y commite jamais directement non plus.
- Une branche de travail par tâche, créée depuis `dev` :
  - `feature/<nom>` pour une fonctionnalité (ex. `feature/chat-screen`)
  - `fix/<nom>` pour une correction
  - `chore/<nom>` pour l'outillage, la doc, la config
- Chaque branche est intégrée dans `dev` par une pull request.
- Quand une itération est prête, on ouvre une PR `dev` -> `main` : c'est une mise en prod.

## Messages de commit

On suit [Conventional Commits](https://www.conventionalcommits.org/fr/) :

- `feat: ...` nouvelle fonctionnalité
- `fix: ...` correction de bug
- `chore: ...`, `docs: ...`, `refactor: ...`, `test: ...` le reste

## Versions

On suit le [versionnage sémantique](https://semver.org/lang/fr/) `MAJEUR.MINEUR.CORRECTIF` :

- **CORRECTIF** (0.1.0 -> 0.1.1) : uniquement des corrections.
- **MINEUR** (0.1.0 -> 0.2.0) : nouvelles fonctionnalités, rien de cassé.
- **MAJEUR** (0.x -> 1.0.0) : changement incompatible, ou première version jugée stable.

Tant qu'on est en `0.x`, l'app est en construction.

### Faire une release

1. Sur une branche `chore/release-x.y.z` depuis `dev` : mettre à jour `CHANGELOG.md` et le numéro de version
   (`version` dans `mobile/app.json` et dans les `package.json`), puis PR vers `dev`.
2. PR `dev` -> `main`.
3. Une fois fusionnée, créer le tag sur `main` : `git tag vx.y.z && git push origin vx.y.z`,
   et une release GitHub à partir de ce tag.

## Tests

- Tests unitaires avec [Vitest](https://vitest.dev/), dans l'app et dans le backend (`npm test`).
- Chaque PR vers `dev` doit passer les tests.
- La logique (appel au proxy, prompt, vocabulaire, interro) vit dans des fonctions et des hooks testables ;
  les composants d'interface restent fins.
