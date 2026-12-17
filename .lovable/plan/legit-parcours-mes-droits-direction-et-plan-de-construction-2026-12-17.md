# Legit, parcours « Mes droits » : direction et plan de construction

## 1. La direction : « une page blanche qui répond »

**Ambiance.** Du blanc, de l'encre, beaucoup d'air, et une seule touche de #3C00CF par écran : ce qui est choisi ou actif. Aucun dégradé, aucune ombre décorative, aucun aplat de couleur. Le sérieux vient de la netteté (alignement à gauche, filets fins), la chaleur vient du mouvement (chaque appui répond).

**Typographie.** Poppins seule, hébergée dans l'app (aucun appel vers un service de polices).
- Question : 700, 28/34, encre #0F172A, alignée à gauche, en haut.
- Réponses : 600, 17/24. Texte courant : 400, 16/24 (jamais moins de 16 px dans un champ, pour éviter le zoom d'iOS).
- Saisies de date et de nombre : 700, 32 px, chiffres à largeur fixe. Le chiffre tapé est le héros de l'écran.

**Rythme.** Un choix tapé fait avancer tout seul. Une saisie fait apparaître une pilule « Continuer » collée au-dessus du clavier. Aucun faux temps de calcul, aucun écran d'attente.

**Transitions (moins de 400 ms en tout).**
- 0 à 150 ms : la ligne choisie s'enfonce puis revient (le seul rebond), son bord et sa coche passent au violet.
- 150 à 400 ms : l'écran sort en fondu vers le haut (16 px), le suivant monte du bas (24 px) ; la barre du bas se remplit pendant ce temps. Sens inversé au retour.
- Mouvement réduit : fondu de 150 ms, rien ne se déplace, le rouleau d'organismes est figé sur trois tuiles.

**Les deux moments forts (environ 900 ms, un appui les passe).**
- Toi vers Tes besoins : le premier segment de la barre se ferme, sa coche se dessine, le nom « Tes besoins » s'allume, les six tuiles arrivent l'une après l'autre.
- Ta vie vers Tes droits : les quatre segments se rejoignent en un seul trait qui monte et devient le soulignement du titre d'arrivée.

**La frise de vie.** Un trait de 1 px et quelques repères en icônes, en #E2E8F0, sans texte, cachée aux lecteurs d'écran. Elle glisse de quelques pixels à chaque écran, en boucle : elle ne mesure rien.

## 2. Ce que je prends aux références, et ce que je laisse

| Référence | Je prends | Je laisse |
|---|---|---|
| Typeform | Une question, l'appui qui enchaîne, Entrée pour valider, touches 1 à 9 au clavier | Le texte centré géant, la barre en haut |
| Duolingo, Headspace | L'appui qui répond tout de suite, le passage d'étape fêté | Mascotte, confettis, sons, ton enfantin |
| GOV.UK, DSFR | Une chose par page, la question comme titre, l'erreur attachée au champ, les mots exacts | L'austérité visuelle, la date en trois champs |
| Monzo, Revolut | La confiance dite au moment où on demande (le cadenas), les grands chiffres | Les écrans de promesse avant de commencer |

## 3. Les écrans

1. **Départ.** Un seul rouleau vertical de tuiles d'organismes, façon machine à sous, à gauche du titre : une fenêtre de trois tuiles, celle du milieu nette, les deux autres à demi coupées par le bord. Le rouleau avance d'une tuile à la fois et se pose (toutes les 1,6 s environ), avec un petit bouton pause exigé par l'accessibilité. À droite, le titre « Trouve les aides faites pour toi ». Texte à 200 % : le rouleau passe au-dessus du titre pour que rien ne se coupe. Les quatre étapes sont la barre du bas elle-même, au repos. Bouton « C’est parti ».
2. **Toi.** Questions du moteur jusqu'à la situation incluse. À la première : une carte au-dessus de la barre, œil barré qui devient cadenas, avec la phrase exacte de la règle 7. Elle se range ensuite en un petit cadenas en haut à droite, qu'on peut rouvrir.
3. **Tes besoins.** Titre « Choisis jusqu’à trois besoins », six tuiles (icône teintée, libellé du contrat), trois points qui se remplissent. Au troisième, les autres tuiles s'éteignent (texte toujours lisible) ; un appui dessus fait réagir les trois points et le dit au lecteur d'écran. « Continuer » dès un choix, « Tout voir » toujours là.
4. **Ta vie.** Questions suivantes jusqu'à null. Titre : le libelle, tel quel.
5. **Tes droits.** Titre « Tu as probablement droit à N aides » (« 1 aide » au singulier ; à zéro, la phrase provisoire fournie par le faux moteur, voir section 5) (N : lignes « À demander » et « Automatique » des besoins choisis), puis les lignes rangées par besoin choisi : nom, organisme, étiquette. Statut calculé strictement selon la table du contrat. Dans un groupe : À demander, Automatique, À vérifier, Pas pour toi ; un prêt jamais en premier. Aucun montant affiché.

**La barre du bas.** Quatre segments nommés. Comme le total est inconnu, chaque réponse remplit un tiers de ce qui reste du segment en cours ; le segment ne se ferme qu'au vrai passage d'étape. Revenir en arrière la fait reculer. Elle annonce l'étape en cours aux lecteurs d'écran.

**Retour.** Flèche en haut à gauche, et le bouton retour du téléphone. L'app garde sa propre pile (question, saisie, réponses d'avant), sans jamais lire les clés de `reponses` : le vrai moteur les range autrement que le faux (visible dans `reponses_finales`).

