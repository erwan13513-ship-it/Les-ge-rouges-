/* Sauvegardes : export (pack), import (sanitisation + 6 emplacements), persistance, snapshot de sécurité */
module.exports = (test, assert, { load }) => {
  const html = load('Les-Ages-Rouges-Version-Confluences.html');

  function evalSnippet(re, ctx) {
    const m = html.match(re);
    if (!m) throw new Error('extrait introuvable : ' + re);
    const keys = Object.keys(ctx);
    return new Function(...keys, '"use strict";return (' + m[0] + ')')(...keys.map(k => ctx[k]));
  }

  test('pack() : export des 6 emplacements avec horodatage', () => {
    const D = { t: 1234, chars: [{ name: 'A', cls: 'sor' }, null, { name: 'B', cls: 'bar' }] };
    const pack = evalSnippet(/function pack\(\)\{return JSON\.stringify\([^\n]*\)\}/, { D, Date });
    const o = JSON.parse(pack());
    assert.equal(o.app, 'aventuria');
    assert.equal(o.v, 1);
    assert.equal(o.chars.length, 3);
    assert.equal(o.t, 1234);
  });

  test('import : sanitisation des noms, 6 emplacements max, trous conservés', () => {
    const D = { chars: [] };
    let persisted = 0;
    const ctx = {
      D, o: null, sel: 0, persist: () => { persisted++; }, rm: () => {}, msg: () => {},
      $: () => ({ hidden: false })
    };
    const snippet = html.match(/D\.chars=o\.chars\.slice\(0,6\)\.map[^\n]*/);
    assert.ok(snippet, 'logique d\u2019import introuvable');
    const fn = new Function('D', 'o', 'sel', 'persist', 'rm', 'msg', '$',
      '"use strict";' + snippet[0].split(';').slice(0, 2).join(';') + ';return D.chars;');
    const imported = fn(
      D,
      { chars: [{ name: '  <b>Zoé" </b> ', cls: 'sor' }, null, null, null, null, null, { name: 'Sept', cls: 'bar' }] },
      0, ctx.persist, ctx.rm, ctx.msg, ctx.$
    );
    assert.equal(imported.length, 6, '6 emplacements maximum');
    assert.ok(!/[<>&"']/.test(imported[0].name), 'nom nettoyé : ' + imported[0].name);
    assert.ok(imported[0].name.includes('Zoé'), 'nom conservé : ' + imported[0].name);
    assert.equal(imported[1], null);
    assert.equal(imported[5], null, 'le 7e personnage est ignoré');
  });

  test('save() : structure complète du personnage (arbre, points, slots, versions)', () => {
    const m = html.match(/function save\(\)\{[^\n]*\}/);
    assert.ok(m, 'save() introuvable');
    for (const key of ['sk:', 'pts:', 'act:', 'ver:3', 'sorcererTree:', 'barArbre:', 'lvl:', 'sto:', 'eq:']) {
      assert.ok(m[0].includes(key), 'save() sans ' + key);
    }
  });

  test('système de captures : rotation, manuel, boss, avant-restauration, avant-mise-à-jour', () => {
    for (const key of ['aventuria_bk', 'aventuria_manual_v1', 'aventuria_boss_v1', 'Avant restauration']) {
      assert.ok(html.includes(key), 'capture manquante : ' + key);
    }
    assert.ok(html.includes('Avant mise à jour') || html.includes('Avant mise \\u00e0 jour'), 'snapshot avant mise à jour');
    assert.match(html, /function restore\(snapshot\)\{[^\n]*snap\('Avant restauration'/, 'snapshot avant restauration');
  });

  test('autosave : 15 s et boucle d\u2019une minute', () => {
    assert.match(html, /setInterval\(\(\)=>save\(\),15000\)/);
    assert.match(html, /setInterval\(\(\)=>\{if\(cur>=0\)save\(\);[\s\S]{0,120}\},60000\)/);
  });

  test('migration des anciennes sauvegardes (ver<3) vers les identifiants actuels', () => {
    assert.match(html, /if\(cls==='sor'&&c\.ver!==3\)\{const MIG=\{sb1:'sor_base_ice'/, 'migration sorcier');
    assert.match(html, /function arbInitBarbare/, 'normalisation de l\u2019arbre barbare au chargement');
  });

  test('restauration refusée en partie, snapshot de sécurité créé avant', () => {
    const m = html.match(/function restore\(snapshot\)\{[^\n]*\n/);
    assert.match(m[0], /cur>=0/);
    assert.match(m[0], /restoredData\(snapshot,D\)/);
  });
};
