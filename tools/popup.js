#!/usr/bin/env node
/* Builds the phone popup from live.js: every active IPO on one line, highest GMP first.
   Open IPOs also show subscription so far: total and QIB ("Sub 1.6× (QIB 0.66×)"); closed IPOs not yet listed get one "📊 Final sub" line.
   Usage:
     node tools/popup.js morning|evening            preview (title, body, priority) — sends nothing
     NTFY_TOPIC=<topic> node tools/popup.js evening --json | curl -sS -m 30 -d @- https://ntfy.sh/
       prints the ntfy JSON message; the topic comes only from the environment and is never stored in this repo.
   Options: --note "text" adds a line to the footer (for example "market holiday").
   Exit 1 if the data cannot be read. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data.js', 'live.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx);
const L = ctx.window.LIVE;
const args = process.argv.slice(2), slot = args.find(a => a === 'morning' || a === 'evening') || 'evening';
const note = args.includes('--note') ? args[args.indexOf('--note') + 1] : '';
const PAGE = 'https://claude.ai/artifact/Lvp1QvccPqoGH6UtW3zXLZ';
const ICON = 'https://raw.githubusercontent.com/asing57/ipo-signal-desk/main/icon.png';

const nowIST = new Date((process.env.NOW ? Date.parse(process.env.NOW) : Date.now()) + 330 * 6e4);   // wall clock in India at send time
const today = nowIST.toISOString().slice(0, 10), afterClose = nowIST.getUTCHours() >= 17, afterOpen = nowIST.getUTCHours() >= 10;
const snapDay = L.ASOF.slice(0, 10);
const dayN = d => Math.round((Date.parse(d) - Date.parse(today)) / 864e5);
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const when = d => { const n = dayN(d); if (n === 0) return 'today'; if (n === 1) return 'tomorrow'; if (n > 1 && n < 7) return WD[new Date(d + 'T00:00:00Z').getUTCDay()]; const [, m, dd] = d.split('-'); return `${+dd} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const short = s => { const w = s.replace(/\(.*?\)/g, '').trim().split(/\s+/); return w[0].length < 4 && w[1] ? `${w[0]} ${w[1]}` : w[0]; };

const fx = x => `${x >= 10 ? Math.round(x) : x >= 1 ? x.toFixed(1) : x.toFixed(2)}×`;
const rows = [];
for (const i of L.ipos) {
  const d = i.dates, listed = i.listing?.price?.v;
  if (d.list && dayN(d.list) < 0) continue;                       // listed before today: done
  let ev, urgent = false;
  if (listed != null && d.list && dayN(d.list) === 0) {
    const up = i.band.v[1], lp = (listed - up) / up * 100;
    ev = `listed ${lp >= 0 ? '+' : ''}${lp.toFixed(1)}%`; urgent = true;
  } else if (dayN(d.open) > 0) ev = `opens ${when(d.open)}`;
  else if (dayN(d.close) > 0 || (dayN(d.close) === 0 && !afterClose)) { ev = dayN(d.open) === 0 ? (dayN(d.close) === 0 ? 'opens & closes today' : afterOpen ? `opened today, closes ${when(d.close)}` : `opens today, closes ${when(d.close)}`) : dayN(d.close) === 0 ? 'last day, till 5 PM' : `open, closes ${when(d.close)}`; urgent = dayN(d.close) === 0 || dayN(d.open) === 0; }
  else if (d.allot && dayN(d.allot) >= 0) { ev = `allotment ${when(d.allot)}`; urgent = dayN(d.allot) === 0; }
  else if (d.list && dayN(d.list) >= 0) { ev = `lists ${when(d.list)}`; urgent = dayN(d.list) === 0; }
  else ev = 'closed';
  const g = i.gmp?.now, up = i.band?.v?.[1];
  const has = g && g.v != null && g.st !== 'unavailable';
  const pct = has ? (g.v === 0 ? 0 : up ? g.v / up * 100 : null) : null;
  const newest = has ? [g.t, ...(i.gmp.alt || []).map(a => a.t)].filter(Boolean).sort().pop() : null; // freshest report of any tracker
  const old = has && (g.st === 'stale' || !newest || newest.slice(0, 10) < snapDay);
  const disputed = has && g.st === 'conflict';
  // Subscription so far (open IPOs): total and QIB, from today's or the last trading day's figures only
  const sb = i.sub, fresh = sb && sb.total != null && sb.asof && dayN(sb.asof.slice(0, 10)) >= -3 && dayN(sb.asof.slice(0, 10)) <= 0 && sb.asof.slice(0, 10) >= d.open;
  const qib = fresh ? (sb.rows || []).find(r => r[0] === 'QIB')?.[1] : null;
  const subTxt = fresh ? `Sub ${fx(sb.total)} (${i.noQIB ? 'no QIB quota' : `QIB ${qib != null ? fx(qib) : 'n/a'}`})` : '';
  rows.push({ subTxt, subX: fresh ? sb.total : 0, list: d.list, allot: d.allot, disputed, name: short(i.short) + (/^SME/i.test(i.board || '') ? ' (SME)' : ''), pct, v: has ? g.v : null, old, ev, urgent, id: i.id });
}
rows.sort((a, b) => (b.pct ?? -1e9) - (a.pct ?? -1e9));
const band = p => p == null ? '⚪' : p >= 20 ? '🟢' : p >= 10 ? '🟡' : p > 0 ? '🔴' : '⚪';
const fp = p => `${p > 0 ? '+' : ''}${Math.round(p)}%`;
const canApply = r => /^opens|^opened|^open,|^last day/.test(r.ev);
const line = r => `${band(r.pct)} ${r.name} ${r.pct == null ? 'GMP n/a' : fp(r.pct)}${r.v ? ` ₹${r.v}` : ''}${r.old ? '*' : ''} · ${r.ev}${r.subTxt && canApply(r) ? ` · ${r.subTxt}` : ''}`;

// Open first: IPOs you can still apply for, one line each (highest GMP first). Closed ones waiting to list share one line, by listing day.
const apply = rows.filter(canApply), waiting = rows.filter(r => !canApply(r));
const short2 = r => `${r.name.replace(' (SME)', '')} ${r.pct == null ? 'n/a' : fp(r.pct)}${r.old ? '*' : ''}`;
const groups = new Map();
for (const r of [...waiting].sort((a, b) => (a.list || '9999').localeCompare(b.list || '9999') || (b.pct ?? -1e9) - (a.pct ?? -1e9))) {
  const k = /^listed/.test(r.ev) ? 'Listed today' : r.list && dayN(r.list) >= 0 ? when(r.list).replace(/^./, c => c.toUpperCase()) : 'Date awaited';
  if (!groups.has(k)) groups.set(k, []); groups.get(k).push(/^allotment today/.test(r.ev) ? short2(r) + ' (allotment today)' : /^listed/.test(r.ev) ? `${r.name.replace(' (SME)', '')} ${r.ev}` : short2(r));
}
// Final subscription (with QIB) for IPOs that have closed but not listed yet: what decides allotment odds
const subDone = rows.filter(r => r.subTxt && !canApply(r) && !/^listed/.test(r.ev)).sort((a, b) => b.subX - a.subX);
const subLine = subDone.length ? '📊 Final sub: ' + subDone.map(r => `${r.name.replace(' (SME)', '')} ${r.subTxt.replace(/^Sub /, '')}`).join(' · ') : '';
const AT = ' (allotment today)';
const listingLine = groups.size ? '📅 Listing: ' + [...groups].map(([k, v]) => v.length > 1 && v.every(x => x.endsWith(AT)) ? `${k}${AT}: ${v.map(x => x.slice(0, -AT.length)).join(', ')}` : `${k} ${v.join(', ')}`).join(' · ') : '';
const top = (apply.length ? apply : rows).find(r => r.pct != null && r.pct > 0);
const title = apply.length ? `${apply.length} to apply${top ? ` · Top: ${top.name} ${band(top.pct)} ${fp(top.pct)}` : ''}` : rows.length ? `No IPO open · ${waiting.length} awaiting listing` : 'No active IPOs';
const foot = [rows.some(r => r.old) ? '* GMP not updated today' : '', 'GMP = consensus of trackers, unofficial', note].filter(Boolean).join(' · ');
const body = [apply.length ? apply.map(line).join('\n') : 'No IPO open for bidding right now.', listingLine, subLine, foot].filter(Boolean).join('\n');
const priority = rows.some(r => r.urgent) ? 4 : 3;               // ring loudly only when something happens today
const lab = apply[0];

const msg = {
  title, message: body, priority,
  tags: [slot === 'morning' ? 'sunrise' : 'crescent_moon'],
  click: PAGE, icon: ICON,
  actions: [{ action: 'view', label: 'Open dashboard', url: PAGE, clear: true },
    { action: 'view', label: 'Allotment chance', url: lab ? `${PAGE}#ipo-${lab.id}` : PAGE, clear: true }]
};

if (args.includes('--json')) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) { console.error('Set NTFY_TOPIC in the environment; it is never stored in the repo.'); process.exit(1); }
  process.stdout.write(JSON.stringify({ topic, ...msg }));
} else {
  console.log(`Title: ${title}\nPriority: ${priority === 4 ? 'high (something happens today)' : 'default'}\n\n${body}\n\n(${body.length} characters, ${rows.length} IPOs)`);
}
