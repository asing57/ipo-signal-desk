#!/usr/bin/env node
/* IPO Signal Desk: data validator. Run before every publish: `node tools/validate.js`.
   Loads data.js + live.js the way the browser does and checks the reliability rules in docs/LIVE_DATA.md.
   Exit code 1 on any ERROR (do not publish); WARN lines are shown on the Data health page review. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {}, console };
vm.createContext(ctx);
for (const f of ['data.js', 'live.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const errors = [], warns = [];
const E = (m) => errors.push(m), W = (m) => warns.push(m);
const pt = s => { const m = /^(\d{4})-(\d\d)-(\d\d)(?: (\d\d):(\d\d))?$/.exec(s || ''); return m ? Date.UTC(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : NaN; };
const HOUR = 36e5;

function check(name, D, { live }) {
  const src = D.sources || {}, A = pt(D.ASOF);
  const P = `[${name}]`;
  if (isNaN(A)) E(`${P} ASOF "${D.ASOF}" is not "YYYY-MM-DD HH:MM"`);
  if (live && process.env.NOW) { const now = pt(process.env.NOW); if (A > now + HOUR) E(`${P} ASOF ${D.ASOF} is in the future`); }
  const ids = new Set();
  const srcOk = (s, where) => { if (s && !src[s]) E(`${P} ${where}: source key "${s}" is not in sources`); };
  for (const i of D.ipos) {
    const p = `${P} ${i.id}`;
    if (ids.has(i.id)) E(`${p}: duplicate id`); ids.add(i.id);
    for (const k of ['name', 'short', 'board', 'dates', 'band', 'lot', 'size', 'gmp']) if (i[k] == null) E(`${p}: missing ${k}`);
    // dates in order
    const d = i.dates || {}, o = pt(d.open), c = pt(d.close), al = pt(d.allot), l = pt(d.list), listed = !isNaN(l) && l + 10 * HOUR <= A;
    if (isNaN(o)) E(`${p}: open date missing or malformed (${d.open})`);
    if (d.close && !(c >= o)) E(`${p}: close ${d.close} before open ${d.open}`);
    if (d.allot && !(al > c)) E(`${p}: allotment ${d.allot} not after close ${d.close}`);
    if (d.list && !(l > (isNaN(al) ? c : al))) E(`${p}: listing ${d.list} not after allotment/close`);
    if (live && !isNaN(c) && c + 17 * HOUR <= A && !d.allot) W(`${p}: closed but allotment date not set`);
    if (live && !isNaN(al) && al <= A && !d.list) W(`${p}: allotment passed but listing date not set`);
    // fields with provenance
    for (const k of ['band', 'lot', 'size', 'fresh', 'ofs', 'anchor', 'mcap', 'peerPE', 'split']) {
      const f = i[k]; if (!f) continue;
      if (f.st !== 'unavailable') {
        if (f.v == null) E(`${p}: ${k} has status ${f.st} but no value`);
        if (!f.s) E(`${p}: ${k} has a value but no source`); else srcOk(f.s, `${i.id}.${k}`);
        if (!f.t) W(`${p}: ${k} has no retrieval time`);
      }
    }
    if (i.band?.v) { const [a, b] = i.band.v; if (!(a > 0 && b >= a)) E(`${p}: price band ${a}–${b} invalid`); if (b > 0 && a < b * 0.8) W(`${p}: price band ${a}–${b} spread over 20%`); }
    if (i.lot?.v != null && !(Number.isInteger(i.lot.v) && i.lot.v > 0)) E(`${p}: lot ${i.lot.v} not a positive integer`);
    // GMP
    const g = i.gmp || {}, n = g.now || {};
    if (n.st && !['unavailable'].includes(n.st)) {
      if (n.v == null) E(`${p}: GMP status ${n.st} but no value`);
      srcOk(n.s, `${i.id}.gmp.now`);
      const age = (A - pt(n.t)) / HOUR;
      if (live && !listed && n.st === 'unofficial' && age > 24) E(`${p}: GMP from ${n.t} is ${Math.round(age)} h old but not marked stale (rule: >24 h = stale)`);
      if (live && pt(n.t) > A + HOUR) E(`${p}: GMP time ${n.t} is after the snapshot ${D.ASOF}`);
      if (i.band?.v && n.v != null && Math.abs(n.v) > i.band.v[1] * 1.5) W(`${p}: GMP ₹${n.v} is over 150% of the upper band; check`);
      const vals = [n.v, ...(g.alt || []).map(a => a.v)].filter(x => typeof x === 'number');
      if (vals.length >= 3) { const s = [...vals].sort((a, b) => a - b), med = s[Math.floor(s.length / 2)]; for (const v of vals) if (med > 0 && v > 2 * med && v - med > 2) W(`${p}: GMP ₹${v} is over 2× the median ₹${med} (outlier rule)`); }
    }
    for (const a of g.alt || []) { srcOk(a.s, `${i.id}.gmp.alt`); if (live && !listed && n.st === 'unofficial' && (A - pt(a.t)) / HOUR > 24) W(`${p}: alternate GMP ₹${a.v} (${a.s}) is older than 24 h`); }
    for (const h of g.hist || []) if (!Array.isArray(h) || typeof h[1] !== 'number') E(`${p}: bad GMP history row ${JSON.stringify(h)}`);
    // subscription
    const sb = i.sub;
    if (sb) {
      srcOk(sb.s, `${i.id}.sub`);
      if (!sb.asof || isNaN(pt(sb.asof))) E(`${p}: subscription has no valid "as of" time`);
      if (live && pt(sb.asof) > A + HOUR) E(`${p}: subscription time ${sb.asof} is after the snapshot`);
      if (live && pt(sb.asof) < o) E(`${p}: subscription time ${sb.asof} is before the issue opened`);
      for (const r of sb.rows || []) if (!(typeof r[1] === 'number' && r[1] >= 0)) E(`${p}: subscription row ${JSON.stringify(r)} invalid`);
      const xs = (sb.rows || []).filter(r => r[0] !== 'Employee').map(r => r[1]);
      if (sb.total != null && xs.length >= 3) { const lo = Math.min(...xs), hi = Math.max(...xs); if (sb.total < lo * 0.9 || sb.total > hi * 1.1) W(`${p}: total ${sb.total}× is outside the category range ${lo}–${hi}× (rows may be from a different time)`); }
    } else if (live && !isNaN(o) && o + 11 * HOUR < A) W(`${p}: issue has opened but no subscription figure`);
    // listing
    if (i.listing) { if (!i.listing.price || i.listing.price.v == null) E(`${p}: listing object without price`); else srcOk(i.listing.price.s, `${i.id}.listing`); }
    else if (live && !isNaN(l) && l + 11 * HOUR < A) W(`${p}: listed on ${d.list} but no listing price recorded`);
    // text hygiene
    const txt = JSON.stringify(i); for (const bad of ['undefined', 'NaN', '₹null']) if (txt.includes(bad)) E(`${p}: text contains "${bad}"`);
  }

  // ---- Rules agreed with the owner on 25 Dec 2026 (enforced, not just documented) ----
  if (live) {
    const tracker = k => (src[k]?.name || k).replace(/\s*\(.*$/, '').trim();
    const today = A, activeIpos = D.ipos.filter(i => { const l = pt(i.dates?.list); return isNaN(l) || l + 10 * HOUR > today; });
    for (const i of activeIpos) {
      const p = `${P} ${i.id}`, g = i.gmp || {}, n = g.now || {};
      // R1: every active IPO always has a GMP figure, checked on at least 3 trackers
      if (n.st === 'unavailable' || n.v == null) E(`${p}: no GMP figure (rule R1: every active IPO always shows a GMP; search 3–4 trackers by name)`);
      const reps = [n, ...(g.alt || [])].filter(r => typeof r.v === 'number');
      const trk = new Set(reps.map(r => tracker(r.via || r.s)));
      const tried = new Set([...trk, ...(n.tried || [])]);
      if (n.st !== 'stale' && tried.size < 3) E(`${p}: GMP checked on ${tried.size} tracker(s) (${[...tried].join(', ')}); rule R1 needs at least 3 (add alt reports, or gmp.now.tried listing the trackers searched)`);
      // R2: when trackers disagree, the shown figure is the consensus (median, or the figure 2+ trackers updated in the last 24 h agree on) and marked 'conflict'
      if (reps.length >= 2 && typeof n.v === 'number') {
        const vs = reps.map(r => r.v).sort((a, b) => a - b), lo = vs[0], hi = vs[vs.length - 1], tol = Math.max(2, Math.abs(n.v) * 0.15);
        if (hi - lo > tol) {
          if (!['conflict', 'stale'].includes(n.st)) E(`${p}: trackers range ₹${lo}–${hi} but GMP status is '${n.st}' (rule R2: mark 'conflict' so it shows as the consensus)`);
          const m1 = vs[Math.floor((vs.length - 1) / 2)], m2 = vs[Math.ceil((vs.length - 1) / 2)];
          const fresh = reps.filter(r => A - pt(r.t) <= 24 * HOUR), freshAgree = new Set(fresh.filter(r => Math.abs(r.v - n.v) <= tol).map(r => tracker(r.via || r.s))).size >= 2;
          if (!(n.v >= m1 && n.v <= m2) && !freshAgree) E(`${p}: shown GMP ₹${n.v} is neither the median (₹${m1}${m2 !== m1 ? '–' + m2 : ''}) nor a figure 2+ fresh trackers agree on (rule R2)`);
        }
      }
    }
    // R3: every IPO seen in this refresh's calendar and GMP searches is in the dataset (add new IPOs the same refresh)
    const dsc = D.discovery;
    if (!dsc || !Array.isArray(dsc.seen) || !dsc.seen.length) E(`${P} no discovery record (rule R3: list every IPO name seen in this refresh's calendar/GMP searches in live.js discovery.seen)`);
    else {
      if (isNaN(pt(dsc.at)) || Math.abs(A - pt(dsc.at)) > 2 * HOUR) E(`${P} discovery record from ${dsc.at} is not from this refresh (${D.ASOF}); rule R3 needs fresh calendar searches every refresh`);
      const key = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ')[0];
      const have = new Set(D.ipos.flatMap(i => [key(i.name), key(i.short)]));
      for (const nm of dsc.seen) if (!have.has(key(nm))) E(`${P} "${nm}" was seen in this refresh's searches but is not in the dataset (rule R3: add new IPOs the same refresh)`);
    }
  }
  // changes / failures / track
  for (const c of D.changes || []) if (!ids.has(c[0])) E(`${P} change "${c[2]}" points at unknown IPO ${c[0]}`);
  for (const f of D.failures || []) if (f.ipo && !ids.has(f.ipo)) E(`${P} failure ${f.id} points at unknown IPO ${f.ipo}`);
  for (const t of D.track || []) if (t.length !== 5 || ![2, 3, 4].every(k => typeof t[k] === 'number')) E(`${P} track row ${JSON.stringify(t)} malformed`);
  if (live) for (const i of D.ipos) if (i.listing?.price?.st === 'verified' && i.band?.v && !(D.track || []).some(t => t[0].toLowerCase().startsWith(i.short.toLowerCase().split(' ')[0]))) W(`${P} ${i.id}: verified listing not in GMP track record`);
}

check('sample', ctx.window.SAMPLE, { live: false });
check('live', ctx.window.LIVE, { live: true });
// secrets guard: the private notification topic must never be in the repo
for (const f of fs.readdirSync(root).filter(f => /\.(js|html|md)$/.test(f))) if (/ntfy\.sh\/[a-z0-9-]{12,}/i.test(fs.readFileSync(path.join(root, f), 'utf8'))) E(`[repo] ${f} contains an ntfy topic URL; topics must stay private`);

const L = ctx.window.LIVE;
console.log(`IPO Signal Desk validator · live snapshot ${L.ASOF} · ${L.ipos.length} live IPOs, ${ctx.window.SAMPLE.ipos.length} demo IPOs`);
for (const w of warns) console.log('WARN  ' + w);
for (const e of errors) console.log('ERROR ' + e);
console.log(`${errors.length} error(s), ${warns.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
