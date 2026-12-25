#!/usr/bin/env node
/* Proves tools/validate.js blocks a refresh that breaks the owner's rules (R1–R3, agreed 25 Dec 2026).
   Copies the repo's data into a temp folder, breaks one rule at a time, and expects the validator to fail with that rule. */
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), live = fs.readFileSync(path.join(root, 'live.js'), 'utf8');
const cases = [
  ['R1 no GMP', `IP('${'oswal'}').gmp = { now: NA('x', 'y'), alt: [], hist: [] };`, /R1/],
  ['R1 under 3 trackers', `IP('oswal').gmp.alt = []; delete IP('oswal').gmp.now.tried;`, /R1/],
  ['R2 one tracker sets the band', `IP('supreet').gmp = { now: G(15, 'alphave25', '2026-12-25 19:06', 142, 'x'), alt: [A(4, 'ipomsup25', '2026-12-25 13:30'), A(6, 'listsup', '2026-12-25 12:00')], hist: [] };`, /R2/],
  ['R3 new IPO left out', `discovery.seen.push('Brandnew Widgets Ltd');`, /R3/]
];
let bad = 0;
for (const [name, patch, want] of cases) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'isd-rules-'));
  fs.mkdirSync(path.join(dir, 'tools'));
  fs.copyFileSync(path.join(root, 'tools', 'validate.js'), path.join(dir, 'tools', 'validate.js'));
  fs.copyFileSync(path.join(root, 'data.js'), path.join(dir, 'data.js'));
  fs.writeFileSync(path.join(dir, 'live.js'), live.replace('  const changes = [', patch + '\n  const changes = [', 1));
  let out = '', failed = false;
  try { out = execFileSync('node', [path.join(dir, 'tools', 'validate.js')], { encoding: 'utf8' }); } catch (e) { failed = true; out = e.stdout; }
  const ok = failed && want.test(out.split('\n').filter(l => l.startsWith('ERROR')).join('\n'));
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); if (!ok) { bad++; console.log(out.split('\n').filter(l => l.startsWith('ERROR')).join('\n') || out.slice(-400)); }
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log(bad ? `${bad} rule check(s) not enforced` : 'All rules enforced');
process.exit(bad ? 1 : 0);
