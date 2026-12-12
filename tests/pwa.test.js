/* PWA : manifest, icônes, service worker, précache complet, mode hors connexion */
module.exports = (test, assert, { ROOT, load }) => {
  const fs = require('fs');
  const path = require('path');

  test('manifest valide avec icônes présentes', () => {
    const m = JSON.parse(load('manifest.webmanifest'));
    assert.equal(m.display, 'standalone');
    assert.ok(m.icons.length >= 2);
    for (const ic of m.icons) {
      const f = ic.src.split('?')[0].replace(/^\.\//, '');
      assert.ok(fs.existsSync(path.join(ROOT, f)), 'icône manquante : ' + f);
    }
  });

  test('index.html : manifest + enregistrement du service worker', () => {
    const idx = load('index.html');
    assert.match(idx, /rel="manifest"/);
    assert.match(idx, /serviceWorker/);
    assert.match(idx, /service-worker\.js/);
  });

  test('service worker : cache nommé par version, activation nettoie les anciens caches', () => {
    const sw = load('service-worker.js');
    assert.match(sw, /const CACHE = "les-ages-rouges-" \+ AR_VERSION/);
    assert.match(sw, /caches\.delete/);
    assert.match(sw, /navigate/);
    assert.match(sw, /caches\.match\(request\)/);
  });

  test('précache : chaque fichier listé existe sur le disque', () => {
    const sw = load('service-worker.js');
    const urls = [...sw.matchAll(/"\.\/([^"]+)"/g)].map(m => m[1]);
    assert.ok(urls.length > 60, 'précache substantiel : ' + urls.length);
    for (let u of urls) {
      const f = u.split('?')[0];
      assert.ok(fs.existsSync(path.join(ROOT, f)), 'fichier manquant du précache : ' + f);
    }
  });

  test('toutes les icônes de compétences du jeu sont pré-cachées (mode hors connexion)', () => {
    const html = load('Les-Ages-Rouges-Version-Confluences.html');
    const sw = load('service-worker.js');
    const ski = html.match(/const SKI=\{([^}]*)\}/);
    assert.ok(ski, 'table SKI introuvable');
    const files = [...ski[1].matchAll(/:'([^']+)'/g)].map(m => m[1]);
    assert.ok(files.length >= 60, 'SKI : ' + files.length);
    for (const f of files) {
      assert.ok(fs.existsSync(path.join(ROOT, f)), 'fichier SKI manquant : ' + f);
      assert.ok(sw.includes('./' + f), 'SKI non pré-caché : ' + f);
    }
  });

  test('version.js : format et cohérence avec le README', () => {
    const v = load('version.js');
    const m = v.match(/AR_VERSION\s*=\s*"([0-9.]+)"/);
    assert.ok(m, 'AR_VERSION');
    const readme = load('README.md');
    assert.match(readme, new RegExp(m[1].replace(/\./g, '\\.')));
  });
};
