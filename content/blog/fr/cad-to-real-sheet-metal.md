---
title: "De la conception à l'atelier : pourquoi tout ce que vous dessinez n'est pas fabricable ?"
slug: cad-to-real-sheet-metal
description: "Comprendre la presse plieuse, les limites des outils et la différence entre le modèle informatique et la pièce réelle."
author: "MSADDI.EST"
lang: "fr"
series: De la conception à l'atelier
level: Débutant
article_number: 11
cover_image: /images/blog/assets/fr/11-01-press-brake.svg
---

# De la conception à l'atelier : pourquoi tout ce que vous dessinez n'est pas fabricable ?

Sur l'ordinateur, vous pouvez dessiner une équerre ou un coffret fermé en quelques secondes. Mais à l'atelier, le métal a besoin d'une machine, d'un outil et d'espace pour se déplacer. Concevoir une pièce fabricable, c'est penser à ces étapes avant d'appuyer sur le bouton d'envoi du fichier.

## 1. Faites connaissance avec la presse plieuse

La presse comporte un outil supérieur appelé poinçon et un outil inférieur appelé matrice. Dans le pliage en l'air, le poinçon descend et pousse la tôle dans l'ouverture de la matrice. La matière se plie au lieu d'être coupée.

![La tôle avant et pendant le pliage : trois points de contact, avec un dégagement au-dessus du fond de la matrice.](/images/blog/assets/fr/11-01-press-brake.svg)

Tous les poinçons de pliage n'ont pas la même forme. Le poinçon droit convient à de nombreuses formes, tandis que le poinçon col de cygne (Gooseneck) ménage de l'espace pour les bords déjà pliés. Un poinçon à arête vive, avec une matrice adaptée, permet de réaliser des angles intérieurs plus petits. Chaque outil a une limite de charge et un système de fixation à vérifier.

![Profils types d'un poinçon droit, à arête vive et col de cygne.](/images/blog/assets/fr/11-03-punch-profiles.svg)

Quant à la matrice inférieure, elle peut présenter une seule ouverture en Vé, deux ouvertures côte à côte, ou des ouvertures sur plusieurs faces. La largeur de l'ouverture en Vé influe sur l'aptitude au pliage, le rayon et la force requise.

![Matrices 1V, 2V et 4V.](/images/blog/assets/fr/11-04-die-profiles.svg)


## 2. L'outil a besoin d'espace

Un bord replié peut sembler très réussi dans le modèle, mais il empêche le poinçon d'entrer. La solution peut être de modifier la forme, de choisir un autre outil ou de changer l'ordre des pliages, après consultation de l'atelier.

![La même pièce : le bord replié heurte le poinçon droit, alors que le col de cygne peut offrir un dégagement plus important.](/images/blog/assets/fr/11-02-tool-access.svg)

Il ne suffit pas que l'angle soit possible sur le papier ; toute la forme de la pièce doit passer le long de l'outil et de son support sans collision, et la pièce doit pouvoir être retirée après le pliage.


## 3. Le métal n'est pas une matière figée et inaltérable

Après la remontée du poinçon, l'angle peut s'ouvrir légèrement. C'est le phénomène du retour élastique ; il varie selon la matière et l'outil.

## 4. Ne dessinez pas le développé au hasard

La forme à plat qui sera découpée doit tenir compte de la variation de longueur dans la zone de pliage. Convenez avec l'atelier des données de la matière et de l'outil, puis utilisez les règles Sheet Metal du logiciel.

## 5. Apprenez de la pièce réelle

Si vous le pouvez, observez la pièce avant et après le pliage. Demandez pourquoi tel outil ou tel ordre a été choisi. Ce savoir complète ce que vous avez appris dans le logiciel de CAO.

## L'essentiel en pratique

Une bonne conception répond à deux questions : la pièce remplit-elle sa fonction ? Et l'atelier peut-il la fabriquer avec cette géométrie ? C'est là tout le sens du DFM, c'est-à-dire la conception en vue de la fabrication.

Le modèle à l'écran ne connaît ni l'épaisseur du poinçon ni le retour élastique du métal ; nous, nous les connaissons. Envoyez-nous le fichier de la pièce ou son dessin et le type de métal, et nous l'examinons avec l'œil de l'atelier avant la fabrication, pour que la pièce réelle corresponde à ce que vous aviez en tête. Découvrez le service de [pliage des métaux sur presses CNC](https://www.msaddi.com/fr/services/cnc-bending).
