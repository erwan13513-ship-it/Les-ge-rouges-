/* Moteur d'arbre partagé : apprendre / oublier / variantes / passifs / effets / validation */
module.exports = (test, assert, { load }) => {
  const src = load('arbre-competences.js');
  const window = {};
  eval(src);
  const M = window.ArbreCompetences;

  const DEF = {
    cls: 'test',
    config: { optionsParPaire: 1 },
    clusters: [
      { id: 'a', nom: 'A', niveau: 1, gate: null, clefs: ['dmg', 'crit'] },
      { id: 'b', nom: 'B', niveau: 5, gate: { pointsTotaux: 3 }, clefs: ['dmg'] }
    ],
    competences: {
      s1: {
        id: 's1', nom: 'S1', cluster: 'a', niveau: 1, desc: 'd1',
        majeurs: [
          { id: 'm0', nom: 'M0', d: 'd', effets: { dmg: .2 } },
          { id: 'm1', nom: 'M1', d: 'd', effets: { crit: .1 } },
          { id: 'm2', nom: 'M2', d: 'd', effets: { dmg: .1, crit: .05 } }
        ],
        mineures: [
          [{ id: 'p0', nom: 'P0', d: 'd', effets: { dmg: .1 } }],
          [{ id: 'p1', nom: 'P1', d: 'd', effets: { crit: .05 } }]
        ]
      },
      s2: {
        id: 's2', nom: 'S2', cluster: 'b', niveau: 5, desc: 'd2',
        majeurs: [
          { id: 'n0', nom: 'N0', d: 'd', effets: { dmg: .3 } },
          { id: 'n1', nom: 'N1', d: 'd', effets: {} },
          { id: 'n2', nom: 'N2', d: 'd', effets: { dmg: .15 } }
        ],
        mineures: [
          [{ id: 'q0', nom: 'Q0', d: 'd', effets: { dmg: .1 } }],
          [{ id: 'q1', nom: 'Q1', d: 'd', effets: { dmg: .1 } }]
        ]
      }
    },
    horsCategories: {}
  };

  test('definition valide', () => {
    assert.deepEqual(M.valider(DEF), []);
  });

  test('verrou par niveau de cluster et gate de points', () => {
    const st = M.nouveauState();
    assert.equal(M.raisonVerrou(DEF, st, { niveau: 1 }, DEF.competences.s1), null);
    assert.match(M.raisonVerrou(DEF, st, { niveau: 1 }, DEF.competences.s2), /Niveau 5/);
    const st2 = M.normaliserState(DEF, { rangs: { s1: 2 } });
    assert.match(M.raisonVerrou(DEF, st2, { niveau: 5 }, DEF.competences.s2), /point\(s\)/);
    const st3 = M.normaliserState(DEF, { rangs: { s1: 3 } });
    assert.equal(M.raisonVerrou(DEF, st3, { niveau: 5 }, DEF.competences.s2), null);
  });

  test('apprendre / rang max / oublier restitue', () => {
    const st = M.nouveauState(), ctx = { niveau: 1 };
    assert.equal(M.apprendre(DEF, st, ctx, DEF.competences.s1), 1);
    assert.equal(M.rang(DEF, st, 's1'), 1);
    for (let i = 0; i < 10; i++) M.apprendre(DEF, st, ctx, DEF.competences.s1);
    assert.equal(M.rang(DEF, st, 's1'), 5);
    assert.equal(M.pointsTotaux(DEF, st), 5);
    for (let i = 0; i < 5; i++) M.oublier(DEF, st, ctx, DEF.competences.s1);
    assert.equal(M.pointsTotaux(DEF, st), 0);
  });

  test('une seule variante majeure, changement possible', () => {
    const st = M.normaliserState(DEF, { rangs: { s1: 2 } });
    assert.ok(M.choisirMajeur(DEF, st, null, DEF.competences.s1, 0));
    assert.equal(st.majeur.s1, 0);
    assert.ok(M.choisirMajeur(DEF, st, null, DEF.competences.s1, 2));
    assert.equal(st.majeur.s1, 2);
    assert.ok(M.choisirMajeur(DEF, st, null, DEF.competences.s1, 2));
    assert.equal(st.majeur.s1, undefined);
    assert.ok(!M.choisirMajeur(DEF, M.nouveauState(), null, DEF.competences.s1, 0), 'refus sous le rang requis');
  });

  test('les effets de la variante équipée sont appliqués (et une seule)', () => {
    const st = M.normaliserState(DEF, { rangs: { s1: 5 } });
    M.choisirMajeur(DEF, st, null, DEF.competences.s1, 1);
    const e = M.effets(DEF, st).s1;
    assert.ok(Math.abs(e.crit - .15) < 1e-9, 'crit = variante .1 + passif .05, obtenu ' + e.crit);
    assert.ok(Math.abs(e.dmg - .1) < 1e-9, 'dmg du passif seul, obtenu ' + e.dmg);
    M.choisirMajeur(DEF, st, null, DEF.competences.s1, 0);
    assert.ok(Math.abs(M.effets(DEF, st).s1.dmg - .3) < 1e-9, 'dmg = variante .2 + passif .1');
    assert.ok(Math.abs(M.effets(DEF, st).s1.crit - .05) < 1e-9, 'crit du passif seul');
  });

  test('passifs : activation au rang requis, effet appliqué', () => {
    const st = M.nouveauState(), ctx = { niveau: 1 };
    for (let i = 0; i < 5; i++) M.apprendre(DEF, st, ctx, DEF.competences.s1);
    assert.ok(Array.isArray(st.mineur.s1) && st.mineur.s1.length === 2, 'paires auto-remplies');
    assert.ok(Math.abs(M.effets(DEF, st).s1.dmg - .1) < 1e-9);
    assert.ok(Math.abs(M.effets(DEF, st).s1.crit - .05) < 1e-9);
    assert.ok(M.choisirMineure(DEF, st, null, DEF.competences.s1, 0, 0), 're-clic autorisé (déséquipée)');
    assert.equal(M.effets(DEF, st).s1.dmg, undefined);
  });

  test('normaliserState ignore les données hors bornes (sauvegardes corrompues)', () => {
    const st = M.normaliserState(DEF, { rangs: { s1: 99, s2: -3 }, majeur: { s1: 7 }, mineur: { s1: 'x' } });
    assert.equal(M.rang(DEF, st, 's1'), 5);
    assert.equal(st.rangs.s2, undefined);
    assert.equal(st.majeur.s1, undefined);
  });

  test('validation rejette une définition invalide', () => {
    assert.ok(M.valider({}).length > 0);
    assert.ok(M.valider({ cls: 'x', clusters: [], competences: {} }).length > 0);
  });

  test('enregistrer refuse une définition fautive et expose les erreurs', () => {
    const saved = M.enregistrer('test', DEF);
    assert.equal(saved, DEF);
    assert.equal(M.get('test'), DEF);
    const bad = Object.assign({}, DEF, { competences: { x: { id: 'x' } } });
    assert.equal(M.enregistrer('bad', bad), null);
    assert.ok(window.ARBRE_ERREURS.bad.length > 0);
  });
};
