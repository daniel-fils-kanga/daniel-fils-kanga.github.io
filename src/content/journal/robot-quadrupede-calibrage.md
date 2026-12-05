---
title: "Mon robot à quatre pattes partait dans tous les sens, et mon code n'y était pour rien"
summary: "Le code était juste, mais le robot bougeait n'importe comment. Retour sur le calibrage des servomoteurs de mon robot quadrupède."
date: 2026-12-05
project: "Robot quadrupède"
tags: ["Robotique", "Arduino", "C++"]
cover: "/images/quad-robot.webp"
coverAlt: "Le robot quadrupède orange, avec ses servomoteurs et sa carte Arduino"
---

L'an dernier, en 2e année, j'ai construit avec mes camarades de classe un robot quadrupède, dans le cadre d'un projet de mécatronique. Dans l'équipe, je m'occupais de la programmation. Je pensais que le plus dur serait l'algorithme de marche. Au final, ce qui m'a bloqué le plus longtemps, c'est un détail auquel je n'avais pas du tout pensé.

## Le montage

Le robot tient sur 8 servomoteurs (des SG90), deux par patte, pilotés par une carte PCA9685 reliée à un Arduino Nano. Le principe est simple : j'envoie un angle à chaque servo, il tourne jusqu'à cet angle, et en enchaînant les bonnes positions, le robot marche.

J'ai donc écrit mon code en C++, défini les plages de mouvement de chaque patte, fait mes conversions entre l'angle et le signal envoyé, et lancé le premier test.

## Le premier test

Le robot s'est mis à bouger n'importe comment. Une patte partait trop en avant, une autre bougeait à peine, une autre forçait contre le châssis. Rien ne ressemblait à une marche.

J'ai d'abord cru à une erreur dans mon code. J'ai relu mes calculs, vérifié mes boucles, refait les conversions à la main. Tout était juste. Et c'est ça qui était frustrant : le code faisait exactement ce que je lui demandais, mais le robot, lui, faisait autre chose.

## Le vrai problème

En testant les servos un par un, j'ai fini par comprendre. Chaque servomoteur avait sa propre position par défaut. Quand j'envoyais le même angle à deux servos, les deux pattes ne se retrouvaient pas dans la même position, parce que chaque servo n'avait pas le même point de départ.

Mon code partait du principe que tous les servos avaient le même zéro. Ce n'était pas le cas. Mes plages de mouvement étaient bonnes en théorie, mais décalées en pratique, et chaque patte avec un décalage différent.

## Comment je l'ai réglé

Je suis reparti de zéro, servo par servo. Pour chacun, j'ai cherché l'angle qui mettait vraiment la patte en position neutre, et je l'ai noté. Ensuite, j'ai refait mes calculs et mes conversions en tenant compte du décalage propre à chaque servo, au lieu d'utiliser les mêmes valeurs pour tous.

C'était long et un peu répétitif, mais après ce recalibrage, le robot a enfin avancé.

## Ce que j'en retiens

Un code juste ne suffit pas quand il pilote du matériel. Entre ce que le programme suppose et ce que fait réellement la mécanique, il y a toujours un écart, et c'est à moi de le mesurer. Maintenant, avant de coder des mouvements, je commence par calibrer et tester chaque actionneur seul. Ça prend un peu de temps au début, mais ça en fait gagner beaucoup ensuite.
