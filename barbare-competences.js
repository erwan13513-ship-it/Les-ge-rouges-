(function(){
'use strict';
if(!window.ArbreCompetences)return;
const DEF={
 cls:'bar',
 titre:'Arbre du Barbare',
  clusters:[
  {id:'basique',nom:'Basique',niveau:1,gate:null,clefs:['dmg','crit','heal','res','dur','area'],desc:'Attaques de base : ne co\u00fbtent pas de Fureur et en g\u00e9n\u00e8rent en attaquant.'},
  {id:'principal',nom:'Principal',niveau:3,gate:{pointsTotaux:1},clefs:['dmg','cost','area','dur'],desc:'Comp\u00e9tences principales : consomment de la Fureur, principales sources de d\u00e9g\u00e2ts.'},
  {id:'defense',nom:'D\u00e9fense',niveau:3,gate:{pointsTotaux:2},clefs:['dur','cd','heal','res','iron','cost'],desc:'Protection, contr\u00f4le et survie.'},
  {id:'maitrise',nom:'Ma\u00eetrise',niveau:5,gate:{pointsTotaux:3},clefs:['dmg','area','dur','cost','cd','fur'],desc:'Comp\u00e9tences physiques spectaculaires : bonds, crochets, perc\u00e9es et projections. Co\u00fbtent de la Fureur.'},
  {id:'execution',nom:'Ex\u00e9cution',niveau:6,gate:{pointsTotaux:4},clefs:['dmg','area','dur','cd'],desc:'Comp\u00e9tences d\u2019ex\u00e9cution : peu de d\u00e9g\u00e2ts ordinaires, mais abattent directement les ennemis sous un seuil de vie (15 % normaux, 10 % \u00e9lites, 5 % boss). Co\u00fbt nul, recharge tr\u00e8s courte.'},
  {id:'ultime',nom:'Ultime',niveau:8,gate:{pointsTotaux:5},clefs:['dmg','area','dur','cd'],desc:'Capacit\u00e9s exceptionnelles \u00e0 recharge importante : transformations, armeries et s\u00e9ismes d\u00e9vastateurs.'},
  {id:'conjuration',nom:'Conjuration',niveau:4,gate:{pointsTotaux:4},clefs:['dmg','dur','cost','cd'],desc:'Invoque des entit\u00e9s de guerre.'}
 ],
 competences:{
  bb4:{
   id:'bb4',nom:'Frappe brutale',cluster:'basique',niveau:1,
   desc:'Coup violent qui \u00e9branle la cible. G\u00e9n\u00e8re de la Fureur.',
   majeurs:[
    {id:'bb4m0',nom:'Frappe \u00e9crasante',d:'Renforcement : d\u00e9g\u00e2ts et impact augment\u00e9s (+25 % de d\u00e9g\u00e2ts)',effets:{dmg:.25}},
    {id:'bb4m1',nom:'Fracas',d:'Transformation : chaque coup lib\u00e8re une onde de choc en c\u00f4ne',effets:{}},
    {id:'bb4m2',nom:'Frappe incendiaire',d:'Sp\u00e9cialisation Feu : la frappe br\u00fble la cible',effets:{dmg:.1}}
   ],
   mineures:[
    [{id:'bb4n00',nom:'Impact renforc\u00e9',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},{id:'bb4n01',nom:'Impact \u00e9branlant',d:'+12 % de critique',effets:{crit:.12}}],
    [{id:'bb4n10',nom:'Frappe \u00e9nergisante',d:'+4 Fureur par coup',effets:{res:4}},{id:'bb4n11',nom:'\u00c9lan guerrier',d:'Soigne 1,5 % des PV max par coup',effets:{heal:.015}}]
   ]
  },
  bb5:{
   id:'bb5',nom:'Lac\u00e9ration',cluster:'basique',niveau:1,
   desc:'Entaille profonde : saignement persistant de 8 s. G\u00e9n\u00e8re de la Fureur.',
   majeurs:[
    {id:'bb5m0',nom:'Lac\u00e9ration profonde',d:'Renforcement : d\u00e9g\u00e2ts et dur\u00e9e des blessures augment\u00e9s (+20 % de d\u00e9g\u00e2ts, +30 % de dur\u00e9e)',effets:{dmg:.2,dur:.3}},
    {id:'bb5m1',nom:'D\u00e9chirement',d:'Transformation : attaque en arc frappant plusieurs ennemis',effets:{}},
    {id:'bb5m2',nom:'Entaille sanguinaire',d:'Sp\u00e9cialisation Saignement : saignement persistant renforc\u00e9',effets:{dur:.5}}
   ],
   mineures:[
    [{id:'bb5n00',nom:'Blessure ouverte',d:'+40 % de dur\u00e9e de saignement',effets:{dur:.4}},{id:'bb5n01',nom:'Plaie b\u00e9ante',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}}],
    [{id:'bb5n10',nom:'Encha\u00eenement',d:'+3 Fureur par coup',effets:{res:3}},{id:'bb5n11',nom:'S\u00e9rie offensante',d:'+8 % de critique',effets:{crit:.08}}]
   ]
  },
  bb6:{
   id:'bb6',nom:'Coup sismique',cluster:'basique',niveau:2,
   desc:'La secousse frappe la cible et les ennemis proches. G\u00e9n\u00e8re de la Fureur.',
   majeurs:[
    {id:'bb6m0',nom:'Impact sismique',d:'Renforcement : puissance et rayon augment\u00e9s (+20 % de d\u00e9g\u00e2ts, +30 % de zone)',effets:{dmg:.2,area:.3}},
    {id:'bb6m1',nom:'Rupture terrestre',d:'Transformation : la fissure avance devant toi et \u00e9tourdit',effets:{}},
    {id:'bb6m2',nom:'Fracture',d:'Sp\u00e9cialisation Physique : destruction d\u2019armure, les cibles fragilis\u00e9es subissent plus de d\u00e9g\u00e2ts',effets:{}}
   ],
   mineures:[
    [{id:'bb6n00',nom:'Secousse profonde',d:'+25 % de zone d\u2019effet',effets:{area:.25}},{id:'bb6n01',nom:'Onde \u00e9largie',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}}],
    [{id:'bb6n10',nom:'Sol bris\u00e9',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}},{id:'bb6n11',nom:'Terrain instable',d:'+15 % de zone',effets:{area:.15}}]
   ]
  },
  bb7:{
   id:'bb7',nom:'Double frappe',cluster:'basique',niveau:3,
   desc:'Deux coups rapides. G\u00e9n\u00e8re de la Fureur.',
   majeurs:[
    {id:'bb7m0',nom:'Double impact',d:'Renforcement : puissance des deux coups augment\u00e9e (+25 % de d\u00e9g\u00e2ts)',effets:{dmg:.25}},
    {id:'bb7m1',nom:'Triple frappe',d:'Transformation : une troisi\u00e8me attaque rapide',effets:{}},
    {id:'bb7m2',nom:'Double lac\u00e9ration',d:'Sp\u00e9cialisation Saignement : blessures persistantes',effets:{dur:.4}}
   ],
   mineures:[
    [{id:'bb7n00',nom:'Pr\u00e9cision',d:'+12 % de critique',effets:{crit:.12}},{id:'bb7n01',nom:'\u0152il s\u00fbr',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bb7n10',nom:'Rythme guerrier',d:'+4 Fureur par coup',effets:{res:4}},{id:'bb7n11',nom:'Cadence',d:'Soigne 1,5 % des PV max par coup',effets:{heal:.015}}]
   ]
  },
  bb8:{
   id:'bb8',nom:'Provocation guerri\u00e8re',cluster:'basique',niveau:4,
   desc:'Cri de d\u00e9fi qui intimide les ennemis proches. G\u00e9n\u00e8re de la Fureur.',
   majeurs:[
    {id:'bb8m0',nom:'Cri dominateur',d:'Renforcement : port\u00e9e et intimidation augment\u00e9es (+30 % de zone, +30 % de dur\u00e9e)',effets:{area:.3,dur:.3}},
    {id:'bb8m1',nom:'Cri fracassant',d:'Transformation : onde physique repoussant les ennemis',effets:{}},
    {id:'bb8m2',nom:'Cri incendiaire',d:'Sp\u00e9cialisation Feu : vague de flammes embrasant les ennemis proches',effets:{}}
   ],
   mineures:[
    [{id:'bb8n00',nom:'Cri intimidant',d:'+30 % de dur\u00e9e d\u2019intimidation',effets:{dur:.3}},{id:'bb8n01',nom:'Voix puissante',d:'+20 % de port\u00e9e',effets:{area:.2}}],
    [{id:'bb8n10',nom:'D\u00e9fi',d:'+3 Fureur par coup',effets:{res:3}},{id:'bb8n11',nom:'Sang chaud',d:'Soigne 1,5 % des PV max par coup',effets:{heal:.015}}]
   ]
  },
  bc4:{
   id:'bc4',nom:'Tourbillon',cluster:'principal',niveau:3,
   desc:'Frappe tout autour de toi.',
   majeurs:[
    {id:'bc4m0',nom:'Tourbillon d\u00e9vastateur',d:'Renforcement : d\u00e9g\u00e2ts et vitesse augment\u00e9s (+25 % de d\u00e9g\u00e2ts, \u221210 % de co\u00fbt)',effets:{dmg:.25,cost:.1}},
    {id:'bc4m1',nom:'Cyclone',d:'Transformation : attire les ennemis vers toi',effets:{area:.15}},
    {id:'bc4m2',nom:'Tourbillon sanguinaire',d:'Sp\u00e9cialisation Saignement : blessures persistantes',effets:{dur:.4}}
   ],
   mineures:[
    [{id:'bc4n00',nom:'Tourbillon destructeur',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},{id:'bc4n01',nom:'Lames ac\u00e9r\u00e9es',d:'+20 % de zone',effets:{area:.2}}],
    [{id:'bc4n10',nom:'Mouvement perp\u00e9tuel',d:'\u221215 % de co\u00fbt',effets:{cost:.15}},{id:'bc4n11',nom:'\u00c9lan du vortex',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}]
   ]
  },
  bc5:{
   id:'bc5',nom:'Fracas',cluster:'principal',niveau:4,
   desc:'\u00c9crasement cibl\u00e9 qui \u00e9tourdit.',
   majeurs:[
    {id:'bc5m0',nom:'\u00c9crasement colossal',d:'Renforcement : d\u00e9g\u00e2ts et zone augment\u00e9s (+20 % de d\u00e9g\u00e2ts, +20 % de zone)',effets:{dmg:.2,area:.2}},
    {id:'bc5m1',nom:'Marteau \u00e9crasant',d:'Transformation : frappe verticale lente et puissante',effets:{}},
    {id:'bc5m2',nom:'Brise-os',d:'Sp\u00e9cialisation Physique : destruction des d\u00e9fenses',effets:{dmg:.15}}
   ],
   mineures:[
    [{id:'bc5n00',nom:'Impact colossal',d:'+25 % de zone',effets:{area:.25}},{id:'bc5n01',nom:'Poids du titan',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}}],
    [{id:'bc5n10',nom:'Onde secondaire',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}},{id:'bc5n11',nom:'R\u00e9percussion',d:'+15 % de zone',effets:{area:.15}}]
   ]
  },
  bc6:{
   id:'bc6',nom:'Arsenal d\u00e9cha\u00een\u00e9',cluster:'principal',niveau:5,
   desc:'Encha\u00eenement d\u2019armes en c\u00f4ne devant toi.',
   majeurs:[
    {id:'bc6m0',nom:'Arsenal sup\u00e9rieur',d:'Renforcement : d\u00e9g\u00e2ts des encha\u00eenements augment\u00e9s (+25 % de d\u00e9g\u00e2ts)',effets:{dmg:.25}},
    {id:'bc6m1',nom:'Arsenal spectral',d:'Transformation : copies spectrales r\u00e9p\u00e9tant les attaques',effets:{}},
    {id:'bc6m2',nom:'Arsenal incandescent',d:'Sp\u00e9cialisation Feu : armes enflamm\u00e9es qui br\u00fblent',effets:{dmg:.1}}
   ],
   mineures:[
    [{id:'bc6n00',nom:'Arsenal meurtrier',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},{id:'bc6n01',nom:'Lames aff\u00fbt\u00e9es',d:'+20 % de zone',effets:{area:.2}}],
    [{id:'bc6n10',nom:'Adaptation',d:'\u221215 % de co\u00fbt',effets:{cost:.15}},{id:'bc6n11',nom:'Endurance',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}]
   ]
  },
  bc7:{
   id:'bc7',nom:'Frappe tellurique',cluster:'principal',niveau:6,
   desc:'Onde sismique en ligne devant toi.',
   majeurs:[
    {id:'bc7m0',nom:'Frappe cataclysmique',d:'Renforcement : port\u00e9e et puissance augment\u00e9es (+20 % de d\u00e9g\u00e2ts, +25 % de zone)',effets:{dmg:.2,area:.25}},
    {id:'bc7m1',nom:'Cataclysme',d:'Transformation : explosions successives le long de la faille',effets:{}},
    {id:'bc7m2',nom:'Onde de fracture',d:'Sp\u00e9cialisation Physique : destruction progressive d\u2019armure',effets:{}}
   ],
   mineures:[
    [{id:'bc7n00',nom:'Onde amplifi\u00e9e',d:'+25 % de zone',effets:{area:.25}},{id:'bc7n01',nom:'Onde lourde',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}}],
    [{id:'bc7n10',nom:'Tremblement persistant',d:'+25 % de dur\u00e9e des effets',effets:{dur:.25}},{id:'bc7n11',nom:'\u00c9cho sismique',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}]
   ]
  },
  bc8:{
   id:'bc8',nom:'Ravage',cluster:'principal',niveau:8,
   desc:'Coup colossal tout autour de toi.',
   majeurs:[
    {id:'bc8m0',nom:'Ravage absolu',d:'Renforcement : d\u00e9g\u00e2ts augment\u00e9s selon la Fureur d\u00e9pens\u00e9e',effets:{dmg:.15}},
    {id:'bc8m1',nom:'An\u00e9antissement',d:'Transformation : consomme toute la Fureur restante pour une attaque gigantesque',effets:{}},
    {id:'bc8m2',nom:'D\u00e9chirure totale',d:'Sp\u00e9cialisation Saignement : blessure particuli\u00e8rement puissante',effets:{dur:.3}}
   ],
   mineures:[
    [{id:'bc8n00',nom:'Puissance accumul\u00e9e',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},{id:'bc8n01',nom:'Fureur condens\u00e9e',d:'+20 % de zone',effets:{area:.2}}],
    [{id:'bc8n10',nom:'Perc\u00e9e',d:'\u221215 % de co\u00fbt',effets:{cost:.15}},{id:'bc8n11',nom:'Charge brutale',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}]
   ]
  },
  bd4:{
   id:'bd4',nom:'Peau de fer',cluster:'defense',niveau:3,
   desc:'Protection personnelle temporaire : les d\u00e9g\u00e2ts subis sont fortement r\u00e9duits pendant 6 s.',
   majeurs:[
    {id:'bd4m0',nom:'Protection renforc\u00e9e',d:'Renforcement : r\u00e9duction des d\u00e9g\u00e2ts accrue',effets:{iron:.06}},
    {id:'bd4m1',nom:'Armure r\u00e9active',d:'Transformation : absorbe les d\u00e9g\u00e2ts puis les restitue en onde de choc',effets:{}},
    {id:'bd4m2',nom:'Armure ardente',d:'Sp\u00e9cialisation Feu : br\u00fble les ennemis au contact',effets:{}}
   ],
   mineures:[
    [{id:'bd4n00',nom:'Armure renforc\u00e9e',d:'R\u00e9duction de d\u00e9g\u00e2ts renforc\u00e9e',effets:{iron:.08}},{id:'bd4n01',nom:'Cuirasse soud\u00e9e',d:'+20 % de dur\u00e9e',effets:{dur:.2}}],
    [{id:'bd4n10',nom:'R\u00e9sistance prolong\u00e9e',d:'+35 % de dur\u00e9e',effets:{dur:.35}},{id:'bd4n11',nom:'Peau aguerrie',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bd5:{
   id:'bd5',nom:'Cri de ralliement',cluster:'defense',niveau:5,
   desc:'R\u00e9duit les d\u00e9g\u00e2ts re\u00e7us par le Barbare et ses alli\u00e9s proches.',
   majeurs:[
    {id:'bd5m0',nom:'Cri protecteur',d:'Renforcement : protection collective accrue',effets:{dur:.2,iron:.03}},
    {id:'bd5m1',nom:'Cri de rempart',d:'Transformation : repousse les ennemis et cr\u00e9e une zone protectrice',effets:{}},
    {id:'bd5m2',nom:'Cri sanguinaire',d:'Sp\u00e9cialisation Saignement : affaiblit les ennemis et renforce la r\u00e9sistance',effets:{}}
   ],
   mineures:[
    [{id:'bd5n00',nom:'D\u00e9termination',d:'R\u00e9duction de d\u00e9g\u00e2ts renforc\u00e9e',effets:{iron:.05}},{id:'bd5n01',nom:'Pr\u00e9sence rassurante',d:'Soigne 5 % des PV max',effets:{heal:.05}}],
    [{id:'bd5n10',nom:'Courage partag\u00e9',d:'+25 % de dur\u00e9e',effets:{dur:.25}},{id:'bd5n11',nom:'\u00c9cho portant',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bd6:{
   id:'bd6',nom:'Repr\u00e9sailles',cluster:'defense',niveau:7,
   desc:'Renvoie une partie des d\u00e9g\u00e2ts re\u00e7us aux ennemis proches.',
   majeurs:[
    {id:'bd6m0',nom:'Retour d\u00e9vastateur',d:'Renforcement : d\u00e9g\u00e2ts renvoy\u00e9s augment\u00e9s',effets:{iron:.05}},
    {id:'bd6m1',nom:'Explosion vengeresse',d:'Transformation : restitue les d\u00e9g\u00e2ts absorb\u00e9s dans une explosion finale',effets:{}},
    {id:'bd6m2',nom:'Contre-frappe',d:'Sp\u00e9cialisation Physique : contrecoups physiques \u00e9tourdissants',effets:{}}
   ],
   mineures:[
    [{id:'bd6n00',nom:'Retour violent',d:'R\u00e9duction de d\u00e9g\u00e2ts renforc\u00e9e',effets:{iron:.05}},{id:'bd6n01',nom:'Carapace rancuni\u00e8re',d:'R\u00e9duction de d\u00e9g\u00e2ts renforc\u00e9e',effets:{iron:.08}}],
    [{id:'bd6n10',nom:'Vengeance accumul\u00e9e',d:'+30 % de dur\u00e9e',effets:{dur:.3}},{id:'bd6n11',nom:'Fureur contenue',d:'\u221215 % de recharge',effets:{cd:.15}}]
   ]
  },
  bd7:{
   id:'bd7',nom:'Charge d\u00e9fensive',cluster:'defense',niveau:9,
   desc:'Charge directionnelle qui repousse les ennemis et prot\u00e8ge le Barbare.',
   majeurs:[
    {id:'bd7m0',nom:'Charge renforc\u00e9e',d:'Renforcement : vitesse, distance et r\u00e9sistance augment\u00e9es',effets:{iron:.05,cd:.1}},
    {id:'bd7m1',nom:'Charge d\u2019attraction',d:'Transformation : attire les ennemis puis les projette',effets:{}},
    {id:'bd7m2',nom:'Charge incendiaire',d:'Sp\u00e9cialisation Feu : laisse une tra\u00een\u00e9e enflamm\u00e9e',effets:{}}
   ],
   mineures:[
    [{id:'bd7n00',nom:'Charge r\u00e9sistante',d:'R\u00e9duction de d\u00e9g\u00e2ts renforc\u00e9e',effets:{iron:.05}},{id:'bd7n01',nom:'\u00c9lan protecteur',d:'+20 % de dur\u00e9e',effets:{dur:.2}}],
    [{id:'bd7n10',nom:'Perc\u00e9e',d:'\u221215 % de recharge',effets:{cd:.15}},{id:'bd7n11',nom:'\u00c9paule d\u2019acier',d:'R\u00e9duction de d\u00e9g\u00e2ts renforc\u00e9e',effets:{iron:.08}}]
   ]
  },
  bd8:{
   id:'bd8',nom:'Second souffle',cluster:'defense',niveau:11,
   desc:'R\u00e9cup\u00e9ration progressive de vie pendant 6 s.',
   majeurs:[
    {id:'bd8m0',nom:'R\u00e9g\u00e9n\u00e9ration profonde',d:'Renforcement : soins augment\u00e9s',effets:{heal:.05}},
    {id:'bd8m1',nom:'Bouclier vital',d:'Transformation : convertit une partie des soins en bouclier temporaire',effets:{}},
    {id:'bd8m2',nom:'Vitalit\u00e9 sanguinaire',d:'Sp\u00e9cialisation Saignement : convertit une partie des d\u00e9g\u00e2ts inflig\u00e9s en r\u00e9cup\u00e9ration de vie',effets:{}}
   ],
   mineures:[
    [{id:'bd8n00',nom:'R\u00e9cup\u00e9ration profonde',d:'+8 % de PV soign\u00e9s',effets:{heal:.08}},{id:'bd8n01',nom:'Souffle continu',d:'+4 % de PV soign\u00e9s',effets:{heal:.04}}],
    [{id:'bd8n10',nom:'Instinct de survie',d:'+25 % de dur\u00e9e',effets:{dur:.25}},{id:'bd8n11',nom:'Recharge du c\u0153ur',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bm1:{
   id:'bm1',nom:'Bond ravageur',cluster:'maitrise',niveau:6,
   desc:'Bondit vers une zone et retombe violemment, repoussant les ennemis.',
   majeurs:[
    {id:'bm1m0',nom:'Impact colossal',d:'Renforcement : d\u00e9g\u00e2ts et repoussement augment\u00e9s (+25 % de d\u00e9g\u00e2ts, repoussement accru)',effets:{dmg:.25}},
    {id:'bm1m1',nom:'Double impact',d:'Transformation : second bond automatique vers une zone proche',effets:{}},
    {id:'bm1m2',nom:'Fracture',d:'Sp\u00e9cialisation Physique : brise l\u2019armure des ennemis touch\u00e9s',effets:{}}
   ],
   mineures:[
    [{id:'bm1n00',nom:'Zone d\u2019impact \u00e9largie',d:'+25 % de zone d\u2019impact',effets:{area:.25}},{id:'bm1n01',nom:'Onde de choc',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bm1n10',nom:'Retomb\u00e9e \u00e9nergisante',d:'+12 Fureur \u00e0 chaque retomb\u00e9e',effets:{fur:12}},{id:'bm1n11',nom:'Atterrissage lourd',d:'+10 % de d\u00e9g\u00e2ts',effets:{dmg:.1}}]
   ]
  },
  bm2:{
   id:'bm2',nom:'Triple crochet',cluster:'maitrise',niveau:8,
   desc:'Lance trois crochets qui attirent les ennemis vers le Barbare.',
   majeurs:[
    {id:'bm2m0',nom:'Triple traction',d:'Renforcement : port\u00e9e et attraction augment\u00e9es (+20 % de d\u00e9g\u00e2ts)',effets:{dmg:.2}},
    {id:'bm2m1',nom:'Ancrage brutal',d:'Transformation : les crochets s\u2019ancrent dans le terrain et tirent le Barbare vers la zone cibl\u00e9e',effets:{}},
    {id:'bm2m2',nom:'Crochets d\u00e9chirants',d:'Sp\u00e9cialisation Saignement : blessures persistantes',effets:{}}
   ],
   mineures:[
    [{id:'bm2n00',nom:'Crochet perforant',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},{id:'bm2n01',nom:'Pointes ac\u00e9r\u00e9es',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bm2n10',nom:'Prise multiple',d:'+20 % de zone d\u2019accroche',effets:{area:.2}},{id:'bm2n11',nom:'Recharge tendue',d:'\u221215 % de recharge',effets:{cd:.15}}]
   ]
  },
  bm3:{
   id:'bm3',nom:'Perc\u00e9e sauvage',cluster:'maitrise',niveau:10,
   desc:'Charge en ligne droite, traverse et projette les ennemis.',
   majeurs:[
    {id:'bm3m0',nom:'Perc\u00e9e d\u00e9vastatrice',d:'Renforcement : distance, d\u00e9g\u00e2ts et projection augment\u00e9s (+20 % de d\u00e9g\u00e2ts, \u221210 % de recharge)',effets:{dmg:.2,cd:.1}},
    {id:'bm3m1',nom:'Encha\u00eenement sauvage',d:'Transformation : rebondit d\u2019une cible \u00e0 l\u2019autre',effets:{}},
    {id:'bm3m2',nom:'Charge incendiaire',d:'Sp\u00e9cialisation Feu : laisse une tra\u00een\u00e9e br\u00fblante',effets:{}}
   ],
   mineures:[
    [{id:'bm3n00',nom:'Perc\u00e9e prolong\u00e9e',d:'+20 % de distance de charge',effets:{area:.2}},{id:'bm3n01',nom:'Trajectoire nette',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bm3n10',nom:'\u00c9lan destructeur',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},{id:'bm3n11',nom:'Souffle du titan',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bm4:{
   id:'bm4',nom:'Projection brutale',cluster:'maitrise',niveau:12,
   desc:'Saisit un ennemi et le projette : il peut percuter d\u2019autres ennemis.',
   majeurs:[
    {id:'bm4m0',nom:'Lancer colossal',d:'Renforcement : puissance et collisions augment\u00e9es (+25 % de d\u00e9g\u00e2ts)',effets:{dmg:.25}},
    {id:'bm4m1',nom:'Projection collective',d:'Transformation : saisit plusieurs ennemis et les projette ensemble',effets:{}},
    {id:'bm4m2',nom:'Brise-d\u00e9fense',d:'Sp\u00e9cialisation Physique : d\u00e9truit l\u2019armure des ennemis projet\u00e9s',effets:{}}
   ],
   mineures:[
    [{id:'bm4n00',nom:'Prise solide',d:'+15 % de port\u00e9e de saisie',effets:{area:.15}},{id:'bm4n01',nom:'Poigne de fer',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bm4n10',nom:'Collision d\u00e9vastatrice',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},{id:'bm4n11',nom:'\u00c9lan du lanceur',d:'\u221215 % de recharge',effets:{cd:.15}}]
   ]
  },
  bm5:{
   id:'bm5',nom:'\u00c9branlement',cluster:'maitrise',niveau:14,
   desc:'Frappe le sol : secousse circulaire qui d\u00e9s\u00e9quilibre et soul\u00e8ve l\u00e9g\u00e8rement les ennemis.',
   majeurs:[
    {id:'bm5m0',nom:'S\u00e9isme majeur',d:'Renforcement : puissance et rayon augment\u00e9s (+20 % de d\u00e9g\u00e2ts, +25 % de rayon)',effets:{dmg:.2,area:.25}},
    {id:'bm5m1',nom:'Fissure d\u00e9vastatrice',d:'Transformation : transforme la secousse en longue fissure dirig\u00e9e',effets:{}},
    {id:'bm5m2',nom:'Terre d\u00e9chirante',d:'Sp\u00e9cialisation Saignement : blessures persistantes',effets:{}}
   ],
   mineures:[
    [{id:'bm5n00',nom:'Onde \u00e9tendue',d:'+25 % de rayon',effets:{area:.25}},{id:'bm5n01',nom:'Impact sourd',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bm5n10',nom:'D\u00e9s\u00e9quilibre prolong\u00e9',d:'+30 % de dur\u00e9e d\u2019\u00e9tourdissement',effets:{dur:.3}},{id:'bm5n11',nom:'Repli tactique',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  be1:{
   id:'be1',nom:'Hache du bourreau',cluster:'execution',niveau:16,
   desc:'Une gigantesque hache enflamm\u00e9e tombe sur une zone. Chaque ex\u00e9cution d\u00e9clenche une explosion de feu.',
   majeurs:[
    {id:'be1m0',nom:'Hache apocalyptique',d:'Renforcement : d\u00e9g\u00e2ts de feu et explosion augment\u00e9s (+25 % de d\u00e9g\u00e2ts, +25 % de zone)',effets:{dmg:.25,area:.25}},
    {id:'be1m1',nom:'Pluie de haches',d:'Transformation : trois haches successives ; chaque ex\u00e9cution d\u00e9clenche une explosion suppl\u00e9mentaire',effets:{}},
    {id:'be1m2',nom:'Sentence incandescente',d:'Sp\u00e9cialisation Feu : d\u00e9flagration propageant les br\u00fblures',effets:{}}
   ],
   mineures:[
    [{id:'be1n00',nom:'Brasier grandissant',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}},{id:'be1n01',nom:'Cendre br\u00fblante',d:'+15 % de zone',effets:{area:.15}}],
    [{id:'be1n10',nom:'Combustion prolong\u00e9e',d:'+30 % de dur\u00e9e des br\u00fblures',effets:{dur:.3}},{id:'be1n11',nom:'Trait de feu',d:'\u221215 % de recharge',effets:{cd:.15}}]
   ]
  },
  be2:{
   id:'be2',nom:'Sentence du colosse',cluster:'execution',niveau:18,
   desc:'Un immense marteau frappe le sol. Chaque ex\u00e9cution d\u00e9clenche une onde de choc qui projette les ennemis proches.',
   majeurs:[
    {id:'be2m0',nom:'Sentence titanesque',d:'Renforcement : puissance augment\u00e9e (+25 % de d\u00e9g\u00e2ts)',effets:{dmg:.25}},
    {id:'be2m1',nom:'Marteau m\u00e9t\u00e9orique',d:'Transformation : frappes multiples ; chaque ex\u00e9cution d\u00e9clenche une frappe suppl\u00e9mentaire',effets:{}},
    {id:'be2m2',nom:'Jugement fracassant',d:'Sp\u00e9cialisation Physique : d\u00e9g\u00e2ts physiques et armure bris\u00e9e par l\u2019onde de choc',effets:{}}
   ],
   mineures:[
    [{id:'be2n00',nom:'Onde \u00e9crasante',d:'+25 % de zone',effets:{area:.25}},{id:'be2n01',nom:'Tremblement sec',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'be2n10',nom:'Impact d\u00e9stabilisant',d:'+30 % de dur\u00e9e d\u2019\u00e9tourdissement',effets:{dur:.3}},{id:'be2n11',nom:'Poignet d\u2019acier',d:'\u221215 % de recharge',effets:{cd:.15}}]
   ]
  },
  be3:{
   id:'be3',nom:'Lame funeste',cluster:'execution',niveau:20,
   desc:'Une lame spectrale traverse une ligne d\u2019ennemis. Chaque ex\u00e9cution fait appara\u00eetre des lames spectrales autour de la cible.',
   majeurs:[
    {id:'be3m0',nom:'Lame d\u00e9vastatrice',d:'Renforcement : port\u00e9e et d\u00e9g\u00e2ts augment\u00e9s (+20 % de d\u00e9g\u00e2ts, +20 % de zone)',effets:{dmg:.2,area:.2}},
    {id:'be3m1',nom:'Cercle funeste',d:'Transformation : lame tournoyante autour du Barbare ; chaque ex\u00e9cution d\u00e9clenche une rotation suppl\u00e9mentaire',effets:{}},
    {id:'be3m2',nom:'Lame sanguinaire',d:'Sp\u00e9cialisation Saignement : lames de sang et blessures persistantes',effets:{}}
   ],
   mineures:[
    [{id:'be3n00',nom:'Lames suppl\u00e9mentaires',d:'+20 % de zone (lames d\u2019ex\u00e9cution plus nombreuses)',effets:{area:.2}},{id:'be3n01',nom:'\u00c9cho spectral',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'be3n10',nom:'Trajectoire funeste',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}},{id:'be3n11',nom:'Recharge spectrale',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  be4:{
   id:'be4',nom:'Jugement terrestre',cluster:'execution',niveau:22,
   desc:'Une immense fissure traverse le terrain. Chaque ex\u00e9cution d\u00e9clenche une explosion terrestre.',
   majeurs:[
    {id:'be4m0',nom:'Cataclysme terrestre',d:'Renforcement : longueur, largeur et puissance augment\u00e9es (+20 % de d\u00e9g\u00e2ts, +25 % de zone)',effets:{dmg:.2,area:.25}},
    {id:'be4m1',nom:'R\u00e9seau de fractures',d:'Transformation : fissures dans plusieurs directions',effets:{}},
    {id:'be4m2',nom:'Rupture tectonique',d:'Sp\u00e9cialisation Physique : explosions concentr\u00e9es qui brisent les d\u00e9fenses',effets:{}}
   ],
   mineures:[
    [{id:'be4n00',nom:'Fissure profonde',d:'+25 % de zone',effets:{area:.25}},{id:'be4n01',nom:'Sol instable',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'be4n10',nom:'Explosion amplifi\u00e9e',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}},{id:'be4n11',nom:'Fractures rapides',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  be5:{
   id:'be5',nom:'Pluie de fer',cluster:'execution',niveau:24,
   desc:'Des armes gigantesques s\u2019abattent sur une zone. Chaque ex\u00e9cution d\u00e9clenche une nouvelle salve autour de la cible.',
   majeurs:[
    {id:'be5m0',nom:'Arsenal c\u00e9leste',d:'Renforcement : nombre et puissance des armes augment\u00e9es (+20 % de d\u00e9g\u00e2ts, +20 % de zone)',effets:{dmg:.2,area:.2}},
    {id:'be5m1',nom:'Arsenal orbital',d:'Transformation : armes en orbite puis bombardement automatique ; chaque ex\u00e9cution d\u00e9clenche une nouvelle salve',effets:{}},
    {id:'be5m2',nom:'Pluie sanguinaire',d:'Sp\u00e9cialisation Saignement : projectiles de sang infligeant des blessures persistantes',effets:{}}
   ],
   mineures:[
    [{id:'be5n00',nom:'Salve \u00e9largie',d:'+25 % de zone',effets:{area:.25}},{id:'be5n01',nom:'Fer lourd',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'be5n10',nom:'Chute perforante',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}},{id:'be5n11',nom:'Tambour de guerre',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bu1:{
   id:'bu1',nom:'Avatar de guerre',cluster:'ultime',niveau:26,
   desc:'Transformation temporaire : d\u00e9g\u00e2ts physiques, r\u00e9sistance et attaques de base augment\u00e9s ; intimidation des ennemis proches.',
   majeurs:[
    {id:'bu1m0',nom:'Avatar supr\u00eame',d:'Renforcement : puissance et r\u00e9sistance augment\u00e9es (+35 % de d\u00e9g\u00e2ts, +15 % de r\u00e9duction, dur\u00e9e +25 %)',effets:{dmg:.25,dur:.25}},
    {id:'bu1m1',nom:'G\u00e9ant de guerre',d:'Transformation : le Barbare grandit \u00e9norm\u00e9ment et ses ondulations frappent de vastes zones',effets:{}},
    {id:'bu1m2',nom:'Incarnation destructrice',d:'Sp\u00e9cialisation Physique : impacts suppl\u00e9mentaires qui fracassent les d\u00e9fenses',effets:{dmg:.15}}
   ],
   mineures:[
    [{id:'bu1n00',nom:'Puissance incarn\u00e9e',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},{id:'bu1n01',nom:'Fureur de combat',d:'+15 % de zone',effets:{area:.15}}],
    [{id:'bu1n10',nom:'Invuln\u00e9rabilit\u00e9 guerri\u00e8re',d:'+30 % de dur\u00e9e',effets:{dur:.3}},{id:'bu1n11',nom:'Cri de bataille',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bu2:{
   id:'bu2',nom:'Arsenal apocalyptique',cluster:'ultime',niveau:28,
   desc:'Invoque des armes flottantes qui attaquent automatiquement pendant que le Barbare combat.',
   majeurs:[
    {id:'bu2m0',nom:'Arsenal l\u00e9gendaire',d:'Renforcement : nombre et puissance augment\u00e9s (double arsenal, +40 % de d\u00e9g\u00e2ts)',effets:{dmg:.2,area:.2}},
    {id:'bu2m1',nom:'Temp\u00eate d\u2019acier',d:'Transformation : les armes bombardent continuellement une grande zone cibl\u00e9e',effets:{}},
    {id:'bu2m2',nom:'Arsenal sanguinaire',d:'Sp\u00e9cialisation Saignement : armes de sang infligeant des blessures persistantes',effets:{dmg:.1}}
   ],
   mineures:[
    [{id:'bu2n00',nom:'Arsenal \u00e9tendu',d:'+25 % de zone',effets:{area:.25}},{id:'bu2n01',nom:'Fl\u00e9au d\u2019armes',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bu2n10',nom:'Armes destructrices',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}},{id:'bu2n11',nom:'Armurerie vivante',d:'+30 % de dur\u00e9e',effets:{dur:.3}}]
   ]
  },
  bu3:{
   id:'bu3',nom:'S\u00e9isme primordial',cluster:'ultime',niveau:30,
   desc:'D\u00e9clenche un s\u00e9isme gigantesque, des fissures et des explosions successives.',
   majeurs:[
    {id:'bu3m0',nom:'Cataclysme primordial',d:'Renforcement : puissance et \u00e9tendue augment\u00e9es (rayon +17 %, 6 fissures, 5 explosions)',effets:{dmg:.2,area:.25}},
    {id:'bu3m1',nom:'\u00c9ruption terrestre',d:'Transformation : colonnes de roche jaillissant sous les ennemis',effets:{}},
    {id:'bu3m2',nom:'Fournaise terrestre',d:'Sp\u00e9cialisation Feu : fissures br\u00fblantes et explosions de feu',effets:{dmg:.15}}
   ],
   mineures:[
    [{id:'bu3n00',nom:'Faille gigantesque',d:'+25 % de zone',effets:{area:.25}},{id:'bu3n01',nom:'Ondes convergentes',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bu3n10',nom:'S\u00e9isme persistant',d:'+30 % de dur\u00e9e',effets:{dur:.3}},{id:'bu3n11',nom:'Sol meurtri',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bu4:{
   id:'bu4',nom:'Carnage absolu',cluster:'ultime',niveau:32,
   desc:'Fr\u00e9n\u00e9sie temporaire : attaques plus rapides, d\u00e9g\u00e2ts croissants, \u00e9liminations prolongeant l\u2019effet.',
   majeurs:[
    {id:'bu4m0',nom:'Fr\u00e9n\u00e9sie absolue',d:'Renforcement : d\u00e9g\u00e2ts et vitesse d\u2019attaque augment\u00e9s (mont\u00e9e \u00e0 +90 %, dur\u00e9e +25 %)',effets:{dmg:.25}},
    {id:'bu4m1',nom:'Berserker d\u00e9cha\u00een\u00e9',d:'Transformation : combat aux poings et aux griffes avec encha\u00eenements rapides',effets:{}},
    {id:'bu4m2',nom:'Bain de sang',d:'Sp\u00e9cialisation Saignement : blessures persistantes et saignements renforc\u00e9s',effets:{dmg:.15}}
   ],
   mineures:[
    [{id:'bu4n00',nom:'Fr\u00e9n\u00e9sie grandissante',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}},{id:'bu4n01',nom:'\u00c9lan meurtrier',d:'+15 % de zone',effets:{area:.15}}],
    [{id:'bu4n10',nom:'Carnage prolong\u00e9',d:'+30 % de dur\u00e9e',effets:{dur:.3}},{id:'bu4n11',nom:'Sang vif',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bu5:{
   id:'bu5',nom:'Roi des batailles',cluster:'ultime',niveau:34,
   desc:'Invoque des guerriers spectraux qui attaquent et prot\u00e8gent le Barbare avant de dispara\u00eetre.',
   majeurs:[
    {id:'bu5m0',nom:'Roi immortel',d:'Renforcement : nombre et puissance des guerriers augment\u00e9s (5 guerriers, +25 % de d\u00e9g\u00e2ts)',effets:{dmg:.2,area:.2}},
    {id:'bu5m1',nom:'Champion ancestral',d:'Transformation : fusionne avec un guerrier ancestral au lieu d\u2019invoquer une arm\u00e9e',effets:{}},
    {id:'bu5m2',nom:'L\u00e9gion destructrice',d:'Sp\u00e9cialisation Physique : guerriers sp\u00e9cialis\u00e9s dans les impacts et la destruction d\u2019armure',effets:{dmg:.15}}
   ],
   mineures:[
    [{id:'bu5n00',nom:'Arm\u00e9e ancestrale',d:'+25 % de zone',effets:{area:.25}},{id:'bu5n01',nom:'\u00c9tendards anciens',d:'+15 % de d\u00e9g\u00e2ts',effets:{dmg:.15}}],
    [{id:'bu5n10',nom:'Champions \u00e9ternels',d:'+30 % de dur\u00e9e',effets:{dur:.3}},{id:'bu5n11',nom:'Cor de guerre',d:'\u221220 % de recharge',effets:{cd:.2}}]
   ]
  },
  bj1:{
   id:'bj1',nom:'Totem de guerre',cluster:'conjuration',niveau:4,
   desc:'Plante un totem au sol : il frappe et \u00e9tourdit bri\u00e8vement les ennemis proches pendant 8 s.',
   majeurs:[
    {id:'bj1m0',nom:'Foudre du totem',d:'+20 % de d\u00e9g\u00e2ts',effets:{dmg:.2}},
    {id:'bj1m1',nom:'Piliers anciens',d:'+25 % de dur\u00e9e',effets:{dur:.25}},
    {id:'bj1m2',nom:'Rituel bref',d:'\u221215 % de recharge',effets:{cd:.15}}
   ],
   mineures:[
    [{id:'bj1n00',nom:'Totem massif',d:'+30 % de d\u00e9g\u00e2ts',effets:{dmg:.3}},{id:'bj1n01',nom:'Totem durable',d:'+40 % de dur\u00e9e',effets:{dur:.4}}],
    [{id:'bj1n10',nom:'Invocation \u00e9conome',d:'\u221225 % de co\u00fbt',effets:{cost:.25}},{id:'bj1n11',nom:'Recharge rapide',d:'\u221225 % de recharge',effets:{cd:.25}}]
   ]
  }
 }
};
window.ARBRE_BARBARE_DEF=window.ArbreCompetences.enregistrer('bar',DEF);
window.ARBRE_BARBARE_OK=!!window.ARBRE_BARBARE_DEF;
})();
