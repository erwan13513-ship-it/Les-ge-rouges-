/* Catalogue du Barbare : structure 6 catégories, 2 passifs + 3 variantes typées par compétence */
module.exports = (test, assert, { load }) => {
  const window = {};
  eval(load('arbre-competences.js'));
  eval(load('barbare-competences.js'));
  const M = window.ArbreCompetences;
  const DEF = window.ARBRE_BARBARE_DEF;

  test('définition enregistrée sans erreur', () => {
    assert.deepEqual(M.valider(DEF), []);
    assert.equal(window.ARBRE_BARBARE_OK, true);
  });

  test('6 catégories avec progression par niveaux croissante', () => {
    assert.equal(DEF.clusters.length, 6);
    const niveaux = DEF.clusters.map(c => c.niveau);
    niveaux.forEach(n => assert.ok(n >= 1, 'niveau >= 1'));
    assert.deepEqual([...niveaux].sort((a, b) => a - b), niveaux, 'niveaux croissants');
    assert.equal(M.competences(DEF).length, 30);
    assert.equal(Object.keys(DEF.horsCategories).length, 1, 'Totem conservé hors catégories');
  });

  test('5 compétences par catégorie', () => {
    for (const cl of DEF.clusters) {
      const n = M.competences(DEF).filter(c => c.cluster === cl.id).length;
      assert.equal(n, 5, cl.id + ' : ' + n + '/5');
    }
  });

  test('chaque compétence : 3 variantes typées + 2 passifs', () => {
    for (const cd of M.competences(DEF)) {
      assert.equal(cd.majeurs.length, 3, cd.id + ' variantes');
      const types = cd.majeurs.map(m => String(m.type || '').toLowerCase());
      assert.ok(types.some(t => t.startsWith('renf')), cd.id + ' renforcement');
      assert.ok(types.some(t => t.startsWith('trans')), cd.id + ' transformation');
      const spec = cd.majeurs.filter(m => String(m.type || '').toLowerCase().startsWith('sp'));
      assert.equal(spec.length, 1, cd.id + ' spécialisation');
      assert.ok(spec[0].archetype, cd.id + ' archétype de spécialisation');
      assert.equal(cd.mineures.length, 2, cd.id + ' passifs');
      for (const pair of cd.mineures) {
        assert.equal(pair.length, 1, cd.id + ' un choix par passif');
        assert.ok(pair[0].effets && Object.keys(pair[0].effets).length, cd.id + ' passif à effet');
      }
    }
  });

  test('le Totem de guerre conserve sa mécanique complète', () => {
    const totem = M.horsCategorie(DEF).bj1;
    assert.ok(totem && totem.nom);
    assert.ok(Array.isArray(totem.majeurs) && totem.majeurs.length >= 1);
    assert.ok(Array.isArray(totem.mineures));
  });

  test('niveau de chaque compétence cohérent avec sa catégorie', () => {
    for (const cd of M.competences(DEF)) {
      const cl = M.cluster(DEF, cd.cluster);
      assert.ok(cd.niveau >= cl.niveau, cd.id + ' niveau');
    }
  });
};
