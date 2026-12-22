#!/usr/bin/env node
/* Fails (exit 1) when the live snapshot missed its last scheduled refresh (8:00 / 20:00 IST) by more than GRACE_MIN minutes (default 75).
   Used by the scheduled GitHub check as an independent watchdog: a red run means the automation needs attention. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data.js', 'live.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx);
const asof = Date.parse(ctx.window.LIVE.ASOF.replace(' ', 'T') + ':00+05:30');
const now = process.env.NOW ? Date.parse(process.env.NOW) : Date.now();
const ist = now + 330 * 6e4, day = Math.floor(ist / 864e5) * 864e5, m = (ist - day) / 6e4;
const slot = (m >= 1200 ? day + 1200 * 6e4 : m >= 480 ? day + 480 * 6e4 : day - 864e5 + 1200 * 6e4) - 330 * 6e4;
const grace = +(process.env.GRACE_MIN || 75);
const late = now - slot > grace * 6e4 && asof < slot - 30 * 6e4;
const fmt = t => new Date(t + 330 * 6e4).toISOString().slice(0, 16).replace('T', ' ') + ' IST';
console.log(`Snapshot ${fmt(asof)} · last scheduled refresh ${fmt(slot)} · now ${fmt(now)} → ${late ? 'MISSED' : 'OK'}`);
process.exit(late ? 1 : 0);
