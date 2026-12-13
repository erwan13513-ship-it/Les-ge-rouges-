(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var UI={};
function etat(cle){if(!UI[cle])UI[cle]={onglet:0,panneau:true};return UI[cle]}
function tyInfo(o){
 var t=String((o&&o.type)||'').toLowerCase();
 if(t.indexOf('renf')===0)return['Renforcement','t6-mt0'];
 if(t.indexOf('trans')===0)return['Transformation','t6-mt1'];
 if(t.indexOf('sp')===0)return['Spécialisation'+(o.archetype?' · '+o.archetype:''),'t6-mt2'];
 return[o&&o.type?String(o.type):'Variante','t6-mt0'];
}
function noeud(o,cd){
 var nm=cd.nom||cd.name||'';
 var n=o.noeudInfo(cd);
 var lk=!!n.verrouillee;
 var sous=lk?'🔒 '+(n.raison||('Niveau '+(n.niveau||1)+' requis')):(n.rang>0?'Rang '+n.rang+'/'+n.rangMax:'À apprendre');
 var h='<button type="button" class="t6-n'+(lk?' lk':'')+(n.rang>0?' on':'')+(o.selection===cd.id?' sel':'')+'" data-skill="'+esc(cd.id)+'" title="'+esc(lk?(n.raison||('Niveau '+(n.niveau||1)+' requis')):nm)+'">';
 h+='<span class="t6-ni">'+(o.icone?o.icone(cd.id):'')+'</span>';
 h+='<span class="t6-nt"><b>'+esc(nm)+'</b><i>'+esc(sous)+'</i></span>';
 if(n.equipee)h+='<span class="t6-eq">✔</span>';
 h+='</button>';
 return h;
}
function detail(d){
 var h='<div class="t6-d">';
 h+='<div class="t6-dh"><span class="t6-di">'+(d.icone||'')+'</span><div class="t6-dht"><h4>'+esc(d.nom)+'</h4>'+(d.categorie?'<span class="t6-dc">'+esc(d.categorie)+'</span>':'')+'</div><span class="t6-dr">Rang <b>'+d.rang+'/'+d.rangMax+'</b></span></div>';
 h+='<p class="t6-dd">'+esc(d.desc||'')+'</p>';
 if(d.verrouillee&&d.raison)h+='<div class="t6-dlock">🔒 '+esc(d.raison)+'</div>';
 h+='<div class="t6-dbtns">';
 h+='<button type="button" class="t6-btn" data-act="apprendre"'+(d.peutApprendre?'':' disabled')+'>'+(d.rang>0?'Améliorer · 1 pt':'Apprendre · 1 pt')+'</button>';
 if(d.oublier)h+='<button type="button" class="t6-btn t6-b2" data-act="oublier"'+(d.rang>0?'':' disabled')+'>Oublier</button>';
 if(d.equipLabel)h+='<button type="button" class="t6-btn t6-b2" data-act="equiper"'+(d.equipee||!d.rang?' disabled':'')+'>'+(d.equipee?'✔ Équipée · ':'Équiper en ')+esc(d.equipLabel)+'</button>';
 h+='</div>';
 if(d.passives&&d.passives.length){
  h+='<div class="t6-dsec"><b>'+esc(d.passifTitre||'Améliorations passives')+'</b>'+(d.passifNote?' <span class="t6-badge">'+esc(d.passifNote)+'</span>':'')+'<div class="t6-opts">';
  d.passives.forEach(function(p,i){
   h+='<button type="button" class="t6-opt'+(p.active?' on':'')+(p.dispo?'':' off')+'" data-act="passif" data-i="'+i+'"'+(p.paire!=null?' data-p="'+p.paire+'"':'')+'>';
   h+='<b>'+esc(p.nom)+'</b><small>'+esc(p.desc)+'</small>'+(p.active?'<span class="t6-st">✔ Activée</span>':'')+'</button>';
  });
  h+='</div></div>';
 }
 if(d.variants&&d.variants.length){
  h+='<div class="t6-dsec"><b>'+esc(d.varianteTitre||'Variantes majeures')+'</b> <span class="t6-badge">une seule équipée à la fois</span><div class="t6-opts">';
  d.variants.forEach(function(v,i){
   h+='<button type="button" class="t6-opt'+(v.active?' on':'')+(v.dispo?'':' off')+'" data-act="variante" data-i="'+i+'">';
   h+='<span class="t6-ty '+v.tyc+'">'+esc(v.ty)+'</span><b>'+esc(v.nom)+'</b><small>'+esc(v.desc)+'</small>'+(v.active?'<span class="t6-st">✔ Équipée</span>':'')+'</button>';
  });
  h+='</div></div>';
 }
 h+='</div>';
 return h;
}
window.ArbreRendu={
 tyInfo:tyInfo,
 detailCompetence:detail,
 rendreOnglets:function(host,o){
  var self=this;
  var st=etat(o.cle);
  var idx=Math.max(0,Math.min(o.onglets.length-1,st.onglet|0));
  var cur=o.onglets[idx];
  var old=host.querySelector?host.querySelector('[data-tree]'):null;
  var sl=old?old.scrollLeft:0,tp=old?old.scrollTop:0;
  var h='<div class="t6'+(st.panneau?'':' t6-nopanel')+'">';
  h+='<div class="t6-top"><span class="t6-pts">'+esc(o.pointsLibelle||'Points disponibles')+' : <b>'+(o.points==null?'—':o.points)+'</b></span>'+(o.sousTitre?'<span class="t6-sous">'+esc(o.sousTitre)+'</span>':'')+'<span class="t6-flex"></span>';
  if(o.reset)h+='<button type="button" class="t6-rst" data-act="reset">'+esc(o.resetLabel||'Réinitialiser')+'</button>';
  h+='<button type="button" class="t6-tgl" data-act="toggle" aria-expanded="'+(st.panneau?'true':'false')+'">'+(st.panneau?'Masquer la fiche':'Afficher la fiche')+'</button></div>';
  h+='<div class="t6-tabs" role="tablist">';
  o.onglets.forEach(function(tg,i){
   var lk=!!tg.verrouille;
   h+='<button type="button" role="tab" aria-selected="'+(i===idx)+'" class="t6-tab'+(i===idx?' on':'')+(lk?' lk':'')+'" data-tab="'+i+'" title="'+esc(tg.nom)+' — '+(lk?'Niveau '+tg.niveau+' requis':'Disponible au niveau '+tg.niveau)+'"><b>'+esc(tg.nom)+'</b><small>'+(lk?'🔒 Niv. '+tg.niveau:'Niv. '+tg.niveau)+'</small></button>';
  });
  h+='</div>';
  h+='<div class="t6-body"><div class="t6-tree" data-tree><div class="t6-canvas"><div class="t6-grid">';
  (cur.competences||[]).forEach(function(cd){h+=noeud(o,cd)});
  h+='</div>';
  if(o.horsCategories&&o.horsCategories.competences&&o.horsCategories.competences.length){
   h+='<section class="t6-hors"><div class="t6-hh"><b>'+esc(o.horsCategories.nom)+'</b>'+(o.horsCategories.note?'<span class="t6-badge">'+esc(o.horsCategories.note)+'</span>':'')+'</div><div class="t6-grid">';
   o.horsCategories.competences.forEach(function(cd){h+=noeud(o,cd)});
   h+='</div></section>';
  }
  h+='</div><button type="button" class="t6-center" data-act="center" title="Recentrer l\'arbre" aria-label="Recenter l\'arbre">⌖</button></div>';
  var sel=o.selection&&o.trouve?o.trouve(o.selection):null;
  h+='<aside class="t6-info"><div class="t6-info-in">';
  if(sel&&o.detail)h+=o.detail(sel);
  else h+='<div class="t6-vide">'+esc(o.vide||'Touche une compétence pour afficher sa fiche.')+'</div>';
  h+='</div></aside></div></div>';
  host.innerHTML=h;
  var nt=host.querySelector('[data-tree]');
  if(nt){nt.scrollLeft=sl;nt.scrollTop=tp}
  host.onclick=function(ev){
   var el=ev.target;
   while(el&&el!==host){
    if(el.getAttribute){
     var sk=el.getAttribute('data-skill');
     if(sk){ev.preventDefault();if(o.onSelection)o.onSelection(sk);return}
     var tb=el.getAttribute('data-tab');
     if(tb!=null){ev.preventDefault();st.onglet=+tb;self.rendreOnglets(host,o);return}
     var ac=el.getAttribute('data-act');
     if(ac){
      ev.preventDefault();
      if(ac==='toggle'){st.panneau=!st.panneau;self.rendreOnglets(host,o);return}
      if(ac==='center'){var tr=host.querySelector('[data-tree]');if(tr){tr.scrollLeft=0;tr.scrollTop=0}return}
      var di=el.getAttribute('data-i'),dp=el.getAttribute('data-p');
      if(o.onAction)o.onAction(ac,o.selection,di==null?null:+di,dp==null?null:+dp);
      return;
     }
    }
    el=el.parentElement;
   }
  };
 }
};
})();
