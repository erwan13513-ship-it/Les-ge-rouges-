/* Catalogue du Sorcier : 30 compétences, 6 catégories, 2 passifs + 3 variantes, stats appliquées en combat */
module.exports = (test, assert, { load }) => {
  const window = {};
  eval(load('sorcier-competences.js'));
  const S = window.SORCERER_SKILLS;
  const meta = window.SORCERER_SKILL_META;
  const byId = window.SORCERER_SKILL_BY_ID;

  /* Miroir de la table AR_PV du jeu : si une stat manque ici, le passif est silencieusement ignoré en combat. */
  const AR_PV = ['damage', 'criticalChance', 'projectileSpeed', 'chainTargets', 'range', 'area', 'castSpeed',
    'criticalDamage', 'projectileCount', 'duration', 'cooldownReduction', 'barrierStrength', 'summonHealth',
    'teleportDistance', 'attackSpeed', 'pullStrength'];

  test('30 compétences, 6 catégories, 4 voies', () => {
    assert.equal(S.length, 30);
    assert.equal(meta.categories.length, 6);
    assert.equal(meta.paths.length, 4);
    assert.equal(meta.passiveChoicesPerSkill, 2);
    assert.equal(meta.finalVariantChoices, 3);
    assert.equal(meta.finalVariantSelectionLimit, 1);
  });

  test('5 compétences par catégorie', () => {
    for (const c of meta.categories) {
      const n = S.filter(s => s.category === c.id).length;
      assert.equal(n, 5, c.id + ' : ' + n + '/5');
    }
  });

  test('identifiants uniques', () => {
    const seen = new Set();
    for (const s of S) {
      assert.ok(!seen.has(s.id), 'doublon ' + s.id);
      seen.add(s.id);
      assert.equal(byId[s.id], s);
    }
  });

  test('chaque compétence : description, 2 passifs à stat appliquée, 3 variantes nommées', () => {
    for (const s of S) {
      assert.ok(s.description, s.id + ' description');
      assert.equal(s.passives.length, 2, s.id + ' passifs');
      for (const p of s.passives) {
        assert.ok(AR_PV.includes(p.stat), s.id + ' passif "' + p.stat + '" non relié au combat (AR_PV)');
        assert.ok(typeof p.value === 'number' && p.value > 0, s.id + ' valeur de passif');
      }
      for (const k of ['ascension', 'transmutation', 'mutation']) {
        const v = s.variants[k];
        assert.ok(v && v.name && v.description, s.id + ' variante ' + k);
      }
      assert.ok(s.combat && s.combat.kind, s.id + ' méta combat');
    }
  });

  test('une seule variante au total par compétence (limite déclarée)', () => {
    assert.equal(meta.finalVariantSelectionLimit, 1);
  });

  test('les voies utilisées existent', () => {
    for (const s of S) {
      assert.ok(s.path >= 0 && s.path < meta.paths.length, s.id + ' voie');
      assert.ok(meta.categories.some(c => c.id === s.category), s.id + ' catégorie');
    }
  });
};
