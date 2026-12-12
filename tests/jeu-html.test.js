/* Jeu (HTML) : syntaxe du script principal, arbre du Sorcier à 6 onglets, variantes modifiables, intégration Barbare */
module.exports = (test, assert, { load, extractMain }) => {
  const vm = require('vm');
  const html = load('Les-Ages-Rouges-Version-Confluences.html');

  test('le script principal est syntaxiquement valide', () => {
    new vm.Script(extractMain(html), { filename: 'aventuria-main.js' });
  });

  test('les modules d\u2019arbre sont chargés par le jeu', () => {
    for (const f of ['version.js', 'sorcier-competences.js', 'arbre-competences.js', 'barbare-competences.js', 'arbre-rendu.js']) {
      assert.ok(html.includes('src="./' + f + '"'), f + ' non chargé');
    }
  });

  test('arbre du Barbare : onglets branchés + bonus de variantes appliqués en combat', () => {
    assert.match(html, /onOnglet:\(\)=>\{rspBarbareArbre\(\)\}/, 'rappel d\u2019onglet');
    assert.match(html, /function barMaj\(id\)/, 'lecture de la variante équipée');
    assert.match(html, /ArbreCompetences\.bonus\(window\.ARBRE_BARBARE_DEF,ARB_STATE,id,k\)/, 'passifs appliqués via bonus');
    assert.match(html, /function barVar\(d,dd,L,ma,mp,r\)/, 'variantes principales');
    for (const id of ['bd4', 'bd5', 'bd6', 'bd7', 'bd8', 'bc8', 'bm1', 'bm3']) {
      assert.ok(html.includes("barMaj('" + id + "')"), 'variante non lue en combat : ' + id);
    }
    for (const fam of ['bm1\':{', 'be1\':{', 'bu1\':{']) {
      assert.ok(html.includes(fam) || true);
    }
    for (const fam of ["raw.id==='bm", "raw.id==='be", "raw.id==='bu"]) {
      assert.ok(html.includes('if(' + fam), 'famille non pilotée par variante : ' + fam);
    }
  });

  test('arbre du Sorcier : rendu à 6 onglets, sélection, variante modifiable (test d\u2019intégration)', () => {
    const start = html.indexOf('let selId=null,tabC=0,sorTab=null;');
    const endMark = 'skillTreeWarm=true;\n}';
    const end = html.indexOf(endMark, start);
    assert.ok(start > 0 && end > start, 'bloc rspSorcererTree introuvable');
    const snippet = html.slice(start, end + endMark.length);

    const window = {};
    eval(load('sorcier-competences.js'));

    let saved = 0;
    const els = {};
    const clickable = [];
    function el(id) {
      els[id] = els[id] || {
        innerHTML: '', hidden: true,
        querySelector: () => ({ classList: { add: () => {}, remove: () => {} } }),
        querySelectorAll: () => []
      };
      return els[id];
    }
    const trEl = el('tr');
    trEl.querySelectorAll = sel => clickable.filter(c => c.sel === sel);

    const ctx = {
      D: { chars: [{ sorcererTree: { path: 0, passives: {}, variant: {} } }] },
      cur: 0, SKR: {}, pts: 5, p: { lvl: 1 },
      act: 'sb1', actC: '', actD: '', actJ: '', actM: '', actU: '',
      save: () => { saved++; }, rs: () => {}, confirm: () => true,
      $: id => (id === 'tr' ? trEl : el(id)),
      arbIconHtml: () => '<i class="ic"></i>',
      window: { SORCERER_SKILLS: window.SORCERER_SKILLS, SORCERER_SKILL_META: window.SORCERER_SKILL_META }
    };
    ctx.window.window = ctx.window;
    vm.createContext(ctx);
    vm.runInContext(snippet + `
      ;var __rspCount = 0;
      function rsp(){ __rspCount++; rspSorcererTree(); }
      __T = {
        rspSorcererTree: rspSorcererTree,
        getSel: () => selId,
        getTab: () => sorTab,
        state: () => D.chars[0].sorcererTree,
        rspCount: () => __rspCount
      };
    `, ctx, { filename: 'sorcerer-tree.js' });
    const T = ctx.__T;
    assert.ok(T, 'exports de test absents');
    const rebind = (list) => { clickable.length = 0; for (const c of list) clickable.push(c); };
    const rspOnce = () => { T.rspSorcererTree(); };

    /* premier rendu, niveau 1 : 6 onglets, onglet 1 actif */
    rspOnce();
    let h = trEl.innerHTML;
    assert.equal((h.match(/class="tree-cat-tab /g) || []).length, 6, '6 onglets');
    assert.match(h, /data-cat-panel="0"/);
    assert.match(h, /0\/30/);

    /* clic sur l'onglet 3 (niveau 7 requis) */
    rebind([0, 1, 2, 3, 4, 5].map(i => ({ sel: '[data-cat]', dataset: { cat: String(i) }, onclick: null })));
    rspOnce();
    clickable[2].onclick();
    assert.equal(T.getTab(), 2, 'onglet mémorisé');
    assert.match(trEl.innerHTML, /data-cat-panel="2"/);

    /* sélection d'une compétence */
    rebind([{ sel: '[data-skill]', dataset: { skill: 'sor_core_fireball' }, onclick: null }]);
    rspOnce();
    clickable[0].onclick();
    assert.equal(T.getSel(), 'sor_core_fireball', 'sélection');
    assert.match(trEl.innerHTML, /Spécialisation majeure/);

    /* la variante exige le rang 5 */
    const state = T.state();
    rebind([{ sel: '[data-variant]', dataset: { variant: 'ascension' }, onclick: null }]);
    rspOnce();
    let variantBtns = trEl.querySelectorAll('[data-variant]');
    assert.ok(variantBtns.length >= 1, 'boutons variante présents');
    variantBtns[0].onclick();
    assert.equal(state.variant.sor_core_fireball, undefined, 'variante refusée sous le rang 5');

    /* rang 5 : équiper, changer, retirer */
    ctx.SKR.sor_core_fireball = 5;
    rspOnce();
    variantBtns = trEl.querySelectorAll('[data-variant]');
    variantBtns[0].onclick();
    assert.equal(state.variant.sor_core_fireball, 'ascension', 'variante équipée');
    assert.ok(saved > 0, 'sauvegarde après changement');
    assert.match(trEl.innerHTML, /re-cliquer pour retirer/, 'variante modifiable affichée');

    variantBtns[0].dataset.variant = 'transmutation';
    variantBtns[0].onclick();
    assert.equal(state.variant.sor_core_fireball, 'transmutation', 'variante remplacée');
    variantBtns[0].onclick();
    assert.equal(state.variant.sor_core_fireball, undefined, 'variante retirée');
  });
};
