# Journal des prompts – Site vitrine ScoutPro

**Étudiant :** Tariq Ait Oumalou – M2 STAPS Management des Organisations Sportives, Université Paris Nanterre
**LLM utilisé :** Claude (Anthropic), en mode agent dans le navigateur (Claude in Chrome), qui crée les fichiers et manipule Google Forms directement.
**Autres outils :** Google Forms et Google Sheets (formulaire et suivi des leads), Pexels (photos libres de droits), Playwright (rendu des maquettes en image et tests d'affichage).

---

## Étape 1 – Cadrage et choix du thème

**Prompt 1** (avec l'énoncé du TP en PDF joint)

> « deuxième rendu à faire, gère tout de A à Z comme le dit l'énoncé et les attendus pour avoir la note maximum »

**Ce que la réponse a apporté :** le LLM a relevé les points notés (12 points sur la démarche marketing) et a proposé trois thèmes : mon activité de préparation physique, un projet fictif ou ScoutPro.
**Ce que j'ai décidé :** j'ai choisi ScoutPro, mon projet d'outil de scouting, parce que c'est un projet réel que je peux défendre à l'oral. Le LLM a signalé qu'un projet fictif risquait des chiffres jugés « inventés ».

**Prompt 2** (réponse au choix proposé)

> « ScoutPro »

**Ce que la réponse a apporté :** le LLM est reparti des informations réelles du projet (fondateur seul, lancé en 2026, prototype avec base joueurs, rapports, shortlists et statistiques, testé par plusieurs scouts, pas encore de client payant) pour construire la cible, la proposition de valeur et le pipeline.
**Ce que j'ai dû vérifier ou corriger :** dans la première version, le LLM a affiché des tarifs provisoires (9 € et 19 €/mois), présentés comme « prévus au lancement ».

**Prompt 3** (réponses à trois questions du LLM : tarifs, e-mail de contact, mise en ligne)

> « Garder 9 € / 19 € » – « Autre adresse » – « Non, zip seulement »

puis, pour l'adresse :

> « taitoumalou@gmail.com »

**Ce que la réponse a apporté :** l'adresse de contact a été remplacée sur les 8 pages et le rendu reste un zip, comme le demande l'énoncé.
**Ce que j'ai dû corriger ensuite :** les tarifs à 9 € et 19 € ne correspondaient pas à ceux de l'application réelle (voir prompt 4). Ils ont été remplacés par les vrais tarifs de scoutpro.fr.

---

## Étape 1 bis – Reprendre l'identité visuelle de l'application

**Prompt 4**

> « je veux que tu reprennes exactement la même DA que mon site : https://scoutpro.fr, que ce soit la même typo, la même mise en page… tout en respectant bien sûr les consignes du prof »

**Ce que la réponse a apporté :** le LLM a analysé la page scoutpro.fr (styles calculés dans le navigateur) et a reproduit : fond noir-vert `#050A07` avec grille fine, vert `#27AE60` en dégradé vers `#6EE7A0`, police système (SF Pro / Segoe UI / Roboto), grands titres avec une deuxième ligne en dégradé vert, petits titres en majuscules précédés d'un trait, boutons « pilule » avec halo vert, cartes translucides à coins arrondis (24 px), tutoiement.
**Ce que j'ai dû vérifier ou corriger :**
- En lisant le site réel, les vraies offres sont apparues : Découverte gratuite, Scout 14,90 €, Club 59 €, Académie 149 €/mois, 14 jours d'essai gratuit. Les tarifs provisoires ont été supprimés et la page Offres, la FAQ, le pipeline et les objectifs de la page Informations ont été mis à jour.
- Les fonctionnalités ont été alignées sur l'application (analyse 5 dimensions, rapport en 2 minutes, PDF et partage par lien, application installable) au lieu de la description d'avant.
- Le Google Forms a été harmonisé : tutoiement, plus de mention de « bêta », options et message de confirmation adaptés à l'essai gratuit.
- Les maquettes d'interface ont été régénérées dans la nouvelle palette, avec les 5 dimensions.
- La police reste une police système : pas de police externe, donc le site fonctionne toujours hors connexion comme le demande l'énoncé.

---

## Étape 1 ter – Ajustement de la mise en page

**Prompt 5**

> « premier : centre tous les textes pour que ça fasse plus propre »

**Ce que la réponse a apporté :** titres, petits titres, introductions, cartes, boutons et chiffres clés sont désormais centrés sur toutes les pages, avec une seule règle ajoutée dans `style.css`.
**Ce que j'ai dû arbitrer :** le LLM a signalé que centrer de longs paragraphes, des listes et des tableaux les rend plus difficiles à lire. J'ai donc gardé alignés à gauche les listes à coches, les tableaux de la page Informations, les réponses de la FAQ et le contenu des cartes d'offres. Un effet de bord a aussi été corrigé : les étiquettes « Persona principal / secondaire » avaient disparu après le changement.

---

## Étape 1 quater – Animations au défilement

**Prompt 6**

> « je veux que quand je défile sur le site, ça apparaisse de manière plus élégante, comme sur le site de base scoutpro.fr »

**Ce que la réponse a apporté :** le LLM a relevé l'effet utilisé sur scoutpro.fr (chaque bloc monte de 34 px en apparaissant, en 0,8 s, avec un décalage de 0,1 à 0,34 s entre les éléments) et l'a reproduit avec un petit fichier `js/animations.js` (IntersectionObserver) et des classes dans `style.css`.
**Ce que j'ai vérifié :** sur les 8 pages, tous les éléments finissent bien par s'afficher (aucun bloc ne reste caché), sans erreur JavaScript. Sans JavaScript, ou si l'utilisateur a activé « réduire les animations » sur son appareil, le site s'affiche normalement, sans animation. Le JavaScript est facultatif selon l'énoncé et reste dans l'archive, donc le site fonctionne toujours hors connexion.

---

## Étape 2 – Stratégie marketing (page Informations)

Contenu produit à partir des prompts 1 et 2 : personas, objectifs SMART, définition du lead, pipeline, KPI, acquisition, budget, RGPD, risques.

**Analyse critique :**
- Les volumes (900 visiteurs, 45 leads, 13 démos, 5 clients) ont été volontairement gardés bas : ScoutPro vise une niche et je suis seul sur le projet. Les taux sont cohérents d'une étape à l'autre (45 × 50 % ≈ 22 ; 22 × 60 % ≈ 13 ; 13 × 40 % ≈ 5).
- Concurrents : le LLM est resté sur des acteurs connus (Wyscout / Hudl, Transfermarkt, tableurs) sans inventer leurs prix.
- Une colonne « Décision si hors cible » a été ajoutée au tableau des KPI pour que chaque indicateur serve à décider, comme le demande l'énoncé.

---

## Étape 3 – Google Forms

Le formulaire a été créé directement dans mon compte Google par le LLM, puis vérifié.

**Analyse critique :**
- 12 questions (maximum autorisé), dont 9 à choix pour faciliter l'analyse.
- Chaque question sert une rubrique de la page Informations : profil et niveau → cible ; attente et échéance → qualification du lead (chaud, tiède, froid) ; origine → mesure des canaux d'acquisition.
- Validation « adresse e-mail » sur la question 2, téléphone facultatif, case de consentement obligatoire, case newsletter séparée et facultative (RGPD).
- Message de confirmation personnalisé et tableur Google Sheets relié pour suivre les leads.
- Accès vérifié sans connexion à un compte Google.

---

## Étape 4 – Code HTML/CSS et images

**Analyse critique :**
- 8 pages HTML, une seule feuille `css/style.css`, menu identique sur toutes les pages, menu burger en CSS pur sur mobile ; le seul JavaScript sert aux animations d'apparition (prompt 6).
- Polices Google Fonts écartées : l'énoncé demande que le site fonctionne sans fichier extérieur à l'archive (hors Google Forms), j'utilise donc les polices du système.
- Les styles écrits directement dans le HTML ont été retirés et remplacés par des classes CSS.
- Les libellés du menu ont été raccourcis car le menu passait sur deux lignes sur un écran d'ordinateur.
- Photos : 3 photos Pexels (licence libre), recadrées et compressées (moins de 110 Ko chacune). Maquettes de l'interface : générées par le LLM en HTML/CSS puis converties en image, avec des joueurs fictifs (« Joueur A. (fictif) ») pour ne pas utiliser de vraies données.
- Les maquettes ont dû être reprises une fois : les barres de notation n'étaient pas alignées et l'image avait trop de vide.

---

## Étape 5 – Vérifications avant rendu

- Ouverture de `index.html` en local : toutes les pages s'affichent, aucun lien cassé, toutes les images ont un texte alternatif.
- Affichage testé en largeur ordinateur (1280 px) et smartphone (390 px) : pas de défilement horizontal, tableaux défilants sur mobile.
- Lien Google Forms testé sans connexion.

---

## Sources des images

| Fichier | Source | Licence |
|---|---|---|
| images/match-amateur.jpg | Pexels, photo n° 39815030 | Licence Pexels (libre et gratuite) |
| images/coach-tactique.jpg | Pexels, photo n° 13907436 | Licence Pexels (libre et gratuite) |
| images/duel-match.jpg | Pexels, photo n° 31518101 | Licence Pexels (libre et gratuite) |
| images/maquette-base-joueurs.jpg | Générée avec Claude (HTML/CSS converti en image) | Création originale, données fictives |
| images/maquette-rapport.jpg | Générée avec Claude (HTML/CSS converti en image) | Création originale, données fictives |

## Lien du formulaire

https://docs.google.com/forms/d/e/1FAIpQLScjZ72B_wzmAHoLoLIXcEP2aNCF7dZ0bC3EogM02TuBNp_KEA/viewform
