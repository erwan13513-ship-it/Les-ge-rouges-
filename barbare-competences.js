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
  bd1:{
   id:'bd1',nom:'Cri de guerre',cluster:'defense',niveau:3,
   desc:'R\u00e9duit les d\u00e9g\u00e2ts des ennemis et ceux que tu subis.',
   majeurs:[
    {id:'bd1m0',nom:'Voix des anc\u00eatres',d:'+30 % de dur\u00e9e',effets:{dur:.3}},
    {id:'bd1m1',nom:'Cri bref',d:'\u221215 % de recharge',effets:{cd:.15}},
    {id:'bd1m2',nom:'Rugissement',d:'+15 col\u00e8re',effets:{res:15}}
   ],
   mineures:[
    [{id:'bd1n00',nom:'Cri prolong\u00e9',d:'+40 % de dur\u00e9e',effets:{dur:.4}},{id:'bd1n01',nom:'Cri rapide',d:'\u221225 % de recharge',effets:{cd:.25}}],
    [{id:'bd1n10',nom:'Cri vivifiant',d:'Soigne 15 % des PV max',effets:{heal:.15}},{id:'bd1n11',nom:'Cri enivrant',d:'+20 col\u00e8re',effets:{res:20}}]
   ]
  },
  bd2:{
   id:'bd2',nom:'Peau de fer',cluster:'defense',niveau:6,
   desc:'Durcit ta peau : les d\u00e9g\u00e2ts subis sont r\u00e9duits fortement pendant 6 s.',
   majeurs:[
    {id:'bd2m0',nom:'Cuirasse',d:'R\u00e9duction de d\u00e9g\u00e2ts renforc\u00e9e',effets:{iron:.05}},
    {id:'bd2m1',nom:'Carapace durable',d:'+25 % de dur\u00e9e',effets:{dur:.25}},
    {id:'bd2m2',nom:'Peau \u00e9conome',d:'\u221215 % de co\u00fbt',effets:{cost:.15}}
   ],
   mineures:[
    [{id:'bd2n00',nom:'Fer \u00e9pais',d:'R\u00e9duction de d\u00e9g\u00e2ts renforc\u00e9e',effets:{iron:.1}},{id:'bd2n01',nom:'Peau durable',d:'+40 % de dur\u00e9e',effets:{dur:.4}}],
    [{id:'bd2n10',nom:'Recharge rapide',d:'\u221225 % de recharge',effets:{cd:.25}},{id:'bd2n11',nom:'Col\u00e8re ma\u00eetris\u00e9e',d:'\u221225 % de co\u00fbt',effets:{cost:.25}}]
   ]
  },
  bd3:{
   id:'bd3',nom:'Second souffle',cluster:'defense',niveau:9,
   desc:'R\u00e9cup\u00e8re instantan\u00e9ment 30 % de tes PV maximum.',
   majeurs:[
    {id:'bd3m0',nom:'Poumon d\u2019acier',d:'+5 % de PV soign\u00e9s',effets:{heal:.05}},
    {id:'bd3m1',nom:'Souffle bref',d:'\u221215 % de recharge',effets:{cd:.15}},
    {id:'bd3m2',nom:'Sang neuf',d:'+15 col\u00e8re',effets:{res:15}}
   ],
   mineures:[
    [{id:'bd3n00',nom:'Souffle profond',d:'+10 % de PV soign\u00e9s',effets:{heal:.1}},{id:'bd3n01',nom:'Recharge rapide',d:'\u221225 % de recharge',effets:{cd:.25}}],
    [{id:'bd3n10',nom:'Rage purg\u00e9e',d:'+20 col\u00e8re',effets:{res:20}},{id:'bd3n11',nom:'Vigueur',d:'+15 % de dur\u00e9e des effets',effets:{dur:.15}}]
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
