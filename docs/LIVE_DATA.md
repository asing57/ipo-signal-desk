# Live data: how it is refreshed

`live.js` holds the live snapshot. `data.js` holds the fictional demo dataset (switch modes from the bar under the header).

## Current method (prototype)

1. Three times a day (8:00 AM and 12:10 PM IST daily, each with a phone popup, plus about 6:15 PM IST on weekdays), a scheduled Claude task collects the current open, upcoming and recently closed IPOs from public pages: the IPO Premium open-IPO table, media reports, and exchange notices where reachable.
2. Every value records its source, time and status:
   - **verified**: two independent sources agree (exchange confirmation still pending a licensed feed)
   - **estimated**: single third-party source
   - **unofficial**: GMP / unlisted price, always
   - **stale**: older than its freshness limit (subscription: same bidding day)
   - **conflict**: sources disagree; both shown
   - **unavailable**: not yet captured; the UI names the connection needed
3. GMP = IPO Premium unlisted price − upper price band.
4. The task updates `live.js`, republishes the app and pushes to GitHub.

## Known gaps

- Chittorgarh and IPO Premium are not reachable from the cloud environment's network, and their terms for automated access are not yet reviewed, so values are entered from their public tables rather than scraped.
- Live category-wise subscription needs the NSE/BSE bid feed (licensed) or a permitted aggregator. Until then subscription comes from media reports and is usually marked stale.
- Fundamentals and research notes for live IPOs need RHP parsing with page citations (pilot phase).

## Path to production

Replace the scheduled task with source connectors (see `PRODUCT_BLUEPRINT.md` §4): licensed exchange/vendor feed for issue and subscription data, a permitted GMP partner, and RHP ingestion from SEBI filings.

## Phone popup

The daily task sends a short popup through [ntfy](https://ntfy.sh) (free, open source, no account). The topic name is private and is kept only in the scheduled task, never in this public repository. To receive it, install the ntfy app and subscribe to the topic shared privately by the owner.
