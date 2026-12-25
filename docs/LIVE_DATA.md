# Live data: how it is refreshed

`live.js` holds the live snapshot. `data.js` holds the fictional demo dataset (switch modes from the bar under the header).

## Current method (prototype)

1. Twice a day (8:00 AM and 8:00 PM IST, each followed by a phone popup), a scheduled Claude task collects the current open, upcoming and recently closed IPOs by web search of public news articles and exchange notices. Fully automated: no manual input. Chittorgarh and IPO Premium are never fetched directly (robots.txt / bot check); their figures are used only as quoted in published articles.
2. Every value records its source, time and status:
   - **verified**: two independent sources agree (exchange confirmation still pending a licensed feed)
   - **estimated**: single third-party source
   - **unofficial**: GMP / unlisted price, always
   - **stale**: older than its freshness limit (subscription: same bidding day)
   - **conflict**: sources disagree; both shown
   - **unavailable**: not yet captured; the UI names the connection needed
3. GMP = reported grey-market price − upper price band (or the GMP in ₹ as the article states it).

## Cross-verification (the reliability rules)

Every refresh runs these checks before anything is published:

1. **Find every IPO.** Search at least: "IPO open today", "upcoming IPO this week", "SME IPO this week", "IPO GMP today", "IPO listing today", "IPO allotment status today", plus one search per known IPO by name. Also search for the week's full IPO calendar (e.g. "upcoming IPOs this week <date> mainboard SME list") and compare every name in tracker GMP tables against the dataset; any open mainboard issue not in the dataset is added that refresh. (Added 20 Dec 2026 after three open issues were missed for three days.) An IPO is listed only if two independent outlets mention it, or one exchange notice (NSE/BSE/SEBI). **Add it the same refresh it is first found, mainboard and SME alike**, even if it opens days later: never hold it back for a later run (rule added 25 Dec 2026 after four announced issues were held back). If only one outlet has a fact so far, add the IPO with that fact marked *estimated*.
2. **Issue facts (price band, lot, dates, size).** Need two independent outlets agreeing to be *verified*. One outlet only → *estimated*. Disagreement → *conflict*, show both.
3. **GMP.** Collect GMP for each IPO from **at least 3 different articles/outlets** published in the last 24 hours (e.g. Upstox, Kotak Neo, Business Today, Goodreturns, Moneycontrol, Economic Times, Livemint, Business Standard, NDTV Profit, Financial Express, Zee Business, Inc42). Note which tracker each article quotes (IPO Premium, Chittorgarh, InvestorGain, IPO Watch…); two articles quoting the same tracker on the same day count as **one** source.
   - Search each IPO's GMP by name on at least 3–4 trackers (e.g. IPOMaster, Alphave, The IPO List, IPOWiz, IPOGuru, MainboardGMP, IPOMarket); a single list page is not enough.
   - When the reports agree (within ₹2 or 15%), main value = the most recent. **When they disagree, main value = the middle (median) report and `gmp.now.st = 'conflict'`**, so one tracker's high or low figure never sets the colour band on its own (rule added 25 Dec 2026). Prefer the latest reports: if two or more trackers updated in the last 24 h agree, use their figure over older ones. A GMP is always shown with its colour band: the page labels it "Consensus of N trackers · range ₹X–Y" (never "sources differ"), and the popup shows the consensus figure. All others go into `gmp.alt` with outlet, quoted tracker (`via`) and time.
   - SEBI's advisory of 16 Dec 2026 told regulated intermediaries not to publish GMP; some trackers have paused. Fewer fresh reports is expected: mark stale rather than reuse an old figure.
   - The app labels it: **✓ N sources agree** (spread within ₹2 or 15%), **⚠ sources differ by ₹X**, or **• single source**.
   - Reports older than 24 h are *stale*; never carry a GMP forward without a fresh report.
   - Reject a report when the article date, IPO name or price band does not match, or when the implied premium is an outlier (more than 2× the median of the others) – log it in `failures`.
4. **Subscription.** Use the latest figure with its "as of" time (Day N, time). Prefer articles citing NSE/BSE bid data; cross-check total with a second outlet when available.
5. **Listing results.** Listing price needs two outlets (or the exchange) before it enters the GMP track record.
6. **Status follows the clock.** The page moves an IPO from Upcoming to Open on its open date and to Closed at 5 PM on its close date by itself (Indian time), and the popup works out each event from the time it is sent, so dates must be right; status is never typed by hand.
7. **Sanity checks before publishing.** Dates in order (open ≤ close < allotment < listing); lot × upper band = minimum investment; no IPO shown as open after its close date; no value without a source and time. Any failure → mark the value *conflict/stale* and list it on the Data health page, never guess.
8. **Daily GMP accuracy record.** On each listing, compare the last GMP with the actual listing price and add it to the track record, so users see how reliable GMP has been.
9. **Automated checks.** `node tools/validate.js` enforces these rules in code (dates, sources, GMP age, subscription consistency, listings, no private topic in the repo) and `node tests/e2e.js` renders every page on phone and desktop. Both must pass before publishing; GitHub runs them again on every push.

The task then updates `live.js`, republishes the app and pushes to GitHub. Step-by-step mechanics: [REFRESH_RUNBOOK.md](REFRESH_RUNBOOK.md).

## Failover

- **Watchdog + backup run:** at 8:40 AM and 8:40 PM IST a separate scheduled session (independent of the main one) checks whether the main refresh landed (`GRACE_MIN=30 node tools/freshness.js`). If not, it sends a "⚠ refresh missed" popup; once the repository is added as a source of that routine (push access), it runs the full refresh itself instead.
- **Watchdog:** a GitHub check at 9:15 AM and 9:15 PM IST fails (red) if the snapshot missed its slot, independent of Claude.
- **On the page:** a "Refresh delayed" notice appears 75 minutes after a missed slot, and a red "Out of date" bar after 20 hours.
- **If a refresh cannot finish**, the run sends a "⚠ refresh failed" popup instead of staying silent.

## Known gaps

- Chittorgarh (robots.txt blocks AI agents) and IPO Premium (Cloudflare bot check) are never fetched directly; their numbers appear only as quoted by news outlets, so GMP can lag those sites by a few hours.
- Live category-wise subscription needs the NSE/BSE bid feed (licensed) or a permitted aggregator. Until then subscription comes from media reports and is usually marked stale.
- Fundamentals and research notes for live IPOs need RHP parsing with page citations (pilot phase).

## Path to production

Replace the scheduled task with source connectors (see `PRODUCT_BLUEPRINT.md` §4): licensed exchange/vendor feed for issue and subscription data, a permitted GMP partner, and RHP ingestion from SEBI filings.

## Phone popup

The daily task sends a short popup through [ntfy](https://ntfy.sh) (free, open source, no account). The topic name is private and is kept only in the scheduled task, never in this public repository. To receive it, install the ntfy app and subscribe to the topic shared privately by the owner.
