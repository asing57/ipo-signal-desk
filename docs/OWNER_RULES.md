# Owner's rules (agreed 25 Dec 2026)

These are enforced in code. `node tools/validate.js` refuses to pass (so nothing is published or pushed) when one is broken, and `node tests/rules.js` proves each check works. GitHub runs both on every push.

| # | Rule | Enforced by |
|---|---|---|
| R1 | Every active IPO always shows a GMP figure, checked on at least 3 trackers searched by name (IPOMaster, Alphave, The IPO List, IPOWiz, IPOGuru, IPO India Hub, MainboardGMP, IPOMarket…). If fewer than 3 quote it, list the trackers searched in `gmp.now.tried`. | validate.js (R1) |
| R2 | When trackers disagree, the figure shown is the consensus: the latest figure two or more trackers updated in the last 24 h agree on, otherwise the median. Mark it `conflict`; the page shows "Consensus of N trackers · range ₹X–Y" and never "sources differ". | validate.js (R2), app.js |
| R3 | Add every newly announced IPO (mainboard and SME) in the same refresh it is first seen, even if it opens days later. Each refresh records the names it saw in `discovery.seen`; any name missing from the dataset fails. | validate.js (R3) |
| R4 | IPOs move Upcoming → Open → Closed by the Indian clock (open date; 5 PM on close date), without waiting for a refresh. | app.js, tools/popup.js, e2e test |
| R5 | SME minimum investment is shown as the retail minimum of 2 lots. | app.js |
| R6 | Mainboard / SME checkboxes filter the list; their counts follow the selected tab and search. | app.js, e2e test |
| R7 | Phone popup: IPOs you can still apply for first (one line each, highest GMP first), then all closed IPOs waiting to list in one "📅 Listing" line grouped by day (agreed 26 Dec 2026, so nothing open is cut off on Android); each open IPO also shows subscription so far, total and QIB ("Sub 1.6× (QIB 0.66×)", "QIB n/a" when not reported; added 29 Dec 2026); IPOs that have closed but not listed get one "📊 Final sub" line with total and QIB (added 30 Dec 2026); (SME) tag, consensus GMP, `*` when no tracker updated it today, Open dashboard / Allotment chance buttons. Built only by `tools/popup.js` from the published data. | tools/popup.js |
| R8 | If a sent popup turns out to be wrong, send one corrected popup. | refresh instructions |
