# Journal temporaire — consolidation des Âges Rouges
Date : 2026-11-30

## Modifications publiées sur main

### Système de compétences du Sorcier
- Ajout de `sorcier-competences.js` : catalogue de 30 compétences, 6 catégories et 4 voies.
- Ajout du rendu de l'arbre circulaire et de ses styles dans `Les-Ages-Rouges-Version-Confluences.html`.
- Routage de l'affichage du Sorcier vers le nouvel arbre.
- Conservation de l'état `sorcererTree` dans les données du personnage.
- Mise à jour du service worker vers le cache `les-ages-rouges-v20` et ajout du catalogue au shell hors ligne.

### Système de sauvegarde
- Migration du gestionnaire depuis `feature/save-manager-v1` vers la version officielle.
- 5 sauvegardes automatiques conservées dans `aventuria_bk`.
- 10 emplacements manuels indépendants dans `aventuria_manual_v1`.
- 5 sauvegardes avant boss dans `aventuria_boss_v1`.
- Capture automatique toutes les minutes, avec sauvegarde de l'état du personnage avant la capture.
- Déclenchement d'une sauvegarde de sécurité juste avant la création du boss.
- Protection avant import, suppression et mise à jour.
- Interface de restauration et message d'état du stockage.
- Conservation de l'enregistrement toutes les 15 secondes déjà présent.
- Conservation du mécanisme de synchronisation cloud déjà présent sur main.
- Aucune clé ni sauvegarde existante n'a été volontairement supprimée.

## Protection
- Branche de sauvegarde avant migration des compétences : `backup/main-before-sorcerer-skills-2026-11-30`.
- Branche de sauvegarde avant migration du gestionnaire : `backup/main-before-save-manager-2026-11-30`.
- Branche de préparation des compétences conservée : `migration/sorcier-skills-2026-11-30`.
- Branche source du gestionnaire conservée : `feature/save-manager-v1`.
- Aucune branche historique supprimée.

## Contrôles effectués
- RÉUSSI : syntaxe JavaScript du script principal après intégration du gestionnaire.
- RÉUSSI : présence des 10 emplacements manuels.
- RÉUSSI : limites et clés des sauvegardes automatiques et avant boss.
- RÉUSSI : déclenchement minuteur de sauvegarde automatique.
- RÉUSSI : appel du point de sauvegarde avant boss.
- RÉUSSI : sauvegarde du champ `sorcererTree` toujours présente.
- RÉUSSI : synchronisation cloud et sauvegarde périodique préexistantes conservées.
- RÉUSSI : sauvegarde de branche créée avant modification.
- NON VÉRIFIÉ : exécution réelle dans le navigateur, création et restauration de sauvegardes, quotas réels de stockage et récupération après fermeture du navigateur.
- NON VÉRIFIÉ : propagation effective sur GitHub Pages et test en jeu sur téléphone.

## Commits main
- Catalogue Sorcier : d2826a4e8a5fc32d65d2b2bc86bac8d3e0a66fd0
- HTML compétences : 93c04cd4c893bd1b281b4a21d094cbf0508e8cc4
- Service worker : a74f6ef40f0af144ed0cb5eeece4881a041327a2
- Gestionnaire de sauvegardes : 1befa773bd7cf5a5c0d1f75151180e8efe01e455

Ce journal temporaire doit être conservé jusqu'à la validation complète des systèmes intégrés.

## Audit et correction du système de sauvegarde — 2026-11-30

### Constats de l'audit
- Le gestionnaire capturait les personnages (D.chars) mais omettait la donnée globale D.diff qui peut encore servir de valeur de difficulté de secours.
- La restauration remplaçait l'état courant sans créer au préalable un point de retour de sécurité.
- Les anciennes sauvegardes restent structurées autour de chars ; la correction reste compatible avec ce format.

### Corrections publiées sur main
- Les sauvegardes automatiques, manuelles et avant boss conservent désormais aussi D.diff.
- La comparaison anti-doublon des sauvegardes automatiques tient compte de D.diff.
- Avant toute restauration, une sauvegarde de sécurité « Avant restauration » est créée dans les 5 emplacements de sécurité.
- La restauration accepte toujours les anciennes sauvegardes qui ne contiennent que chars.
- La sauvegarde manuelle conserve également D.diff.
- Branche de protection avant correction : backup/main-before-save-audit-fix-2026-11-30.

