(function(){
'use strict';
if(!window.ArbreCompetences)return;
const DEF={
 cls:'bar',
 titre:'Arbre du Barbare',
 config:{},
 clusters:[
  {id:'basique',nom:'Basique',niveau:1,gate:null,clefs:['dmg','crit','heal','res','dur'],desc:'Attaques de base : infligent des dégâts et génèrent de la colère.'},
  {id:'principal',nom:'Principal',niveau:3,gate:{pointsTotaux:1},clefs:['dmg','cost','area','dur'],desc:'Compétences principales : coûtent de la colère.'},
  {id:'defense',nom:'Défense',niveau:3,gate:{pointsTotaux:2},clefs:['dur','cd','heal','res','iron','cost'],desc:'Protection, contrôle et survie.'},
  {id:'conjuration',nom:'Conjuration',niveau:4,gate:{pointsTotaux:4},clefs:['dmg','dur','cost','cd'],desc:'Invoque des entités de guerre.'}
 ],
 competences:{
  bb1:{
   id:'bb1',nom:'Coup brutal',cluster:'basique',niveau:1,
   desc:'Saignement 5 s. Génère de la colère.',
   majeurs:[
    {id:'bb1m0',nom:'Frappe pesante',d:'+15 % de dégâts',effets:{dmg:.15}},
    {id:'bb1m1',nom:'Coup lucide',d:'+8 % de critique',effets:{crit:.08}},
    {id:'bb1m2',nom:'Bête affamée',d:'+3 colère par coup',effets:{res:3}}
   ],
   mineures:[
    [{id:'bb1n00',nom:'Lame affûtée',d:'+20 % de dégâts',effets:{dmg:.2}},{id:'bb1n01',nom:'Soif de sang',d:'Soigne 1,5 % des PV max par coup',effets:{heal:.015}}],
    [{id:'bb1n10',nom:'Tranchant fatal',d:'+10 % de critique',effets:{crit:.1}},{id:'bb1n11',nom:'Plaie béante',d:'+50 % de durée de saignement',effets:{dur:.5}}]
   ]
  },
  bb2:{
   id:'bb2',nom:'Entaille',cluster:'basique',niveau:1,
   desc:'Saignement 8 s, moins de dégâts.',
   majeurs:[
    {id:'bb2m0',nom:'Lame vorace',d:'+20 % de dégâts',effets:{dmg:.2}},
    {id:'bb2m1',nom:'Rage croissante',d:'+5 colère par coup',effets:{res:5}},
    {id:'bb2m2',nom:'Blessure tenace',d:'+40 % de durée de saignement',effets:{dur:.4}}
   ],
   mineures:[
    [{id:'bb2n00',nom:'Entaille profonde',d:'+10 % de critique',effets:{crit:.1}},{id:'bb2n01',nom:'Frénésie',d:'+4 colère par coup',effets:{res:4}}],
    [{id:'bb2n10',nom:'Entaille aiguisée',d:'+25 % de dégâts',effets:{dmg:.25}},{id:'bb2n11',nom:'Hémorragie',d:'+60 % de durée de saignement',effets:{dur:.6}}]
   ]
  },
  bb3:{
   id:'bb3',nom:'Fracas',cluster:'basique',niveau:1,
   desc:'Gros dégâts, saignement court.',
   majeurs:[
    {id:'bb3m0',nom:'Impact titanesque',d:'+20 % de dégâts',effets:{dmg:.2}},
    {id:'bb3m1',nom:'Pointe meurtrière',d:'+10 % de critique',effets:{crit:.1}},
    {id:'bb3m2',nom:'Pouls du titan',d:'Soigne 1,5 % des PV max par coup',effets:{heal:.015}}
   ],
   mineures:[
    [{id:'bb3n00',nom:'Poids écrasant',d:'+25 % de dégâts',effets:{dmg:.25}},{id:'bb3n01',nom:'Rage contenue',d:'+5 colère par coup',effets:{res:5}}],
    [{id:'bb3n10',nom:'Coup fatal',d:'+12 % de critique',effets:{crit:.12}},{id:'bb3n11',nom:'Cogne vitale',d:'Soigne 2 % des PV max par coup',effets:{heal:.02}}]
   ]
  },
  bc1:{
   id:'bc1',nom:'Tourbillon',cluster:'principal',niveau:3,
   desc:'Frappe tout autour de toi.',
   majeurs:[
    {id:'bc1m0',nom:'Vent tranchant',d:'+25 % de dégâts',effets:{dmg:.25}},
    {id:'bc1m1',nom:'Spirale large',d:'+20 % de zone',effets:{area:.2}},
    {id:'bc1m2',nom:'Tourbillon fluide',d:'−15 % de coût',effets:{cost:.15}}
   ],
   mineures:[
    [{id:'bc1n00',nom:'Cyclone',d:'+30 % de zone',effets:{area:.3}},{id:'bc1n01',nom:'Économe',d:'−25 % de coût',effets:{cost:.25}}],
    [{id:'bc1n10',nom:'Lames tournoyantes',d:'+30 % de dégâts',effets:{dmg:.3}},{id:'bc1n11',nom:'Saignement durable',d:'+50 % de durée de saignement',effets:{dur:.5}}]
   ]
  },
  bc2:{
   id:'bc2',nom:'Frappe sismique',cluster:'principal',niveau:4,
   desc:'Coup de marteau en ligne devant toi, étourdit un instant.',
   majeurs:[
    {id:'bc2m0',nom:'Séisme lourd',d:'+20 % de dégâts',effets:{dmg:.2}},
    {id:'bc2m1',nom:'Onde durable',d:'+30 % de durée des effets',effets:{dur:.3}},
    {id:'bc2m2',nom:'Faille élargie',d:'+15 % de zone',effets:{area:.15}}
   ],
   mineures:[
    [{id:'bc2n00',nom:'Onde étendue',d:'+30 % de zone',effets:{area:.3}},{id:'bc2n01',nom:'Choc prolongé',d:'+60 % de durée des effets',effets:{dur:.6}}],
    [{id:'bc2n10',nom:'Marteau lourd',d:'+30 % de dégâts',effets:{dmg:.3}},{id:'bc2n11',nom:'Frappe économe',d:'−25 % de coût',effets:{cost:.25}}]
   ]
  },
  bc3:{
   id:'bc3',nom:'Furie sanguinaire',cluster:'principal',niveau:8,
   desc:'Cône dévastateur devant toi, dégâts massifs et saignement.',
   majeurs:[
    {id:'bc3m0',nom:'Rave de sang',d:'+30 % de dégâts',effets:{dmg:.3}},
    {id:'bc3m1',nom:'Cône immense',d:'+25 % de zone',effets:{area:.25}},
    {id:'bc3m2',nom:'Furie prolongée',d:'+35 % de durée de saignement',effets:{dur:.35}}
   ],
   mineures:[
    [{id:'bc3n00',nom:'Frénésie sanguinaire',d:'+25 % de dégâts',effets:{dmg:.25}},{id:'bc3n01',nom:'Saignée',d:'+50 % de durée de saignement',effets:{dur:.5}}],
    [{id:'bc3n10',nom:'Cône élargi',d:'+30 % de zone',effets:{area:.3}},{id:'bc3n11',nom:'Furie contenue',d:'−20 % de coût',effets:{cost:.2}}]
   ]
  },
  bd1:{
   id:'bd1',nom:'Cri de guerre',cluster:'defense',niveau:3,
   desc:'Réduit les dégâts des ennemis et ceux que tu subis.',
   majeurs:[
    {id:'bd1m0',nom:'Voix des ancêtres',d:'+30 % de durée',effets:{dur:.3}},
    {id:'bd1m1',nom:'Cri bref',d:'−15 % de recharge',effets:{cd:.15}},
    {id:'bd1m2',nom:'Rugissement',d:'+15 colère',effets:{res:15}}
   ],
   mineures:[
    [{id:'bd1n00',nom:'Cri prolongé',d:'+40 % de durée',effets:{dur:.4}},{id:'bd1n01',nom:'Cri rapide',d:'−25 % de recharge',effets:{cd:.25}}],
    [{id:'bd1n10',nom:'Cri vivifiant',d:'Soigne 15 % des PV max',effets:{heal:.15}},{id:'bd1n11',nom:'Cri enivrant',d:'+20 colère',effets:{res:20}}]
   ]
  },
  bd2:{
   id:'bd2',nom:'Peau de fer',cluster:'defense',niveau:6,
   desc:'Durcit ta peau : les dégâts subis sont réduits fortement pendant 6 s.',
   majeurs:[
    {id:'bd2m0',nom:'Cuirasse',d:'Réduction de dégâts renforcée',effets:{iron:.05}},
    {id:'bd2m1',nom:'Carapace durable',d:'+25 % de durée',effets:{dur:.25}},
    {id:'bd2m2',nom:'Peau économe',d:'−15 % de coût',effets:{cost:.15}}
   ],
   mineures:[
    [{id:'bd2n00',nom:'Fer épais',d:'Réduction de dégâts renforcée',effets:{iron:.1}},{id:'bd2n01',nom:'Peau durable',d:'+40 % de durée',effets:{dur:.4}}],
    [{id:'bd2n10',nom:'Recharge rapide',d:'−25 % de recharge',effets:{cd:.25}},{id:'bd2n11',nom:'Colère maîtrisée',d:'−25 % de coût',effets:{cost:.25}}]
   ]
  },
  bd3:{
   id:'bd3',nom:'Second souffle',cluster:'defense',niveau:9,
   desc:'Récupère instantanément 30 % de tes PV maximum.',
   majeurs:[
    {id:'bd3m0',nom:'Poumon d’acier',d:'+5 % de PV soignés',effets:{heal:.05}},
    {id:'bd3m1',nom:'Souffle bref',d:'−15 % de recharge',effets:{cd:.15}},
    {id:'bd3m2',nom:'Sang neuf',d:'+15 colère',effets:{res:15}}
   ],
   mineures:[
    [{id:'bd3n00',nom:'Souffle profond',d:'+10 % de PV soignés',effets:{heal:.1}},{id:'bd3n01',nom:'Recharge rapide',d:'−25 % de recharge',effets:{cd:.25}}],
    [{id:'bd3n10',nom:'Rage purgée',d:'+20 colère',effets:{res:20}},{id:'bd3n11',nom:'Vigueur',d:'+15 % de durée des effets',effets:{dur:.15}}]
   ]
  },
  bj1:{
   id:'bj1',nom:'Totem de guerre',cluster:'conjuration',niveau:4,
   desc:'Plante un totem au sol : il frappe et étourdit brièvement les ennemis proches pendant 8 s.',
   majeurs:[
    {id:'bj1m0',nom:'Foudre du totem',d:'+20 % de dégâts',effets:{dmg:.2}},
    {id:'bj1m1',nom:'Piliers anciens',d:'+25 % de durée',effets:{dur:.25}},
    {id:'bj1m2',nom:'Rituel bref',d:'−15 % de recharge',effets:{cd:.15}}
   ],
   mineures:[
    [{id:'bj1n00',nom:'Totem massif',d:'+30 % de dégâts',effets:{dmg:.3}},{id:'bj1n01',nom:'Totem durable',d:'+40 % de durée',effets:{dur:.4}}],
    [{id:'bj1n10',nom:'Invocation économe',d:'−25 % de coût',effets:{cost:.25}},{id:'bj1n11',nom:'Recharge rapide',d:'−25 % de recharge',effets:{cd:.25}}]
   ]
  }
 }
};
window.ARBRE_BARBARE_DEF=window.ArbreCompetences.enregistrer('bar',DEF);
window.ARBRE_BARBARE_OK=!!window.ARBRE_BARBARE_DEF;
})();
