(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
window.ArbreRendu={
 planifier:function(def){
  const M=window.ArbreCompetences;
  const plan=[],cs=(def&&def.competences)||{};
  M.clusters(def).forEach(function(cl){
   const ids=Object.keys(cs).filter(function(id){return cs[id].cluster===cl.id});
   plan.push({cluster:{id:cl.id,nom:cl.nom,niveau:cl.niveau||1,gate:cl.gate||null,clefs:(cl.clefs||[]).slice()},competences:ids.map(function(id){return cs[id]})});
  });
  const ho=(def&&def.horsCategories)||{};
  const hids=Object.keys(ho);
  if(hids.length)plan.push({cluster:{id:'horscat',nom:'Hors catégories',niveau:1,gate:null,clefs:[]},competences:hids.map(function(id){return ho[id]}),hors:true});
  return plan;
 },
 rendre:function(def,st,ctx,host,opts){
  opts=opts||{};
  const M=window.ArbreCompetences,c=M.config(def),plan=this.planifier(def);
  const sel=opts.selection&&M.competence(def,opts.selection)?opts.selection:null;
  const pts=opts.points?opts.points():null;
  const disp=pts?Math.max(0,pts.max-pts.depenses):null;
  let detailH='';
  if(sel){
   const cd=M.competence(def,sel);
   const r=M.rang(def,st,cd.id);
   const verr=M.raisonVerrou(def,st,ctx,cd);
   const eq=opts.equipInfo?opts.equipInfo(cd.id):null;
   detailH+='<div class="arb-detail" id="arbDetail">';
   detailH+='<div class="arb-dhead"><h4>'+esc(cd.nom)+' <span class="arb-rk2">'+r+'/'+c.rangMax+'</span></h4>'+(eq?'<span class="arb-badge">'+(eq.actif?'équipée · ':'')+esc(eq.label)+'</span>':'')+'</div>';
   detailH+='<p class="arb-dd">'+esc(cd.desc||'')+'</p>';
   const mjOk=M.peutChoisirMajeur(def,st,cd);
   detailH+='<div class="arb-dsec"><b>Variantes majeures <span class="arb-badge">rang 5 requis · une seule équipée</span></b><div class="arb-optrow">';
   (cd.majeurs||[]).forEach(function(o,i){
    const act=st.majeur&&st.majeur[cd.id]===i;
    const ty=o.type?o.type+(o.archetype?' '+o.archetype:''):null;
    detailH+='<button type="button" class="arb-opt maj'+(act?' on':'')+(mjOk?'':' off')+'" data-id="'+esc(cd.id)+'" data-i="'+i+'" title="'+esc((ty?'['+ty+'] ':'')+o.d)+'">'+esc((ty?ty+' : ':'')+o.nom)+'</button>';
   });
   detailH+='</div>';
   const mj=st.majeur&&st.majeur[cd.id];
   if(mj!=null&&cd.majeurs&&cd.majeurs[mj])detailH+='<p class="arb-de">✔ '+esc(cd.majeurs[mj].nom)+' — '+esc(cd.majeurs[mj].d)+'</p>';
   detailH+='</div>';
   const mnOk=M.peutChoisirMineure(def,st,cd);
   detailH+='<div class="arb-dsec"><b>Améliorations passives <span class="arb-badge">activées au rang '+c.rangMineure+'</span></b>';
   (cd.mineures||[]).forEach(function(pair,p2){
    detailH+='<div class="arb-optrow">';
    pair.forEach(function(o,i){
     const cur=(st.mineur&&st.mineur[cd.id]||[])[p2];
     const act=cur===i;
     detailH+='<button type="button" class="arb-opt min'+(act?' on':'')+(mnOk?'':' off')+'" data-id="'+esc(cd.id)+'" data-p="'+p2+'" data-i="'+i+'" title="'+esc(o.d)+'">'+esc(o.nom)+'</button>';
    });
    detailH+='</div>';
   });
   const mn=(st.mineur&&st.mineur[cd.id])||[];
   (cd.mineures||[]).forEach(function(pair,p2){
    if(mn[p2]!=null&&pair[mn[p2]])detailH+='<p class="arb-de">✔ '+esc(pair[mn[p2]].nom)+' — '+esc(pair[mn[p2]].d)+'</p>';
   });
   detailH+='</div>';
   detailH+='<div class="arb-dbtns">';
   const bloq=!!verr||r>=c.rangMax||(disp!=null&&disp<1);
   detailH+='<button type="button" id="arbApp"'+(bloq?' disabled':'')+'>'+(r>0?'Améliorer':'Apprendre')+' · 1 pt</button>';
   detailH+='<button type="button" id="arbOub"'+(r<1?' disabled':'')+'>Oublier</button>';
   if(eq)detailH+='<button type="button" id="arbEq"'+(eq.actif||r<1?' disabled':'')+'>Équiper en '+esc(eq.label)+'</button>';
   detailH+='</div>';
   detailH+='</div>';
  }
  let h='<div class="arb-bar"><span class="arb-pts">Points disponibles : <b>'+(disp==null?'—':disp)+'</b></span><button type="button" id="arbReset" class="arb-rst">Réinitialiser</button></div>';
  h+='<div class="arb-shell">';
  plan.forEach(function(sec){
   const statut=M.statutCluster(def,st,ctx,sec.cluster);
   h+='<section class="arb-sec'+(statut==='ok'?'':' arb-loc')+'" data-cluster="'+esc(sec.cluster.id)+'">';
   h+='<div class="arb-chead"><b>'+esc(sec.cluster.nom)+(sec.hors?' <span class="arb-badge">capacité conservée</span>':'')+'</b><span class="arb-badge">'+(sec.cluster.niveau>1?'Niv. '+sec.cluster.niveau:'Niv. 1')+(sec.cluster.gate&&sec.cluster.gate.pointsTotaux?' · '+sec.cluster.gate.pointsTotaux+' pt(s)':'')+'</span></div>';
   h+='<div class="arb-cols">';
   sec.competences.forEach(function(cd){
    const r=M.rang(def,st,cd.id);
    const verr=M.raisonVerrou(def,st,ctx,cd);
    const eq=opts.equipInfo?opts.equipInfo(cd.id):null;
    h+='<div class="arb-col'+(r>0?' arb-on':'')+(cd.id===sel?' arb-sel':'')+(verr?' arb-loc':'')+'" data-col="'+esc(cd.id)+'">';
    h+='<div class="arb-noeud" data-id="'+esc(cd.id)+'">'+(opts.icone?opts.icone(cd.id):'')+(verr?'<span class="arb-lock">🔒</span>':'')+(eq&&eq.actif?'<span class="arb-eq">✓</span>':'')+'<span class="arb-rk">'+r+'/'+c.rangMax+'</span></div>';
    h+='<span class="arb-nom">'+esc(cd.nom)+'</span>';
    h+='</div>';
   });
   h+='</div></section>';
   if(sel&&sec.competences.some(function(x){return x.id===sel}))h+=detailH;
  });
  h+='</div>';
  host.innerHTML=h;
  host.onclick=function(ev){
   let el=ev.target;
   while(el&&el!==host){
    if(el.classList&&el.classList.contains('arb-opt')){
     ev.preventDefault();
     const id=el.getAttribute('data-id'),i=+el.getAttribute('data-i');
     if(el.classList.contains('maj')){if(opts.actions&&opts.actions.majeur)opts.actions.majeur(id,i)}
     else{const p2=+el.getAttribute('data-p');if(opts.actions&&opts.actions.mineure)opts.actions.mineure(id,p2,i)}
     return;
    }
    if(el.classList&&el.classList.contains('arb-noeud')){
     ev.preventDefault();
     if(opts.onSelection)opts.onSelection(el.getAttribute('data-id'));
     return;
    }
    if(el.classList&&el.classList.contains('arb-col')&&el.getAttribute('data-col')){
     ev.preventDefault();
     if(opts.onSelection)opts.onSelection(el.getAttribute('data-col'));
     return;
    }
    if(el.id==='arbApp'){if(!el.disabled&&opts.actions&&opts.actions.apprendre){ev.preventDefault();opts.actions.apprendre(sel)}return}
    if(el.id==='arbOub'){if(!el.disabled&&opts.actions&&opts.actions.oublier){ev.preventDefault();opts.actions.oublier(sel)}return}
    if(el.id==='arbEq'){if(!el.disabled&&opts.actions&&opts.actions.equiper){ev.preventDefault();opts.actions.equiper(sel)}return}
    if(el.id==='arbReset'){if(opts.actions&&opts.actions.reset){ev.preventDefault();opts.actions.reset()}return}
    el=el.parentElement;
   }
  };
 }
};
})();