### Contrôles après correction
- RÉUSSI : syntaxe JavaScript du script principal compilée sans erreur.
- RÉUSSI : présence des 5 sauvegardes automatiques et des 5 sauvegardes avant boss.
- RÉUSSI : présence des 10 emplacements manuels.
- RÉUSSI : sauvegarde toutes les 60 secondes et sauvegarde périodique de 15 secondes conservées.
- RÉUSSI : champ sorcererTree et synchronisation cloud conservés.
- RÉUSSI : sauvegarde de sécurité créée avant restauration.
- RÉUSSI : compatibilité structurelle avec les anciennes sauvegardes chars.
- NON VÉRIFIÉ : exécution dans un vrai navigateur, restauration effective d'un personnage, quota réel de stockage et test sur téléphone.
- NON VÉRIFIÉ : propagation GitHub Pages.

### Commit de correction
- Système de sauvegarde : 7d07b868066fc98809f964c9c1edfc37686b43a1

## Test récurrent non destructif des sauvegardes — 2026-11-30
- Ajout dans le gestionnaire d'un bouton « Lancer le test automatique ».
- Le diagnostic crée des données factices uniquement sous des clés temporaires distinctes des sauvegardes réelles.
- Contrôles : accès au stockage local, aller-retour d'une sauvegarde manuelle, conservation des données et de la difficulté, rotation des 5 sauvegardes automatiques, sauvegarde de sécurité boss, compatibilité structurelle des anciennes sauvegardes et présence des points d'entrée auto/boss.
- Nettoyage des clés de test et restauration de D.chars / D.diff dans un bloc finally, même en cas d'erreur.
- Le diagnostic ne modifie pas les personnages ni les sauvegardes réelles. Il ne simule pas le lancement d'un boss ni la restauration complète de l'interface : ces deux comportements restent à valider en navigateur.
- RÉUSSI : syntaxe JavaScript après insertion.
- RÉUSSI : vérifications statiques de la présence du bouton, des tests, de la restauration de l'état en mémoire et du nettoyage des clés temporaires.
- NON VÉRIFIÉ : exécution du bouton dans un navigateur réel, car aucun navigateur de test n'est connecté à cette session.
- Branche de protection : backup/main-before-save-selftest-2026-11-30.
- Commit du test : bd610dfa3af9785e7b80d4baac85b2e459f5850c.
### Activation du test sur les versions installées
- Le service worker est passé de les-ages-rouges-v20 à les-ages-rouges-v21 afin de renouveler le cache des raccourcis installés.
- Commit service worker : 222573407dd8268355aea7b19045f90e3c5c5d4f.
- RÉUSSI : syntaxe JavaScript du script principal contrôlée après ajout du bouton.
- RÉUSSI : présence des tests isolés, restauration de D.chars et D.diff dans finally, et suppression des clés temporaires.
- NON VÉRIFIÉ : résultat d'exécution du bouton sur un vrai navigateur et propagation Pages.

## Diagnostic récurrent intégré — 2026-11-30

### Ajout publié sur main
- Le bouton du menu de pause devient « Diagnostic & sauvegardes » et ouvre le gestionnaire qui contient « Lancer le diagnostic complet ».
- Le diagnostic des sauvegardes utilise des clés temporaires distinctes et supprime ses données de test en fin d'exécution.
- Contrôles inclus : stockage local, capture manuelle, difficulté, rotation des 5 sauvegardes automatiques, sauvegarde la plus récente, capture avant boss, compatibilité ancien format, points d'entrée auto/boss et restauration (personnage, difficulté, données globales conservées, ancien format).
- Ajout de l'API extensible window.__AR_DIAGNOSTICS__.register(nom, fonction) : les futures fonctionnalités peuvent enregistrer leurs propres suites de tests, qui seront exécutées par le même bouton.
- Le diagnostic affiche un rapport RÉUSSI / ÉCHOUÉ par contrôle. Les tests navigateur et publication restent distincts et ne sont pas déclarés validés par ce diagnostic local.
- Branche de protection avant modification : backup/main-before-diagnostics-framework-2026-11-30.

### Vérifications après modification
- RÉUSSI : syntaxe JavaScript du script principal.
- RÉUSSI : présence du bouton d'accès au diagnostic.
- RÉUSSI : API d'enregistrement de futures suites et exécution asynchrone.
- RÉUSSI : tests isolés et nettoyage des clés temporaires.
- RÉUSSI : contrôles de restauration et conservation des données globales.
- NON VÉRIFIÉ : exécution du bouton dans un vrai navigateur / téléphone.
- NON VÉRIFIÉ : propagation effective sur GitHub Pages.

### Commits
- Framework diagnostic : 92f5844a5e76214c81c3895d53b899ee339edb10
- Tests restauration : 95c17b2e00cb58aae35295fadb14b778c90b1e26


