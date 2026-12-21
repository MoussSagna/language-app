# Produit

Nom de l'app : **Chingu (친구)**, « ami » en coréen : un partenaire de conversation.

Application mobile personnelle pour apprendre le coréen en conversation avec Claude.
Usage perso, améliorée petit à petit.

## Concept

Un partenaire de conversation en coréen. Je parle (voix) ou j'écris, Claude répond en coréen simple,
comme dans une vraie rencontre, et m'aide quand je bloque. Les explications sont en français.

## Programme d'apprentissage

L'app suit un vrai programme, calé sur le **TOPIK** (Test of Proficiency in Korean, l'équivalent coréen du JLPT) :

- TOPIK I : niveaux 1 et 2 (débutant). TOPIK II : niveaux 3 à 6 (intermédiaire à avancé).
- La V1 couvre le **TOPIK I**, découpé en unités, puis en leçons.
- Une leçon = un thème de la vie courante (se présenter, au café, la journée...), une liste de mots,
  un ou deux points de grammaire et un scénario de conversation.
- Claude mène la conversation selon la leçon en cours : il fait pratiquer les mots et la grammaire de la leçon,
  en réutilisant ceux des leçons précédentes.
- Chaque leçon se termine par une interro ; chaque unité par un bilan qui débloque l'unité suivante.
- Le contenu du programme est stocké dans l'app (fichiers JSON dans `mobile/src/content/`), rédigé avec Claude puis relu.
- La conversation libre reste possible à tout moment.

## Fonctionnalités de la V1

1. Écran de conversation façon chat : bulles, saisie texte, bouton micro.
2. Reconnaissance vocale en coréen (ko-KR) et lecture à voix haute des réponses (synthèse vocale).
3. Appel à l'API Claude avec un prompt système qui décrit mon niveau, mes erreurs fréquentes et la façon de mener la leçon.
4. Bouton « Je n'ai pas compris » qui affiche la traduction française de la dernière réplique.
5. Liste de vocabulaire stockée localement : les mots appris et ceux que je rate, réutilisés dans les interros.
6. Petite interro de vocabulaire à la fin de chaque séance.
7. Programme TOPIK I : parcours d'unités et de leçons, leçon en cours, progression débloquée au fil des bilans.

## Contraintes

- La clé API n'est jamais dans l'app : elle reste dans le backend proxy.
- Interface moderne, épurée, utilisable d'une main sur le téléphone.
- Code simple et bien découpé, facile à faire évoluer.
- L'interface suit la maquette fournie par Mouss (voir [design.md](design.md)).
