/* Rendu de l'arbre (onglets) : planification, onglets, détail, verrous — sans navigateur */
module.exports = (test, assert, { load }) => {
  const window = {};
  eval(load('arbre-competences.js'));
  eval(load('arbre-rendu.js'));
  const M = window.ArbreCompetences;
  const RD = window.ArbreRendu;

  const DEF = {
    cls: 'bar',
    config: { optionsParPaire: 1 },
    clusters: [
      { id: 'basique', nom: 'Basique', niveau: 1, gate: null, clefs: ['dmg'] },
      { id: 'principal', nom: 'Principal', niveau: 3, gate: { pointsTotaux: 1 }, clefs: ['dmg'] },
      { id: 'ultime', nom: 'Ultime', niveau: 8, gate: { pointsTotaux: 5 }, clefs: ['dmg'] }
    ],
    competences: {
      b1: {
        id: 'b1', nom: 'B1', cluster: 'basique', niveau: 1, desc: 'x',
        majeurs: [{ id: 'b1m0', nom: 'M0', d: 'd', effets: { dmg: .2 } }, { id: 'b1m1', nom: 'M1', d: 'd', effets: {} }, { id: 'b1m2', nom: 'M2', d: 'd', effets: {} }],
        mineures: [[{ id: 'b1n0', nom: 'P', d: 'd', effets: { dmg: .1 } }], [{ id: 'b1n1', nom: 'Q', d: 'd', effets: { dmg: .1 } }]]
      },
      c1: {
        id: 'c1', nom: 'C1', cluster: 'principal', niveau: 3, desc: 'x',
        majeurs: [{ id: 'c1m0', nom: 'M0', d: 'd', effets: { dmg: .2 } }, { id: 'c1m1', nom: 'M1', d: 'd', effets: {} }, { id: 'c1m2', nom: 'M2', d: 'd', effets: {} }],
        mineures: [[{ id: 'c1n0', nom: 'P', d: 'd', effets: { dmg: .1 } }], [{ id: 'c1n1', nom: 'Q', d: 'd', effets: { dmg: .1 } }]]
      },
      u1: {
        id: 'u1', nom: 'U1', cluster: 'ultime', niveau: 8, desc: 'x',
        majeurs: [{ id: 'u1m0', nom: 'M0', d: 'd', effets: { dmg: .2 } }, { id: 'u1m1', nom: 'M1', d: 'd', effets: {} }, { id: 'u1m2', nom: 'M2', d: 'd', effets: {} }],
        mineures: [[{ id: 'u1n0', nom: 'P', d: 'd', effets: { dmg: .1 } }], [{ id: 'u1n1', nom: 'Q', d: 'd', effets: { dmg: .1 } }]]
      }
    },
    horsCategories: {
      t1: {
        id: 't1', nom: 'Totem', desc: 'x', niveau: 1,
        majeurs: [{ id: 't1m0', nom: 'M0', d: 'd', effets: {} }, { id: 't1m1', nom: 'M1', d: 'd', effets: {} }, { id: 't1m2', nom: 'M2', d: 'd', effets: {} }],
        mineures: [[{ id: 't1n0', nom: 'P', d: 'd', effets: {} }], [{ id: 't1n1', nom: 'Q', d: 'd', effets: {} }]]
      }
    }
  };

  function rendre(st, ctx, opts) {
    const h = { innerHTML: '', onclick: null };
    RD.rendre(DEF, st, ctx, h, Object.assign({
      icone: () => '<i></i>',
      points: () => ({ depenses: M.pointsTotaux(DEF, st), max: M.pointsTotaux(DEF, st) + 3 })
    }, opts || {}));
    return h;
  }

  test('planifier : une section par catégorie + hors catégories', () => {
    const plan = RD.planifier(DEF);
    assert.equal(plan.length, 4);
    assert.deepEqual(plan.map(s => s.cluster.id), ['basique', 'principal', 'ultime', 'horscat']);
    assert.equal(plan[0].competences.length, 1);
  });

  test('rendu : barre d’onglets avec une entrée par catégorie', () => {
    const h = rendre(M.nouveauState(), { niveau: 1 });
    const tabs = h.innerHTML.match(/data-tab="/g) || [];
    assert.equal(tabs.length, 4);
    assert.match(h.innerHTML, /data-tab="basique"/);
    assert.match(h.innerHTML, /data-tab="horscat"/);
  });

  test('onglet actif = première catégorie débloquée au niveau donné', () => {
    const h = rendre(M.nouveauState(), { niveau: 1 });
    assert.match(h.innerHTML, /data-tab="basique"[^>]*aria-selected="true"|aria-selected="true"[^>]*data-tab="basique"/);
    const h8 = rendre(M.nouveauState(), { niveau: 12 });
    assert.match(h8.innerHTML, /data-tab="basique"/);
  });

  test('clic sur un onglet : changement de section active', () => {
    let rerendered = 0;
    const st = M.nouveauState();
    const h = rendre(st, { niveau: 20 }, { onOnglet: () => { rerendered++; } });
    h.onclick({
      target: {
        classList: { contains: c => c === 'arb-tab' },
        getAttribute: k => (k === 'data-tab' ? 'ultime' : null)
      },
      preventDefault: () => {}
    });
    assert.equal(rerendered, 1);
    const h2 = rendre(st, { niveau: 20 }, {});
    const m = h2.innerHTML.match(/data-tab="([a-z]+)"[^>]*aria-selected="true"/) || h2.innerHTML.match(/class="arb-tab on[^"]*"[^>]*data-tab="([a-z]+)"/);
    assert.equal(m && m[1], 'ultime', 'ultime devient actif après clic');
    assert.match(h2.innerHTML, /data-id="u1"/);
  });

  test('compétences verrouillées marquées avec leur niveau', () => {
    const h = rendre(M.nouveauState(), { niveau: 1 });
    assert.match(h.innerHTML, /Niveau 8 requis/);
    assert.match(h.innerHTML, /arb-loc/);
  });

  test('détail : variantes majeures + passifs avec marqueurs', () => {
    const st = M.normaliserState(DEF, { rangs: { b1: 5 } });
    M.choisirMajeur(DEF, st, null, DEF.competences.b1, 1);
    const h0 = rendre(st, { niveau: 1 }, { selection: 'b1' });
    h0.onclick({ target: { classList: { contains: c => c === 'arb-tab' }, getAttribute: k => (k === 'data-tab' ? 'basique' : null) }, preventDefault: () => {} });
    const h = rendre(st, { niveau: 1 }, { selection: 'b1' });
    assert.match(h.innerHTML, /arb-detail/);
    assert.match(h.innerHTML, /Variantes majeures/);
    assert.match(h.innerHTML, /une seule équipée/);
    assert.match(h.innerHTML, /Améliorations passives/);
    assert.match(h.innerHTML, /✔ Équipée/);
    assert.equal((h.innerHTML.match(/arb-opt maj/g) || []).length, 3);
  });

  test('icônes fournies par le callback du jeu, inchangées', () => {
    let calls = 0;
    const h = rendre(M.nouveauState(), { niveau: 1 }, { icone: id => { calls++; return '<i data-ic="' + id + '"></i>'; } });
    assert.ok(calls >= 1, 'icônes demandées au callback');
    assert.match(h.innerHTML, /data-ic=/);
  });

  test('actions déléguées : apprendre via le bouton du détail', () => {
    const st = M.nouveauState();
    let learned = 0;
    const h = rendre(st, { niveau: 1 }, {
      selection: 'b1',
      actions: { apprendre: () => { learned++; }, oublier: () => {}, reset: () => {} }
    });
    h.onclick({
      target: { id: 'arbApp', disabled: false, classList: { contains: () => false }, getAttribute: () => null, parentElement: null },
      preventDefault: () => {}
    });
    assert.equal(learned, 1);
  });
};