## Menu « Informations du jeu » — 2026-11-30

- Création d'un point d'entrée unique dans le menu principal : « Informations du jeu ».
- Le panneau rassemble l'identification de version (« v2026.11.30 », branche officielle MAIN) et le bouton « Lancer le diagnostic complet ».
- Le gestionnaire de sauvegardes existant reste dans le même panneau : sauvegardes automatiques, manuelles, avant boss et restauration conservés.
- Aucun changement aux structures de sauvegarde, aux personnages, à la progression, aux minuteries ou aux fonctions de restauration.

### Contrôles après modification
- RÉUSSI : modification ciblée des deux zones attendues du fichier principal, chacune présente une seule fois.
- RÉUSSI : libellé du menu « Informations du jeu » présent.
- RÉUSSI : version et branche MAIN affichées dans le panneau.
- RÉUSSI : bouton de diagnostic complet conservé.
- RÉUSSI : gestionnaire et emplacement des sauvegardes manuelles toujours présents.
- RÉUSSI : API de diagnostic extensible conservée.
- NON VÉRIFIÉ : exécution réelle du menu et du diagnostic dans un navigateur/téléphone.
- NON VÉRIFIÉ : propagation GitHub Pages et actualisation du cache du raccourci.

### Protection
- Branche de sauvegarde créée avant modification : `backup/main-before-game-info-menu-2026-11-30`.


## Vérification renforcée du menu et du cache — 2026-11-30

- Constat : la première modification était bien sur `main`, mais l'affichage sur GitHub Pages et le rafraîchissement du raccourci n'avaient pas été vérifiés. Le cache du service worker était encore nommé `les-ages-rouges-v21`.
- Version affichée dans le panneau portée à `v2026.11.30-r2 · MAIN` pour identifier sans ambiguïté cette révision.
- Cache du service worker incrémenté de `les-ages-rouges-v21` à `les-ages-rouges-v22`, afin de forcer le renouvellement des ressources précachées lors de l'installation du nouveau service worker.
- Le comportement réseau-first des navigations HTML est conservé.
- RÉUSSI : mise à jour du fichier HTML sur `main`.
- RÉUSSI : incrément du cache du service worker sur `main`.
- NON VÉRIFIÉ : publication GitHub Pages et affichage réel sur le téléphone, car l'URL Pages n'est pas accessible depuis l'outil de contrôle.


## Correctif du menu Informations du jeu sur l'écran des héros — 2026-11-30

### Cause racine
- Le bouton `sv_bk` était dans la rangée `.mbar:has(#sv_ex)`, masquée explicitement par le CSS du menu.
- Un script remplaçait aussi son libellé « Informations du jeu » par « Gestionnaire de sauvegardes ».
- Le panneau généré dynamiquement n'avait pas de placement stable dans la grille paysage.

### Correctif intégré sur main
- Déplacement de l'unique bouton `sv_bk` dans la barre supérieure visible, à côté de Plein écran / Exporter / Importer.
- Suppression du bouton de l'ancienne rangée masquée : aucun doublon d'identifiant.
- Conservation du gestionnaire de sauvegardes existant et de son bouton de fermeture.
- Panneau d'informations transformé en panneau fixe, défilant et adapté à la hauteur disponible, affiché à droite de l'écran.
- Conservation de la version et du diagnostic complet ; version affichée portée à `v2026.11.30-r3 · MAIN`.
- Attributs `aria-controls` et `aria-expanded` ajoutés pour refléter l'ouverture du panneau.
- Cache du service worker incrémenté de `les-ages-rouges-v22` à `les-ages-rouges-v23`.

### Protection et contrôles
- Branche de sauvegarde avant modification : `backup/main-before-visible-info-menu-2026-11-30`.
- RÉUSSI : un seul bouton `sv_bk`, dans la barre supérieure.
- RÉUSSI : aucune ancienne affectation qui renomme le bouton en « Gestionnaire de sauvegardes ».
- RÉUSSI : panneau indépendant de la grille de la sélection des personnages.
- RÉUSSI : version r3, bouton de diagnostic et 10 emplacements manuels conservés dans le code.
- RÉUSSI : cache service worker v23 publié sur main.
- NON VÉRIFIÉ : exécution visuelle réelle sur téléphone et propagation effective de GitHub Pages.


## Repositionnement du vrai bouton Informations du jeu sous Options — 2026-11-30

