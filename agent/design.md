# Design

Repris de la maquette de Mouss. Style : moderne, épuré, fond blanc, accents violets, coins très arrondis,
tout se fait avec le pouce (actions principales en bas de l'écran).

## Couleurs (thème NativeWind, `mobile/tailwind.config.js`)

| Classe | Valeur | Usage |
|---|---|---|
| `primary` | `#6C3BEA` | Boutons principaux, bulles de l'apprenant, onglet actif, micro |
| `primary-dark` | `#5527CC` | État appuyé |
| `primary-soft` | `#EEE8FE` | Puces (« Conversation · Niveau A2 »), onglet sélectionné, boutons lecture |
| `ink` | `#1D1B2C` | Texte principal |
| `muted` | `#6E6A85` | Romanisation, sous-titres, texte secondaire |
| `surface` | `#F4F2FA` | Cartes, exemples, champs |
| `line` | `#E6E2F3` | Bordures (options d'interro, champs) |
| `success` | `#2FA36B` | Mot appris, bonne réponse |
| `success-soft` | `#E7F6EE` | Fond du message « Bonne réponse ! » |
| `danger` | `#E5484D` | Mauvaise réponse |
| `danger-soft` | `#FDECEC` | Fond du message de mauvaise réponse |

L'écran d'accueil utilise un dégradé du violet nuit (`#2A2140`) vers le violet (`#6C3BEA`) sous l'illustration.

## Typographie

- Police : **Inter** (`@expo-google-fonts/inter`), graisses 400, 500, 600, 700.
- Le coréen s'affiche avec la police système (Apple SD Gothic Neo sur iOS, Noto Sans CJK sur Android).
- On passe toujours par le composant `components/ui/AppText` (`variant` + `weight`), jamais de `fontFamily` en dur.

| Variante | Taille | Usage |
|---|---|---|
| `hero` | 34 | Titre de l'accueil |
| `title` | 20 | Titres d'écran |
| `korean-xl` | 40 | Mot de l'interro |
| `body` | 16 | Texte courant, bulles |
| `caption` | 13 | Romanisation, traductions, puces |

## Formes et composants

- Rayons : bulles et cartes `rounded-2xl` (16), boutons principaux `rounded-2xl`, puces et micro `rounded-full`.
- Vocabulaire : onglets segmentés « Mes mots » / « À revoir », cartes mot + romanisation + traduction, bouton lecture et coche verte, bouton « Lancer une interro ».
- Interrogation des mots (`app/interrogation.tsx`) : choix du sens (coréen → français, français → coréen, mélangé), grande carte du mot en `korean-xl` (ou en français), bouton « Voir la réponse » qui retourne la carte (traduction + romanisation), puis deux boutons « À revoir » (clair) et « Je savais » (violet) ; même barre `3 / 10` que l'interro.
- Interro : barre de progression + compteur `3 / 5`, carte du mot avec lecture, 4 options, retour vert ou rouge, bouton « Suivant → ».
- Leçon : pastille « TOPIK I · Unité · durée », titre centré, carte Objectifs violet clair, exemples en `ExampleCard` (coréen, romanisation, écoute, traduction, contexte), mots en `WordCard` sans coche, grammaire en `GrammarCard`, bouton fixé en bas.
- Exercices de leçon : même mise en page que l'interro ; pastille du type d'exercice dans la carte de question, `QuizOption` pour les choix, `AnswerInput` pour les réponses libres, bouton « Vérifier » puis « Suivant ».
- Bilan d'unité : même mise en page que l'interro (barre + « 1 / 5 », question en carte grise, `QuizOption`, `ExplanationBanner`, « Suivant »).
- Résultat d'interro et de bilan : `ResultSummary` (pastille trophée ou recommencer, 잘했어요!, score avec barre).
- Romanisation : `features/vocab/romanize.ts` (romanisation révisée simplifiée) quand le contenu n'en fournit pas.
- Progrès : carte violette avec la série (flamme) et les 7 derniers jours, tuiles de statistiques deux par deux, progression de l'unité, activité récente.
- Barre d'onglets : Programme, Vocabulaire, Progrès (icônes au trait, actif en violet).
