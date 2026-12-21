# Workflow

Le détail est dans [CONTRIBUTING.md](../CONTRIBUTING.md). En résumé :

- Méthode agile : petites itérations, une fonctionnalité à la fois.
- `main` = prod, `dev` = intégration. Jamais de commit direct sur l'une ou l'autre.
- Toujours créer une branche depuis `dev` (`feature/...`, `fix/...`, `chore/...`), puis l'intégrer dans `dev` par une PR.
- Une itération validée passe de `dev` à `main` par une PR.
- Commits en Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`...).
- Versions en SemVer, tag `vx.y.z` sur `main` à chaque release, `CHANGELOG.md` à jour.
