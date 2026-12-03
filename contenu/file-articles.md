# File d'attente des guides SEO

Processus de publication automatique (décision de Maxime, 16 nov. 2026), tâche planifiée « Article SEO du jour » :

1. Vérifier le mot-clé avec OpenSEO : volume, intention, page 1 de Google, pas de doublon.
2. Rédiger le guide selon `contenu/consigne-redaction.md`.
3. Le faire critiquer par un agent indépendant selon `contenu/grille-critique.md`.
4. Corriger, avec au plus 2 tours de critique.
5. Publier si le verdict est PUBLIER.

Sinon, le guide reste en brouillon sur une branche `brouillon/<chemin>` et Maxime est prévenu. Chaque critique est
notée dans `contenu/journal-critiques.md`.

Volumes : recherches mensuelles en France (OpenSEO), relevées le 11 nov. 2026 et revérifiées avant chaque rédaction.

**Statuts :**
- `à faire` ;
- `brouillon` : bloqué par la critique, en attente de Maxime ;
- `publié` ;
- `écarté` : avec la raison.

## À faire

| Ordre | Chemin | Requête principale | Requêtes secondaires | Question du lecteur | Statut |
|---|---|---|---|---|---|
| 16 | `/plaque-fibrociment-amiante` | plaque amiante (720, transactionnelle selon OpenSEO), vérifiée le 30 nov. 2026 | — | J'ai des plaques en fibrociment amianté (abri, garage, clôture) : les garder, les démonter, comment les évacuer ? (page 1 mobile du 30 nov. 2026 : forums, guides, Ecodrop, un fabricant ; à distinguer de `/bardage-amiante`, `/reconnaitre-toiture-amiante` et `/dechetterie-amiante`) ; revérifiée le 2 déc. 2026 (720, et plaque fibrociment amiante 720) | brouillon (2 déc. 2026, repris et corrigé le 3 déc. 2026, branche `brouillon/plaque-fibrociment-amiante`) |
| 17 | `/liste-a-b-c-amiante` | amiante liste b (320, informationnelle), vérifiée le 1er déc. 2026 | amiante liste a (170), soit 490 pour le groupe | Le diagnostic parle de liste A, B ou C : quels matériaux y figurent, et qu’est-ce que ça m’oblige à faire ? (page 1 mobile du 1er déc. 2026 : FFB, sante.gouv.fr, préfecture, diagnostiqueurs ; à distinguer de `/dossier-technique-amiante`, qui définit déjà les listes en une phrase) | à faire |
| 18 | `/validite-diagnostic-amiante` | durée validité diagnostic amiante (480, informationnelle), vérifiée le 1er déc. 2026 | — | Mon diagnostic amiante date de telle année : est-il encore valable pour vendre, louer ou faire des travaux ? (page 1 mobile du 1er déc. 2026 : diagnostiqueurs, comparateurs, Orpi ; à distinguer de `/vendre-maison-toiture-amiante`, qui traite la validité pour la vente, et de la FAQ de `/reconnaitre-toiture-amiante`) | à faire |
| 19 | `/diagnostic-amiante-obligatoire` | diagnostic amiante obligatoire (320, informationnelle), vérifiée le 2 déc. 2026 | obligation diagnostic amiante (110), soit 430 pour le groupe | Dans quels cas le diagnostic amiante est-il obligatoire pour moi : vente, location, travaux, démolition, copropriété ? (page 1 mobile du 2 déc. 2026 : service-public.fr, Qualitel, Foncia, PAP, diagnostiqueurs, sante.gouv.fr ; page carrefour à distinguer de `/diagnostic-amiante-avant-travaux`, `/vendre-maison-toiture-amiante`, `/amiante-location`, `/dossier-technique-amiante` et du sujet 18, vers lesquels elle renvoie) | à faire |
| 20 | `/mastic-fenetre-amiante` | mastic amiante (50, informationnelle), vérifiée le 2 déc. 2026 | — | Le mastic de mes vieilles fenêtres contient-il de l’amiante, et que faire avant de changer une vitre ou les fenêtres ? (page 1 mobile du 2 déc. 2026 : Suva, INRS, OPPBTP, Union des miroitiers, AMF, prevention-amiante.fr ; sources suisses à ne pas transposer telles quelles) | à faire |

