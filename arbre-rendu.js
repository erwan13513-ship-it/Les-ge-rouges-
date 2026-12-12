(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var CEMO={basique:'⚔️',principal:'🔥',defense:'🛡️',conjuration:'🗿',maitrise:'🪓',execution:'☠️',ultime:'👑',horscat:'🌟'};
function tyInfo(o){
 var t=(o&&o.type?String(o.type):'').toLowerCase();
 if(t.indexOf('renf')===0)return['Renforcement','mt0'];
 if(t.indexOf('trans')===0)return['Transformation','mt1'];
 if(t.indexOf('sp')===0)return['Spécialisation'+(o.archetype?' · '+o.archetype:''),'mt2'];
 return[o&&o.type?String(o.type):'Variante','mt0'];
}
function pips(r,max){
 var h='',k;
 for(k=1;k<=max;k++)h+='<i'+(k<=r?' class="f"':'')+'></i>';
 return h;
}
var ACC={basique:'#d9a441',principal:'#e0642a',defense:'#7fa6c9',conjuration:'#7fb069',maitrise:'#b07a3f',execution:'#d0342c',ultime:'#a86ae8',horscat:'#7fb069'};
var onglets={};
window.ArbreRendu={
 ongletActif:function(def,plan,ctx){
  const M=window.ArbreCompetences;
  const key=def&&def.cls||'arbre';
  const ids=plan.map(function(s){return s.cluster.id});
  let cur=onglets[key];
  if(!cur||ids.indexOf(cur)<0){
   cur=null;
   for(let i=0;i<plan.length;i++)if(M.statutCluster(def,null,ctx,plan[i].cluster)==='ok'){cur=plan[i].cluster.id;break}
   if(!cur)cur=ids[0];
   onglets[key]=cur;
  }
  return cur;
 },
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
   const emo=opts.icone?opts.icone(cd.id):'';
   detailH+='<div class="arb-detail" id="arbDetail">';
   detailH+='<div class="arb-dtop"><span class="arb-dico">'+emo+'</span><div class="arb-dhead"><h4>'+esc(cd.nom)+'</h4><span class="arb-rk2">Rang <b>'+r+'/'+c.rangMax+'</b></span><span class="arb-pips">'+pips(r,c.rangMax)+'</span></div>'+(eq?'<span class="arb-badge arb-deq">'+(eq.actif?'✔ équipée · ':'')+esc(eq.label)+'</span>':'')+'</div>';
   detailH+='<p class="arb-dd">'+esc(cd.desc||'')+'</p>';
   const mjOk=M.peutChoisirMajeur(def,st,cd);
   detailH+='<div class="arb-dsec"><b>Variantes majeures <span class="arb-badge">une seule équipée</span></b><div class="arb-optrow">';
   (cd.majeurs||[]).forEach(function(o,i){
    const act=st.majeur&&st.majeur[cd.id]===i;
    const ty=tyInfo(o);
    detailH+='<button type="button" class="arb-opt maj '+ty[1]+(act?' on':'')+(mjOk?'':' off')+'" data-id="'+esc(cd.id)+'" data-i="'+i+'" title="'+esc(o.d)+'"><span class="arb-ty">'+esc(ty[0])+'</span><b>'+esc(o.nom)+'</b><small>'+esc(o.d)+'</small>'+(act?'<span class="arb-st">✔ Équipée</span>':'')+'</button>';
   });
   detailH+='</div></div>';
   const mnOk=M.peutChoisirMineure(def,st,cd);
   const mn=(st.mineur&&st.mineur[cd.id])||[];
   detailH+='<div class="arb-dsec"><b>Améliorations passives <span class="arb-badge">actives au rang '+c.rangMineure+'</span></b>';
   (cd.mineures||[]).forEach(function(pair,p2){
    detailH+='<div class="arb-optrow">';
    pair.forEach(function(o,i){
     const act=mn[p2]===i;
     detailH+='<button type="button" class="arb-opt min'+(act?' on':'')+(mnOk?'':' off')+'" data-id="'+esc(cd.id)+'" data-p="'+p2+'" data-i="'+i+'" title="'+esc(o.d)+'"><b>'+esc(o.nom)+'</b><small>'+esc(o.d)+'</small>'+(act?'<span class="arb-st">✔ Activée</span>':'')+'</button>';
    });
    detailH+='</div>';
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
  const actif=this.ongletActif(def,plan,ctx);
  h+='<div class="arb-tabs" role="tablist">';
  plan.forEach(function(sec){
   const statut=M.statutCluster(def,st,ctx,sec.cluster);
   h+='<button type="button" role="tab" class="arb-tab'+(sec.cluster.id===actif?' on':'')+(statut==='ok'?'':' loc')+'" data-tab="'+esc(sec.cluster.id)+'" style="--acc:'+(ACC[sec.cluster.id]||'#d9a441')+'" aria-selected="'+(sec.cluster.id===actif)+'"><span class="arb-tabo">'+(CEMO[sec.cluster.id]||'⭐')+'</span><span class="arb-tabn">'+esc(sec.cluster.nom)+'</span><span class="arb-tabl">'+(statut==='ok'?'Niv. '+sec.cluster.niveau:'🔒 Niv. '+sec.cluster.niveau)+'</span></button>';
  });
  h+='</div>';
  const secActif=plan.filter(function(sec){return sec.cluster.id===actif})[0];
  if(secActif){
   const sec=secActif;
   const statut=M.statutCluster(def,st,ctx,sec.cluster);
   h+='<section class="arb-sec'+(statut==='ok'?'':' arb-loc')+'" data-cluster="'+esc(sec.cluster.id)+'">';
   h+='<div class="arb-chead"><span class="arb-cemo">'+(CEMO[sec.cluster.id]||'⭐')+'</span><b>'+esc(sec.cluster.nom)+'</b><span class="arb-badge">'+(sec.cluster.niveau>1?'Niveau '+sec.cluster.niveau:'Niveau 1')+(sec.cluster.gate&&sec.cluster.gate.pointsTotaux?' · '+sec.cluster.gate.pointsTotaux+' pt(s) au total':'')+'</span><span class="arb-cnum">'+sec.competences.length+' compétence'+(sec.competences.length>1?'s':'')+'</span>'+(statut!=='ok'?'<span class="arb-clocked">🔒 Niveau '+sec.cluster.niveau+' requis</span>':'')+'</div>';
   h+='<div class="arb-cols">';
   sec.competences.forEach(function(cd){
    const r=M.rang(def,st,cd.id);
    const verr=M.raisonVerrou(def,st,ctx,cd);
    const eq=opts.equipInfo?opts.equipInfo(cd.id):null;
    h+='<div class="arb-col'+(r>0?' arb-on':'')+(cd.id===sel?' arb-sel':'')+(verr?' arb-loc':'')+'" data-col="'+esc(cd.id)+'">';
    h+='<div class="arb-noeud" data-id="'+esc(cd.id)+'">'+(opts.icone?opts.icone(cd.id):'')+(verr?'<span class="arb-lock">🔒</span>':'')+(eq&&eq.actif?'<span class="arb-eq">✔</span>':'')+'</div>';
    h+='<span class="arb-pips">'+pips(r,c.rangMax)+'</span>';
    h+='<span class="arb-nom">'+esc(cd.nom)+'</span>';
    if(verr)h+='<span class="arb-nlv">Niveau '+sec.cluster.niveau+' requis</span>';
    h+='</div>';
   });
   h+='</div></section>';
   if(sel&&sec.competences.some(function(x){return x.id===sel}))h+=detailH;
  }
  h+='</div>';
  host.innerHTML=h;
  host.onclick=function(ev){
   let el=ev.target;
   while(el&&el!==host){
    if(el.classList&&el.classList.contains('arb-tab')){
     ev.preventDefault();
     const key=def&&def.cls||'arbre';
     onglets[key]=el.getAttribute('data-tab');
     if(opts.onOnglet)opts.onOnglet(onglets[key]);else opts.rerender&&opts.rerender();
     return;
    }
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
