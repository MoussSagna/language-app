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
| `surface` | `#F4F2FA` | Bulles de Claude, cartes, champs |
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
- Bulle de Claude : avatar rond à gauche, fond `surface`, coréen + romanisation en `muted`, bouton lecture ▶ violet.
- Bulle de l'apprenant : alignée à droite, fond `primary`, texte blanc.
- Sous le fil : puces « Je n'ai pas compris » et « Aide ».
- Barre de saisie : bouton `+`, champ « Écrire en coréen… », bouton micro rond violet.
- Traduction : panneau du bas (bottom sheet) avec la dernière réplique, sa traduction et « Compris ! ».
- Vocabulaire : onglets segmentés « Mes mots » / « À revoir », cartes mot + romanisation + traduction, bouton lecture et coche verte, bouton « Lancer une interro ».
- Interro : barre de progression + compteur `3 / 5`, carte du mot avec lecture, 4 options, retour vert ou rouge, bouton « Suivant → ».
- Barre d'onglets : Chat, Vocabulaire, Progrès, Profil (icônes au trait, actif en violet).
