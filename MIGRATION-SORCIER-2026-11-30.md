# Journal temporaire — migration du système de compétences du Sorcier
Date : 2026-11-30

## Modifications publiées sur main
- Ajout de `sorcier-competences.js` : catalogue de 30 compétences, 6 catégories et 4 voies.
- Ajout du rendu de l'arbre circulaire et de ses styles dans `Les-Ages-Rouges-Version-Confluences.html`.
- Routage de l'affichage des compétences du Sorcier vers le nouvel arbre.
- Conservation de l'état `sorcererTree` dans les données du personnage lors de la sauvegarde.
- Ajout d'un repli d'initialisation différée pour l'affichage de l'arbre.
- Mise à jour de `service-worker.js` vers le cache `les-ages-rouges-v20` et ajout du catalogue au shell hors ligne.

## Protection
- Branche de sauvegarde créée avant intervention : `backup/main-before-sorcerer-skills-2026-11-30`.
- Branche de préparation conservée : `migration/sorcier-skills-2026-11-30`.
- Aucune branche historique supprimée.

## Contrôles effectués
- RÉUSSI : 30 définitions de compétences retrouvées dans le catalogue.
- RÉUSSI : syntaxe JavaScript vérifiée pour le code principal extrait, le catalogue et le service worker.
- RÉUSSI : présence du chargeur, du rendu, du CSS, du routage Sorcier et du champ de sauvegarde vérifiée dans le fichier publié sur main.
- RÉUSSI : service worker référençant le catalogue et utilisant le cache v20.
- RÉUSSI : trois fichiers de migration présents sur main.
- NON VÉRIFIÉ : exécution réelle en navigateur et en jeu, sélection/déblocage des compétences, restauration d'une sauvegarde et fonctionnement hors ligne.
- NON VÉRIFIÉ : propagation effective de la publication GitHub Pages. L'URL Pages n'a pas pu être lue par l'outil de vérification.

## Commits main
- Catalogue : d2826a4e8a5fc32d65d2b2bc86bac8d3e0a66fd0
- HTML : 93c04cd4c893bd1b281b4a21d094cbf0508e8cc4
- Service worker : a74f6ef40f0af144ed0cb5eeece4881a041327a2

Ce journal est temporaire et doit être conservé jusqu'à la validation complète de la migration.
