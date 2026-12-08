---
name: Escape the Brainrot
description: Back-office d'accueil d'un escape game, habillé d'un donjon néon violet-noir.
colors:
  dungeon-night: "#0e0718"
  dungeon-haze: "#120a20"
  crypt-surface: "#170e27"
  crypt-surface-raised: "#1f1434"
  crypt-surface-high: "#2a1c45"
  vault-line: "#34245a"
  vault-line-strong: "#4d3585"
  ghost-text: "#f3ecff"
  ghost-text-dim: "#b8a7d8"
  ghost-text-faint: "#8d7cb0"
  parchment-cream: "#f6ead6"
  neon-violet: "#a46bff"
  neon-violet-deep: "#8b47ff"
  brand-magenta: "#ff4fd8"
  torch-gold: "#ffc94d"
  exit-green: "#3ee08f"
  alarm-rose: "#ff5c7a"
typography:
  display:
    fontFamily: "Lilita One, Nunito, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Lilita One, Nunito, sans-serif"
    fontSize: "2.1rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.01em"
  title:
    fontFamily: "Lilita One, Nunito, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.01em"
  figure:
    fontFamily: "Lilita One, Nunito, sans-serif"
    fontSize: "2.3rem"
    fontWeight: 400
    lineHeight: 1.1
    fontFeature: "\"tnum\""
  body:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 800
    lineHeight: 1.3
rounded:
  slot: "8px"
  sm: "9px"
  nav: "11px"
  md: "14px"
  pill: "999px"
spacing:
  xs: "0.35rem"
  sm: "0.6rem"
  md: "0.9rem"
  lg: "1.25rem"
  xl: "1.6rem"
components:
  button-primary:
    backgroundColor: "{colors.neon-violet-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "0 1rem"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.neon-violet}"
  button-secondary:
    backgroundColor: "{colors.crypt-surface-raised}"
    textColor: "{colors.ghost-text}"
    rounded: "{rounded.sm}"
    padding: "0 1rem"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.crypt-surface-high}"
  button-danger:
    backgroundColor: "transparent"
    textColor: "{colors.alarm-rose}"
    rounded: "{rounded.sm}"
    padding: "0 1rem"
    height: "40px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ghost-text-dim}"
    rounded: "{rounded.sm}"
    padding: "0 1rem"
    height: "40px"
  button-sm:
    padding: "0 0.7rem"
    height: "32px"
  input:
    backgroundColor: "{colors.dungeon-night}"
    textColor: "{colors.ghost-text}"
    rounded: "{rounded.sm}"
    padding: "0 0.8rem"
    height: "42px"
  panel:
    backgroundColor: "{colors.crypt-surface}"
    rounded: "{rounded.md}"
    padding: "1.15rem 1.25rem"
  kpi:
    backgroundColor: "{colors.crypt-surface}"
    textColor: "{colors.parchment-cream}"
    typography: "{typography.figure}"
    rounded: "{rounded.md}"
    padding: "1rem 1.2rem"
  badge-green:
    textColor: "{colors.exit-green}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.6rem"
  badge-gold:
    textColor: "{colors.torch-gold}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.6rem"
  badge-violet:
    textColor: "{colors.neon-violet}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.6rem"
  badge-red:
    textColor: "{colors.alarm-rose}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.6rem"
  nav-item:
    textColor: "{colors.ghost-text-dim}"
    rounded: "{rounded.nav}"
    padding: "0.7rem 0.9rem"
  nav-item-active:
    backgroundColor: "{colors.neon-violet-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.nav}"
  tab-active:
    backgroundColor: "{colors.neon-violet-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.slot}"
    padding: "0.35rem 0.8rem"
  timeline-now-pill:
    backgroundColor: "{colors.brand-magenta}"
    textColor: "#2a0622"
    rounded: "{rounded.pill}"
    padding: "0.1rem 0.5rem"
---

# Design System: Escape the Brainrot

## Overview

