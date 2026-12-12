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
  const all=[];plan.forEach(function(s){s.competences.forEach(function(cd){all.push(cd)})});
  let sel=opts.selection&&M.competence(def,opts.selection)?opts.selection:((all[0]&&all[0].id)||null);
  const pts=opts.points?opts.points():null;
  const disp=pts?Math.max(0,pts.max-pts.depenses):null;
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
    h+='<div class="arb-col'+(r>0?' arb-on':'')+(cd.id===sel?' arb-sel':'')+'" data-col="'+esc(cd.id)+'">';
    h+='<div class="arb-noeud" data-id="'+esc(cd.id)+'">'+(opts.icone?opts.icone(cd.id):'')+'<span class="arb-rk">'+r+'/'+c.rangMax+'</span>'+(verr?'<span class="arb-lock">🔒</span>':'')+(eq&&eq.actif?'<span class="arb-eq">✓</span>':'')+'</div>';
    h+='<div class="arb-opts">';
    const mjOk=M.peutChoisirMajeur(def,st,cd);
    h+='<div class="arb-optrow">';
    (cd.majeurs||[]).forEach(function(o,i){
     const act=st.majeur&&st.majeur[cd.id]===i;
     const ty=o.type?o.type+(o.archetype?' '+o.archetype:''):null;
     h+='<button type="button" class="arb-opt maj'+(act?' on':'')+(mjOk?'':' off')+'" data-id="'+esc(cd.id)+'" data-i="'+i+'" title="'+esc((ty?'['+ty+'] ':'')+o.d)+'">'+esc((ty?ty+' : ':'')+o.nom)+'</button>';
    });
    h+='</div>';
    const mnOk=M.peutChoisirMineure(def,st,cd);
    (cd.mineures||[]).forEach(function(pair,p2){
     h+='<div class="arb-optrow">';
     pair.forEach(function(o,i){
      const cur=(st.mineur&&st.mineur[cd.id]||[])[p2];
      const act=cur===i;
      h+='<button type="button" class="arb-opt min'+(act?' on':'')+(mnOk?'':' off')+'" data-id="'+esc(cd.id)+'" data-p="'+p2+'" data-i="'+i+'" title="'+esc(o.d)+'">'+esc(o.nom)+'</button>';
     });
     h+='</div>';
    });
    h+='</div></div>';
   });
   h+='</div></section>';
  });
  h+='</div>';
  h+='<div class="arb-detail" id="arbDetail">';
  const cd=sel&&M.competence(def,sel);
  if(cd){
   const r=M.rang(def,st,cd.id);
   const verr=M.raisonVerrou(def,st,ctx,cd);
   const eq=opts.equipInfo?opts.equipInfo(cd.id):null;
   h+='<h4>'+esc(cd.nom)+' <span class="arb-rk2">'+r+'/'+c.rangMax+'</span></h4>';
   h+='<p class="arb-dd">'+esc(cd.desc||'')+'</p>';
   const mj=st.majeur&&st.majeur[cd.id];
   if(mj!=null&&cd.majeurs&&cd.majeurs[mj]){const om=cd.majeurs[mj];h+='<p class="arb-de">✔ '+(om.type?esc(om.type+(om.archetype?' '+om.archetype:''))+' — ':'')+esc(om.nom)+' — '+esc(om.d)+'</p>'}
   const mn=(st.mineur&&st.mineur[cd.id])||[];
   (cd.mineures||[]).forEach(function(pair,p2){
    if(mn[p2]!=null&&pair[mn[p2]])h+='<p class="arb-de">✔ '+esc(pair[mn[p2]].nom)+' — '+esc(pair[mn[p2]].d)+'</p>';
   });
   h+='<div class="arb-dbtns">';
   const bloq=!!verr||r>=c.rangMax||(disp!=null&&disp<1);
   h+='<button type="button" id="arbApp"'+(bloq?' disabled':'')+'>'+(r>0?'Améliorer':'Apprendre')+' · 1 pt</button>';
   h+='<button type="button" id="arbOub"'+(r<1?' disabled':'')+'>Oublier</button>';
   if(eq)h+='<button type="button" id="arbEq"'+(eq.actif||r<1?' disabled':'')+'>Équiper en '+esc(eq.label)+'</button>';
   h+='</div>';
  }else{
   h+='<p class="arb-dd">Sélectionne une compétence.</p>';
  }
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
