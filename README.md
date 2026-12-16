# Les Âges Rouges

Jeu d'action-RPG médiéval-fantastique jouable dans le navigateur (pensé pour le mobile), installable en application (PWA).

## Jouer

- **En ligne** : https://erwan13513-ship-it.github.io/Les-ge-rouges-/ — page d'accueil `index.html`, bouton « LANCER LE JEU ».
- **Hors ligne** : dès la première visite, le service worker met le jeu en cache ; le mode 3D utilise la copie locale de three.js (`vendor/three.min.js`).

## Contenu

- Deux classes jouables : **Sorcier / Sorcière** (attaque à distance, éléments feu/givre/foudre, confluences) et **Barbare** (corps à corps, saignements).
- Arbre de compétences du **Barbare** : 30 compétences en 6 catégories de 5 — arsenal d'attaque de 10 compétences (5 de base qui génèrent de la Fureur, 5 principales qui en dépensent) + 5 compétences de maîtrise spectaculaires coûtant de la Fureur (Bond ravageur, Triple crochet, Percée sauvage, Projection brutale, Ébranlement : bonds, attractions, projections et collisions physiques) + 5 compétences d'exécution (Hache du bourreau, Sentence du colosse, Lame funeste, Jugement terrestre, Pluie de fer : abattent directement les ennemis sous un seuil de vie — 15 % normaux, 10 % élites, 5 % boss) + 5 compétences défensives (Peau de fer, Cri de ralliement, Représailles, Charge défensive, Second souffle, sans coût de Fureur) + 5 compétences ultimes (Avatar de guerre, Arsenal apocalyptique, Séisme primordial, Carnage absolu, Roi des batailles, très longues recharges), chacune avec 2 passifs et 3 variantes majeures typées (Renforcement, Transformation, Spécialisation d'archétype fixe Saignement/Physique/Feu).
- Arbre de compétences du Sorcier : 30 compétences, 6 catégories, 4 voies (`sorcier-competences.js`).
- **Les Zampiri** (`zampiri.html`) : jeu 3D annexe autonome — survis à des vagues de Zampiri, d'immenses boules joyeuses qui déferlent sur l'arène, et repousse-les avec l'Arsenal des Ténèbres, cinq attaques sombres au contraste voulu avec l'univers coloré : trait d'ombre (projectiles violets à halo), chaîne d'outre-tombe (éclair rouge-violet en chaîne sur 6 cibles), trou noir (onde noire qui aspire), météore des ténèbres (impact au sol avec onde sombre), danse de la faucheuse (lames noires orbitales) ; dash, combos, boss MÉGA ZAMPIRI toutes les 5 vagues, record en stockage local, contrôles clavier ZQSD/WASD + tactile (joystick et boutons), sons synthétisés WebAudio, rendu three.js auto-hébergé.
- Arbre de compétences du Barbare : 30 compétences en 6 catégories de 5 2 passifs et 3 variantes majeures typées par compétence, une seule variante équipée à la fois (`barbare-competences.js`, moteur partagé `arbre-competences.js`).
- Interface d'arbre commune aux deux classes (`arbre-rendu.js`) : 6 onglets fixes en haut — Base, Principales, Défensives, puis les deux catégories spécifiques de la classe (Sorcier : Conjuration et Maîtrise ; Barbare : Maîtrise et Exécution) — et Ultimes. Le niveau requis débloque la catégorie entière et toutes ses compétences en même temps (Sorcier : 1/2/3/7/14/20 ; Barbare : 1/3/3/5/6/8). Arbre à gauche, panneau d'informations repliable à droite, sélection et position conservées entre onglets, défilement tactile et bouton de recentrage, sans défilement horizontal imposé (adapté aux téléphones Android en paysage).
- Équipement à raretés (commun → mythique) avec affixes et pouvoirs légendaires.

## Sauvegardes (stockage local)

- État du personnage enregistré toutes les 15 s, capture automatique toutes les minutes (`aventuria_bk`, rotation de 5).
- 10 emplacements manuels (`aventuria_manual_v1`), 5 captures de sécurité avant boss (`aventuria_boss_v1`).
- Export/import par code ou fichier ; snapshot de sécurité créé avant toute restauration.
- Diagnostic complet intégré : menu « Informations du jeu » → « Lancer le diagnostic complet ».

## Structure

- `index.html` — page d'accueil et enregistrement du service worker.
- `zampiri.html` — jeu annexe Les Zampiri (3D, autonome, réutilise `vendor/three.min.js`).
- `Les-Ages-Rouges-Version-Confluences.html` — le jeu (styles, script principal, données graphiques embarquées).
- `version.js` — numéro de version unique (nom du cache du service worker, menu « Informations du jeu », déclencheur de snapshot « Avant mise à jour »).
- `service-worker.js`, `manifest.webmanifest`, `icons/` — coquille PWA.
- `vendor/three.min.js` — three.js r128 auto-hébergé (mode 3D).
- `assets/` — illustrations de l'arbre de compétences.
- `MIGRATION-SORCIER-2026-11-30.md` — journal des migrations et audits.

## Déploiement

Le workflow `.github/workflows/deploy.yml` vérifie la syntaxe JavaScript (script principal, service worker, modules, three.js) puis publie sur GitHub Pages à chaque push sur `main`.

## Version

Voir `version.js` — actuellement `1.7.0` (branche `main`).