**Creative North Star: "Le donjon néon du comptoir"**

Un outil de travail quotidien éclairé comme un couloir de donjon : nuit violet-noir, panneaux de pierre violette bordés d'un filet lumineux, et une seule lumière vive par intention (violet pour agir, or pour ce qui est en cours ou rapporte, vert pour ce qui est libre ou réussi, rose-rouge pour ce qui est annulé ou raté, magenta pour la marque et l'instant présent). La personnalité « admin abuse » de la marque vit dans les titres crème en Lilita One, le trou de serrure doré de chaque en-tête et l'arche de pierre du bandeau d'accueil ; les données, elles, restent en Nunito, sobres et tabulaires.

La densité est celle d'un back-office : panneaux serrés, listes à filets, tableaux compacts, frise horaire par salle. L'atmosphère se joue dans la lumière (lueurs radiales en fond, halos colorés sous les éléments actifs), jamais dans du décor qui gênerait la lecture d'un créneau ou d'un chiffre. Tout ornement est dessiné en SVG original : arche, briques, chaînes, cadenas, trou de serrure.

Le monde est épinglé par les images de référence de l'utilisateur (Neon Dungeon Challenge, Neon Brainrot Escape Dashboard) et par son logo. Ces références contiennent des personnages de mèmes tiers : ils ont été délibérément écartés et ne doivent jamais être reproduits.

**Key Characteristics:**
- Thème sombre unique (`color-scheme: dark`), fond violet-noir baigné de lueurs radiales violettes et magenta.
- Panneaux violets en dégradé vertical, filet violet translucide, reflet interne en haut.
- Couleur = état : chaque teinte vive porte un sens métier fixe.
- Titres crème en Lilita One, texte et données en Nunito, chiffres tabulaires.
- Iconographie au trait (Lucide) et ornements SVG originaux ; aucun personnage de mème.
- Geste signature : la ligne « maintenant » magenta qui pulse à travers la frise horaire.

## Colors

Une nuit violette profonde sur laquelle un petit nombre de néons saturés codent chacun un état précis.

### Primary
- **Violet néon** (neon-violet) : la couleur de l'action et de la sélection. Filets des panneaux (à 42 % d'opacité), bordure au survol des boutons, focus des champs (avec un halo `violet-soft` à 16 %), icônes de titre de panneau, liens, flèche des listes déroulantes, créneaux réservés de la frise.
- **Violet profond** (neon-violet-deep) : le fond plein des éléments actifs : bouton principal, entrée de navigation active, onglet actif, action rapide principale. Toujours accompagné du halo `--glow`.

### Secondary
- **Magenta marque** (brand-magenta) : la marque et le présent. Ligne et pastille « maintenant » de la frise, accroche « admin abuse » du rail, halo du logo, sélection de texte, lueurs d'ambiance secondaires du fond.

### Tertiary
- **Or de torche** (torch-gold) : « en partie » et chiffre d'affaires. Créneaux en cours, indicateur CA, premier du classement, trou de serrure des en-têtes, anneau de focus clavier global, contour du créneau sélectionné.
- **Vert sortie** (exit-green) : « libre » et « réussi ». Créneaux ouverts (contour pointillé), salles disponibles, équipes sorties, messages de succès.
- **Rose alarme** (alarm-rose) : « annulé » et « raté ». Créneaux annulés (barrés), équipes enfermées, boutons destructifs, messages d'erreur métier.

Chaque teinte d'état a sa version douce à 14 % d'opacité (`--green-soft`, `--gold-soft`, `--red-soft`) pour les fonds de badges et de messages, avec une bordure de la même teinte à 30-45 %.

