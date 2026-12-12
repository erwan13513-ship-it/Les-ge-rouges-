(function(){
'use strict';
const CFG_DEFAUT={rangMax:5,rangMajeur:2,rangMineure:5,majeursParCompetence:3,pairesMineures:2,optionsParPaire:2,niveauMax:75};
const reg={};
function cfg(def){return Object.assign({},CFG_DEFAUT,(def&&def.config)||{})}
function clusters(def){return ((def&&def.clusters)||[]).slice()}
function horsCategories(def){return ((def&&def.horsCategories)||{})}
function toutes(def){return Object.assign({},(def&&def.competences)||{},horsCategories(def))}
function paireUneOption(cd){return !!cd.mineures&&cd.mineures.length>0&&cd.mineures.every(function(p){return Array.isArray(p)&&p.length===1})}
function clefsOk(effets,clefs){for(const k in effets||{})if(clefs.indexOf(k)<0)return false;return true}
window.ArbreCompetences={
 config:cfg,
 clusters:clusters,
 competences:function(def){const out=[],o=(def&&def.competences)||{};for(const id in o)out.push(o[id]);return out},
 competence:function(def,id){return ((def&&def.competences)||{})[id]||horsCategories(def)[id]||null},
 horsCategorie:horsCategories,
 cluster:function(def,cid){return clusters(def).find(function(c){return c.id===cid})||null},
 nouveauState:function(){return{rangs:{},majeur:{},mineur:{}}},
 normaliserState:function(def,st){
  const c=cfg(def),s=this.nouveauState();
  if(!st||typeof st!=='object')return s;
  const o=toutes(def);
  for(const id in o){
   const r=Math.max(0,Math.min(c.rangMax,(st.rangs&&st.rangs[id]|0)||0));
   if(r)s.rangs[id]=r;
  }
  for(const id in s.rangs){
   const cd=o[id];
   if(s.rangs[id]>=c.rangMajeur){const m=(st.majeur||{})[id];if(m!=null&&cd.majeurs[m])s.majeur[id]=m}
   if(s.rangs[id]>=c.rangMineure&&cd.mineures){const np=Math.min(c.pairesMineures,cd.mineures.length);const mn=(st.mineur||{})[id];if(mn==null||Array.isArray(mn)){const out=[];let any=false;for(let p=0;p<np;p++){const pair=cd.mineures[p]||[];let v=Array.isArray(mn)?mn[p]:null;const ok=v!=null&&v>=0&&v<pair.length&&pair[v];if(ok)v=v;else if(pair.length===1&&paireUneOption(cd)){v=0;any=true}else{v=null}out.push(v);if(v!=null)any=true}if(any)s.mineur[id]=out}}
  }
  return s;
 },
 rang:function(def,st,id){return (st&&st.rangs&&st.rangs[id])||0},
 rangMax:function(def){return cfg(def).rangMax},
 pointsDans:function(def,st,cat){let n=0;const o=(def&&def.competences)||{};for(const id in o)if(o[id].cluster===cat)n+=this.rang(def,st,id);return n},
 pointsTotaux:function(def,st){let n=0;const o=toutes(def);for(const id in o)n+=this.rang(def,st,id);return n},
 statutCluster:function(def,st,ctx,cl){
  if(!cl)return'indisponible';
  const lv=(ctx&&ctx.niveau)||1;
  if(cl.niveau&&lv<cl.niveau)return'niveau';
  const g=cl.gate;
  if(g&&g.pointsTotaux&&this.pointsTotaux(def,st)<g.pointsTotaux)return'points';
  return'ok';
 },
 raisonVerrou:function(def,st,ctx,cd){
  if(!cd)return'Indisponible';
  const c=cfg(def),lv=(ctx&&ctx.niveau)||1;
  if(cd.niveau&&lv<cd.niveau)return'Niveau '+cd.niveau+' requis';
  const cl=this.cluster(def,cd.cluster);
  if(cl){
   if(cl.niveau&&lv<cl.niveau)return'Niveau '+cl.niveau+' requis';
   const g=cl.gate;
   if(g&&g.pointsTotaux&&this.pointsTotaux(def,st)<g.pointsTotaux)return'Requiert '+g.pointsTotaux+' point(s) dépensés';
  }
  if(this.rang(def,st,cd.id)>=c.rangMax)return'Rang maximum';
  return null;
 },
 estDebloquee:function(def,st,ctx,cd){return this.raisonVerrou(def,st,ctx,cd)===null},
 peutChoisirMajeur:function(def,st,cd){return this.rang(def,st,cd.id)>=cfg(def).rangMajeur},
 peutChoisirMineure:function(def,st,cd){return this.rang(def,st,cd.id)>=cfg(def).rangMineure},
 apprendre:function(def,st,ctx,cd){
  if(!cd||!st)return 0;
  if(this.raisonVerrou(def,st,ctx,cd))return 0;
  const c=cfg(def),r=this.rang(def,st,cd.id);
  if(r>=c.rangMax)return 0;
  st.rangs[cd.id]=r+1;
  if(r+1>=c.rangMineure&&paireUneOption(cd))st.mineur[cd.id]=cd.mineures.map(function(){return 0});
  return 1;
 },
 oublier:function(def,st,ctx,cd){
  if(!cd||!st)return 0;
  const r=this.rang(def,st,cd.id);
  if(r<1)return 0;
  if(r===1){delete st.majeur[cd.id];delete st.mineur[cd.id]}
  if(r-1<=0)delete st.rangs[cd.id];else st.rangs[cd.id]=r-1;
  return 1;
 },
 choisirMajeur:function(def,st,ctx,cd,i){
  if(!cd||!st)return false;
  if(!this.peutChoisirMajeur(def,st,cd))return false;
  if(i==null||!cd.majeurs||!cd.majeurs[i])return false;
  if(st.majeur[cd.id]===i){delete st.majeur[cd.id];return true}
  st.majeur[cd.id]=i;
  return true;
 },
 choisirMineure:function(def,st,ctx,cd,pair,i){
  if(!cd||!st)return false;
  if(!this.peutChoisirMineure(def,st,cd))return false;
  const c=cfg(def);
  if(pair==null||pair<0||pair>=c.pairesMineures)return false;
  const p=cd.mineures&&cd.mineures[pair];
  if(!p||i==null||!p[i])return false;
  const cur=st.mineur[cd.id]||(st.mineur[cd.id]=new Array(c.pairesMineures).fill(null));
  if(cur[pair]===i){cur[pair]=null;return true}
  cur[pair]=i;
  return true;
 },
 _add:function(e,fx){for(const k in fx||{})e[k]=(e[k]||0)+fx[k]},
 effets:function(def,st){
  const c=cfg(def),out={};
  if(!st)return out;
  const o=toutes(def);
  for(const id in o){
   const cd=o[id],r=this.rang(def,st,id);
   if(!r)continue;
   const e={};
   const mj=st.majeur&&st.majeur[id];
   if(mj!=null&&cd.majeurs&&cd.majeurs[mj])this._add(e,cd.majeurs[mj].effets);
   const mn=st.mineur&&st.mineur[id];
   if(mn&&cd.mineures)for(let p=0;p<cd.mineures.length&&p<c.pairesMineures;p++){const v=mn[p];if(v!=null&&cd.mineures[p]&&cd.mineures[p][v])this._add(e,cd.mineures[p][v].effets)}
   if(Object.keys(e).length)out[id]=e;
  }
  return out;
 },
 bonus:function(def,st,id,clef){
  const e=this.effets(def,st);
  return (e[id]&&e[id][clef])||0;
 },
 valider:function(def){
  const errs=[];
  if(!def||typeof def!=='object')return['definition manquante'];
  if(!def.cls)errs.push('cls manquant');
  const c=cfg(def);
  const cls=clusters(def);
  if(!cls.length)errs.push('aucun cluster');
  const seenC={};
  cls.forEach(cl=>{
   if(!cl.id)errs.push('cluster sans id');
   else if(seenC[cl.id])errs.push('cluster dupliqué: '+cl.id);
   else seenC[cl.id]=1;
   if(!cl.nom)errs.push('cluster sans nom: '+cl.id);
   if(!(cl.niveau>=1))errs.push('cluster sans niveau: '+cl.id);
   if(!Array.isArray(cl.clefs))errs.push('cluster sans clefs: '+cl.id);
  });
  const co=def.competences||{},seenS={},nb=Object.keys(co).length;
  if(!nb)errs.push('aucune compétence');
  for(const id in co){
   const cd=co[id];
   if(seenS[id])errs.push('compétence dupliquée: '+id);
   seenS[id]=1;
   if(!cd.nom)errs.push(id+': nom manquant');
   if(!cd.desc)errs.push(id+': desc manquante');
   const cl=seenC[cd.cluster]?cls.find(function(x){return x.id===cd.cluster}):null;
   if(!cl){errs.push(id+': cluster inconnu '+(cd.cluster||''));continue}
   if(!(cd.niveau>=1))errs.push(id+': niveau manquant');
   if(!Array.isArray(cd.majeurs)||cd.majeurs.length!==c.majeursParCompetence)errs.push(id+': majeurs='+((cd.majeurs||[]).length)+' attendus='+c.majeursParCompetence);
   (cd.majeurs||[]).forEach((m,i)=>{
    if(!m||!m.id||!m.nom||!m.d){errs.push(id+': majeur '+i+' incomplet');return}
    if(!clefsOk(m.effets,cl.clefs))errs.push(id+': majeur '+i+' clefs invalides');
   });
   if(!Array.isArray(cd.mineures)||cd.mineures.length!==c.pairesMineures){errs.push(id+': paires mineures='+((cd.mineures||[]).length)+' attendues='+c.pairesMineures);continue}
   cd.mineures.forEach((pair,p)=>{
    if(!Array.isArray(pair)||pair.length!==c.optionsParPaire){errs.push(id+': paire '+p+' options='+((pair||[]).length)+' attendues='+c.optionsParPaire);return}
    pair.forEach((m,i)=>{
     if(!m||!m.id||!m.nom||!m.d){errs.push(id+': mineure '+p+'/'+i+' incomplète');return}
     if(!clefsOk(m.effets,cl.clefs))errs.push(id+': mineure '+p+'/'+i+' clefs invalides');
    });
   });
  }
  const ho=horsCategories(def);
  for(const id in ho){
   const cd=ho[id];
   if(!cd.nom||!cd.desc)errs.push(id+': hors-cat\u00e9gorie incompl\u00e8te');
   if(!Array.isArray(cd.majeurs)||!Array.isArray(cd.mineures))errs.push(id+': hors-cat\u00e9gorie sans structure');
  }
  return errs;
 },
 erreurs:function(def){return this.valider(def)},
 enregistrer:function(id,def){
  const errs=this.valider(def);
  if(errs.length){
   reg[id]=null;
   try{window.ARBRE_ERREURS=window.ARBRE_ERREURS||{};window.ARBRE_ERREURS[id]=errs;if(window.console&&console.warn)console.warn('[ArbreCompetences] '+id,errs)}catch(e){}
   return null;
  }
  reg[id]=def;
  return def;
 },
 get:function(id){return reg[id]||null},
 ids:function(){return Object.keys(reg)}
};
})();
