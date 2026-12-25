#!/usr/bin/env node
/* IPO Signal Desk: end-to-end test. `node tests/e2e.js` (needs Playwright + Chromium).
   Serves the folder itself, freezes the clock 5 minutes after the live snapshot, then visits every route
   in live and demo mode on a phone (390 px) and a desktop (1280 px) viewport. Checks: no script errors,
   no broken text, no sideways scrolling on phones, the odds lab works, the stale banner shows only when it
   should, basic accessibility, and render speed. Exit code 1 on any failure. */
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data.js', 'live.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
const ASOF = ctx.window.LIVE.ASOF, asofMs = Date.parse(ASOF.replace(' ', 'T') + ':00+05:30');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.ics': 'text/calendar' };
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split('?')[0]); if (f === '/') f = '/index.html';
  const p = path.join(root, f); if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
});
const fails = [], notes = [];
const F = m => { fails.push(m); console.log('FAIL ' + m); };
(async () => {
  await new Promise(r => server.listen(0, r)); const base = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch();
  const perf = [];
  for (const [vw, vh, dev] of [[390, 844, 'phone'], [1280, 900, 'desktop']]) for (const mode of ['live', 'sample']) {
    const c = await b.newContext({ timezoneId: 'Asia/Kolkata', viewport: { width: vw, height: vh }, colorScheme: dev === 'phone' ? 'dark' : 'light' });
    const p = await c.newPage(), tag = `${mode}/${dev}`;
    p.on('pageerror', e => F(`${tag}: script error: ${e.message}`));
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text()) && !/ERR_(NAME|INTERNET|CONNECTION|TUNNEL)/.test(m.text())) F(`${tag}: console error: ${m.text()}`); });
    p.on('requestfailed', q => { if (!/fonts\.(googleapis|gstatic)/.test(q.url())) F(`${tag}: request failed ${q.url()}`); });
    await p.clock.setFixedTime(new Date(asofMs + 5 * 60e3));
    await p.goto(base); await p.evaluate(m => localStorage.setItem('isd.mode', m), mode);
    const t0 = Date.now(); await p.reload({ waitUntil: 'load' }); const loadMs = Date.now() - t0;
    if (mode === 'live' && await p.$('.stalebar')) F(`${tag}: stale banner shown 5 minutes after the snapshot`);
    const D = mode === 'live' ? 'LIVE' : 'SAMPLE';
    const ipos = await p.evaluate(k => window[k].ipos.map(i => ({ id: i.id, lab: !!(i.band.v && i.lot.v), sme: i.board.startsWith('SME') })), D);
    const routes = ['dashboard', ...ipos.map(i => 'ipo-' + i.id), 'watchlist', 'briefing', 'track-record', 'framework', 'data-health', 'blueprint', 'about'];
    let worst = 0, worstR = '';
    for (const r of routes) {
      const ms = await p.evaluate(async h => { const s = performance.now(); location.hash = h; await new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res))); return performance.now() - s; }, r);
      if (ms > worst) { worst = ms; worstR = r; }
      const h1 = await p.$eval('h1', e => e.textContent.trim()).catch(() => '');
      if (!h1) F(`${tag} #${r}: no page heading`);
      if (/not found/i.test(h1)) F(`${tag} #${r}: page says not found`);
      const bad = await p.$eval('#view', e => { const m = e.innerText.match(/\b(undefined|NaN)\b|₹null|null–|\[object Object\]/); return m ? m[0] + ' …' + e.innerText.slice(Math.max(0, m.index - 40), m.index + 30).replace(/\s+/g, ' ') : null; });
      if (bad) F(`${tag} #${r}: broken text "${bad}"`);
      if (dev === 'phone') { const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (ov > 1) F(`${tag} #${r}: page scrolls sideways by ${ov}px`); }
      const a11y = await p.evaluate(() => {
        const out = [];
        document.querySelectorAll('#view button, #view a[href]').forEach(el => { if (!(el.textContent.trim() || el.getAttribute('aria-label') || el.title)) out.push('unnamed ' + el.tagName.toLowerCase() + ' ' + el.outerHTML.slice(0, 60)); });
        document.querySelectorAll('#view input:not([type=hidden]), #view select, #view textarea').forEach(el => { if (!(el.labels?.length || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby'))) out.push('unlabelled ' + el.outerHTML.slice(0, 60)); });
        document.querySelectorAll('img').forEach(el => { if (!el.hasAttribute('alt')) out.push('img without alt'); });
        return out;
      });
      for (const a of a11y.slice(0, 3)) F(`${tag} #${r}: accessibility: ${a}`);
      const ip = ipos.find(i => 'ipo-' + i.id === r);
      if (r === 'dashboard' && mode === 'live') { // Mainboard / SME checkboxes filter the cards
        const sme0 = await p.$$eval('.board .bd-sme', e => e.length), main0 = await p.$$eval('.board .bd-main', e => e.length);
        if (!sme0 || !main0) F(`${tag}: expected both Mainboard and SME cards (got ${main0}/${sme0})`);
        await p.click('[data-board="sme"]'); await p.waitForTimeout(100);
        if (await p.$$eval('.board .bd-sme', e => e.length)) F(`${tag}: SME cards still shown after unticking SME`);
        await p.click('[data-board="main"]'); await p.waitForTimeout(100);
        if (!/Tick Mainboard or SME/.test(await p.$eval('.board', e => e.textContent))) F(`${tag}: no hint when both boxes are unticked`);
        await p.click('[data-board="sme"]'); await p.click('[data-board="main"]'); await p.waitForTimeout(100);
        if ((await p.$$eval('.board .ipc', e => e.length)) !== sme0 + main0) F(`${tag}: cards not restored after re-ticking`);
        const cnt = async () => p.$$eval('.bchk .cnt', e => e.map(x => +x.textContent));
        const [ma, sa] = await cnt(); await p.click('[data-flt="up"]'); await p.waitForTimeout(100);
        const [mu, su] = await cnt(), upCards = await p.$$eval('.board .ipc', e => e.length);
        if (mu + su !== upCards) F(`${tag}: Upcoming counts ${mu}+${su} do not match ${upCards} cards`);
        if (mu === ma && su === sa) F(`${tag}: board counts did not change with the Upcoming tab`);
        await p.click('[data-flt="all"]'); await p.waitForTimeout(100);
      }
      if (ip) { // calendar export must be a valid iCalendar file; allotment card must link only to official https sites
        const ics = await p.$eval('.cal-row a[download]', a => decodeURIComponent(a.href.split(',')[1])).catch(() => null);
        if (ics && !(/^BEGIN:VCALENDAR\r\n/.test(ics) && /END:VCALENDAR$/.test(ics) && (ics.match(/BEGIN:VEVENT/g) || []).length === (ics.match(/END:VEVENT/g) || []).length)) F(`${tag} #${r}: calendar file is malformed`);
        const bad = await p.$$eval('.allotst a', a => a.map(x => x.href).filter(h => !/^https:\/\/(www\.)?(bseindia\.com|nseindia\.com|in\.mpms\.mufg\.com|ipostatus\.kfintech\.com|ipo\.bigshareonline\.com)\//.test(h)));
        if (bad.length) F(`${tag} #${r}: allotment card links to an unexpected site: ${bad[0]}`);
      }
      if (ip && ip.lab) {
        if (!await p.$('#odds-lab')) { F(`${tag} #${r}: odds lab missing`); continue; }
        const g = await p.$eval('.ol-gauge b', e => e.textContent); if (!/^\d+(\.\d+)?%$/.test(g)) F(`${tag} #${r}: odds gauge shows "${g}"`);
        if (!ip.sme) {
          const cards = await p.$$eval('[data-oll]', a => a.map(x => +x.dataset.oll));
          for (const L of cards) { await p.click(`[data-oll="${L}"]`); const n = await p.$eval('#ols-v', e => +e.textContent); if (n !== L) F(`${tag} #${r}: compare card ${L} set lots to ${n}`); }
          await p.click('[data-olp="1"]'); const k = await p.$eval('#olp-v', e => +e.textContent); if (k !== 2) F(`${tag} #${r}: family stepper shows ${k}`);
          await p.click('[data-olc="r"]'); if ((await p.$eval('[data-olc="r"]', e => e.getAttribute('aria-pressed'))) !== 'true') F(`${tag} #${r}: retail tab not selected`);
          if (r === 'ipo-carlsberg') { // retail is oversubscribed: many lots on one PAN must trigger the ticket warning
            await p.click('#ol-sc [data-oll="13"]'); if (!(await p.$('.tix'))) F(`${tag} #${r}: 13-lot ticket warning missing`);
            await p.click('[data-oltry]'); if (!(await p.$('.fam-bars'))) F(`${tag} #${r}: family distribution missing`);
            if (await p.$('.tix')) F(`${tag} #${r}: ticket warning still shown at 1 lot`); }
        }
      }
    }
    perf.push(`${tag}: load ${loadMs} ms, slowest view #${worstR} ${worst.toFixed(0)} ms`);
    if (worst > 400) F(`${tag}: view #${worstR} took ${worst.toFixed(0)} ms to render (budget 400 ms)`);
    if (mode === 'live') { // "refresh delayed" notice: next slot (8 AM / 8 PM IST) passed by 2 hours without a new snapshot
      const ist = asofMs + 330 * 6e4, day = Math.floor(ist / 864e5) * 864e5, m = (ist - day) / 6e4;
      const next = (m < 480 ? day + 480 * 6e4 : m < 1200 ? day + 1200 * 6e4 : day + 864e5 + 480 * 6e4) - 330 * 6e4;
      await p.clock.setFixedTime(new Date(next + 2 * 36e5)); await p.reload();
      if (!await p.$('.stalebar.late')) F(`${tag}: "refresh delayed" notice missing 2 hours after a missed refresh`);
      await p.clock.setFixedTime(new Date(next + 30 * 6e4)); await p.reload();
      if (await p.$('.stalebar')) F(`${tag}: delay notice shown only 30 minutes after the scheduled refresh`);
    }
    if (mode === 'live') { // status follows the clock: an upcoming IPO shows as Open on its open date, Closed after 5 PM on its close date
      const L = await p.evaluate(() => window.LIVE), up = L.ipos.find(i => i.dates.open > L.ASOF.slice(0, 10) && i.dates.close);
      if (up) {
        const at = (d, hm) => new Date(`${d}T${hm}:00+05:30`), label = async () => p.$eval(`tr[data-go="${up.id}"]`, e => e.textContent);
        await p.clock.setFixedTime(at(up.dates.open, '11:00')); await p.goto(base + '#dashboard'); await p.waitForTimeout(150);
        if (!/Closes/.test(await label())) F(`${tag}: ${up.short} not shown as Open on its open date`);
        await p.clock.setFixedTime(at(up.dates.close, '17:30')); await p.reload(); await p.waitForTimeout(150);
        if (/Closes/.test(await label())) F(`${tag}: ${up.short} still shown as Open after 5 PM on its close date`);
      }
    }
    if (mode === 'live') { // stale banner must appear when the refresh has not run for over a day
      await p.clock.setFixedTime(new Date(asofMs + 30 * 36e5)); await p.reload();
      if (!await p.$('.stalebar')) F(`${tag}: stale banner missing 30 hours after the snapshot`);
    }
    await c.close();
  }
  // payload size
  const bytes = ['index.html', 'app.js', 'live.js', 'data.js'].map(f => [f, fs.statSync(path.join(root, f)).size]);
  const total = bytes.reduce((a, x) => a + x[1], 0);
  notes.push(`payload ${bytes.map(([f, s]) => `${f} ${(s / 1024).toFixed(0)} KB`).join(', ')} = ${(total / 1024).toFixed(0)} KB uncompressed`);
  if (total > 600 * 1024) F(`payload ${(total / 1024).toFixed(0)} KB is over the 600 KB budget`);
  await b.close(); server.close();
  console.log(`IPO Signal Desk e2e · snapshot ${ASOF}`);
  for (const x of [...perf, ...notes]) console.log('  ' + x);
  console.log(fails.length ? `${fails.length} failure(s)` : 'All checks passed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