### Neutral
- **Nuit du donjon** (dungeon-night) : fond des champs, des onglets, des actions rapides ; base du dégradé du rail.
- **Brume du donjon** (dungeon-haze) : fond de page sous les lueurs radiales.
- **Surface de crypte**, **relevée**, **haute** (crypt-surface, -raised, -high) : trois paliers tonaux pour cartes d'indicateurs, boutons secondaires, survols et squelettes de chargement.
- **Filet de voûte** (vault-line) : séparateurs de listes et de tableaux, bordures discrètes. **Filet fort** (vault-line-strong) : bordures de boutons et champs, barre de défilement.
- **Texte fantôme** (ghost-text, -dim, -faint) : texte principal, texte secondaire et libellés, métadonnées et en-têtes de colonnes.
- **Crème parchemin** (parchment-cream) : réservée aux titres en Lilita One et aux grands chiffres, en écho au logo.

### Named Rules
**La règle Une couleur, un sens.** Vert, or, rose-rouge et magenta ne sont jamais décoratifs : vert = libre/réussi, or = en cours/CA, rose-rouge = annulé/raté, magenta = marque/maintenant. Un nouvel état réutilise une de ces significations ou n'a pas de couleur vive.

**La règle Le néon se mérite.** Un fond violet plein avec halo ne marque qu'un élément actif ou l'action principale d'une zone ; jamais deux actions principales côte à côte.

## Typography

**Display Font:** Lilita One (repli Nunito, sans-serif), auto-hébergée
**Body Font:** Nunito variable 400-800 (repli system-ui, sans-serif), auto-hébergée

**Character:** Lilita One, grasse et ronde, donne la voix « jeu » du logo aux titres et aux grands chiffres ; Nunito, arrondie mais très lisible, porte tout le travail : libellés, tableaux, formulaires.

### Hierarchy
- **Display** (400, 2.6rem, 1.05) : uniquement le titre du bandeau d'accueil du tableau de bord (2rem sous 900px).
- **Headline** (400, 2.1rem, 1.05) : titre de page (`h1`), précédé du trou de serrure doré.
- **Title** (400, 1.3rem, 1.15) : titres de panneaux (`h2`), avec icône violette de 20px ; `h3` à 1.05rem.
- **Figure** (Lilita One 400, 2.3rem, 1.1, chiffres tabulaires) : valeurs des indicateurs ; rang et score du classement en 1.5-1.6rem.
- **Body** (400, 15px, 1.5) : texte courant ; tableaux à 0.93rem ; sous-titre de page à 1.02rem.
- **Label** (800, 0.8rem) : badges, en-têtes de colonnes ; libellés de champs à 0.85rem/700. Pas de capitales forcées, pas d'espacement élargi.

### Named Rules
**La règle Crème pour la voix, Nunito pour les faits.** Lilita One ne sert qu'aux titres `h1-h3`, aux grands chiffres et à l'accroche du rail ; jamais à un libellé, un bouton ou une cellule de tableau.

**La règle Chiffres alignés.** Toute valeur numérique comparable (heures, montants, compteurs) porte `tabular-nums`.

## Layout

Coque en deux colonnes : rail gauche collant de 250px (logo, navigation, accroche en pied) et zone de contenu fluide (marges 1.6rem 1.8rem). Les pages de travail suivent un même schéma « liste + panneau latéral » : une colonne principale fluide et une colonne de détail/formulaire de 340-380px (planning 340, salles et réservations 360, parties 380) ; le staff partage en 0.9fr/1.1fr. Le tableau de bord empile bandeau, rangée de 4 indicateurs, frise + colonne latérale (2.6fr / min 290px), puis trois colonnes.

Rythme : 1.25rem entre panneaux et colonnes, 0.9rem entre champs, 0.6rem entre boutons, 1rem sous un en-tête de panneau. Les listes respirent par filets `vault-line` et lignes de 0.6-0.7rem, pas par des cartes imbriquées.