### Clarification de l'interface demandée
- L'utilisateur ne veut pas d'icône ni d'entrée dans la barre de navigation.
- Il demande un vrai bouton de menu, assorti au bouton « Options », directement en dessous de celui-ci.
- Le panneau doit réunir les informations du jeu, le diagnostic et la gestion des sauvegardes.

### Cause de l'écart précédent
- Le correctif précédent avait placé « Informations du jeu » dans la barre supérieure de navigation, dont les commandes sont stylisées comme des liens de navigation et non comme les boutons du menu.
- Cet emplacement ne respectait donc pas la demande visuelle, même si le panneau de diagnostic et de sauvegarde existait.

### Correctif intégré sur main
- Retrait de l'entrée « Informations du jeu » de la barre de navigation.
- Ajout d'un bouton texte autonome dans l'écran de sélection des héros, placé sous la barre Options et aligné sur celle-ci.
- Reprise du traitement visuel des boutons de menu (fond sombre, bordure, typographie et capitalisation) ; aucun pictogramme ajouté.
- Le panneau d'informations s'ouvre sous le bouton et reste défilant dans la zone disponible.
- Conservation du diagnostic complet, des informations de version et de tous les contrôles de sauvegarde.
- Version affichée : `v2026.11.30-r4 · MAIN`.
- Cache du service worker incrémenté de `les-ages-rouges-v23` à `les-ages-rouges-v24`.

### Protection et validation
- Branche de sauvegarde avant modification : `backup/main-before-info-menu-below-options-2026-11-30`.
- RÉUSSI : un seul bouton « Informations du jeu », texte seul, hors de la barre de navigation.
- RÉUSSI : bouton placé sous la barre Options avec le style de menu demandé.
- RÉUSSI : panneau placé sous le bouton, avec défilement indépendant.
- RÉUSSI : diagnostic, 10 emplacements manuels et autosauvegarde minute toujours présents dans le code.
- RÉUSSI : cache service worker v24 publié sur main.
- NON VÉRIFIÉ : affichage réel sur téléphone et propagation GitHub Pages.


## Consolidation du diagnostic dans Informations du jeu — 2026-11-30

### Constat sur la capture utilisateur
- Le bouton « INFORMATIONS DU JEU » apparaissait à droite, sous Options, mais un second panneau « Diagnostic des sauvegardes » était déjà visible derrière lui.
- Le HTML contenait deux systèmes indépendants : le panneau complet `sv_info_panel` (version, diagnostic complet, sauvegardes) et un ancien module `ar-save-diagnostics` qui créait automatiquement `arDiagPanel` à côté du bouton.
- Le module historique montait son panneau dès le chargement de la page et ne le masquait pas. Il créait donc un doublon visible et un chevauchement avec le menu voulu.

### Correctif intégré sur main
- Suppression du module autonome historique de 8 518 caractères, devenu redondant et moins complet.
- Conservation d'un seul bouton texte « Informations du jeu » et d'un seul panneau contrôlé par ce bouton.
- Le panneau complet reste masqué au chargement ; il s'ouvre uniquement au clic sur le bouton et se ferme par son bouton Fermer.
- Le panneau unique réunit version officielle, diagnostic extensible, sauvegardes automatiques, 10 emplacements manuels et sauvegardes avant boss.
- Le bouton garde le placement sous Options, le style de menu et un indicateur de focus clavier.
- Version affichée portée à `v2026.11.30-r5 · MAIN`.
- Cache du service worker incrémenté de `les-ages-rouges-v24` à `les-ages-rouges-v25`.

### Protection et validation
- Branche de sauvegarde avant modification : `backup/main-before-info-panel-consolidation-2026-11-30`.
- RÉUSSI : ancien module autonome retiré ; aucun second panneau de diagnostic n'est créé au chargement.
- RÉUSSI : panneau unifié initialement masqué et ouvert/fermé par l'unique bouton.
- RÉUSSI : diagnostic complet et 10 sauvegardes manuelles toujours présents.
- RÉUSSI : autosauvegarde minute et point d'entrée de sauvegarde avant boss conservés.
- RÉUSSI : cache service worker v25 publié sur main.
- NON VÉRIFIÉ : rendu réel sur téléphone et propagation effective de GitHub Pages.


## Reprise du placement du menu Informations du jeu — 2026-12-01

### Diagnostic de la capture
- Le bouton était encore un enfant direct de `#menu`, positionné en `position:fixed` à droite.
- Le véritable bouton « Options » est créé dans la barre supérieure `.mnt` par le script de navigation.
- Le bouton d'informations était donc visuellement flottant et chevauchait le bandeau de statut des sauvegardes.