## Publiés

| Chemin | Requête principale | Publié le |
|---|---|---|
| `/prix-desamiantage` | prix désamiantage (590) | 29 oct. 2026 |
| `/prix-remplacement-toiture-amiante` | remplacer toiture fibro ciment amiante prix (390) | 29 oct. 2026 |
| `/desamiantage-toiture-amiante` | désamiantage toiture (720) | 29 oct. 2026 |
| `/toiture-amiante-que-faire` | toiture en amiante que faire (170) | 29 oct. 2026 |
| `/certification-sous-section-3` | sous section 3 amiante (170) | 29 oct. 2026 |
| `/dechetterie-amiante` | déchetterie amiante | 4 nov. 2026 |
| `/reconnaitre-toiture-amiante` | reconnaître amiante (1 000) | 11 nov. 2026 |
| `/vendre-maison-toiture-amiante` | peut-on vendre une maison avec un toit en amiante (390) | 11 nov. 2026 |
| `/diagnostic-amiante-avant-travaux` | diagnostic amiante avant travaux (880) | 11 nov. 2026 |
| `/retrait-dalles-sol-amiante` | dalle amiante (260) | 11 nov. 2026 |
| `/flocage-calorifugeage-amiante` | flocage amiante (480) | 11 nov. 2026 |
| `/amiante-maison` | amiante dans une maison (2 400) | 11 nov. 2026 |
| `/dossier-technique-amiante` | dta amiante (1 000) | 11 nov. 2026 |
| `/amiante-murs-platre-enduit` | amiante dans les murs (720) | 12 nov. 2026 |
| `/tuyau-conduit-amiante` | amiante tuyau (320) | 12 nov. 2026 |
| `/sous-section-4-amiante` | sous section 4 amiante (480) | 12 nov. 2026 |
| `/aides-desamiantage` | aide désamiantage particulier (110) | 12 nov. 2026 |
| `/carrelage-colle-amiante` | colle carrelage amiante (210) | 13 nov. 2026 |
| `/plan-de-retrait-amiante` | plan de retrait amiante (320) | 19 nov. 2026 (après 8 tours de critique) |
| `/amiante-location` | amiante location (110) | 23 nov. 2026 (brouillon repris, PUBLIER au tour 2) |
| `/demolition-amiante` | démolition amiante (40), groupe de 130 avec diagnostic amiante avant démolition (70), vérifiés le 24 nov. 2026 | 24 nov. 2026 (PUBLIER au tour 2) |
| `/nettoyage-toiture-amiante` | démoussage toiture amiante (40), groupe de 130 avec nettoyage toiture amiante (40), traitement toiture amiante (30), peinture toiture amiante (20), vérifiés le 25 nov. 2026 | 25 nov. 2026 (PUBLIER au tour 2) |
| `/toiture-amiante-voisin` | toiture amiante voisin (70), revérifié le 26 nov. 2026 | 26 nov. 2026 (brouillon repris, PUBLIER au tour 2) |
| `/mesure-empoussierement-amiante` | mesure empoussièrement amiante (70), groupe de 160 avec mesure d’empoussièrement (70) et empoussièrement amiante (20), vérifiés le 27 nov. 2026 | 27 nov. 2026 (PUBLIER au tour 2) |
| `/analyse-amiante` | analyse amiante (210), groupe de 300 avec prélèvement amiante (90), vérifiés le 30 nov. 2026 | 30 nov. 2026 (PUBLIER au tour 2) |
| `/bardage-amiante` | bardage amiante (50), groupe de 110 avec plaque ondulée amiante (50) et bardage fibro ciment amiante (10), vérifiés le 1er déc. 2026 | 1er déc. 2026 (PUBLIER au tour 2) |
| `/date-interdiction-amiante` | date interdiction amiante (260, informationnelle), groupe de 310 avec amiante 1997 (50), revérifiés le 1er déc. 2026 | 1er déc. 2026 (PUBLIER au tour 2) |

## Écartés

