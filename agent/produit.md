# Produit

Nom de l'app : **Chingu (친구)**, « ami » en coréen.

Application mobile personnelle pour **apprendre le coréen et suivre ma progression**.
Usage perso, améliorée petit à petit.

> Changement de cap du 2026-12-23 : l'app n'est plus un partenaire de conversation avec Claude.
> Le chat, le proxy Vercel et la clé API ont été retirés. L'app fonctionne entièrement sur le téléphone, sans serveur.

## Concept

Un carnet de bord pour apprendre le coréen : je suis un programme de leçons calé sur le TOPIK,
mes mots s'ajoutent à mon vocabulaire, je révise avec des interros, et l'app me montre où j'en suis.
Les explications sont en français.

## Programme d'apprentissage

L'app suit un vrai programme, calé sur le **TOPIK** (Test of Proficiency in Korean, l'équivalent coréen du JLPT) :

- TOPIK I : niveaux 1 et 2 (débutant). TOPIK II : niveaux 3 à 6 (intermédiaire à avancé).
- La V1 couvre le **TOPIK I**, découpé en unités, puis en leçons.
- Une leçon = un thème de la vie courante, des exemples, une liste de mots, un ou deux points de grammaire et des exercices.
- Terminer une leçon ajoute ses mots au vocabulaire.
- Chaque unité se termine par un bilan qui débloque l'unité suivante.
- Le contenu est stocké dans l'app (`mobile/src/content/`), validé par des schémas, et relu. Référentiel complet : [docs/KOREAN_CURRICULUM.md](../docs/KOREAN_CURRICULUM.md).

## Suivi d'apprentissage

- Série de jours d'affilée avec au moins une activité, et vue des 7 derniers jours.
- Leçons terminées, mots appris, mots à revoir, taux de réussite aux interros et bilans.
- Progression de l'unité en cours.
- Historique des activités (leçons, interros, bilans) avec les scores.
- Tout est sauvegardé sur le téléphone : rien ne se perd en fermant l'app.

## Fonctionnalités de la V1

1. Programme TOPIK I : unités, leçons, bilans d'unité, progression débloquée.
2. Vocabulaire : les mots des leçons terminées, avec « Mes mots » et « À revoir ».
3. Interros de vocabulaire, qui mettent à jour les mots réussis et ratés.
   - Interrogation sur les mots, dans les deux sens : un mot s'affiche (en coréen ou en français), je devine sa traduction, je retourne la carte et je dis si je savais.
4. Écran Progrès : série, statistiques et historique.
5. Exercices des leçons, révisions espacées et audio (voir [sprints.md](sprints.md)).

## Contraintes

- Pas de serveur ni de clé API : tout tourne sur le téléphone.
- Interface moderne, épurée, utilisable d'une main sur le téléphone.
- Code simple et bien découpé, facile à faire évoluer.
- L'interface suit la maquette fournie par Mouss (voir [design.md](design.md)).
