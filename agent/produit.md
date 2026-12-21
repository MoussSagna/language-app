# Produit

Application mobile personnelle pour apprendre le coréen en conversation avec Claude.
Usage perso, améliorée petit à petit.

## Concept

Un partenaire de conversation en coréen. Je parle (voix) ou j'écris, Claude répond en coréen simple,
comme dans une vraie rencontre, et m'aide quand je bloque. Les explications sont en français.

## Fonctionnalités de la V1

1. Écran de conversation façon chat : bulles, saisie texte, bouton micro.
2. Reconnaissance vocale en coréen (ko-KR) et lecture à voix haute des réponses (synthèse vocale).
3. Appel à l'API Claude avec un prompt système qui décrit mon niveau, mes erreurs fréquentes et la façon de mener la leçon.
4. Bouton « Je n'ai pas compris » qui affiche la traduction française de la dernière réplique.
5. Liste de vocabulaire stockée localement : les mots appris et ceux que je rate, réutilisés dans les interros.
6. Petite interro de vocabulaire à la fin de chaque séance.

## Contraintes

- La clé API n'est jamais dans l'app : elle reste dans le backend proxy.
- Interface moderne, épurée, utilisable d'une main sur le téléphone.
- Code simple et bien découpé, facile à faire évoluer.
- L'interface suit la maquette fournie par Mouss (voir [design.md](design.md)).
