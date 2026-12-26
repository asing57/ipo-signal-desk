# Refresh runbook

How a refresh of the live data is done, step by step. The 8 AM and 8 PM scheduled runs follow it. A **watchdog** at 8:40 AM / 8:40 PM IST checks that the main run landed; if not, it alerts the owner and, when it has push access, runs the refresh itself as a backup. Data rules (what counts as verified, how GMP is cross-checked) are in [LIVE_DATA.md](LIVE_DATA.md); this file is the mechanics.

## 0. Did the main run already land? (backup run only)

```bash
git pull -q && GRACE_MIN=30 node tools/freshness.js
```

`OK` means the snapshot covers the last scheduled slot: stop, change nothing, send nothing. `MISSED` means do the full refresh below and say "backup run" in the commit message and popup.

## 1. Research (web search only)

Never fetch chittorgarh.com or ipopremium.in (robots.txt / bot check); use their figures only as quoted by other outlets. Never bypass access controls. Run the searches listed in LIVE_DATA.md §1, including the weekly calendar, plus one search per IPO in `live.js` that is open, closing, in allotment or listing within 2 days. Note for every figure: outlet, the tracker it quotes, and the time.

## 2. Edit `live.js`

`live.js` is one function that returns the dataset. Helpers at the top:

| Helper | Use |
|---|---|
| `F(v, s, t, st, {note})` | An issue fact. `s` = source key, `t` = `'YYYY-MM-DD HH:MM'` IST, `st` = verified / estimated / conflict |
| `NA(why, need)` | Not available yet |
| `G(v, s, t, band, note, more)` | Current GMP (unofficial). `band` = upper price band |
| `A(v, s, t)` | An alternate GMP report for `gmp.alt` |
| `STALE(v, s, t, band, why)` | GMP with no report in 24 h |
| `base({...})` | A new IPO with every field defaulted |
| `IP(id)` | Look up an IPO to override fields |

Steps:

1. Update the header comment (`snapshot DD Mon YYYY HH:MM IST (morning|evening refresh)`) and `const ASOF = 'YYYY-MM-DD HH:MM';` (IST, the time of the refresh).
2. New sources go in the `sources` object, just before the `bt: { name: 'Business Today'` line: `key: { name, kind, url }`. Keys must be unique.
3. New IPOs: `ipos.push(base({ id, name, short, board: 'Mainboard' | 'SME (NSE Emerge)' | 'SME (BSE SME)', exch, sector, dates: { open, close, allot, list }, band: F([lo, hi], ...), lot: F(n, ...), size: F(cr, ...) }))`, after the existing `ipos.push` blocks.
4. Today's figures go as override statements in a dated block (`// 23 Dec morning`) just before `  const changes = [`:
   - `IP('x').gmp = { now: G(...), alt: [A(...), ...], hist: [...old, ['23 Dec', v]] };`
   - `IP('x').sub = { asof, s, label: 'Day N close (Tue)', st, rows: [['QIB', x], ['NII', x], ['Retail', x]], total, note };` At 8 AM the figures are the previous day's close: say so in `label`.
   - Listing: `IP('x').listing = { price: F(open, s, t, 'verified', { note }), last: NA('...', '...') };` and add `['Name', 'Mainboard', issue, lastGMP, nseOpen]` to `track` once two outlets give the same opening price.
5. Rewrite `const changes = [ ... ]`: 3–6 rows `[id, kind, text, source names, time]`, the most important first.
5a. Update the `discovery` record in `live.js`: `at` = this refresh's time, `seen` = every IPO name found in this refresh's calendar and GMP-table searches (rule R3 in docs/OWNER_RULES.md). Run `node tests/rules.js` as well as the validator.
6. Update the `failures` rows `l4` (GMP cross-check gaps) and `l5` (discovery gaps) with today's facts. Keep `l1`–`l3`.
7. Do not remove the "Rule enforcement" block near the end: it marks any GMP older than 24 h as stale.

## 3. Check

```bash
node tools/validate.js      # must print 0 error(s)
node tests/e2e.js           # must print "All checks passed"
grep -c "ntfy.sh/" live.js app.js index.html README.md docs/*.md   # the private topic never goes in the repo
```

Fix every error before going on. Warnings are fine if they are real gaps (for example, no subscription figure found); they should match the `failures` rows.

## 4. Publish

1. Commit with a one-line summary of what changed, then push to `main`. This updates the GitHub copy and GitHub Pages, and starts the GitHub checks.
2. Shared page (claude.ai artifact `a1610604-de2b-4b9f-9b0e-e371e6edda0e`, public): republish `live.js` (and `app.js` / `index.html` if they changed) with `publish_files`, after `get_artifact` for the live version, passing `shared_live: "public"` and `artifact_title: "IPO Signal Desk"`. A backup session that has no `publish_files` tool asks the main session to do it with `send_message` and says so in its popup.

## 5. Phone popup

Built from `live.js` by `tools/popup.js`: IPOs open or opening first, one line each, highest GMP first; closed IPOs waiting to list share one "📅 Listing" line by day. Each open line has with its colour band (🟢 20%+, 🟡 10–20%, 🔴 under 10%, ⚪ zero), GMP % and ₹, and the next event (opens, last day, allotment, lists, listed today). `*` marks a GMP not updated today. Priority is high only when something happens today (last day, allotment, listing); otherwise default. Two buttons: Open dashboard, Allotment chance.

```bash
node tools/popup.js morning                       # preview, sends nothing
NTFY_TOPIC="$(cat <file holding the topic>)" node tools/popup.js morning --json | curl -sS -m 30 -d @- https://ntfy.sh/
```

Add `--note "market holiday"` (or similar) for a footer note. The topic comes only from the scheduled task's prompt or a local file outside the repo, never from the repo. Check the reply contains `"event":"message"`; retry up to 3 times. If ntfy answers 429 (daily limit), wait 15 minutes and retry once, then fall back to a Claude app push notification with the title and first three lines, and say so in the chat.

If the refresh cannot be completed (search down, tests failing that cannot be fixed, push refused), send a popup titled `IPO Signal Desk · ⚠ refresh failed` saying what failed, so the owner knows the page is old.