### Correctif intégré sur main
- Suppression du bouton flottant et de son positionnement fixe.
- Intégration du bouton texte dans la barre réelle `.mnt`, dans une seconde ligne immédiatement sous la rangée qui contient « Options ».
- Réutilisation du style existant des boutons `.mnt` : même typographie, bordure, fond et traitement visuel.
- Ajustement de l'espacement supérieur de l'écran pour que la seconde ligne ne chevauche ni le titre ni le bandeau d'état.
- Conservation du panneau unique, initialement masqué, et de son contenu : version, diagnostic extensible et gestionnaire complet des sauvegardes.
- Version affichée : `v2026.12.01-r6 · MAIN`.
- Cache du service worker incrémenté de `les-ages-rouges-v25` à `les-ages-rouges-v26`.

### Vérifications
- RÉUSSI : un seul bouton `sv_bk`, désormais enfant de la barre réelle `.mnt`.
- RÉUSSI : bouton placé dans une seconde ligne sous la rangée contenant Options ; plus de positionnement fixe indépendant.
- RÉUSSI : bouton partage les règles CSS de la barre de menu.
- RÉUSSI : panneau d'informations unique et masqué au chargement.
- RÉUSSI : diagnostic, 10 emplacements manuels, autosauvegarde minute et sauvegarde avant boss conservés dans le code.
- RÉUSSI : cache service worker v26.
- NON VÉRIFIÉ : rendu réel sur le téléphone et propagation GitHub Pages.
- Branche de sauvegarde : `backup/main-before-info-menu-stack-and-notice-2026-12-01`.


## Correction réelle du placement Informations du jeu — 2026-12-01 (r7)

### Cause vérifiée
- Le conteneur `.game-info-menu-row` était un frère de `.mnt`, alors que la règle CSS le ciblait comme enfant de `.mnt`.
- La barre supérieure réelle est `.mnt`. Son bouton « Options » est ajouté dynamiquement par le script de navigation.
- Le sélecteur CSS ne pouvait donc pas appliquer la mise en page de seconde ligne à la rangée d'informations.

### Modification sur main
- Déplacement de l'unique rangée « Informations du jeu » à l'intérieur de la véritable barre `.mnt`.
- Conservation de l'ajout dynamique du bouton « Options » ; la rangée d'informations vient désormais après les boutons de la première ligne.
- La barre supérieure passe en disposition flexible sur deux lignes, avec la rangée d'informations alignée à droite et utilisant les mêmes styles de boutons que la barre Options.
- Conservation de l'ouverture/fermeture du panneau unique, du diagnostic, des cinq sauvegardes automatiques, des dix emplacements manuels, de l'autosauvegarde minute et du point de sauvegarde avant boss.
- Version affichée portée à `v2026.12.01-r7 · MAIN`.
- Cache du service worker incrémenté de `les-ages-rouges-v26` à `les-ages-rouges-v27`.

### Contrôles effectués
- RÉUSSI : un seul bouton `sv_bk` et une seule rangée `.game-info-menu-row`.
- RÉUSSI : la rangée d'informations est maintenant un enfant direct de la barre réelle `.mnt`.
- RÉUSSI : le sélecteur CSS cible désormais cette structure et la rangée occupe une ligne entière.
- RÉUSSI : l'insertion dynamique du bouton « Options » reste présente dans `.mnt`.
- RÉUSSI : les points d'entrée des sauvegardes et la fonction de diagnostic sont toujours présents dans le fichier.
- RÉUSSI : le cache du service worker est v27.
- NON VÉRIFIÉ : rendu réel sur le Redmi, interaction tactile réelle et fin de déploiement GitHub Pages.
- Branche de sauvegarde avant modification : `backup/main-before-info-menu-fix-2026-12-01`.

## Suppression du mécanisme de synchronisation cloud — 2026-12-11

### Constat
- Le bloc de synchronisation dépendait de `claude.use('user')` et `claude.use('db')`, une API jamais définie dans le jeu. Il échouait systématiquement en silence (ReferenceError capturé par un catch vide) et aucune donnée n'a jamais été synchronisée.

### Corrections publiées
- Suppression du bloc de synchronisation cloud inopérant.
- Suppression de l'échafaudage devenu mort : variables `CL`, `dirty`, `lw`, fonction `flush()` et intervalle de synchronisation de 20 secondes.
- Les sauvegardes sur `visibilitychange` et `pagehide` sont conservées (stockage local uniquement).
- La sauvegarde locale reste inchangée : clé `aventuria_v1`, gestionnaire automatique/manuel/avant boss inchangé.
