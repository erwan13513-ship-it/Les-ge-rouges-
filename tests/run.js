/* Mini-runner sans dépendance : node tests/run.js */
const fs = require('fs');
const path = require('path');

let passed = 0, failed = 0;
const failures = [];

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log('  ok  ' + name);
  } catch (e) {
    failed++;
    failures.push({ name, error: e });
    console.log('FAIL  ' + name + ' :: ' + e.message);
  }
}

function assert(cond, msg) { if (!cond) throw new Error(msg || 'assertion échouée'); }
assert.equal = (a, b, msg) => { if (a !== b) throw new Error((msg || 'égalité') + ' : attendu ' + JSON.stringify(b) + ', obtenu ' + JSON.stringify(a)); };
assert.deepEqual = (a, b, msg) => {
  const ja = JSON.stringify(a), jb = JSON.stringify(b);
  if (ja !== jb) throw new Error((msg || 'deepEqual') + ' : attendu ' + jb + ', obtenu ' + ja);
};
assert.ok = (cond, msg) => { if (!cond) throw new Error(msg || 'attendu vrai'); };
assert.match = (str, re, msg) => { if (!re.test(String(str))) throw new Error((msg || 'regex') + ' : ' + re + ' non trouvé dans ' + String(str).slice(0, 200)); };
assert.doesNotThrow = fn => fn();
assert.throws = (fn, msg) => {
  let threw = false;
  try { fn(); } catch (e) { threw = true; }
  if (!threw) throw new Error(msg || 'exception attendue non levée');
};

const ROOT = path.join(__dirname, '..');
function load(rel) { return fs.readFileSync(path.join(ROOT, rel), 'utf8'); }
function extractMain(html) {
  const m = html.match(/<script type="text\/plain" id="aventuria-main">\n([\s\S]*?)\n<\/script>/);
  if (!m) throw new Error('Bloc principal introuvable');
  return m[1];
}

const files = fs.readdirSync(__dirname).filter(f => /\.test\.js$/.test(f)).sort();
for (const f of files) {
  console.log('== ' + f);
  const run = require(path.join(__dirname, f));
  run(test, assert, { ROOT, load, extractMain });
}

console.log('\n' + passed + ' réussis, ' + failed + ' échoués');
if (failed) {
  process.exit(1);
}