Responsive : sous 1280px le tableau de bord passe la frise en pleine largeur et le bas en deux colonnes ; sous 1100px chaque page de travail passe en une colonne ; sous 900px les indicateurs passent à 2 colonnes et l'illustration disparaît ; sous 860px le rail devient une barre horizontale en tête et l'accroche se masque. La frise défile horizontalement (piste d'au moins 640px, colonne de salle de 176px) plutôt que de se comprimer.

## Elevation & Depth

Profondeur hybride : paliers tonaux pour la structure, lumière colorée pour le sens. Les surfaces ne flottent pas par ombres grises ; elles émettent. Un panneau combine un reflet interne en haut, un halo violet diffus dessous et une ombre noire d'ancrage. Les éléments actifs et les états importants projettent un halo de leur propre couleur.

### Shadow Vocabulary
- **Ancrage** (`box-shadow: 0 10px 30px -12px rgb(0 0 0 / 0.7)`) : ombre de base des panneaux.
- **Panneau lumineux** (`box-shadow: inset 0 1px 0 rgb(214 186 255 / 0.14), 0 14px 34px -18px rgb(139 71 255 / 0.55), 0 10px 30px -12px rgb(0 0 0 / 0.7)`) : tout panneau.
- **Halo néon** (`box-shadow: 0 8px 28px -10px rgb(164 107 255 / 0.55)`) : bouton principal, navigation active, onglet actif, action rapide principale.
- **Halo d'état** (`box-shadow: 0 6px 18px -8px <couleur d'état à 0.9>`) : créneaux réservés (violet) et en cours (or), avatars, vignettes de salles ; variante `0 10px 28px -16px` pour les indicateurs.
- **Pulsation « maintenant »** (`box-shadow: 0 0 14px 2px rgb(255 79 216 / 0.65)` jusqu'à `0 0 22px 4px rgb(255 79 216 / 0.85)`, 2.6s) : réservée à la ligne du présent.

### Named Rules
**La règle Ça brille parce que c'est vivant.** Un halo coloré signale un élément actif, sélectionné ou en cours ; un élément au repos n'a que l'ancrage noir.

## Shapes

Coins arrondis francs, cohérents avec la rondeur de Lilita One : 14px pour panneaux, bandeau et indicateurs ; 11-12px pour navigation, onglets et actions rapides ; 9px pour boutons, champs et messages ; 8px pour créneaux de frise et lignes survolées ; pilule pour badges et pastille « maintenant » ; cercle pour avatars. Les bordures sont des filets de 1px (1.5px pour les indicateurs), toujours teintés (violet, état ou voûte), jamais gris neutres. Les seules silhouettes figuratives sont les SVG originaux : arche en plein cintre, trou de serrure, chaînes, cadenas.

## Components

### Buttons
Tactiles et lumineux, gras (700), sans capitales.
- **Shape :** coins doux (9px), hauteur 40px, 32px en petit format, carré 40px pour icône seule.
- **Primaire :** violet profond plein, filet violet, texte blanc, halo néon ; survol vers le violet néon.
- **Secondaire :** surface relevée, filet fort ; survol vers la surface haute avec filet violet.
- **Danger :** transparent, texte et filet rose alarme ; survol en fond rose doux. **Fantôme-danger** : discret au repos (texte faint), rose au survol et au focus.
- **Fantôme :** transparent, texte atténué ; survol en surface relevée.
- **États :** enfoncé 1px vers le bas ; désactivé à 45 % d'opacité ; transitions 0.2s en `ease-out` expo.

### Chips / Badges d'état
- **Style :** pilule, label 800, point coloré de 7px en tête, fond de la teinte à 14-16 %, filet de la teinte à 30-35 %.
- **Variantes :** vert (libre, sortie), or (en partie), violet (réservé), rouge (annulé, enfermée), atténué (fermée).

### Cards / Containers
- **Panneau :** coins 14px, dégradé vertical `#26183f` vers `#1a1030`, filet violet à 42 %, ombre « panneau lumineux », marges 1.15rem 1.25rem. En-tête : titre crème avec icône violette, actions à droite.
- **Indicateur :** surface de crypte, filet 1.5px et halo de la couleur de l'indicateur, chiffre crème (or pour le CA).
- **Bandeau d'accueil :** dégradé violet à 120° avec lueurs radiales violette et or, illustration SVG de l'arche à droite.

### Inputs / Fields
- **Style :** fond nuit du donjon, filet fort, coins 9px, hauteur 42px ; libellé au-dessus en 0.85rem/700 atténué.
- **Focus :** filet violet néon + anneau `0 0 0 3px` violet doux ; ailleurs, focus clavier par contour or de 2px décalé de 2px.
- **Listes déroulantes :** chevron violet en SVG inline ; sélecteurs de date en thème sombre avec icône teintée violet.
- **Erreur :** message `notice-error` (fond rose doux, texte `#ffd3dc`, filet rose) placé à côté de l'action, avec le texte du backend tel quel.

### Navigation
- **Rail :** fond en dégradé nuit avec lueur violette en haut, logo raster avec halo magenta (légère rotation au survol), 6 entrées icône + libellé en 1rem/700.
- **États :** repos texte atténué ; survol surface relevée ; actif violet profond plein, filet violet, texte blanc, halo néon.
- **Pied :** accroche « admin abuse » en Lilita One magenta inclinée de -3°, sous-ligne Nunito faint.
- **Mobile (<860px) :** barre horizontale qui passe à la ligne, logo à 150px, pied masqué.

### Onglets et bascules
- **Onglets :** rail en creux (fond nuit, filet voûte, 11px) ; onglet actif violet profond avec halo.
- **Bascule sortie/enfermée :** deux moitiés, état actif en vert doux ou rose doux.

### Frise horaire (composant signature)
Une ligne par salle (vignette teintée + nom + badge), piste horaire avec graduations violettes translucides. Créneaux à coins 8px : réservé en dégradé violet avec halo, ouvert en vert à contour pointillé, annulé en rose barré, en cours en dégradé or avec halo ; sélectionné entouré d'or. La ligne « maintenant » magenta de 2px, avec sa pastille horaire, traverse toutes les salles et pulse. Une légende reprend les quatre états sous la frise.

### Vignettes de salle et avatars
Vignette carrée à coins 11px : dégradé radial d'une teinte dérivée de l'identifiant de la salle, icône Lucide thématique (porte, fantôme, fiole, crâne, clé, cerveau). Avatars de maîtres du jeu : cercle en dégradé violet, initiales blanches 800.

## Do's and Don'ts

### Do:
- **Do** coder chaque état métier par sa couleur fixe : vert libre/sortie, or en cours/CA, rose-rouge annulé/enfermée, violet réservé/sélection, magenta maintenant.
- **Do** mettre tout nouveau contenu dans un panneau (coins 14px, dégradé violet, filet violet à 42 %, ombre « panneau lumineux ») et séparer les lignes par des filets `vault-line`.
- **Do** réserver Lilita One crème aux titres et aux grands chiffres ; tout le reste en Nunito.
- **Do** afficher les erreurs du backend telles quelles dans un message `notice-error` à côté de l'action.
- **Do** dessiner tout ornement en SVG original (arche, trou de serrure, chaînes, cadenas) dans la palette du système.
- **Do** donner aux éléments actifs le halo de leur couleur, et respecter `prefers-reduced-motion` (animations et transitions coupées).

### Don't:
- **Don't** reproduire un personnage, un visuel ou un asset de mème ou de jeu existant, même présent dans les images de référence de l'utilisateur ; l'univers est original.
- **Don't** utiliser une couleur d'état comme décoration ou pour un sens différent de celui qui lui est attribué.
- **Don't** introduire de thème clair, de gris neutres ou de surfaces blanches : chaque neutre est teinté violet.
- **Don't** utiliser Lilita One pour des boutons, libellés, badges ou cellules de tableau.
- **Don't** placer deux actions principales violettes pleines côte à côte dans une même zone.
- **Don't** laisser l'ambiance (lueurs, illustrations) réduire la lisibilité d'un créneau ou d'un chiffre ; l'illustration du bandeau disparaît avant que la donnée ne se tasse.