| Sujet | Raison |
|---|---|
| fibrociment sans amiante (390), plaque fibrociment sans amiante (210), tuile amiante (390), amiante ciment (390) | Déjà couverts par `/reconnaitre-toiture-amiante`, ou surtout des acheteurs de plaques neuves |
| encapsulage toiture amiante prix (210) | Requête secondaire de `/toiture-amiante-que-faire` : une seconde page se ferait concurrence |
| toiture fibrociment (1 600) | Surtout des acheteurs de plaques neuves |
| santé (« j'ai respiré de l'amiante ») | Sujet médical, aucune demande de chantier au bout, et règle « pas d'angle peur » |
| faux plafond amiante (320) | Page 1 du 27 nov. 2026 : surtout des fabricants et des prix de faux plafonds neufs ; le faux plafond amianté est déjà traité par `/flocage-calorifugeage-amiante` |
| conduit cheminée amiante (70) | Page 1 du 27 nov. 2026 : tubage, fabricants et forums ; sujet couvert par `/tuyau-conduit-amiante` |
| fibre amiante (320) | Page 1 du 27 nov. 2026 : banques d'images, Wikipédia, santé ; aucune demande de chantier au bout |
| toiture hangar amiante (10), hangar amiante (10), bâtiment agricole amiante (sans volume) | Vérifiés le 30 nov. 2026 : 20 recherches par mois au total, sous le seuil de 50 pour la principale et de 100 pour le groupe |
| ardoise amiante (590), ardoise fibrociment amiante (320) | Page 1 mobile du 30 nov. 2026 : négoces de matériaux en tête (fiches produit), forums ; sujet proche de `/reconnaitre-toiture-amiante` |
| peinture amiante (390) | Page 1 mobile du 30 nov. 2026 : boutiques de peinture d’encapsulage (Cdiscount, Leboncoin, fabricants) ; la peinture est traitée par `/nettoyage-toiture-amiante` |
| joint amiante (320) | Page 1 mobile du 30 nov. 2026 : négoces, pages illisibles, définitions ; aucune page de conseil |
| big bag amiante (1 000), sac amiante (880) | Intention transactionnelle d’achat de sacs (OpenSEO, 30 nov. 2026) ; l’emballage est traité par `/dechetterie-amiante` |
| diagnostic amiante prix (390) | Page 1 mobile du 1er déc. 2026 : guides de prix des diagnostiqueurs ; le prix du repérage est déjà sur `/diagnostic-amiante-avant-travaux`, une seconde page se ferait concurrence, et nos pros ne font pas les diagnostics |
| isolation amiante (590) | Page 1 mobile du 1er déc. 2026 : forums, banques d’images, fiches produit, Leroy Merlin ; aucune page de conseil |
| encapsulage amiante (720), béton amiante (260), parpaing amiante (50) | Intention transactionnelle (OpenSEO, 1er déc. 2026) ; l’encapsulage est traité par `/toiture-amiante-que-faire` et `/bardage-amiante` ; page 1 non lue (budget) |
| amiante cloison (30), amiante cave (40), amiante garage (30), amiante copropriété (10), plaque sous tuile amiante (20) | Vérifiés le 1er déc. 2026 : sous le seuil de 50 pour la principale, ou groupe trop faible |
| dalle vinyle amiante (170), colle bitumineuse amiante (50) | Vérifiés le 2 déc. 2026 : déjà couverts par `/retrait-dalles-sol-amiante` et `/carrelage-colle-amiante` |
| eternit amiante (140) | Vérifié le 2 déc. 2026 : même matériau que `/plaque-fibrociment-amiante` et `/reconnaitre-toiture-amiante` ; une page à part se ferait concurrence |
| enrobé amiante (140), porte coupe feu amiante (110) | Intention transactionnelle (OpenSEO, 2 déc. 2026) et chantiers de pros ou de collectivités, pas de particuliers ; page 1 non lue (budget) |
| toit garage amiante (20), seuil amiante (10), quand faire un diagnostic amiante (10), repérage amiante (70, déjà couvert par `/diagnostic-amiante-avant-travaux`) | Vérifiés le 2 déc. 2026 : sous le seuil, ou doublon |
| désamiantage soi-même | Attire des personnes qui veulent justement ne pas faire appel à un pro |