## 4. Les composants (un fichier chacun)

Ossature
- `Parcours` (chef d'orchestre : étape, pile de retour, appels au moteur)
- `EcranDepart`, `EcranQuestion`, `EcranBesoins`, `EcranArrivee`
- `BarreEtapes`, `EnTete` (retour, cadenas), `FriseDeVie`, `TransitionEcran`, `PassageEtape`

Départ
- `RouleauOrganismes`, `TuileOrganisme`

Questions : un composant par Format
- `QuestionDate`, `QuestionCommune`, `QuestionChoixUnique`, `QuestionMoisAnnee`, `QuestionNumerique`, `QuestionOuiAvecDateOuNon`, `QuestionOuiAvecDateNonOuInconnu`

Saisies : un composant par Saisie
- `ChampDate` (barres posées seules, clavier numérique), `ChampMois`, `ChampNombre` (virgule, clavier décimal), `ChampCommune` (suggestions dès la deuxième lettre, accents et majuscules retirés avant l'appel)

Briques
- `ListeChoix`, `BoutonChoix`, `ChoixDiscret` (« Je préfère ne pas répondre », dernier, plus petit, jamais caché), `AideRepliable` (le « ? »), `MessageRefus`, `ReponseRare` (phrase + « Continuer »), `NoteMoteur`, `CartePromesse` (œil vers cadenas), `BoutonPilule`
- `TuileBesoin`, `CompteurBesoins`, `GroupeBesoin`, `LigneAide`, `EtiquetteStatut`

## 5. Détails techniques

- App web, tout dans le navigateur, une seule page. Réponses en mémoire seulement : recharger la page efface tout, c'est voulu. Rien dans l'adresse, rien de stocké, aucun cookie, aucune mesure d'audience, pas de Lovable Cloud.
- `src/moteur/contrat.ts` : copie exacte de 3-contrat-moteur.ts. `src/moteur/faux-moteur.ts` : rejoue le JSON, avec la date future refusée, le revenu au-dessus de 5 000 en réponse rare, et la liste des huit communes. `src/moteur/index.ts` : le seul endroit où l'on branche un moteur.
- Zéro aide : la phrase « [TEST] Aucune aide trouvée » est écrite dans `faux-moteur.ts` et nulle part ailleurs. L'interface `MoteurAides` n'a pas de place pour elle et je ne la modifie pas : le faux moteur l'expose à côté, et `src/moteur/index.ts` la transmet à l'écran d'arrivée, qui l'affiche sans la connaître. Avec le profil d'exemple, le cas se voit en choisissant seulement « Avoir plus d’argent ».
- `src/styles/jetons.css` : toutes les couleurs, tailles, rayons, durées et courbes. Rien en dur dans les composants.
- `src/parcours/statut.ts` (table du contrat), `etapes.ts` (la frontière « situation », seul code de question connu de l'app), `icones-reponses.ts` (icône par réponse, purement décoratif ; sans entrée, pas d'icône).
- Dépendances : Poppins hébergée, Lucide. Animations en CSS et Web Animations API.
- Dans le champ, l'app ne juge que ce qui est impossible à convertir (date incomplète ou inexistante). Tout le reste est jugé par le moteur.

## 6. Choix validés

1. **Noms du rouleau de départ** : un petit fichier modifiable, avec des noms qui figurent tels quels dans le résultat du moteur (STIB, SNCB, Actiris, Bruxelles Formation, VIVAQUA, CAPAC).
2. **Banc d'essai hors parcours** (adresse `/banc`), nourri de questions marquées [TEST] rangées à côté du faux moteur : il montre chaque Format et chaque Saisie, dont `oui_avec_date_non_ou_inconnu`, absent du jeu d'exemple.
3. **Pas de symbole monétaire dans le champ nombre** : le contrat ne distingue pas un montant d'un compte de personnes.
4. **Titre d'arrivée** : « 1 aide » au singulier ; zéro aide, « [TEST] Aucune aide trouvée » venue du faux moteur, en attendant ta phrase.
5. **Une `note` du moteur** s'affiche en bandeau discret sur l'écran suivant, puis disparaît.
6. **Icônes devant les réponses** : les questions du jeu d'exemple sont couvertes ; les autres s'affichent sans icône tant que la table n'est pas complétée.

## 7. Ordre de construction

1. Jetons, police, ossature, moteur (contrat, faux moteur) avec ses tests.
2. Barre du bas, transitions, écran de question et les sept formats.
3. Départ, besoins, arrivée, les deux passages d'étape, la frise.
4. Banc d'essai, mouvement réduit, clavier, lecteur d'écran, texte à 200 %.
5. Vérification point par point de la liste « Avant de dire fini » (console, réseau, contrastes, cibles, recherche de textes de droit dans le code, captures 390 × 844 de chaque écran), puis les cinq lignes d'améliorations possibles.
