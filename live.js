/* IPO Signal Desk — LIVE dataset, snapshot 2 Jan 2027 20:05 IST (evening refresh).
   Compiled by automated web search of public news and GMP tracker reports. GMP cross-checked across
   independent trackers (IPO Premium, IPOGuru, InvestorGain, IPOWatch, IPOKey); issue facts need two outlets. Exchange (NSE/BSE) confirmation is pending a
   licensed feed, so nothing here is marked "verified" unless two independent sources agree.
   Refresh: re-run the daily update (see docs/LIVE_DATA.md). */
window.LIVE = (() => {
  const F = (v, s, t, st = 'verified', x = {}) => ({ v, s, t, st, ...x });
  const NA = (why, need) => ({ v: null, s: null, t: null, st: 'unavailable', why, need });
  const ASOF = '2027-01-02 20:05';
  const T = '2026-12-12 13:45'; // IPO Premium table timestamp (as viewed)
  const X2 = 'Cross-checked: IPO Premium and independent media reports agree. Exchange confirmation pending.';
  const X1 = 'Single third-party source. Not yet cross-checked.';
  const RHP = 'Financials not yet extracted from the RHP. Needs RHP parsing with page citations (pilot phase).';
  const NEEDSUB = 'Live category-wise bids need the NSE/BSE bid feed (licensed) or a permitted aggregator.';

  const sources = {
    ...window.SAMPLE.sources,
    ipp: { name: 'IPO Premium', kind: 'Third-party aggregator (unofficial GMP)', url: 'https://www.ipopremium.in/' },
    upstox: { name: 'Upstox News', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/' },
    kotak: { name: 'Kotak Neo News', kind: 'Media report', url: 'https://www.kotakneo.com/news/ipos/' },
    trans: { name: 'Transique Advisors fact sheet', kind: 'Third-party research', url: 'https://www.transiqueadvisors.com/ipo-benchmarking/oravel-stays-ipo/' },
    gr: { name: 'Goodreturns', kind: 'Media report', url: 'https://www.goodreturns.in/news/upcoming-ipos-next-week-4-mainboard-issues-to-open-from-december-16-check-price-bands-dates-and-d-1553273.html' },
    inc42: { name: 'Inc42 (BSE bid data)', kind: 'Media report', url: 'https://inc42.com/buzz/fibe-ipo-issue-subscribed-13-on-day-1-so-far/' },
    cn: { name: 'Chanakya Nipothi review', kind: 'Third-party research', url: 'https://chanakyanipothi.com/sme-ipo-watch/govindah-nutrition-ipo-review/' },
    ipoguru: { name: 'IPOGuru (live GMP page)', kind: 'GMP tracker, via web search', url: 'https://www.ipoguru.in/live-ipo-gmp' },
    investorgain: { name: 'InvestorGain', kind: 'GMP tracker, via web search', url: 'https://www.investorgain.com/' },
    ipowatch: { name: 'IPOWatch', kind: 'GMP tracker, via web search', url: 'https://ipowatch.in/ipo-grey-market-premium/' },
    ipokey: { name: 'IPOKey', kind: 'GMP tracker, via web search', url: 'https://ipokey.com/oravel-stays-oyo-ipo-gmp-today/' },
    gmpw: { name: 'GMP IPO Watch', kind: 'IPO tracker, via web search', url: 'https://www.gmpipowatch.in/ipo/svatantra-microfin' },
    dhan: { name: 'Dhan blog', kind: 'Media report', url: 'https://dhan.co/blog/ipo/lalbaba-engineering-ipo-day-1/' },
    choice: { name: 'Choice India (NSE data)', kind: 'Media report', url: 'https://choiceindia.com/news/lalbaba-engineering-ipo-subscription-status-on-day-1' },
    ipomarket: { name: 'IPOMarket (GMP table)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/gmp' },
    upx2: { name: 'Upstox News (week ahead)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/upcoming-ip-os-dec-14-week-svatantra-microfin-appl-containers-sillverton-6-other-issues-to-open-16-listings-scheduled/article-204905/' },
    ys: { name: 'YourStory (PTI)', kind: 'Media report', url: 'https://yourstory.com/2026/12/seven-ipos-to-hit-primary-market-next-week-to-raise-rs-6000-cr' },
    kotakoyo: { name: 'Kotak Neo News (OYO Day 1)', kind: 'Media report', url: 'https://www.kotakneo.com/news/ipos/oyo-ipo-subscription-status/' },
    kotakatom: { name: 'Kotak Neo News (Atomberg Day 1)', kind: 'Media report', url: 'https://www.kotakneo.com/news/ipos/atomberg-technologies-ipo-subscription-status/' },
    ipowiz: { name: 'IPOWiz', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/atomberg-technologies-ipo' },
    ipomaster: { name: 'IPOMaster', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/oyo-ipo/gmp' },
    alphave: { name: 'Alphave IPO GMP list', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    multibagg: { name: 'Multibagg', kind: 'IPO tracker, via web search', url: 'https://www.multibagg.ai/ipo/anjali-labtech-ltd-MBIPO936' },
    ipo360: { name: 'IPO360', kind: 'GMP and subscription tracker, via web search', url: 'https://www.ipo360.in/company/social-worth-technologies-limited-ipo' },
    univest: { name: 'Univest', kind: 'Media report', url: 'https://univest.in/blogs/lalbaba-engineering-initial-public-offering-allotment' },
    kotaklal: { name: 'Kotak Neo (Lalbaba allotment page)', kind: 'Media report', url: 'https://kotakneo.com/news/ipos/lalbaba-engineering-ipo-allotment-status-check-online' },
    mbatom: { name: 'Multibagg Market Pulse', kind: 'Media report', url: 'https://www.multibagg.ai/market-pulse/articles/atomberg-ipo-gmp-losses' },
    kotakfibe: { name: 'Kotak Neo News (Fibe Day 3)', kind: 'Media report', url: 'https://www.kotakneo.com/news/ipos/social-worth-technologies-fibe-ipo-subscription-status/' },
    iux: { name: 'IUX24 (exchange data)', kind: 'Media report', url: 'https://www.iux24.com/news/tpg-backed-digital-lender-fibe-fully-subscribes-its-153-million-dollar-indian-ipo-20261214/' },
    ipolytics: { name: 'Ipolytics', kind: 'GMP tracker, via web search', url: 'https://ipolytics.in/ipo/lalbaba-engineering-limited-ipo/' },
    flick: { name: 'FlickOnClick', kind: 'GMP tracker, via web search', url: 'https://www.flickonclick.com/atomberg-ipo-gmp-today/' },
    indiatv: { name: 'India TV News', kind: 'Media report', url: 'https://www.indiatvnews.com/business/markets/atomberg-ipo-gmp-today-subscription-status-price-band-listing-date-and-details-investors-must-know-2026-12-14-1061794' },
    grlal: { name: 'Goodreturns (Lalbaba last day)', kind: 'Media report', url: 'https://www.goodreturns.in/news/lalbaba-engineering-ipo-last-day-gmp-signals-19-listing-gains-should-you-subscribe-or-avoid-1553561.html' },
    inc42atom: { name: 'Inc42 (Atomberg Day 2)', kind: 'Media report', url: 'https://inc42.com/buzz/atomberg-ipo-issue-oversubscribed-9x-on-day-2-so-far/' },
    hdfcatom: { name: 'HDFC Sky (Atomberg Day 2)', kind: 'Media report', url: 'https://hdfcsky.com/news/atomberg-technologies-ipo-subscription-status-day-2' },
    ipowizoyo: { name: 'IPOWiz (OYO)', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/oyo-ipo' },
    hdfcatom3: { name: 'HDFC Sky (Atomberg final day)', kind: 'Media report', url: 'https://hdfcsky.com/news/atomberg-technologies-ipo-subscription-status-day-3' },
    ipoguruatom: { name: 'IPOGuru (Atomberg final day)', kind: 'Media report', url: 'https://www.ipoguru.in/news/atomberg-technologies-ipo-final-day-subscription' },
    entrackr: { name: 'Entrackr', kind: 'Media report', url: 'https://entrackr.com/news/atomberg-ipo-subscribed-over-132-times-on-final-day-12911983' },
    hdfcoyo3: { name: 'HDFC Sky (OYO final day)', kind: 'Media report', url: 'https://hdfcsky.com/news/oravel-stays-ipo-subscription-status-day-3' },
    kotakoyo3: { name: 'Kotak Neo News (OYO Day 3)', kind: 'Media report', url: 'https://www.kotakneo.com/news/ipos/oyo-ipo-subscription-status/' },
    ipotrack: { name: 'IPOTrack (live GMP)', kind: 'GMP tracker, via web search', url: 'https://ipotrack.in/' },
    gmpagg: { name: 'GMP tracker pages (IPOTrack, GMPToday, IPO360, IPORise), summarised by web search', kind: 'Several GMP trackers; individual page not attributable', url: 'https://www.ipo360.in/gmp' },
    wealthdox: { name: 'WealthDox', kind: 'GMP tracker, via web search', url: 'https://wealthdox.com/ipo/sillverton-industries-ipo' },
    ipometrics: { name: 'IPOmetrics', kind: 'GMP tracker, via web search', url: 'https://ipometrics.in/ipo/svatantra-microfin/gmp' },
    upxlal: { name: 'Upstox (Lalbaba allotment live blog)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/lalbaba-engineering-ipo-allotment-live-updates-steps-to-check-status-online-on-nse-bse-mufg-intime-india/liveblog-205045/' },
    iglal: { name: 'InvestorGain news (Lalbaba GMP)', kind: 'GMP tracker news, via web search', url: 'https://www.investorgain.com/news-detail/ipo/ipo-gmp/lalbaba-engineering-ipo/181/' },
    hdfcsvat: { name: 'HDFC Sky (Svatantra Day 1)', kind: 'Media report', url: 'https://hdfcsky.com/news/svatantra-microfin-ipo-subscription-status-day-1' },
    upxsvat: { name: 'Upstox (Svatantra Day 1, NSE data)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/svatantra-microfin-ipo-subscribed-4-so-far-on-day-1-check-key-dates/article-205132/' },
    ipogurulal: { name: 'IPOGuru (Lalbaba listing preview)', kind: 'GMP tracker news, via web search', url: 'https://www.ipoguru.in/news/lalbaba-engineering-ipo-listing-date-gmp' },
    gmpwala: { name: 'GMPWala', kind: 'GMP tracker, via web search', url: 'https://gmpwala.in/ipo/atomberg-technologies' },
    ipogurufibe: { name: 'IPOGuru (Fibe listing preview)', kind: 'GMP tracker news, via web search', url: 'https://www.ipoguru.in/news/social-worth-technologies-ipo-listing-date-gmp' },
    alphaveatom: { name: 'Alphave (Atomberg GMP)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/atomberg-technologies/gmp' },
    gmptoday: { name: 'GMPToday (median of 7 trackers)', kind: 'GMP aggregator, via web search', url: 'https://gmptoday.in/ipo/atomberg-technologies-ltd/' },
    igsil: { name: 'InvestorGain (Sillverton GMP)', kind: 'GMP tracker, via web search', url: 'https://www.investorgain.com/gmp/sillverton-industries-ipo/1814/' },
    univestsil: { name: 'Univest (Sillverton subscription)', kind: 'Media report', url: 'https://univest.in/blogs/sillverton-industries-initial-public-offering-day-2-subscription-17-december-2026' },
    igsub: { name: 'InvestorGain live subscription report', kind: 'Subscription tracker, via web search', url: 'https://www.investorgain.com/report/ipo-subscription-live/333/all/' },
    ipomktsvat: { name: 'IPOMarket (Svatantra)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/ipo/svatantra-microfin-ipo' },
    ipomastersvat: { name: 'IPOMaster (Svatantra)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/svatantra-microfin-ipo/gmp' },
    gmptable: { name: 'Live GMP table (tracker page summarised by web search)', kind: 'GMP tracker; page not individually attributable', url: 'https://ipowatch.in/ipo-grey-market-premium-latest-ipo-gmp/' },
    ipoguruanj: { name: 'IPOGuru (Anjali price band)', kind: 'Media report', url: 'https://www.ipoguru.in/news/anjali-labtech-ipo-price-band-512-539' },
    growwanj: { name: 'Groww blog (Anjali)', kind: 'Media report', url: 'https://groww.in/blog/anjali-labtech-ipo-to-open-on-december-18-2026-check-price-band-issue-size-and-key-details' },
    iggov: { name: 'InvestorGain (Govindah)', kind: 'GMP and subscription tracker, via web search', url: 'https://www.investorgain.com/ipo/govindah-nutrition-ipo/2002/' },
    hdfclal: { name: 'HDFC Sky (Lalbaba NSE debut)', kind: 'Media report', url: 'https://hdfcsky.com/news/lalbaba-engineering-shares-rise-25-60-percent-on-nse-debut' },
    upxlallist: { name: 'Upstox (Lalbaba listing)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/lalbaba-engineering-shares-list-at-26-premium-on-nse-here-s-how-much-investors-made-per-lot/article-205184/' },
    bslal: { name: 'Business Standard (Lalbaba listing)', kind: 'Media report', url: 'https://www.business-standard.com/amp/markets/news/lalbaba-engineering-shares-list-at-a-strong-26-premium-over-ipo-price-126121700210_1.html' },
    inc42fibe: { name: 'Inc42 (Fibe listing)', kind: 'Media report', url: 'https://inc42.com/buzz/fibe-parent-social-worth-technologies-lists-at-2-18-discount-on-bse' },
    bufibe: { name: 'Business Upturn (Fibe listing)', kind: 'Media report', url: 'https://businessupturn.com/finance/ipo/fibe-parent-social-worth-technologies-makes-a-muted-debut-lists-just-below-its-rs179-ipo-price/' },
    bssvat2: { name: 'Business Standard (Svatantra Day 2, NSE data)', kind: 'Media report', url: 'https://www.business-standard.com/markets/ipo/svatantra-microfin-ipo-subscribed-47-on-day-2-qib-portion-fully-booked-126121701076_1.html' },
    hdfcsvat2: { name: 'HDFC Sky (Svatantra Day 2)', kind: 'Media report', url: 'https://hdfcsky.com/news/svatantra-microfin-ipo-subscription-status-day-2' },
    hdfcsil2: { name: 'HDFC Sky (Sillverton Day 2)', kind: 'Media report', url: 'https://hdfcsky.com/news/sillverton-industries-ipo-subscription-status-day-2' },
    hanssil: { name: 'The Hans India (Sillverton Day 2)', kind: 'Media report', url: 'https://www.thehansindia.com/business/sillverton-industries-ipo-subscribed-221-times-on-day-2--1152596' },
    alphavesil: { name: 'Alphave (Sillverton)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/sillverton-industries' },
    ipomktappl: { name: 'IPOMarket (Appl Containers)', kind: 'GMP and subscription tracker, via web search', url: 'https://www.ipomarket.in/ipo/appl-containers-ipo' },
    mbappl: { name: 'Multibagg (Appl Containers)', kind: 'IPO tracker, via web search', url: 'https://www.multibagg.ai/ipo/appl-containers-ltd-MBIPO934' },
    investortrack: { name: 'InvestorTrack (Atomberg)', kind: 'GMP tracker, via web search', url: 'https://investortrack.in/ipo/atomberg-technologies-ipo/gmp' },
    ipomktgmp: { name: 'IPOMarket GMP table', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/gmp' },
    pocketlyanj: { name: 'Pocketly (Anjali)', kind: 'GMP tracker news, via web search', url: 'https://pocketly.in/news/anjali-labtech-ipo-gmp-today' },
    alphave17: { name: 'Alphave IPO list (17 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    airanj: { name: 'AIR News (Anjali anchors)', kind: 'Media report', url: 'https://www.airnews.in/articles/bdc46e7d71-anjali-labtech-ipo-opens-at-512-539-band-anchors-commit-330-crore?feed=stocks' },
    matrixanj: { name: 'Matrix News (Anjali anchors)', kind: 'Media report', url: 'https://web.matrixnews.in/news/rxjgodd24r6ms/anjali-labtech-raises-rs-330-crore-ahead-of-rs-1-100-crore-ipo' },
    ipoguruoyo: { name: 'IPOGuru (OYO listing preview)', kind: 'GMP tracker news, via web search', url: 'https://www.ipoguru.in/news/oravel-stays-ltd-oyo-ipo-listing-date-gmp' },
    gmpwatchoyo: { name: 'GMPWatch (OYO)', kind: 'GMP tracker, via web search', url: 'https://www.gmpwatch.in/oravel-stays-oyo-ipo-gmp-today-grey-market-premium/' },
    theipolist: { name: 'The IPO List (Svatantra)', kind: 'GMP tracker, via web search', url: 'https://theipolist.in/ipo-details/svatantra-microfin' },
    ipotracksvat: { name: 'IPOTrack (Svatantra)', kind: 'GMP tracker, via web search', url: 'https://ipotrack.in/ipo/svatantra-microfin' },
    itvatom: { name: 'India TV News (Atomberg listing)', kind: 'Media report', url: 'https://www.indiatvnews.com/business/markets/atomberg-ipo-listing-date-today-atomberg-technologies-share-price-nse-bse-check-other-details-2026-12-18-1062191' },
    upxatom: { name: 'Upstox (Atomberg listing live blog)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/atomberg-technologies-ipo-listing-live-updates-share-price-nse-bse-december-18-2026/liveblog-205244/' },
    hdfcoyol: { name: 'HDFC Sky (OYO NSE debut)', kind: 'Media report', url: 'https://hdfcsky.com/news/oyo-parent-oravel-stays-rises-3-85-percent-on-nse-debut' },
    angeloyo: { name: 'Angel One (OYO listing)', kind: 'Media report', url: 'https://www.angelone.in/news/ipos/oravel-stays-oyo-share-price-stock-lists-at-13-50-with-a-3-85-premium-on-nse' },
    hdfcgov: { name: 'HDFC Sky (Govindah BSE SME debut)', kind: 'Media report', url: 'https://hdfcsky.com/news/govindah-nutrition-shares-at-20-percent-discount-in-pre-open' },
    zeesil: { name: 'Zee Business (Sillverton last day, NSE table)', kind: 'Media report', url: 'https://www.zeebiz.com/markets/ipo/news-sillverton-industries-ipo-last-day-issue-subscribed-435-times-so-far-should-you-apply-anil-singhvis-view-407317' },
    itvsil: { name: 'India TV News (Sillverton Day 3)', kind: 'Media report', url: 'https://www.indiatvnews.com/business/news/sillverton-industries-ipo-day-3-check-subscription-status-listing-date-and-other-details-2026-12-18-1062201' },
    reutsvat: { name: 'Reuters via TradingView (Svatantra final day)', kind: 'Media report', url: 'https://www.tradingview.com/news/reuters.com,2026:newsml_L3N47T0H1:0-advent-backed-svatantra-microfin-s-india-ipo-fully-booked-on-final-day-of-bidding/' },
    nbsvat: { name: 'NewsBytes (Svatantra and Sillverton close)', kind: 'Media report', url: 'https://www.newsbytesapp.com/news/business/sillverton-and-svatantra-close-ipos-with-mixed-subscription-levels/tldr' },
    hdfcappl2: { name: 'HDFC Sky (Appl Containers Day 2)', kind: 'Media report', url: 'https://hdfcsky.com/news/appl-containers-ipo-subscription-status-day-2' },
    upxanj: { name: 'Upstox (Anjali Day 1, NSE data)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/anjali-labtech-ipo-fully-subscribed-on-day-1-check-price-band-and-lot-size/article-205283/' },
    kotakanj: { name: 'Kotak Neo News (Anjali Day 1)', kind: 'Media report', url: 'https://www.kotakneo.com/news/ipos/anjali-labtech-ipo-subscription-status/' },
    ipo360anj: { name: 'IPO360 (Anjali)', kind: 'GMP tracker, via web search', url: 'https://www.ipo360.in/company/anjali-labtech-limited-ipo' },
    upxnext: { name: 'Upstox (IPOs opening next week)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/upcoming-ipos-sagar-defence-ipo-krishna-buildspace-supreeet-chemicals-3-other-issues-to-open-in-dec-11-week-11-listings-scheduled/article-205287' },
    zerodhaipo: { name: 'Zerodha IPO calendar', kind: 'Broker IPO listing', url: 'https://zerodha.com/ipo/' },
    ipogurusil: { name: 'IPOGuru (Sillverton final subscription)', kind: 'Tracker news, via web search', url: 'https://www.ipoguru.in/news/sillverton-industries-ipo-final-subscription' },
    ipomasteranj: { name: 'IPOMaster (Anjali)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/anjali-labtech-ipo/gmp' },
    ipocsup: { name: 'IPO Central (Supreet review)', kind: 'Third-party research', url: 'https://ipocentral.in/supreet-chemicals-ipo-review' },
    ipomktanj: { name: 'IPOMarket (Anjali)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/ipo/anjali-labtech-ipo' },
    ipomktup: { name: 'IPOMarket (upcoming IPOs)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/ipo/upcoming' },
    alphavesvat: { name: 'Alphave (Svatantra)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/svatantra-microfin/gmp' },
    itvcarl: { name: 'India TV News (Carlsberg opens)', kind: 'Media report', url: 'https://www.indiatvnews.com/business/markets/carlsberg-india-ipo-opens-for-subscription-today-check-price-band-latest-gmp-and-other-details-2026-12-17-1062090' },
    smccarl: { name: 'SMC Trade Online (Carlsberg review)', kind: 'Broker research', url: 'https://www.smctradeonline.com/blog/ipo/carlsberg-india-ipo-review' },
    ipomktcarl: { name: 'IPOMarket (Carlsberg)', kind: 'GMP and subscription tracker, via web search', url: 'https://www.ipomarket.in/ipo/carlsberg-india-ipo' },
    alphavecarl: { name: 'Alphave (Carlsberg)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/carlsberg-india' },
    ipomktpolo: { name: 'IPOMarket (Hotel Polo Towers)', kind: 'IPO tracker, via web search', url: 'https://www.ipomarket.in/ipo/hotel-polo-towers-ipo' },
    ipobulpolo: { name: 'IPO Bulletin (Hotel Polo Towers)', kind: 'IPO tracker, via web search', url: 'https://ipobulletin.com/ipo/hotel-polo-towers-ipo' },
    ipomktujin: { name: 'IPOMarket (Ujin Pharma)', kind: 'IPO tracker, via web search', url: 'https://www.ipomarket.in/ipo/ujin-pharma-ipo' },
    mbujin: { name: 'Multibagg (Ujin Pharma)', kind: 'IPO tracker, via web search', url: 'https://www.multibagg.ai/ipo/ujin-pharma-MBIPO1288' },
    alphave20: { name: 'Alphave IPO list (20 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipomkt20: { name: 'IPOMarket GMP table (20 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/gmp' },
    outlookwk: { name: 'Outlook Money (IPOs this week)', kind: 'Media report', url: 'https://www.outlookmoney.com/invest/upcoming-ipos-this-week-sagar-defence-supreet-chemicals-and-krishna-buildspace-among-six-ipos-issue' },
    readerwk: { name: 'The Reader (IPOs this week)', kind: 'Media report', url: 'https://thereader.ai/news/market/upcoming-ipos-this-week-3-new-issues-to-open-6-set-to-list-key-details-6b27bd7868ba36b4cc0c7690' },
    angelup: { name: 'Angel One (upcoming IPOs)', kind: 'Broker IPO listing', url: 'https://www.angelone.in/upcoming-ipo' },
    ipomastercarl: { name: 'IPOMaster (Carlsberg)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/carlsberg-india-ipo/gmp' },
    ipo360carl: { name: 'IPO360 (Carlsberg)', kind: 'GMP tracker, via web search', url: 'https://www.ipo360.in/company/carlsberg-india-limited-ipo' },
    ipomastersil: { name: 'IPOMaster (Sillverton)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/sillverton-industries-ipo/gmp' },
    ipomastersag: { name: 'IPOMaster (Sagar Defence)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/sagar-defence-engineering-ipo/gmp' },
    ipomastersup: { name: 'IPOMaster (Supreet)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/supreet-chemicals-ipo/gmp' },
    gmptodaypolo: { name: 'GMPToday (Hotel Polo, 6 trackers)', kind: 'GMP aggregator, via web search', url: 'https://gmptoday.in/ipo/hotel-polo-towers/' },
    ipowizanj: { name: 'IPOWiz (Anjali subscription)', kind: 'Subscription tracker, via web search', url: 'https://www.ipowiz.in/ipo/subscription/anjali-labtech-ipo' },
    mbnep: { name: 'Multibagg (Neptune Holidays)', kind: 'Media report', url: 'https://www.multibagg.ai/market-pulse/articles/ipo/neptune-holidays-ipo-december-2026' },
    kotaknep: { name: 'Kotak Neo (Neptune Holidays)', kind: 'Broker IPO page', url: 'https://www.kotakneo.com/ipo/neptune-holidays-ltd-ipo/' },
    inshortswk: { name: 'Inshorts (Christmas-week IPOs)', kind: 'Media report', url: 'https://inshorts.com/en/news/how-will-the-ipo-market-look-in-christmas-week--1797778593082' },
    alphave21: { name: 'Alphave IPO list (21 Dec)', kind: 'GMP and subscription tracker, via web search', url: 'https://www.alphave.in/ipo' },
    hdfccarl3: { name: 'HDFC Sky (Carlsberg final day)', kind: 'Media report', url: 'https://hdfcsky.com/news/carlsberg-india-ipo-subscription-status-day-3' },
    ipogurucarl: { name: 'IPOGuru (Carlsberg final)', kind: 'Tracker news, via web search', url: 'https://www.ipoguru.in/news/carlsberg-india-ipo-final-subscription' },
    lapaascarl: { name: 'Lapaas Voice (Carlsberg final)', kind: 'Media report', url: 'https://lapaasvoice.com/carlsberg-india-ipo-gets-65x-subscription-as-qib-demand-hits-178x' },
    ipowizcarl: { name: 'IPOWiz (Carlsberg GMP)', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/carlsberg-india-ipo' },
    hdfcappl3: { name: 'HDFC Sky (Appl Containers final day)', kind: 'Media report', url: 'https://hdfcsky.com/news/appl-containers-ipo-subscription-status-day-3' },
    ipomasterappl: { name: 'IPOMaster (Appl Containers)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/appl-containers-ipo/gmp' },
    angelujin: { name: 'Angel One (Ujin Pharma)', kind: 'Media report', url: 'https://angelone.in/news/ipos/ujin-pharma-limited-ipo-allotment-status' },
    hdfcpolo3: { name: 'HDFC Sky (Hotel Polo final day)', kind: 'Media report', url: 'https://hdfcsky.com/news/hotel-polo-towers-ipo-subscription-status-day-3' },
    ipomastersvat: { name: 'IPOMaster (Svatantra)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/svatantra-microfin-ipo/gmp' },
    pocketlysag: { name: 'Pocketly (Sagar Defence)', kind: 'GMP tracker news, via web search', url: 'https://pocketly.in/news/sagar-defence-ipo-gmp-2026' },
    scanxanj: { name: 'ScanX (Anjali Day 2)', kind: 'Media report', url: 'https://scanx.trade/stock-market-news/ipo/anjali-labtech-ipo-day-2-subscribed-5-08x-shni-leads-16-62x-check-allotment-status/59378834' },
    ipoguideanj: { name: 'IPO Guide (Anjali)', kind: 'IPO tracker, via web search', url: 'https://ipoguide.in/anjali-labtech-ipo-review-dec-2026' },
    theipolistanj: { name: 'The IPO List (Anjali subscription)', kind: 'Subscription tracker, via web search', url: 'https://theipolist.in/ipo-details/anjali-labtech/subscription' },
    indmoneywk: { name: 'INDmoney (IPOs this week)', kind: 'Media report', url: 'https://www.indmoney.com/blog/ipo/upcoming-ipos-this-week-sagar-defence-supreet-chemicals-krishna-buildspace' },
    ipo360gmp: { name: 'IPO360 GMP table', kind: 'GMP tracker, via web search', url: 'https://www.ipo360.in/gmp' },
    hdfcanj3: { name: 'HDFC Sky (Anjali final day)', kind: 'Media report', url: 'https://hdfcsky.com/news/anjali-labtech-ipo-subscription-status-day-3' },
    cgviasearch: { name: 'Chittorgarh subscription page, as quoted in web search results (not fetched)', kind: 'Subscription tracker, quoted by search', url: 'https://www.chittorgarh.com/ipo_subscription/anjali-labtech-ipo/2786/' },
    upxanj3: { name: 'Upstox (Anjali Day 3 intraday)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/anjali-labtech-ipo-subscribed-36-70-times-so-far-on-day-3-check-allotment-date-and-steps/article-205448/' },
    hdfcsag1: { name: 'HDFC Sky (Sagar Defence Day 1)', kind: 'Media report', url: 'https://hdfcsky.com/news/sagar-defence-engineering-ipo-subscription-status-day-1' },
    alphavesag: { name: 'Alphave (Sagar Defence)', kind: 'GMP and subscription tracker, via web search', url: 'https://www.alphave.in/ipo/sagar-defence-engineering' },
    ipomktsag: { name: 'IPOMarket (Sagar Defence)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/ipo/sagar-defence-engineering-ipo' },
    flicksag: { name: 'FlickOnClick (Sagar Day 1)', kind: 'GMP tracker news, via web search', url: 'https://www.flickonclick.com/sagar-defence-ipo-day-1-retail-books-26-of-quota-gmp-slips-from-rs-28-to-rs-2-75/' },
    hdfcsup1: { name: 'HDFC Sky (Supreet Day 1)', kind: 'Media report', url: 'https://hdfcsky.com/news/supreet-chemicals-ipo-subscription-status-day-1' },
    ipomktsup: { name: 'IPOMarket (Supreet)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/ipo/supreet-chemicals-ipo' },
    ipomktkri: { name: 'IPOMarket (Krishna Buildspace)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/ipo/krishna-buildspace-ipo' },
    hdfcnep2: { name: 'HDFC Sky (Neptune Holidays Day 2)', kind: 'Media report', url: 'https://hdfcsky.com/news/neptune-holidays-ipo-subscription-status-day-2' },
    alphave22: { name: 'Alphave IPO list (22 Dec)', kind: 'GMP and subscription tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipomastercarl22: { name: 'IPOMaster (Carlsberg, 22 Dec)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/carlsberg-india-ipo/gmp' },
    ipowatchcal: { name: 'IPOWatch (December IPO calendar)', kind: 'IPO calendar, via web search', url: 'https://ipowatch.in/ipo-news/upcoming-ipo-december-2026/' },
    news24wk: { name: 'News24 (six IPOs this week)', kind: 'Media report', url: 'https://news24online.com/business/ipo/six-ipos-open-sagar-defence-supreet-chemicals/964718/' },
    ipomasteranj22: { name: 'IPOMaster (Anjali, 22 Dec)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/anjali-labtech-ipo/gmp' },
    ipowizanj22: { name: 'IPOWiz (Anjali GMP)', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/anjali-labtech-ipo' },
    ipotrackanj: { name: 'IPOTrack (Anjali)', kind: 'GMP tracker, via web search', url: 'https://ipotrack.in/ipo/anjali-labtech' },
    ipogurusvat22: { name: 'IPOGuru (Svatantra listing preview)', kind: 'Tracker news, via web search', url: 'https://www.ipoguru.in/news/svatantra-microfin-ipo-listing-date-gmp' },
    ipomastersvat: { name: 'IPOMaster (Svatantra)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/svatantra-microfin-ipo/gmp' },
    ipomasterkri: { name: 'IPOMaster (Krishna Buildspace)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/krishna-buildspace-ipo/gmp' },
    pocketlykri: { name: 'Pocketly (Krishna Buildspace)', kind: 'GMP tracker, via web search', url: 'https://pocketly.in/news/krishna-buildspace-ipo-gmp-2026' },
    alphavenep: { name: 'Alphave (Neptune Holidays subscription)', kind: 'Subscription tracker, via web search', url: 'https://www.alphave.in/ipo/neptune-holidays/subscription-status' },
    etvwk: { name: 'ETV Bharat (3 mainboard + 3 SME IPOs this week)', kind: 'Media report', url: 'https://www.etvbharat.com/en/business/sagar-defense-engineering-ipo-krishna-buildspace-ipo-supreet-chemicals-ipo-ecofuel-systems-ipo-neptune-holidays-ipo-maharaja-polyfab-ipo-enn26122102163' },
    ipomktcal: { name: 'IPOMarket (December IPO calendar)', kind: 'IPO calendar, via web search', url: 'https://www.ipomarket.in/ipo-calendar/december-2026' },
    upxsvatl: { name: 'Upstox (Svatantra listing)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/svatantra-microfin-shares-debut-at-nearly-2-premium-on-nse-here-s-how-much-investors-made-per-lot/article-205502' },
    bssvatl: { name: 'Business Standard (Svatantra listing)', kind: 'Media report', url: 'https://www.business-standard.com/markets/news/svatantra-microfin-shares-see-muted-debut-list-at-nearly-2-premium-126122300156_1.html' },
    upxsill: { name: 'Upstox (Sillverton listing)', kind: 'Media report', url: 'https://upstox.com/news/market-news/ipo/sillverton-industries-shares-list-at-over-1-discount-on-nse-here-s-how-much-investors-lost-per-lot/article-205506/' },
    ipogurusill: { name: 'IPOGuru (Sillverton listing)', kind: 'Tracker news, via web search', url: 'https://www.ipoguru.in/news/sillverton-industries-ipo-listing-price' },
    hdfcsag2: { name: 'HDFC Sky (Sagar Day 2)', kind: 'Media report', url: 'https://hdfcsky.com/news/sagar-defence-engineering-ipo-subscription-status-day-2' },
    ipomktsag: { name: 'IPOMarket (Sagar Defence)', kind: 'Subscription tracker, via web search', url: 'https://www.ipomarket.in/ipo/sagar-defence-engineering-ipo' },
    flicksag: { name: 'FlickOnClick (Sagar Day 2)', kind: 'Media report', url: 'https://www.flickonclick.com/sagar-defence-ipo-day-2-qibs-yet-to-bid/' },
    ipomastersag2: { name: 'IPOMaster (Sagar Defence)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/sagar-defence-engineering-ipo/gmp' },
    alphave23: { name: 'Alphave (IPO GMP list, 23 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipotrackcarl: { name: 'IPOTrack (Carlsberg)', kind: 'GMP tracker, via web search', url: 'https://ipotrack.in/ipo/carlsberg-india' },
    ipo4ucarl: { name: 'IPO4U (Carlsberg)', kind: 'GMP tracker, via web search', url: 'https://www.ipo4u.in/ipo-news/carlsberg-india-ipo-gmp-today-listing-gain-update' },
    theipolistcarl: { name: 'The IPO List (Carlsberg GMP)', kind: 'GMP tracker, via web search', url: 'https://theipolist.in/ipo-details/carlsberg-india/gmp' },
    ipowizsup: { name: 'IPOWiz (Supreet GMP)', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/supreet-chemicals-ipo' },
    ipotracksup: { name: 'IPOTrack (Supreet)', kind: 'GMP tracker, via web search', url: 'https://ipotrack.in/ipo/supreet-chemicals' },
    univestsup: { name: 'Univest (Supreet Day 2)', kind: 'Media report', url: 'https://univest.in/blogs/supreet-chemicals-initial-public-offering-day-2-subscription-status-fully-subscribed-qib-nii-demand-december-23-2026' },
    ipomktnep: { name: 'IPOMarket (Neptune Holidays)', kind: 'IPO tracker, via web search', url: 'https://www.ipomarket.in/ipo/neptune-holidays-sme-ipo' },
    kotaktrans: { name: 'Kotak Neo (Transline price band)', kind: 'Media report', url: 'https://www.kotakneo.com/news/ipos/transline-technologies-ipo-sets-rs-252-265-price-band-for-rs-429-crore-issue-opening-on-28-december-2026/' },
    itvtrans: { name: 'India TV (Transline IPO)', kind: 'Media report', url: 'https://www.indiatvnews.com/business/markets/technologies-ipo-shifts-focus-on-security-and-surveillance-check-price-band-and-other-details-2026-12-23-1062647' },
    artrans: { name: 'Anand Rathi (Transline IPO)', kind: 'Broker note', url: 'https://anandrathi.com/blog/transline-technologies-ipo-details' },
    growwcarl: { name: 'Groww (Carlsberg listing)', kind: 'Media report', url: 'https://groww.in/blog/carlsberg-india-shares-list-at-20-premium-on-bse' },
    fpjcarl: { name: 'Free Press Journal (Carlsberg listing)', kind: 'Media report', url: 'https://www.freepressjournal.in/business/christmas-cheer-for-carlsberg-india-investors-shares-make-sparkling-debut-at-20-premium' },
    reader24: { name: 'The Reader (closing-day bids)', kind: 'Media report', url: 'https://thereader.ai/news/market/supreet-chemicals-ipo-leads-subscription-bids-on-closing-day-krishna-buildspace-over-3x-sagar-defence-sails-through-6b2ceedb515c0f0a72871a72' },
    flicksup3: { name: 'FlickOnClick (Supreet Day 3)', kind: 'Media report', url: 'https://www.flickonclick.com/supreet-chemicals-ipo-day-3-hni-demand/' },
    gmptodaytrans: { name: 'GMPToday (Transline)', kind: 'GMP tracker, via web search', url: 'https://gmptoday.in/ipo/transline-technologies/' },
    btsme24: { name: 'Business Today (Ujin, Appl, Hotel Polo listings)', kind: 'Media report', url: 'https://www.businesstoday.in/markets/trending-stocks/story/ujin-pharma-appl-containers-make-positive-market-debut-hotel-polo-towers-lists-at-10-discount-575440-2026-12-24' },
    readertrans: { name: 'The Reader (Transline anchors)', kind: 'Media report', url: 'https://thereader.ai/news/market/transline-technologies-raises-rs-129-crore-from-anchor-investors-ahead-of-ipo-6b2d43348d467c95401cf5d0' },
    nbtrans: { name: 'NewsBytes (Transline anchors)', kind: 'Media report', url: 'https://www.newsbytesapp.com/news/business/transline-technologies-raises-rs1287-crore-ahead-of-ipo-opening/tldr' },
    flickmah: { name: 'FlickOnClick (Maharaja Polyfab Day 3)', kind: 'Media report', url: 'https://flickonclick.com/maharaja-polyfab-ipo-day-3-gmp-flat' },
    iponestsup: { name: 'IPONest (Supreet schedule)', kind: 'IPO tracker, via web search', url: 'https://iponest.com/ipo/supreet-chemicals-limited' },
    alphave25: { name: 'Alphave (IPO GMP list, 25 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipomaster25: { name: 'IPOMaster (home list, 25 Dec)', kind: 'GMP and subscription tracker, via web search', url: 'https://ipomaster.net/' },
    ipowiz25: { name: 'IPOWiz (home list, 25 Dec)', kind: 'Subscription tracker, via web search', url: 'https://www.ipowiz.in/' },
    btoswal: { name: 'Business Today (Oswal Cables)', kind: 'Media report', url: 'https://www.businesstoday.in/markets/ipo-corner/story/oswal-cables-ipo-to-open-on-december-28-check-price-band-issue-size-more-574907-2026-12-22' },
    growwoswal: { name: 'Groww (Oswal Cables)', kind: 'Broker blog', url: 'https://groww.in/blog/oswal-cables-ipo-to-open-on-december-28-2026' },
    growwshri: { name: 'Groww (Shriram Food)', kind: 'Broker blog', url: 'https://groww.in/blog/shriram-food-industry-ipo-to-open-on-december-28-2026' },
    fpjshri: { name: 'Free Press Journal (Shriram Food)', kind: 'Media report', url: 'https://freepressjournal.in/business/rice-exporter-shriram-food-industry-gears-up-for-1505-crore-ipo-price-band-set-at-52-57' },
    multiconc: { name: 'Multibagg (Conceptia)', kind: 'Media report', url: 'https://www.multibagg.ai/market-pulse/articles/ipo/conceptia-technologies-ipo' },
    zerodhaipo: { name: 'Zerodha IPO list', kind: 'Broker listing', url: 'https://zerodha.com/ipo/' },
    zerodhautz: { name: 'Zerodha (Utazzo Services)', kind: 'Broker listing', url: 'https://zerodha.com/ipo/466110/utazzo-services' },
    ipomtrans: { name: 'IPOMaster (Transline)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/transline-technologies-ipo/gmp' },
    ipowiztrans: { name: 'IPOWiz (Transline)', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/transline-technologies-ipo' },
    ipomoswal: { name: 'IPOMaster (Oswal Cables)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/oswal-cables-ipo/gmp' },
    alphoswal: { name: 'Alphave (Oswal Cables)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/oswal-cables/gmp' },
    gyanioswal: { name: 'IPOGyani (Oswal Cables)', kind: 'GMP tracker, via web search', url: 'https://ipogyani.com/ipo/oswal-cables' },
    ipomshri: { name: 'IPOMaster (Shriram Food)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/shriram-food-industry-ipo/gmp' },
    alphshri: { name: 'Alphave (Shriram Food)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/shriram-food-industry/gmp' },
    ipomktshri: { name: 'IPOMarket (Shriram Food)', kind: 'GMP tracker, via web search', url: 'https://www.ipomarket.in/ipo/shriram-food-industry-ipo' },
    alphconc: { name: 'Alphave (Conceptia)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/conceptia-technologies/gmp' },
    gurucon: { name: 'IPOGuru (Conceptia)', kind: 'GMP tracker, via web search', url: 'https://www.ipoguru.in/ipo-gmp/conceptia-technologies-sme-ipo' },
    listconc: { name: 'The IPO List (Conceptia)', kind: 'GMP tracker, via web search', url: 'https://theipolist.in/ipo-details/conceptia-technologies' },
    hubconc: { name: 'IPO India Hub (GMP list)', kind: 'GMP tracker, via web search', url: 'https://www.ipoindiahub.com/ipo-grey-market-premium-gmp/' },
    ipomconc: { name: 'IPOMaster (Conceptia)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/conceptia-technologies-ipo/gmp' },
    ipomsup25: { name: 'IPOMaster (Supreet)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/supreet-chemicals-ipo/gmp' },
    listsup: { name: 'The IPO List (Supreet)', kind: 'GMP tracker, via web search', url: 'https://theipolist.in/ipo-details/supreet-chemicals/gmp' },
    mbgmp: { name: 'MainboardGMP', kind: 'GMP tracker, via web search', url: 'https://mainboardgmp.com/' },
    ipomeco: { name: 'IPOMaster (Ecofuel)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/ecofuel-systems-india-ipo/gmp' },
    listeco: { name: 'The IPO List (Ecofuel)', kind: 'GMP tracker, via web search', url: 'https://theipolist.in/ipo-details/eco-fuel-systems-(india)' },
    ipo360eco: { name: 'IPO360 (Ecofuel)', kind: 'GMP tracker, via web search', url: 'https://www.ipo360.in/company/eco-fuel-systems-india-limited-ipo' },
    arthapar: { name: 'Arthneeti (Apar Advertisers)', kind: 'IPO tracker', url: 'https://www.arthneeti.com/ipo/apar-advertisers-ipo/listing' },
    alphapar: { name: 'Alphave (Apar Advertisers)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/apar-advertisers' },
    platapar: { name: 'IPO Platform (Apar Advertisers)', kind: 'IPO tracker', url: 'https://www.ipoplatform.com/ipo/apar-advertisers-ipo/4740' },
    plapar: { name: 'PL India (Apar Advertisers)', kind: 'Broker page', url: 'https://www.plindia.com/ipo/apar-advertisers-limited-ipo/' },
    kotaksup: { name: 'Kotak Neo (Supreet Chemicals)', kind: 'Broker page', url: 'https://www.kotakneo.com/ipo/supreet-chemicals-ltd-ipo/' },
    alphave26: { name: 'Alphave (IPO GMP list, 26 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipomsag: { name: 'IPOMaster (Sagar Defence)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/sagar-defence-engineering-ipo/gmp' },
    zerodhamah: { name: 'Zerodha (Maharaja Polyfab)', kind: 'Broker listing', url: 'https://zerodha.com/ipo/465727/maharaja-polyfab' },
    ipojimah: { name: 'IPO Ji (Maharaja Polyfab)', kind: 'IPO tracker', url: 'https://www.ipoji.com/ipo-gmp/maharaja-polyfab-ipo' },
    gyanimah: { name: 'IPOGyani (Maharaja Polyfab)', kind: 'IPO tracker', url: 'https://ipogyani.com/ipo/maharaja-polyfab' },
    indiaipomah: { name: 'IndiaIPO (Maharaja Polyfab)', kind: 'GMP tracker, via web search', url: 'https://www.indiaipo.in/ipo-blogs/maharaja-polyfab-ipo' },
    inshorts26: { name: 'Inshorts (IPOs next week, 26 Dec)', kind: 'Media report', url: 'https://inshorts.com/en/news/which-ipos-will-open-for-subscription-next-week--1798287366193' },
    zeebiz26: { name: 'Zee Business (IPOs next week)', kind: 'Media report', url: 'https://www.zeebiz.com/markets/ipo/news-upcoming-ipos-next-week-dec-28-3-mainboard-issues-worth-rs-1015-crore-to-open-check-price-band-lot-size-407695' },
    ipowizconc: { name: 'IPOWiz (Conceptia)', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/conceptia-technologies-ipo' },
    trackkri: { name: 'IPOTrack (Krishna Buildspace)', kind: 'GMP tracker, via web search', url: 'https://ipotrack.in/ipo/krishna-buildspace' },
    ipo360kri: { name: 'IPO360 (Krishna Buildspace)', kind: 'GMP tracker, via web search', url: 'https://www.ipo360.in/company/krishna-buildspace-limited-ipo' },
    watchkri: { name: 'IPO Watch (Krishna Buildspace)', kind: 'IPO tracker', url: 'https://ipowatch.in/krishna-buildspace-ipo-details/' },
    trackhome: { name: 'IPOTrack (home list)', kind: 'Subscription and GMP tracker, via web search', url: 'https://ipotrack.in/' },
    chanakya: { name: 'Chanakya Nipothi (IPO tracker)', kind: 'IPO tracker', url: 'https://chanakyanipothi.com/ipo-tracker' },
    timesind: { name: 'Times Indian (IPOs next week)', kind: 'Media report', url: 'https://www.timesindian.com/business/ipos-next-week-oswal-cables-shriram-food-transline-and-1-sme-issue' },
    alphave27: { name: 'Alphave (IPO GMP list, 27 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    alphanj: { name: 'Alphave (Anjali Labtech)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/anjali-labtech' },
    otherlist27: { name: 'IPOVEST / IPO4U GMP list (27 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.ipo4u.in/ipo-grey-market' },
    ipowizoswal: { name: 'IPOWiz (Oswal Cables)', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/oswal-cables-ipo' },
    trackhome28: { name: 'IPOTrack (home list, 28 Dec)', kind: 'GMP tracker, via web search', url: 'https://ipotrack.in/' },
    mbgmpnep: { name: 'MainboardGMP (Neptune Holidays)', kind: 'GMP tracker, via web search', url: 'https://mainboardgmp.com/ipo-details/neptune-holidays-ltd' },
    outlook28: { name: 'Outlook Money (IPOs this week)', kind: 'Media report', url: 'https://www.outlookmoney.com/invest/upcoming-ipos-oswal-cables-and-shriram-foods-among-four-ipos-to-open-this-week' },
    iporise: { name: 'IPORise (IPO table)', kind: 'IPO tracker', url: 'https://www.iporise.com/' },
    angelanjl: { name: 'Angel One (Anjali listing)', kind: 'Broker news', url: 'https://www.angelone.in/news/ipos/anjali-labtech-share-price-stock-lists-at-807-40-with-a-49-80-premium-on-nse' },
    nbanjl: { name: 'NewsBytes (Anjali listing)', kind: 'Media report', url: 'https://www.newsbytesapp.com/news/business/anjali-labtech-shares-debut-at-50-premium-to-ipo-price/story' },
    hdfcapar: { name: 'HDFC Sky (Apar listing)', kind: 'Broker news', url: 'https://hdfcsky.com/news/apar-advertisers-shares-rise-6-67-percent-on-bse-sme-debut' },
    lapaasapar: { name: 'Lapaas Voice (Apar listing)', kind: 'Media report', url: 'https://lapaasvoice.com/apar-advertisers-shares-list-at-%E2%82%B980-gain-6-67-on-bse-sme' },
    hdfctrans1: { name: 'HDFC Sky (Transline Day 1)', kind: 'Broker news', url: 'https://hdfcsky.com/news/transline-technologies-ipo-subscription-status-day-1-issue-subscribed-1-55-times' },
    flicktrans1: { name: 'FlickOnClick (Transline Day 1)', kind: 'Media report', url: 'https://www.flickonclick.com/transline-technologies-ipo-fully-subscribed-day-one/' },
    hdfcoswal1: { name: 'HDFC Sky (Oswal Day 1)', kind: 'Broker news', url: 'https://hdfcsky.com/news/oswal-cables-ipo-subscription-status-day-1-issue-subscribed-0-33-times' },
    flickoswal1: { name: 'FlickOnClick (Oswal Day 1)', kind: 'Media report', url: 'https://flickonclick.com/oswal-cables-ipo-slow-start-day-one' },
    flickshri1: { name: 'FlickOnClick (Shriram Day 1)', kind: 'Media report', url: 'https://www.flickonclick.com/shriram-food-ipo-qib-demand-day-one/' },
    kotakshri1: { name: 'Kotak Neo (Shriram Day 1)', kind: 'Broker news', url: 'https://www.kotakneo.com/news/ipos/shriram-food-industry-ipo-subscription-status/' },
    ipomconc: { name: 'IPOMaster (Conceptia details)', kind: 'Subscription tracker, via web search', url: 'https://ipomaster.net/ipos/conceptia-technologies-ipo' },
    alphconc: { name: 'Alphave (Conceptia)', kind: 'GMP and subscription tracker, via web search', url: 'https://www.alphave.in/ipo/conceptia-technologies' },
    alphtrans: { name: 'Alphave (Transline GMP)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/transline-technologies/gmp' },
    ipowiztrans: { name: 'IPOWiz (Transline)', kind: 'GMP tracker, via web search', url: 'https://www.ipowiz.in/ipo/gmp/transline-technologies-ipo' },
    listtrans: { name: 'The IPO List (Transline)', kind: 'GMP tracker, via web search', url: 'https://theipolist.in/ipo-details/transline-technologies' },
    alphave29: { name: 'Alphave (IPO GMP list, 29 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    hdfcconc1: { name: 'HDFC Sky (Conceptia Day 1)', kind: 'Broker news', url: 'https://hdfcsky.com/news/conceptia-technologies-ipo-subscription-status-day-1' },
    ipomaster28: { name: 'IPOMaster (GMP list, 28 Dec)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/' },
    watchutz: { name: 'IPO Watch (Utazzo Services)', kind: 'IPO tracker', url: 'https://ipowatch.in/utazzo-services-ipo-details/' },
    angelweek: { name: 'Angel One (IPOs this week, 28 Dec – 1 Jan)', kind: 'Broker news', url: 'https://www.angelone.in/news/ipos/upcoming-ipos-this-week-december-28-january-1-2027-in-india-oswal-cables-shriram-food-industry-and-others' },
    hdfceco: { name: 'HDFC Sky (Ecofuel listing)', kind: 'Broker news', url: 'https://hdfcsky.com/news/ecofuel-systems-india-falls-16-7percent-on-nse-sme-debut' },
    hdfcnep: { name: 'HDFC Sky (Neptune listing)', kind: 'Broker news', url: 'https://hdfcsky.com/news/neptune-holidays-shares-make-flat-debut' },
    hdfctrans2: { name: 'HDFC Sky (Transline Day 2)', kind: 'Broker news', url: 'https://hdfcsky.com/news/transline-technologies-ipo-subscription-status-day-2-issue-subscribed-3-30-times' },
    flicktrans2: { name: 'FlickOnClick (Transline Day 2)', kind: 'Media report', url: 'https://www.flickonclick.com/transline-technologies-ipo-retail-demand-day-two/' },
    hdfcoswal2: { name: 'HDFC Sky (Oswal Day 2)', kind: 'Broker news', url: 'https://hdfcsky.com/news/oswal-cables-ipo-subscription-status-day-2-issue-subscribed-1-40-times' },
    kotakoswal2: { name: 'Kotak Neo (Oswal Day 2)', kind: 'Broker news', url: 'https://www.kotakneo.com/news/ipos/oswal-cables-ipo-subscription-status/' },
    alphsub29: { name: 'Alphave (subscription list, 29 Dec)', kind: 'Subscription tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipoplatsub: { name: 'IPO Platform (subscription status)', kind: 'Subscription tracker, via web search', url: 'https://www.ipoplatform.com/ipo/subscription-status' },
    flickconc2: { name: 'FlickOnClick (Conceptia Day 2)', kind: 'Media report', url: 'https://www.flickonclick.com/conceptia-technologies-ipo-bids-pour-in-day-two/' },
    listconc29: { name: 'The IPO List (Conceptia)', kind: 'GMP tracker, via web search', url: 'https://theipolist.in/ipo-details/conceptia-technologies' },
    ipomtrans29: { name: 'IPOMaster (Transline)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/transline-technologies-ipo/gmp' },
    ipo4utrans: { name: 'IPO4U (Transline)', kind: 'GMP tracker, via web search', url: 'https://www.ipo4u.in/ipo-grey-market/transline-technologies-gmp' },
    alphoswal: { name: 'Alphave (Oswal GMP)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo/oswal-cables/gmp' },
    mbagg30: { name: 'Multibagg (four listings on 30 Dec)', kind: 'Market news, via web search', url: 'https://www.multibagg.ai/market-pulse/articles/december-ipo-allotments-listings' },
    mbgmpsup: { name: 'MainboardGMP (Supreet)', kind: 'GMP tracker, via web search', url: 'https://mainboardgmp.com/ipo-details/supreet-chemicals' },
    gmplist30: { name: 'GMP aggregator lists (IPO4U, ipo-gmp.in), 29 Dec', kind: 'GMP tracker, via web search', url: 'https://www.ipo4u.in/ipo-grey-market' },
    hdfcneppre: { name: 'HDFC Sky (Neptune pre-open)', kind: 'Broker news', url: 'https://hdfcsky.com/news/neptune-holidays-shares-flat-at-rs-72-ahead-of-bse-sme-debut' },
    upxsup: { name: 'Upstox (Supreet listing)', kind: 'Broker news', url: 'https://upstox.com/news/market-news/ipo/supreet-chemicals-shares-list-at-nearly-8-premium-on-nse-here-s-how-much-investors-made-per-lot/article-205797/' },
    upxsag: { name: 'Upstox (Sagar listing)', kind: 'Broker news', url: 'https://upstox.com/news/market-news/ipo/sagar-defence-shares-debut-at-7-premium-on-nse-here-s-how-much-investors-made-per-lot/article-205802/' },
    upxkri: { name: 'Upstox (Krishna listing)', kind: 'Broker news', url: 'https://upstox.com/news/market-news/ipo/krishna-buildspace-shares-list-at-2-premium-on-nse-here-s-how-much-investors-made-per-lot/article-205803/' },
    hdfcmah: { name: 'HDFC Sky (Maharaja listing)', kind: 'Broker news', url: 'https://hdfcsky.com/news/maharaja-polyfab-shares-make-flat-debut-at-rs-84-on-bse-sme' },
    hdfctrans3: { name: 'HDFC Sky (Transline Day 3)', kind: 'Broker news', url: 'https://hdfcsky.com/news/transline-technologies-ipo-subscription-status-day-3' },
    hdfcoswal3: { name: 'HDFC Sky (Oswal Day 3)', kind: 'Broker news', url: 'https://hdfcsky.com/news/oswal-cables-ipo-subscription-status-day-3-issue-subscribed-6-08-times' },
    hdfcshri3: { name: 'HDFC Sky (Shriram Day 3)', kind: 'Broker news', url: 'https://hdfcsky.com/news/shriram-food-industry-ipo-subscription-status-day-3-issue-subscribed-12-53-times' },
    hdfcconc3: { name: 'HDFC Sky (Conceptia Day 3)', kind: 'Broker news', url: 'https://hdfcsky.com/news/conceptia-technologies-ipo-subscription-status-day-3' },
    alphave30: { name: 'Alphave (IPO GMP list, 30 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipomktlist: { name: 'IPOMarket (listing today) and 5paisa (recently listed)', kind: 'Listing tracker', url: 'https://www.ipomarket.in/listing-today' },
    univest31: { name: 'Univest (IPO calendar 28–31 Dec)', kind: 'Broker blog', url: 'https://univest.in/blogs/initial-public-offering-calendar-this-week-28-to-31-december-2026-four-issues-eight-listings-price-bands-lot-sizes' },
    watchnexa: { name: 'IPO Watch (Nexa Defence)', kind: 'IPO tracker', url: 'https://ipowatch.in/nexa-defence-ipo-details/' },
    kotaknexa: { name: 'Kotak Neo (Nexa Defence)', kind: 'Broker listing', url: 'https://www.kotakneo.com/ipo/nexa-defence-i-ipo/' },
    indexnexa: { name: 'IPO Index (Nexa Defence)', kind: 'IPO tracker', url: 'https://ipoindex.in/ipo/nexa-defence-i-sme-ipo/' },
    ugnexa: { name: 'UnlistedGain (January 2027 IPOs)', kind: 'Media report', url: 'https://www.unlistedgain.com/articles/upcoming-ipo-january-2027' },
    igainnexa: { name: 'InvestorGain (Nexa Defence GMP)', kind: 'GMP tracker, via web search', url: 'https://www.investorgain.com/gmp/nexa-defence-ipo/2439/' },
    alphave31: { name: 'Alphave (IPO GMP list, 31 Dec)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    chanakya31: { name: 'Chanakya Nipothi (IPO tracker, 31 Dec)', kind: 'IPO tracker', url: 'https://chanakyanipothi.com/ipo-tracker/' },
    zerodhautz2: { name: 'Zerodha (Utazzo schedule)', kind: 'Broker listing', url: 'https://zerodha.com/ipo/466110/utazzo-services' },
    ipo4ushri: { name: 'IPO4U (Shriram Food)', kind: 'GMP tracker, via web search', url: 'https://www.ipo4u.in/ipo-grey-market/shriram-food-industry-gmp' },
    stockkjan: { name: 'Stockk (January 2027 IPOs)', kind: 'Market blog', url: 'https://stockk.trade/blogs/upcoming-ipos-january-2027' },
    ipocentraljan: { name: 'IPO Central (January 2027 list)', kind: 'IPO tracker', url: 'https://ipocentral.in/upcoming-ipos-in-january-2027-list/' },
    alphave0101: { name: 'Alphave (IPO GMP list, 1 Jan)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipomnexa: { name: 'IPOMaster (Nexa Defence)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/nexa-defence-ipo/gmp' },
    tracknexa: { name: 'IPOTrack (Nexa Defence)', kind: 'GMP tracker, via web search', url: 'https://ipotrack.in/ipo/nexa-defence' },
    neogreeks: { name: 'NeoGreeks (IPO GMP list)', kind: 'GMP tracker, via web search', url: 'https://neogreeks.com/ipo' },
    ipomktjan: { name: 'IPOMarket (January 2027 calendar)', kind: 'IPO tracker', url: 'https://www.ipomarket.in/ipo-calendar/january-2027' },
    ipomoswal0101: { name: 'IPOMaster (Oswal Cables GMP)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo/oswal-cables-ipo/gmp' },
    ipomgmp0101: { name: 'IPOMaster (live GMP table, 1 Jan)', kind: 'GMP tracker, via web search', url: 'https://ipomaster.net/ipo-gmp' },
    indiaipoall: { name: 'IndiaIPO (all IPOs)', kind: 'IPO tracker', url: 'https://www.indiaipo.in/all-ipos' },
    alphave0201: { name: 'Alphave (IPO GMP list, 2 Jan)', kind: 'GMP tracker, via web search', url: 'https://www.alphave.in/ipo' },
    ipoinsights: { name: 'The IPO Insights', kind: 'GMP tracker, via web search', url: 'https://www.theipoinsights.in/' },
    bt: { name: 'Business Today', kind: 'Media report', url: 'https://www.businesstoday.in/markets/trending-stocks/story/fibe-ipo-opens-for-bidding-today-should-you-subscribe-to-social-worth-technologies-issue-572264-2026-12-10' }
  };
  const gmp = (unl, upper, t = T) => F(+(unl - upper).toFixed(2), 'ipp', t, 'unofficial', { note: `Unlisted price ₹${unl} on IPO Premium minus upper price band ₹${upper}` });
  // cross-checked GMP: main = most recent report, alt = other trackers' reports from the last 24 h
  const G = (v, s, t, band, note, more = '') => F(v, s, t, 'unofficial', { note: `${note} GMP ₹${v}${band != null ? ` over upper band ₹${band}` : ''}.` + (more ? ' ' + more : '') });
  const A = (v, s, t) => ({ v, s, via: s, t });
  const STALE = (v, s, t, band, why) => F(v, s, t, 'stale', { note: `${why} Last reported GMP ₹${v}${band ? ` over upper band ₹${band}` : ''}. No report in the last 24 h, so it is not shown as current.` });
  const none = { strengths: [], risks: [], changes: [], questions: [] };
  const base = (o) => ({
    split: NA('Reservation split not captured yet', 'RHP offer structure'),
    anchor: NA('Anchor allocation not captured yet', 'Exchange anchor allocation notice'),
    mcap: NA('Post-issue share count not captured yet', 'RHP: post-issue capital'),
    peerPE: NA('Peer set not built yet', 'Licensed fundamentals provider'),
    fresh: NA('Fresh / OFS split not captured yet', 'RHP: the offer'),
    ofs: NA('Fresh / OFS split not captured yet', 'RHP: the offer'),
    registrar: 'Not captured yet', fin: null, summary: none, evidence: {}, sub: null,
    gmp: { now: NA('No GMP reported yet', 'A GMP report from a permitted source'), alt: [], hist: [] },
    ...o
  });

  const ipos = [
    base({
      id: 'fibe', name: 'Social Worth Technologies Ltd (Fibe)', short: 'Fibe (Social Worth)', sector: 'Consumer lending (fintech)', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-10', close: '2026-12-14', allot: '2026-12-15', list: '2026-12-17' },
      band: F([170, 179], 'ipp', T, 'verified', { note: X2 }), lot: F(83, 'ipp', T, 'estimated', { note: X1 }),
      size: F(1418.39, 'ipp', T, 'conflict', { note: 'IPO Premium shows ₹1,418.39 Cr; Business Today reports ₹1,418.81 Cr (fresh ₹750.42 Cr + OFS ₹668.39 Cr).' }),
      fresh: F(750.42, 'bt', '2026-12-10 09:00', 'estimated', { note: X1 }), ofs: F(668.39, 'bt', '2026-12-10 09:00', 'estimated', { note: X1 }),
      lead: 'Axis Capital and 3 others',
      gmp: { now: G(2.25, 'ipogurufibe', '2026-12-16 12:00', 179, 'IPOGuru listing preview, 16 Dec (time not stated).', 'Other undated tracker pages show ₹2–2.50, consistent but not counted (no timestamp). Listing day: compare with the actual listing price tonight.'), alt: [], hist: [['12 Dec 2:30 PM', 4.25], ['14 Dec 8:00 AM', 5], ['16 Dec', 2.25]] },
      sub: { asof: '2026-12-14 17:00', s: 'kotakfibe', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 7.37]], total: 2.73, note: 'Final-day report: 2.73× overall, QIB 7.37×. Single outlet for the closing figure. Monday afternoon exchange data (IUX24) had 1.49× (QIB 4.17×, NII 1.03×, retail 0.21×). Retail/NII closing figures not found. ' + NEEDSUB }
    }),
    base({
      id: 'lalbaba', name: 'Lalbaba Engineering Ltd', short: 'Lalbaba Engineering', sector: 'Engineering', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-10', close: '2026-12-14', allot: '2026-12-15', list: '2026-12-17' },
      band: F([400, 422], 'ipp', T, 'verified', { note: X2 }), lot: F(35, 'ipp', T, 'estimated', { note: X1 }),
      size: F(967, 'ipp', T, 'verified', { note: X2 }),
      lead: 'IIFL Capital Services and 2 others',
      gmp: { now: G(102, 'gmptable', '2026-12-16 17:15', 422, 'Tracker table updated 16 Dec 5:15 PM.', 'IPOGuru reported ₹99 on 16 Dec. One unattributed page shows ₹114 (not counted, source unclear). Listing day: compare with the actual listing price tonight.'), alt: [A(99, 'ipogurulal', '2026-12-16 12:00')], hist: [['13 Dec 11:45 AM', 82], ['14 Dec 7:32 PM', 95], ['15 Dec 2:15 PM', 94], ['16 Dec', 99], ['16 Dec 5:15 PM', 102]] },
      sub: { asof: '2026-12-14 17:00', s: 'gmpagg', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 148.87], ['NII', 70.77], ['Retail', 16.92]], total: 66.16, note: 'Two closing reports now within 6%: 66.16× (QIB 148.87×, NII 70.77×, retail 16.92×) and 62.71× (QIB 141.11×, NII 67.08×, retail 16.04×). Earlier 38.54× and 50.10× were likely pre-close snapshots. Allotment finalised 15 Dec (Upstox). ' + NEEDSUB }
    }),
    base({
      id: 'oyo', name: 'Oravel Stays Ltd (OYO)', short: 'OYO (Oravel Stays)', sector: 'Travel and hospitality tech', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([12, 13], 'ipp', T, 'verified', { note: X2 }), lot: F(1153, 'ipp', T, 'verified', { note: X2 }),
      size: F(3350, 'ipp', T, 'verified', { note: X2 }),
      fresh: F(3350, 'trans', '2026-12-09 12:00', 'estimated', { note: 'Fact sheet reports an entirely fresh issue. ' + X1 }), ofs: F(0, 'trans', '2026-12-09 12:00', 'estimated', { note: X1 }),
      split: F({ QIB: 75, NII: 15, Retail: 10 }, 'trans', '2026-12-09 12:00', 'estimated', { note: 'Most sources give 75/15/10; one gives retail 15%, NII 10%. Confirm against RHP.' }),
      mcap: F(22957, 'trans', '2026-12-09 12:00', 'estimated', { note: 'Post-issue market cap at upper band, as reported. Not independently computed.' }),
      lead: 'Axis Capital and 7 others',
      gmp: { now: G(0, 'ipoguruoyo', '2026-12-17 18:00', 13, 'IPOGuru listing preview, 17 Dec (time not stated).', 'GMPWatch and the Alphave list also show ₹0. Older pages with ₹0.30–0.35 not counted. IPOGuru quotes 1.74× subscription, which conflicts with the 1.89× final; 1.89× (two outlets) stands. Lists today.'), alt: [A(0, 'gmpwatchoyo', '2026-12-17 12:00'), A(0, 'alphave17', '2026-12-17 12:00')], hist: [['12 Dec 12:06 PM', 1], ['13 Dec 9:30 AM', 0.55], ['14 Dec', 0.5], ['15 Dec', 0.4], ['17 Dec', 0]] },
      sub: { asof: '2026-12-15 17:08', s: 'hdfcoyo3', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 1.71], ['NII', 1.58], ['Retail', 2.88]], total: 1.89, note: 'Final day: 1.89× at 5:08 PM (HDFC Sky) and 1.89× in a 5:54 PM update; earlier 1.28× at 1:06 PM. Employee bids over 8× (Kotak Neo). ' + NEEDSUB }
    }),
    base({
      id: 'atomberg', name: 'Atomberg Technologies Ltd', short: 'Atomberg Technologies', sector: 'Consumer appliances', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([120, 127], 'ipp', T, 'verified', { note: X2 }), lot: F(118, 'ipp', T, 'estimated', { note: X1 }),
      size: F(1329.56, 'ipp', T, 'estimated', { note: X1 }),
      anchor: F(595.6, 'upstox', '2026-12-10 20:00', 'estimated', { note: '4.69 crore shares allotted to anchors at ₹127, as reported; amount computed.' }),
      lead: 'Avendus Capital and 2 others',
      gmp: { now: G(49, 'alphave17', '2026-12-17 18:05', 127, 'Tracker list, 17 Dec 6:05 PM (also ₹49 at 10:32 AM).', 'InvestorTrack ₹65 at 9:46 AM and another tracker ₹56 at 1:33 PM on 17 Dec. Trackers differ by ₹16, all green (38–51%). No 18 Dec report yet. Lists today.'), alt: [A(65, 'investortrack', '2026-12-17 09:46'), A(56, 'gmpagg', '2026-12-17 13:33')], hist: [['12 Dec 3:45 PM', 64], ['13 Dec', 60], ['14 Dec 5:37 PM', 58], ['15 Dec', 52], ['16 Dec 9:20 PM', 56], ['17 Dec 6:05 PM', 49]] },
      sub: { asof: '2026-12-15 17:00', s: 'hdfcatom3', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 143.6], ['NII', 146.42], ['Retail', 82.15], ['Employee', 22.7]], total: 132.64, note: 'Final day: HDFC Sky 132.64× at 5:08 PM; IPOGuru 132.55× (retail 82.15×); Entrackr 132×+. QIB about 143.6× and NII about 146.4× across reports. Two or more outlets agree. ' + NEEDSUB }
    }),
    base({
      id: 'govindah', name: 'Govindah Nutrition Ltd', short: 'Govindah Nutrition', sector: 'Nutrition products', board: 'SME (BSE SME)', exch: 'BSE SME',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([169, 178], 'ipp', T, 'verified', { note: X2 }), lot: F(800, 'ipp', T, 'verified', { note: X2 + ' Minimum application is 2 lots (1,600 shares, ₹2,84,800).' }),
      size: F(72.08, 'ipp', T, 'verified', { note: X2 }),
      lead: 'Corpwis Advisors',
      gmp: { now: G(1, 'alphave17', '2026-12-17 12:00', 178, 'Tracker list, 17 Dec (time not stated).', 'Alphave also showed ₹1 at 9:20 PM on 16 Dec. Peak was ₹34 on 14 Dec. Lists tomorrow on BSE SME.'), alt: [A(1, 'alphave', '2026-12-16 21:20')], hist: [['12 Dec 2:24 PM', 20], ['13 Dec 11:45 AM', 19], ['14 Dec', 34], ['16 Dec', 1], ['17 Dec', 1]] },
      sub: { asof: '2026-12-15 17:00', s: 'iggov', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 3.88], ['NII', 1.92], ['Retail', 2.18]], total: 2.13, note: 'Final 2.13× (QIB 3.88×, NII 1.92×, retail 2.18×) from one tracker page dated 16 Dec. Single outlet. ' + NEEDSUB }
    }),
    ...[
      ['svatantra', 'Svatantra Microfin', 'Microfinance NBFC', '2026-12-16', null, 2116.21],
      ['sillverton', 'Sillverton Industries', 'Industrial', '2026-12-16', '2026-12-18', 425],
      ['applcont', 'Appl Containers', 'Packaging', '2026-12-17', '2026-12-21', 306.72],
      ['anjali', 'Anjali Labtech', 'Laboratory products', '2026-12-18', '2026-12-22', 1225]
    ].map(([id, n, sec, o, c, sz]) => base({
      id, name: n, short: n, sector: sec, board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: o, close: c, allot: null, list: null },
      band: NA('Price band not yet announced', 'Exchange notice or price-band advertisement'),
      lot: NA('Set with the price band', 'Exchange notice'),
      size: F(sz, 'gr', '2026-12-12 09:00', 'estimated', { note: X1 }),
      lead: 'Not captured yet'
    }))
  ];
  const sv = ipos.find(i => i.id === 'svatantra');
  sv.dates = { open: '2026-12-16', close: '2026-12-18', allot: '2026-12-21', list: '2026-12-23' };
  sv.size = F(2116.21, 'gr', '2026-12-12 09:00', 'conflict', { note: 'Goodreturns reports ₹2,116.21 Cr; GMP IPO Watch and other trackers report ₹3,000 Cr (fresh ₹1,500 Cr + OFS ₹1,500 Cr). Confirm against the RHP.' });
  sv.lead = 'Axis Capital (as reported)';
  const up = (id, lo, hi, lot, src, t, more = '') => { const i = ipos.find(x => x.id === id); i.band = F([lo, hi], src, t, 'estimated', { note: 'Single outlet so far. ' + more }); if (lot) i.lot = F(lot, src, t, 'estimated', { note: 'Single outlet so far.' }); return i; };
  up('svatantra', 104, 110, null, 'upx2', '2026-12-12 18:00', 'Lot size not yet reported.');
  sv.size = F(2116.21, 'upx2', '2026-12-12 18:00', 'verified', { note: 'Upstox and Goodreturns agree on ₹2,116.21 Cr. Some trackers still show ₹3,000 Cr (₹1,500 Cr fresh + ₹1,500 Cr OFS), likely the draft-stage size.' });
  const sl = up('sillverton', 68, 72, 208, 'ys', '2026-12-12 18:00');
  sl.dates = { open: '2026-12-16', close: '2026-12-18', allot: '2026-12-21', list: '2026-12-23' };
  sl.size = F(425, 'ys', '2026-12-12 18:00', 'verified', { note: 'YourStory (PTI) and Goodreturns agree on ₹425 Cr.' });
  const ac = up('applcont', 774, 819, 18, 'upx2', '2026-12-12 18:00');
  ac.size = F(306.72, 'upx2', '2026-12-12 18:00', 'verified', { note: 'Upstox and Goodreturns agree on ₹306.72 Cr.' });
  ipos.find(i => i.id === 'sillverton').gmp = { now: STALE(6, 'ipomarket', '2026-12-18 11:30', 72, 'No Sillverton GMP report found on 19 Dec (weekend).'), alt: [], hist: [['11 Dec', 10], ['12 Dec', 7], ['15 Dec 4:37 PM', 8.5], ['15 Dec evening', 8], ['16 Dec 5:02 PM', 6], ['17 Dec 5:15 PM', 6], ['18 Dec 11:30 AM', 6]] };
  ipos.find(i => i.id === 'sillverton').sub = { asof: '2026-12-18 17:00', s: 'ipogurusil', label: 'Final (Day 3 close)', st: 'estimated', rows: [['NII', 16.18], ['Retail', 6.09]], total: 7.47, note: 'IPOGuru reports a final 7.47× (NII 16.18×, retail 6.09×; QIB not stated). Other reports are intraday: 5.78× at 3:10 PM (QIB 2.34×), Zee Business 4.35×, NewsBytes 3.81×. Only one outlet gives a full-close figure, so this is not verified. ' + NEEDSUB };
  ipos.find(i => i.id === 'svatantra').sub = { asof: '2026-12-18 17:00', s: 'reutsvat', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 2.53], ['NII', 0.45], ['Retail', 0.4]], total: 1.02, note: 'Final: Reuters reports bids for 14.59 Cr shares vs 14.28 Cr offered (about 1.02×; QIB 2.53×, NII 0.45×, retail 0.40×). NewsBytes 1.02×. Two outlets agree. Retail and NII undersubscribed. ' + NEEDSUB };
  ipos.find(i => i.id === 'svatantra').gmp = { now: STALE(1, 'alphavesvat', '2026-12-18 15:30', 110, 'Last report ₹1 at 3:30 PM on 18 Dec; nothing newer found.'), alt: [], hist: [['14 Dec', 8], ['15 Dec', 3], ['16 Dec', 2], ['17 Dec', 1], ['18 Dec 3:30 PM', 1]] };
  ipos.find(i => i.id === 'applcont').gmp = { now: G(24, 'ipotrack', '2026-12-19 15:45', 819, 'IPOTrack, 19 Dec 3:45 PM.', 'IPOMarket ₹26 at 11:45 AM on 19 Dec. Closes Mon 21 Dec.'), alt: [A(26, 'ipomktappl', '2026-12-19 11:45')], hist: [['15 Dec', 18], ['15–16 Dec', 24], ['17 Dec', 26], ['18 Dec', 26], ['19 Dec 3:45 PM', 24]] };
  ipos.find(i => i.id === 'applcont').sub = { asof: '2026-12-18 17:07', s: 'hdfcappl2', label: 'Day 2 close', st: 'estimated', rows: [['QIB', 10.71], ['NII', 0.71], ['Retail', 1.04]], total: 3.73, note: 'Day 2: HDFC Sky 3.73× at 5:07 PM (QIB 10.71×, NII 0.71×, retail 1.04×); another tracker quoted 3.74×. Day 1 closed 3.26× (HDFC Sky). One named outlet for the close. Closes Mon 21 Dec. ' + NEEDSUB };
  ipos.find(i => i.id === 'applcont').dates = { open: '2026-12-17', close: '2026-12-21', allot: '2026-12-22', list: '2026-12-24' };
  const an = ipos.find(i => i.id === 'anjali');
  an.dates = { open: '2026-12-18', close: '2026-12-22', allot: null, list: null };
  an.dates = { open: '2026-12-18', close: '2026-12-22', allot: '2026-12-23', list: '2026-12-28' };
  an.band = F([512, 539], 'ipoguruanj', '2026-12-16 12:00', 'verified', { note: 'IPOGuru and Groww agree on ₹512–539. Exchange confirmation pending.' });
  an.lot = F(27, 'ipoguruanj', '2026-12-16 12:00', 'verified', { note: 'IPOGuru and Groww agree: 27 shares (₹14,553 at the upper band).' });
  an.size = F(1100, 'growwanj', '2026-12-16 12:00', 'estimated', { note: 'Now reported as ₹1,100 Cr (fresh ₹925 Cr + OFS ₹175 Cr), down from ₹1,225 Cr reported on 12 Dec. Confirm against the RHP.' });
  an.anchor = F(330, 'airanj', '2026-12-17 20:00', 'verified', { note: 'AIR News and Matrix News agree: ₹330 Cr from 35 anchors at ₹539 (61,22,447 shares), including Goldman Sachs, ADIA and Blackstone.' });
  an.gmp = { now: G(266, 'ipomktanj', '2026-12-19 19:02', 539, 'IPOMarket, 19 Dec 7:02 PM.', 'Same tracker showed ₹275 at 3:00 PM (counted once). Down from ₹303 on 18 Dec. No second tracker dated in the last 24 h.'), alt: [], hist: [['14 Dec', 209], ['16 Dec', 295], ['17 Dec 10:30 AM', 303], ['18 Dec 3:32 PM', 303], ['19 Dec 3:00 PM', 275], ['19 Dec 7:02 PM', 266]] };
  an.sub = { asof: '2026-12-18 17:00', s: 'ipomktanj', label: 'Day 1 close (one tracker)', st: 'estimated', rows: [['Retail', 3.12]], total: 3.09, note: 'One tracker reports 3.09× for 18 Dec (retail 3.12×), likely the Day 1 close. Earlier, two outlets agreed on 1.53× at 1:17 PM (Upstox, NSE data; Kotak Neo 1.54×). Close not confirmed by a second outlet. Bidding resumes Mon 21 Dec, closes Tue 22 Dec. ' + NEEDSUB };

  // Listing results (NSE opening price, two outlets) and the last GMP before listing
  const lal = ipos.find(i => i.id === 'lalbaba'); lal.listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(530.05, 'hdfclal', '2026-12-17 10:00', 'verified', { note: 'NSE open ₹530.05 (+25.6%), HDFC Sky and Upstox agree; BSE open ₹530.50 (Business Standard). Last GMP ₹102 implied ₹524.' }) };
  const fib = ipos.find(i => i.id === 'fibe'); fib.listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(177.95, 'bufibe', '2026-12-17 10:00', 'verified', { note: 'NSE open ₹177.95 (−0.6%), Business Upturn and other outlets agree; BSE open ₹175.10 (−2.2%, Inc42). Last GMP ₹2.25 implied ₹181.25.' }) };
  const atm = ipos.find(i => i.id === 'atomberg'); atm.listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(166, 'itvatom', '2026-12-18 10:00', 'verified', { note: 'NSE open ₹166 (+30.7%), India TV and Upstox agree; BSE ₹164.90. Last GMP ₹49 implied ₹176.' }) };
  const oy = ipos.find(i => i.id === 'oyo'); oy.listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(13.5, 'hdfcoyol', '2026-12-18 10:00', 'verified', { note: 'NSE and BSE open ₹13.50 (+3.85%), HDFC Sky, Angel One and Groww agree. Last GMP ₹0 implied ₹13. Now trades as PRISMOYO.' }) };
  const gv = ipos.find(i => i.id === 'govindah'); gv.listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(142.4, 'hdfcgov', '2026-12-18 10:00', 'estimated', { note: 'BSE SME open ₹142.40 (−20%), one outlet only (HDFC Sky); not yet added to the track record until a second outlet confirms. Last GMP ₹1 implied ₹179.' }) };
  const track = [
    ['Lalbaba Engineering', 'Mainboard', 422, 102, 530.05],
    ['Fibe (Social Worth)', 'Mainboard', 179, 2.25, 177.95],
    ['Atomberg Technologies', 'Mainboard', 127, 49, 166],
    ['OYO (Oravel Stays)', 'Mainboard', 13, 0, 13.5]
  ];

  const UPN = 'Bidding 22–24 Dec per Upstox and the Zerodha IPO calendar; band and lot from Upstox and trackers (single attributable outlet).';
  for (const [id, n, sec, lo, hi, lot, sz, src] of [
    ['sagar', 'Sagar Defence Engineering', 'Defence and unmanned systems', 93, 98, 153, null, 'upxnext'],
    ['krishna', 'Krishna Buildspace', 'Real estate and construction services', 129, 136, 110, 134.64, 'upxnext'],
    ['supreet', 'Supreet Chemicals', 'Specialty chemicals', 134, 142, 105, 400, 'ipocsup']
  ]) ipos.push(base({
    id, name: n, short: n, sector: sec, board: 'Mainboard', exch: 'NSE, BSE',
    dates: { open: '2026-12-22', close: '2026-12-24', allot: null, list: null },
    band: F([lo, hi], src, '2026-12-18 18:00', 'estimated', { note: UPN }),
    lot: F(lot, src, '2026-12-18 18:00', 'estimated', { note: id === 'sagar' ? 'One aggregator lists 152 shares. Check the RHP.' : 'Single outlet so far.' }),
    size: sz ? F(sz, src, '2026-12-18 18:00', 'estimated', { note: id === 'supreet' ? 'Pure fresh issue of ₹400 Cr (IPO Central).' : 'Single outlet so far.' }) : NA('Issue size not captured yet', 'RHP or exchange notice'),
    lead: 'Not captured yet'
  }));

  ipos.find(i => i.id === 'krishna').gmp = { now: G(7, 'ipomktup', '2026-12-19 12:00', 136, 'IPOMarket upcoming list, 19 Dec (time not stated).', 'Single source, before opening.'), alt: [], hist: [['19 Dec', 7]] };
  ipos.find(i => i.id === 'krishna').dates.list = '2026-12-30';
  ipos.find(i => i.id === 'supreet').gmp = { now: G(7, 'ipomktup', '2026-12-19 12:00', 142, 'IPOMarket upcoming list, 19 Dec (time not stated).', 'Single source, before opening.'), alt: [], hist: [['19 Dec', 7]] };
  ipos.find(i => i.id === 'supreet').size = F(400, 'ipocsup', '2026-12-18 18:00', 'conflict', { note: 'IPO Central reports a pure fresh issue of ₹400 Cr; another tracker shows ₹423.88 Cr. Confirm against the RHP.' });

  // Added 20 Dec: three mainboard issues open 17–21 Dec that earlier discovery searches missed
  const D17 = { open: '2026-12-17', close: '2026-12-21', allot: '2026-12-22', list: '2026-12-24' };
  ipos.push(base({
    id: 'carlsberg', name: 'Carlsberg India Ltd', short: 'Carlsberg India', sector: 'Beverages (beer)', board: 'Mainboard', exch: 'NSE, BSE', dates: { ...D17 },
    band: F([404, 425], 'itvcarl', '2026-12-17 09:00', 'verified', { note: 'India TV and SMC agree on ₹404–425.' }),
    lot: F(35, 'smccarl', '2026-12-17 09:00', 'verified', { note: '35 shares (₹14,875 at the upper band); trackers agree.' }),
    size: F(3672.8, 'ipomktcarl', '2026-12-19 12:00', 'estimated', { note: 'Entirely an offer for sale (no fresh issue). Single tracker for the exact size.' }),
    fresh: F(0, 'ipomktcarl', '2026-12-19 12:00', 'estimated', { note: 'No fresh issue reported.' }),
    lead: 'Not captured yet',
    gmp: { now: G(90, 'alphavecarl', '2026-12-19 20:55', 425, 'Alphave, 19 Dec 8:55 PM.', 'Other trackers ₹91 and ₹88.50 on 19 Dec; IPOTrack headline ₹98 earlier (not counted, undated).'), alt: [A(91, 'ipomktcarl', '2026-12-19 12:00'), A(88.5, 'gmpagg', '2026-12-19 12:00')], hist: [['19 Dec', 90]] },
    sub: { asof: '2026-12-18 17:00', s: 'ipomktcarl', label: 'Day 2 close', st: 'estimated', rows: [['QIB', 0.28], ['NII', 5.44], ['Retail', 2.15]], total: 2.32, note: 'Trackers report 2.32× after Day 2 (QIB 0.28×, NII 5.44×, retail 2.15×). One page still shows 1.68× (earlier). No news outlet figure yet. ' + NEEDSUB }
  }));
  ipos.push(base({
    id: 'polo', name: 'Hotel Polo Towers Ltd', short: 'Hotel Polo Towers', sector: 'Hotels', board: 'Mainboard', exch: 'NSE, BSE', dates: { ...D17 },
    band: F([255, 268], 'ipomktpolo', '2026-12-19 12:00', 'verified', { note: 'IPOMarket and IPO Bulletin agree on ₹255–268.' }),
    lot: F(55, 'ipobulpolo', '2026-12-19 12:00', 'verified', { note: '55 shares (₹14,740); two trackers agree.' }),
    size: F(430.74, 'ipomktpolo', '2026-12-19 12:00', 'conflict', { note: 'Sources give ₹430.74 Cr and ₹418 Cr. Confirm against the RHP.' }),
    lead: 'Not captured yet',
    sub: { asof: '2026-12-18 17:00', s: 'ipomktpolo', label: 'Day 2 close', st: 'estimated', rows: [], total: 0.09, note: 'Trackers show 0.06–0.09× after Day 2. Weak demand. No category split or news outlet figure. ' + NEEDSUB }
  }));
  ipos.push(base({
    id: 'ujin', name: 'Ujin Pharma Ltd', short: 'Ujin Pharma', sector: 'Pharmaceuticals', board: 'Mainboard', exch: 'NSE, BSE', dates: { ...D17 },
    band: F([145, 153], 'ipomktujin', '2026-12-19 12:00', 'verified', { note: 'IPOMarket and Multibagg agree on ₹145–153.' }),
    lot: F(90, 'mbujin', '2026-12-19 12:00', 'estimated', { note: 'Minimum application 90 shares; single outlet.' }),
    size: F(293, 'ipomktujin', '2026-12-19 12:00', 'estimated', { note: 'Fresh issue plus offer for sale; single outlet for the size.' }),
    lead: 'Not captured yet',
    gmp: { now: G(5.5, 'ipomktujin', '2026-12-19 12:00', 153, 'Tracker, 19 Dec (time not stated).', 'Single source.'), alt: [], hist: [['19 Dec', 5.5]] },
    sub: { asof: '2026-12-18 17:00', s: 'ipomktujin', label: 'Day 2 close', st: 'estimated', rows: [], total: 1.41, note: 'One tracker 1.41×, another 1.15× (Day 2). Not cross-checked. ' + NEEDSUB }
  }));

  // 20 Dec evening: tracker GMPs and this week's SME issues
  const IP = id => ipos.find(i => i.id === id);
  IP('carlsberg').gmp = { now: G(89, 'alphave20', '2026-12-20 18:00', 425, 'Alphave, 20 Dec 6:00 PM.', 'IPOMarket also ₹89. Was ₹90 on 19 Dec. IPOTrack ₹98 is from 17 Dec (not counted).'), alt: [A(89, 'ipomkt20', '2026-12-20 12:00')], hist: [['19 Dec', 90], ['20 Dec', 89]] };
  IP('ujin').gmp = { now: G(6, 'alphave20', '2026-12-20 18:00', 153, 'Alphave, 20 Dec 6:00 PM.', 'Single source.'), alt: [], hist: [['19 Dec', 5.5], ['20 Dec', 6]] };
  IP('applcont').gmp = { now: G(31, 'alphave20', '2026-12-20 18:00', 819, 'Alphave, 20 Dec 6:00 PM.', 'Single source; 19 Dec reports (₹24–26) are now older than 24 h. Closes Mon 21 Dec.'), alt: [], hist: [['15 Dec', 18], ['15–16 Dec', 24], ['17 Dec', 26], ['18 Dec', 26], ['19 Dec 3:45 PM', 24], ['20 Dec', 31]] };
  IP('anjali').gmp = { now: G(266, 'alphave20', '2026-12-20 18:00', 539, 'Alphave, 20 Dec 6:00 PM.', 'IPOMarket also ₹266. Older pages show ₹275–303 (not counted). Closes Tue 22 Dec.'), alt: [A(266, 'ipomkt20', '2026-12-20 12:00')], hist: [['14 Dec', 209], ['16 Dec', 295], ['17 Dec 10:30 AM', 303], ['18 Dec 3:32 PM', 303], ['19 Dec 7:02 PM', 266], ['20 Dec', 266]] };
  IP('krishna').gmp = { now: G(7, 'alphave20', '2026-12-20 18:00', 136, 'Alphave, 20 Dec 6:00 PM.', 'Single source, before opening.'), alt: [], hist: [['19 Dec', 7], ['20 Dec', 7]] };
  IP('krishna').size = F(134.64, 'readerwk', '2026-12-20 12:00', 'verified', { note: 'The Reader and Upstox agree on ₹134.64 Cr.' });
  IP('supreet').gmp = { now: G(10, 'alphave20', '2026-12-20 18:00', 142, 'Alphave, 20 Dec 6:00 PM.', 'Single source, before opening. Up from ₹7 on 19 Dec.'), alt: [], hist: [['19 Dec', 7], ['20 Dec', 10]] };
  IP('sagar').gmp = { now: G(4.5, 'alphave20', '2026-12-20 18:00', 98, 'Alphave, 20 Dec 6:00 PM.', 'Single source. A 17 Dec listing of ₹26 is rejected as an outlier.'), alt: [], hist: [['20 Dec', 4.5]] };
  IP('sagar').size = F(3409.29, 'readerwk', '2026-12-20 12:00', 'estimated', { note: 'One outlet reports ₹3,409.29 Cr; this looks large for a ₹93–98 band and is unconfirmed. Check the RHP.' });
  for (const [id, n, sz, up] of [['neptune', 'Neptune Holidays', 33.18, 72], ['ecofuel', 'Ecofuel Systems India', 64.83, null]]) ipos.push(base({
    id, name: n, short: n, sector: 'Not captured yet', board: 'SME (BSE SME)', exch: 'BSE SME',
    dates: { open: '2026-12-21', close: '2026-12-23', allot: id === 'ecofuel' ? '2026-12-24' : null, list: null },
    band: NA(up ? 'Full band not captured; one tracker shows an upper price of ₹' + up : 'Price band not captured yet', 'Exchange notice or two outlets'),
    lot: NA('Lot size not captured yet', 'Exchange notice'),
    size: F(sz, 'outlookwk', '2026-12-20 12:00', 'estimated', { note: 'Outlook Money; dates 21–23 Dec also on Angel One\'s list.' }),
    lead: 'Not captured yet'
  }));

  // 21 Dec morning
  IP('carlsberg').gmp = { now: G(89, 'alphave20', '2026-12-20 18:00', 425, 'Alphave, 20 Dec 6:00 PM.', 'IPOMarket ₹89 (4:02 PM), IPOMaster ₹90, IPO360 ₹93, all 20 Dec. A page showing 0.80× subscription is stale and ignored. Closes today.'), alt: [A(89, 'ipomkt20', '2026-12-20 16:02'), A(90, 'ipomastercarl', '2026-12-20 12:00'), A(93, 'ipo360carl', '2026-12-20 12:00')], hist: [['19 Dec', 90], ['20 Dec', 89]] };
  IP('anjali').gmp = { now: G(266, 'ipomkt20', '2026-12-20 23:32', 539, 'IPOMarket, 20 Dec 11:32 PM.', 'Alphave and IPOMaster also ₹266. Closes Tue 22 Dec.'), alt: [A(266, 'alphave20', '2026-12-20 18:00'), A(266, 'ipomasteranj', '2026-12-20 12:00')], hist: [['14 Dec', 209], ['16 Dec', 295], ['17 Dec 10:30 AM', 303], ['18 Dec 3:32 PM', 303], ['19 Dec 7:02 PM', 266], ['20 Dec 11:32 PM', 266]] };
  IP('anjali').sub = { asof: '2026-12-18 17:00', s: 'ipowizanj', label: 'Day 1 close (trackers)', st: 'estimated', rows: [['NII', 7.12], ['Retail', 3.12]], total: 3.09, note: 'Two trackers report 3.06–3.09× after Day 1 (NII 7.12×, retail 3.12×, QIB 0.01×). Not yet in a news report. Day 2 bidding is today (Mon); closes Tue. ' + NEEDSUB };
  IP('sillverton').gmp = { now: G(2, 'ipomastersil', '2026-12-20 12:00', 72, 'IPOMaster, 20 Dec (time not stated).', 'Single source; down from ₹6 on 18 Dec. Lists Wed 23 Dec.'), alt: [], hist: [['11 Dec', 10], ['12 Dec', 7], ['15 Dec evening', 8], ['17 Dec 5:15 PM', 6], ['18 Dec 11:30 AM', 6], ['20 Dec', 2]] };
  IP('svatantra').gmp = { now: G(1.5, 'alphave20', '2026-12-20 18:00', 110, 'Alphave, 20 Dec 6:00 PM.', 'Single source. A page showing ₹9 labels the issue as upcoming and is rejected as stale. Lists Wed 23 Dec.'), alt: [], hist: [['14 Dec', 8], ['15 Dec', 3], ['16 Dec', 2], ['17 Dec', 1], ['20 Dec', 1.5]] };
  IP('sagar').gmp = { now: G(4.5, 'alphave20', '2026-12-20 18:00', 98, 'Alphave, 20 Dec 6:00 PM.', 'IPOMaster also ₹4.50. Opens Tue.'), alt: [A(4.5, 'ipomastersag', '2026-12-20 12:00')], hist: [['20 Dec', 4.5]] };
  IP('supreet').gmp = { now: G(10, 'alphave20', '2026-12-20 18:00', 142, 'Alphave, 20 Dec 6:00 PM.', 'IPOMaster also ₹10. Opens Tue.'), alt: [A(10, 'ipomastersup', '2026-12-20 12:00')], hist: [['19 Dec', 7], ['20 Dec', 10]] };
  IP('polo').gmp = { now: G(0, 'gmptodaypolo', '2026-12-20 12:00', 268, 'GMPToday, 20 Dec: no premium quoted across 6 trackers.', 'IPO GMP Status also ₹0. Closes today. One source gives the band as ₹235–268 (rejected; others agree on ₹255–268).'), alt: [A(0, 'gmpagg', '2026-12-20 12:00')], hist: [['14 Dec', 0], ['20 Dec', 0]] };
  { const n = IP('neptune'); n.band = F([68, 72], 'mbnep', '2026-12-20 12:00', 'verified', { note: 'Multibagg and Kotak Neo agree on ₹68–72.' }); n.lot = F(1600, 'mbnep', '2026-12-20 12:00', 'estimated', { note: 'Most sources: 1,600 shares a lot, 2 lots minimum (one says 3,200 minimum, which is the same).' }); n.size = F(33.18, 'mbnep', '2026-12-20 12:00', 'verified', { note: 'Fresh ₹26.68 Cr + OFS ₹6.50 Cr. Outlook Money and Multibagg agree on ₹33.18 Cr.' }); n.sector = 'Travel'; n.dates.list = '2026-12-29'; }
  { const e = IP('ecofuel'); e.band = F([102, 108], 'inshortswk', '2026-12-20 12:00', 'estimated', { note: 'Single outlet so far.' }); e.board = 'SME (NSE Emerge)'; e.exch = 'NSE Emerge'; e.size = F(64.83, 'outlookwk', '2026-12-20 12:00', 'verified', { note: 'Outlook Money and Inshorts agree on ₹64.83 Cr, all fresh issue.' }); }

  // 21 Dec evening: four issues closed
  IP('carlsberg').sub = { asof: '2026-12-21 17:04', s: 'hdfccarl3', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 178], ['NII', 46.57], ['Retail', 7.83]], total: 64.75, note: 'Final: 64.75× at 5:04 PM (QIB 178×, NII 46.57×, retail 7.83×). HDFC Sky, IPOGuru and Lapaas Voice agree. A 5.54× report (Dynamite News) conflicts and is rejected as an early snapshot. ' + NEEDSUB };
  IP('carlsberg').gmp = { now: G(96, 'alphave21', '2026-12-21 17:10', 425, 'Tracker list, 21 Dec 5:10 PM.', 'IPOWiz ₹95, IPOMaster ₹92 and another tracker ₹88 on 21 Dec. Rose after the 64.75× close. Lists Thu 24 Dec.'), alt: [A(95, 'ipowizcarl', '2026-12-21 12:00'), A(92, 'ipomastercarl', '2026-12-21 12:00'), A(88, 'gmpagg', '2026-12-21 12:00')], hist: [['19 Dec', 90], ['20 Dec', 89], ['21 Dec 5:10 PM', 96]] };
  IP('applcont').sub = { asof: '2026-12-21 17:09', s: 'hdfcappl3', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 12.43], ['NII', 11.86], ['Retail', 4.91]], total: 8.55, note: 'HDFC Sky 8.55× at 5:09 PM (QIB 12.43×, NII 11.86×, retail 4.91×). Other figures (4.17–4.87×) are from the morning. One outlet for the close. ' + NEEDSUB };
  IP('applcont').gmp = { now: G(29, 'ipomasterappl', '2026-12-21 12:00', 819, 'IPOMaster, 21 Dec (time not stated).', 'Single source in the last 24 h. Lists Thu 24 Dec.'), alt: [], hist: [['15 Dec', 18], ['17 Dec', 26], ['19 Dec 3:45 PM', 24], ['20 Dec', 31], ['21 Dec', 29]] };
  IP('ujin').sub = { asof: '2026-12-21 17:54', s: 'angelujin', label: 'Final (Day 3 close)', st: 'estimated', rows: [], total: 9.69, note: 'Angel One 9.69× at 5:54 PM. At 4:02 PM: 9.27× (QIB 14.38×, NII 16.16×, retail 3.39×). A ScanX 1.58× figure conflicts and is rejected as stale. One outlet for the close. ' + NEEDSUB };
  IP('polo').sub = { asof: '2026-12-21 17:08', s: 'hdfcpolo3', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 2.14], ['NII', 1.53], ['Retail', 0.36]], total: 1.12, note: 'HDFC Sky 1.12× at 5:08 PM (QIB 2.14×, NII 1.53×, retail 0.36×). Just covered; retail undersubscribed. One outlet. ' + NEEDSUB };
  IP('anjali').sub = { asof: '2026-12-21 16:02', s: 'alphave21', label: 'Day 2 (Mon, 4:02 PM)', st: 'estimated', rows: [['QIB', 0.21], ['NII', 39.97], ['Retail', 10.78]], total: 14.02, note: 'Alphave 14.02× at 4:02 PM (QIB 0.21×, NII 39.97×, retail 10.78×); IPOMaster shows 9.75× (time not stated). Trackers only. QIB bids usually arrive on the last day. Closes Tue 22 Dec. ' + NEEDSUB };
  IP('anjali').gmp = { now: G(253, 'alphave21', '2026-12-21 15:55', 539, 'Alphave, 21 Dec 3:55 PM.', 'IPOMarket ₹266 at 11:32 PM on 20 Dec. Easing from ₹303 on 18 Dec. Closes tomorrow.'), alt: [A(266, 'ipomkt20', '2026-12-20 23:32')], hist: [['14 Dec', 209], ['16 Dec', 295], ['17 Dec', 303], ['18 Dec', 303], ['19 Dec', 266], ['20 Dec', 266], ['21 Dec 3:55 PM', 253]] };
  IP('svatantra').gmp = { now: G(1.5, 'ipomastersvat', '2026-12-21 09:30', 110, 'IPOMaster, 21 Dec 9:30 AM.', 'Single source. Lists Wed 23 Dec.'), alt: [], hist: [['14 Dec', 8], ['16 Dec', 2], ['17 Dec', 1], ['20 Dec', 1.5], ['21 Dec', 1.5]] };
  IP('sillverton').gmp = { now: G(2, 'alphave21', '2026-12-21 15:30', 72, 'Alphave, 21 Dec 3:30 PM.', 'Single source. Down from ₹6 last week. Lists Wed 23 Dec.'), alt: [], hist: [['11 Dec', 10], ['15 Dec', 8], ['17 Dec', 6], ['18 Dec', 6], ['20 Dec', 2], ['21 Dec', 2]] };
  IP('krishna').gmp = { now: G(7, 'alphave21', '2026-12-21 15:30', 136, 'Alphave, 21 Dec 3:30 PM.', 'Single source. Opens tomorrow.'), alt: [], hist: [['19 Dec', 7], ['20 Dec', 7], ['21 Dec', 7]] };
  IP('supreet').gmp = { now: G(10, 'alphave21', '2026-12-21 15:30', 142, 'Alphave, 21 Dec 3:30 PM.', 'Single source today. Opens tomorrow.'), alt: [], hist: [['19 Dec', 7], ['20 Dec', 10], ['21 Dec', 10]] };
  IP('sagar').gmp = { now: G(3.75, 'ipomastersag', '2026-12-21 12:00', 98, 'IPOMaster, 21 Dec.', 'Pocketly ₹3.50. Easing from ₹4.50. Opens tomorrow.'), alt: [A(3.5, 'pocketlysag', '2026-12-21 12:00')], hist: [['20 Dec', 4.5], ['21 Dec', 3.75]] };
  IP('ecofuel').gmp = { now: G(10, 'alphave21', '2026-12-21 15:30', 108, 'Alphave, 21 Dec 3:30 PM.', 'Single source.'), alt: [], hist: [['21 Dec', 10]] };

  // 22 Dec morning
  IP('anjali').sub = { asof: '2026-12-21 17:31', s: 'scanxanj', label: 'Day 2 close (Mon)', st: 'verified', rows: [['QIB', 0.22], ['NII', 43.02], ['Retail', 11.24]], total: 15.04, note: 'ScanX 15.04× at 5:31 PM; IPO Guide 15.12×. Two outlets within 1%. Category split from The IPO List at 4:42 PM (14.9×). QIB bids still due on the last day. Closes today 5 PM. ' + NEEDSUB };
  IP('anjali').gmp = { now: G(245, 'alphave21', '2026-12-21 20:05', 539, 'Alphave, 21 Dec 8:05 PM.', 'Same tracker ₹253 at 3:55 PM (counted once). IPOMarket ₹266 is from 20 Dec. Steady slide from ₹303 on 18 Dec, still green.'), alt: [], hist: [['14 Dec', 209], ['17 Dec', 303], ['18 Dec', 303], ['19 Dec', 266], ['20 Dec', 266], ['21 Dec 3:55 PM', 253], ['21 Dec 8:05 PM', 245]] };
  IP('carlsberg').gmp = { now: G(96, 'alphave21', '2026-12-21 17:10', 425, 'Tracker list, 21 Dec 5:10 PM.', 'Other 21 Dec reports: IPOWiz ₹95, IPOMaster ₹88, one at ₹87 (3:30 PM) and one at ₹107. Trackers differ by ₹19, all green (20.5–25.2%). A 43.53× subscription page is stale; final 64.75× stands. Allotment today, lists Thu.'), alt: [A(95, 'ipowizcarl', '2026-12-21 12:00'), A(88, 'ipomastercarl', '2026-12-21 12:00'), A(107, 'gmpagg', '2026-12-21 12:00')], hist: [['19 Dec', 90], ['20 Dec', 89], ['21 Dec', 96]] };
  IP('supreet').gmp = { now: G(10, 'alphave21', '2026-12-21 15:30', 142, 'Alphave, 21 Dec 3:30 PM.', 'IPOMaster ₹12 and another tracker ₹6.50. Trackers differ by ₹5.50, all red. Opens today.'), alt: [A(12, 'ipomastersup', '2026-12-21 12:00'), A(6.5, 'gmpagg', '2026-12-21 12:00')], hist: [['19 Dec', 7], ['20 Dec', 10], ['21 Dec', 10]] };
  IP('sagar').gmp = { now: G(3.75, 'ipomastersag', '2026-12-21 12:00', 98, 'IPOMaster, 21 Dec.', 'Another tracker ₹4.25, Pocketly ₹3.50. Three within ₹0.75. Opens today.'), alt: [A(4.25, 'ipo360gmp', '2026-12-21 12:00'), A(3.5, 'pocketlysag', '2026-12-21 12:00')], hist: [['20 Dec', 4.5], ['21 Dec', 3.75]] };
  IP('sagar').size = F(3409.5, 'indmoneywk', '2026-12-21 12:00', 'verified', { note: 'INDmoney: ₹3,409.5 Cr (fresh ₹1,200 Cr + OFS ₹2,209.5 Cr); The Reader ₹3,409.29 Cr. Two outlets agree within rounding.' });
  IP('sagar').fresh = F(1200, 'indmoneywk', '2026-12-21 12:00', 'estimated', { note: 'Single outlet.' });
  IP('sagar').ofs = F(2209.5, 'indmoneywk', '2026-12-21 12:00', 'estimated', { note: 'Single outlet.' });
  IP('sillverton').sub.note = 'IPOGuru reports a final 7.47× (NII 16.18×, retail 6.09×); another tracker says 5.31× at close. Intraday reports: 5.78× at 3:10 PM, 4.35×, 3.81×. Final not confirmed by a second outlet. ' + NEEDSUB;
  IP('sillverton').sub.st = 'conflict';

  // 22 Dec evening
  IP('anjali').sub = { asof: '2026-12-22 17:32', s: 'hdfcanj3', label: 'Final (closed Tue 5 PM)', st: 'verified', rows: [['QIB', 238.53], ['NII', 127.41], ['Retail', 26.53]], total: 108.72, note: 'HDFC Sky 108.62× at 4:51 PM; Chittorgarh (as quoted by search, not fetched) 108.72× at 5:32 PM with QIB 238.53×, NII 127.41×, retail 26.53×. Two outlets within 0.1%. Earlier same-day figures (36.7×, 56.7×) were intraday. ' + NEEDSUB };
  IP('anjali').gmp.now.note = 'Alphave, 21 Dec 8:05 PM. No fresh 22 Dec value found yet; due for refresh at 8 AM.';
  IP('carlsberg').gmp = { now: G(98, 'ipomktcarl', '2026-12-22 18:32', 425, 'IPOMarket, 22 Dec 6:32 PM.', 'Alphave ₹93 (1:25 PM), IPOMaster ₹95 (22 Dec). Three trackers within ₹5, all green. IPO360 ₹108 and an IPOMaster page at ₹110 set aside as outliers. Lists Thu 24 Dec.'), alt: [A(93, 'alphavecarl', '2026-12-22 13:25'), A(95, 'ipomastercarl22', '2026-12-22 12:00')], hist: [['19 Dec', 90], ['20 Dec', 89], ['21 Dec', 96], ['22 Dec', 98]] };
  IP('sagar').sub = { asof: '2026-12-22 16:58', s: 'hdfcsag1', label: 'Day 1 close (Tue)', st: 'estimated', rows: [['NII', 0.10], ['Retail', 0.43]], total: 0.11, note: 'HDFC Sky 0.11× at 4:58 PM; Alphave 0.06× at 12:52 PM (intraday). Final Day 1 total from one outlet. QIB not reported. ' + NEEDSUB };
  IP('sagar').gmp = { now: G(2.75, 'flicksag', '2026-12-22 10:55', 98, 'FlickOnClick, 22 Dec 10:55 AM.', 'Same day: IPOMarket ₹3, Alphave ₹1. Three trackers within ₹2, all red. Down from about ₹28 on 17 Dec.'), alt: [A(3, 'ipomktsag', '2026-12-22 12:00'), A(1, 'alphavesag', '2026-12-22 12:00')], hist: [['20 Dec', 4.5], ['21 Dec', 3.75], ['22 Dec', 2.75]] };
  IP('supreet').sub = { asof: '2026-12-22 17:04', s: 'hdfcsup1', label: 'Day 1 close (Tue)', st: 'estimated', rows: [['QIB', 1.42], ['NII', 0.68], ['Retail', 0.51]], total: 0.80, note: 'HDFC Sky 0.80× at 5:04 PM; another listing 0.757×. Within 6%, but the second outlet is unnamed in search, so kept as one source. ' + NEEDSUB };
  IP('supreet').gmp = { now: G(15, 'ipomktsup', '2026-12-22 16:32', 142, 'IPOMarket, 22 Dec 4:32 PM.', 'Search summary says several trackers show about ₹15, but only one is named. Up from ₹10. +10.6%, just in yellow.'), alt: [], hist: [['19 Dec', 7], ['20 Dec', 10], ['21 Dec', 10], ['22 Dec', 15]] };
  IP('krishna').gmp = { now: G(7, 'ipomktkri', '2026-12-22 12:00', 136, 'IPOMarket, 22 Dec.', 'Single source. Day 1 subscription reports conflict (0.02×, 0.10×, 0.53×), so none shown.'), alt: [], hist: [['21 Dec', 7], ['22 Dec', 7]] };
  IP('neptune').sub = { asof: '2026-12-22 17:06', s: 'hdfcnep2', label: 'Day 2 close (Tue)', st: 'estimated', rows: [], total: 0.09, note: 'HDFC Sky 0.09× at 5:06 PM. Other trackers 0.02–0.03× earlier in the day. Closes Wed. ' + NEEDSUB };
  IP('neptune').gmp = { now: G(0, 'alphave22', '2026-12-22 09:44', 72, 'Alphave, 22 Dec 9:44 AM.', 'Another tracker also shows 0%. Two agree, flat.'), alt: [A(0, 'gmpagg', '2026-12-22 12:00')], hist: [['22 Dec', 0]] };
  IP('ecofuel').sub = { asof: '2026-12-22 17:04', s: 'alphave22', label: 'Day 2 close (Tue)', st: 'estimated', rows: [['QIB', 4.35], ['NII', 1.22], ['Retail', 0.76]], total: 0.97, note: '0.97× at 5:04 PM from one tracker; another shows 0.43× (earlier snapshot). Closes Wed. ' + NEEDSUB };
  IP('ecofuel').gmp = { now: G(23, 'alphave22', '2026-12-22 16:45', 108, 'Tracker, 22 Dec 4:45 PM.', 'Other trackers still show ₹0. The two values conflict; treat with caution.'), alt: [A(0, 'gmpagg', '2026-12-22 12:00')], hist: [['21 Dec', 10], ['22 Dec', 23]] };
  IP('ecofuel').gmp.now.st = 'conflict';

  IP('carlsberg').registrar = 'MUFG Intime India (formerly Link Intime)'; // named by IPOMarket, IPOTrack and IPO360, 22 Dec

  // 23 Dec morning
  ipos.push(base({
    id: 'maharaja', name: 'Maharaja Polyfab', short: 'Maharaja Polyfab', sector: 'Not captured yet', board: 'SME', exch: 'SME platform to confirm',
    dates: { open: '2026-12-22', close: '2026-12-24', allot: null, list: null },
    band: NA('Price not confirmed: one IPO calendar shows a fixed price of ₹84', 'Exchange notice or a second outlet'),
    lot: NA('Lot size not captured yet', 'Exchange notice'),
    size: NA('Issue size not captured yet', 'Exchange notice or two outlets'),
    lead: 'Not captured yet'
  }));
  IP('maharaja').dates.note = 'News24 and ETV Bharat both list it as open 22–24 Dec.';
  IP('anjali').gmp = { now: G(271, 'ipomasteranj22', '2026-12-22 21:20', 539, 'IPOMaster, 22 Dec 9:20 PM.', 'IPOWiz ₹283 (1:25 PM) and IPOTrack ₹270, both 22 Dec. Three trackers within ₹13. Back up from ₹245 after the 108.7× close. Allotment today.'), alt: [A(283, 'ipowizanj22', '2026-12-22 13:25'), A(270, 'ipotrackanj', '2026-12-22 12:00')], hist: [['14 Dec', 209], ['17 Dec', 303], ['19 Dec', 266], ['21 Dec 3:55 PM', 253], ['21 Dec 8:05 PM', 245], ['22 Dec 9:20 PM', 271]] };
  IP('anjali').registrar = 'MUFG Intime India (formerly Link Intime)'; // Alphave and IPOWiz, 22 Dec
  IP('svatantra').gmp = { now: G(1.75, 'ipogurusvat22', '2026-12-22 18:00', 110, 'IPOGuru, 22 Dec.', 'IPOMarket ₹0.50 (5:32 PM) and IPOMaster ₹0.50, both 22 Dec. Three trackers within ₹1.25: near flat. Lists today. IPOGuru also gives 2.31× subscription, which conflicts with the verified 1.02×; not used.'), alt: [A(0.5, 'ipomktsvat', '2026-12-22 17:32'), A(0.5, 'ipomastersvat', '2026-12-22 12:00')], hist: [['14 Dec', 8], ['16 Dec', 2], ['20 Dec', 1.5], ['21 Dec', 1.5], ['22 Dec', 1.75]] };
  IP('supreet').gmp = { now: G(15, 'alphave22', '2026-12-22 21:20', 142, 'Alphave, 22 Dec 9:20 PM.', 'IPOMarket also ₹15 (4:32 PM). Two trackers agree. +10.6%, yellow.'), alt: [A(15, 'ipomktsup', '2026-12-22 16:32')], hist: [['19 Dec', 7], ['20 Dec', 10], ['21 Dec', 10], ['22 Dec', 15]] };
  IP('krishna').gmp = { now: G(10, 'ipomasterkri', '2026-12-22 18:00', 136, 'IPOMaster, 22 Dec.', 'IPOMarket ₹7 and Pocketly ₹0. Trackers differ by ₹10, all red.'), alt: [A(7, 'ipomktkri', '2026-12-22 12:00'), A(0, 'pocketlykri', '2026-12-22 12:00')], hist: [['21 Dec', 7], ['22 Dec', 10]] };
  IP('krishna').sub = { asof: '2026-12-22 17:00', s: 'ipomktkri', label: 'Day 1 close (Tue)', st: 'estimated', rows: [['QIB', 0.74], ['NII', 0.27], ['Retail', 0.51]], total: 0.53, note: 'IPOMarket after Day 1: 0.53× (QIB 0.74×, NII 0.27×, retail 0.51×). Earlier intraday pages showed 0.02× and 0.10×. One source. Day 2 today. ' + NEEDSUB };
  IP('neptune').sub = { asof: '2026-12-22 18:20', s: 'alphavenep', label: 'Day 2 close (Tue)', st: 'verified', rows: [['NII', 0.17], ['Retail', 0.05]], total: 0.08, note: 'Alphave 0.08× at 6:20 PM (NII 0.17×, retail 0.05×); HDFC Sky 0.09× at 5:06 PM. Two outlets agree. Closes today 5 PM. ' + NEEDSUB };
  IP('neptune').gmp = { now: G(0, 'alphave22', '2026-12-22 18:20', 72, 'Alphave, 22 Dec.', 'No grey-market premium on two trackers.'), alt: [A(0, 'gmpagg', '2026-12-22 12:00')], hist: [['22 Dec', 0]] };
  IP('neptune').dates.list = '2026-12-29';
  IP('ecofuel').gmp = { now: G(17, 'alphave22', '2026-12-22 21:20', 108, 'Tracker, late 22 Dec.', 'Same day: ₹23 (4:45 PM) and ₹0 on other trackers. Reports conflict; treat with caution. Closes today.'), alt: [A(23, 'alphave22', '2026-12-22 16:45'), A(0, 'gmpagg', '2026-12-22 12:00')], hist: [['21 Dec', 10], ['22 Dec 4:45 PM', 23], ['22 Dec late', 17]] };
  IP('ecofuel').gmp.now.st = 'conflict';

  // 23 Dec evening
  IP('svatantra').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(112, 'upxsvatl', '2026-12-23 10:00', 'verified', { note: 'NSE open ₹112 (+1.8%); BSE ₹112.10. Upstox, Business Standard, HDFC Sky and Groww agree. Last GMP ₹1.75 pointed to ~₹112: right on.' }) };
  IP('sillverton').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(71, 'upxsill', '2026-12-23 10:00', 'verified', { note: 'NSE open ₹71 (−1.4%); BSE ₹70.90. Upstox, IPOGuru and InvestorGain agree. Last GMP ₹2 (20 Dec) pointed to ~₹74.' }) };
  track.push(['Svatantra Microfin', 'Mainboard', 110, 1.75, 112], ['Sillverton Industries', 'Mainboard', 72, 2, 71]);
  IP('sagar').sub = { asof: '2026-12-23 17:04', s: 'hdfcsag2', label: 'Day 2 close (Wed)', st: 'verified', rows: [['QIB', 0]], total: 0.25, note: 'HDFC Sky 0.27× at 4:54 PM, IPOMarket 0.25× at 5:04 PM; two outlets agree. QIBs have not bid yet. A retail figure of 0.94× on one page does not add up with the total and is not used. Closes Thu. ' + NEEDSUB };
  IP('sagar').gmp = { now: G(1, 'flicksag', '2026-12-23 15:55', 98, 'FlickOnClick, 23 Dec 3:55 PM.', 'IPOMaster ₹0.50 (10:30 AM). IPO4U ₹27 rejected as an outlier. Red.'), alt: [A(0.5, 'ipomastersag2', '2026-12-23 10:30')], hist: [['20 Dec', 4.5], ['22 Dec', 2.75], ['23 Dec', 1]] };
  IP('krishna').gmp = { now: G(10, 'alphave23', '2026-12-23 17:10', 136, 'Alphave, 23 Dec 5:10 PM.', 'Single source today (+7.4%, red). Yesterday trackers ranged ₹0–10. No Day 2 subscription found.'), alt: [], hist: [['21 Dec', 7], ['22 Dec', 10], ['23 Dec', 10]] };
  IP('supreet').gmp = { now: G(15, 'alphave23', '2026-12-23 17:10', 142, 'Alphave, 23 Dec 5:10 PM.', 'Single source today (+10.6%, yellow); unchanged from 22 Dec. No Day 2 subscription found.'), alt: [], hist: [['20 Dec', 10], ['22 Dec', 15], ['23 Dec', 15]] };
  IP('carlsberg').gmp = { now: G(90, 'ipo4ucarl', '2026-12-23 12:00', 425, 'IPO4U, 23 Dec (time not stated).', 'IPOTrack ₹88. Most trackers about ₹90 (+21%, green); ₹98 seen yesterday. Lists Thu 24 Dec.'), alt: [A(88, 'ipotrackcarl', '2026-12-23 12:00')], hist: [['20 Dec', 89], ['21 Dec', 95], ['22 Dec', 98], ['23 Dec', 90]] };
  IP('neptune').sub = { asof: '2026-12-23 13:12', s: 'alphave23', label: 'Final day (reports conflict)', st: 'conflict', rows: [], total: 0.54, note: 'Reports conflict: one tracker 0.54× at 1:12 PM (QIB 2.46×, individuals 0.09×); others 0.02× and 0.13×. Closed today; final figure not confirmed. ' + NEEDSUB };
  IP('ecofuel').sub = { asof: '2026-12-23 17:00', s: 'alphave23', label: 'Final day (reports conflict)', st: 'conflict', rows: [], total: 1.46, note: 'Reports conflict: 3.75×, 1.46× and 0.60× on different trackers. Closed today; final figure not confirmed. ' + NEEDSUB };

  // 24 Dec morning
  ipos.push(base({
    id: 'transline', name: 'Transline Technologies', short: 'Transline Technologies', sector: 'Security and surveillance technology', board: 'Mainboard', exch: 'NSE, BSE',
    dates: { open: '2026-12-28', close: '2026-12-30', allot: '2026-12-31', list: '2027-01-04' },
    band: F([252, 265], 'kotaktrans', '2026-12-23 12:00', 'verified', { note: 'Kotak Neo, India TV and Anand Rathi agree on ₹252–265.' }),
    lot: F(56, 'kotaktrans', '2026-12-23 12:00', 'verified', { note: '56 shares a lot (₹14,840 at the upper band); Kotak Neo and Anand Rathi agree.' }),
    size: F(429.07, 'kotaktrans', '2026-12-23 12:00', 'verified', { note: 'Pure offer for sale of 1.62 crore shares by promoters and an existing shareholder; no fresh issue. Two outlets agree.' }),
    lead: 'Not captured yet'
  }));
  IP('transline').dates.note = 'Anchor bidding 24 Dec; allotment 31 Dec and listing 4 Jan 2027 are tentative.';
  IP('carlsberg').gmp = { now: G(103, 'ipomastercarl', '2026-12-23 21:20', 425, 'IPOMaster, 23 Dec.', 'IPOWiz also ₹103; IPOMarket ₹98 and The IPO List ₹97, all 23 Dec. Four trackers within ₹6: +24%, green. Lists today.'), alt: [A(103, 'ipowizcarl', '2026-12-23 18:00'), A(98, 'ipomkt20', '2026-12-23 18:00'), A(97, 'theipolistcarl', '2026-12-23 12:00')], hist: [['13 Dec', 120], ['20 Dec', 89], ['21 Dec', 95], ['22 Dec', 98], ['23 Dec', 103]] };
  IP('supreet').gmp = { now: G(12, 'ipomastersup', '2026-12-23 21:20', 142, 'IPOMaster, 23 Dec.', 'Trackers disagree on 23 Dec: IPOTrack ₹11, The IPO List ₹7, IPOWiz ₹5, Alphave ₹15 (10:30 AM). Range ₹5–15, red to yellow.'), alt: [A(11, 'ipotracksup', '2026-12-23 18:00'), A(5, 'ipowizsup', '2026-12-23 18:00'), A(15, 'alphave23', '2026-12-23 10:30')], hist: [['20 Dec', 10], ['22 Dec', 15], ['23 Dec', 12]] };
  IP('supreet').gmp.now.st = 'conflict';
  IP('supreet').sub = { asof: '2026-12-23 21:37', s: 'univestsup', label: 'Day 2 close (Wed, reports differ)', st: 'conflict', rows: [], total: 2.19, note: 'Day 2 reports differ: 1.43× (retail 0.99×), 2.19× and 2.44× (9:37 PM). Fully subscribed on every report. Closes today. ' + NEEDSUB };
  IP('sagar').gmp = { now: G(1, 'alphave23', '2026-12-23 21:20', 98, 'Alphave, 23 Dec 9:20 PM.', 'FlickOnClick also ₹1 (3:55 PM). Two trackers agree; about flat, red. Closes today.'), alt: [A(1, 'flicksag', '2026-12-23 15:55')], hist: [['20 Dec', 4.5], ['22 Dec', 2.75], ['23 Dec', 1]] };
  IP('krishna').gmp = { now: G(10, 'alphave23', '2026-12-23 21:20', 136, 'Alphave, 23 Dec 9:20 PM.', 'Single source (+7.4%, red). Closes today.'), alt: [], hist: [['21 Dec', 7], ['22 Dec', 10], ['23 Dec', 10]] };
  IP('neptune').dates.allot = '2026-12-24'; IP('neptune').registrar = 'Bigshare Services';
  IP('neptune').sub.note = 'Reports conflict: 0.54×, 0.59× and 1.11× on different trackers; retail about 0.09× on every report. Allotment today. ' + NEEDSUB;
  IP('ecofuel').dates.list = '2026-12-29';

  // 24 Dec evening
  IP('carlsberg').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(509, 'growwcarl', '2026-12-24 10:00', 'verified', { note: 'NSE open ₹509 (+19.8%); BSE ₹510 (+20%). Groww, Free Press Journal and INVC agree. Last GMP ₹103 pointed to ~₹528: about 3.6% too high.' }) };
  track.push(['Carlsberg India', 'Mainboard', 425, 103, 509]);
  for (const [id, px, pct, last, nm] of [['applcont', 850, '+3.8%', 31, 'Appl Containers'], ['ujin', 166, '+8.5%', 6, 'Ujin Pharma'], ['polo', 240, '−10.4%', 0, 'Hotel Polo Towers']]) {
    const i = IP(id); i.listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(px, 'btsme24', '2026-12-24 10:00', 'verified', { note: `NSE open ₹${px} (${pct}). Business Today and IndMoney agree.` }) };
    track.push([nm, i.board, i.band.v[1], last, px]);
  }

  IP('supreet').sub = { asof: '2026-12-24 14:21', s: 'reader24', label: 'Final day, 2:21 PM (not the close)', st: 'estimated', rows: [], total: 17.77, note: 'The Reader: 17.77× by 2:21 PM on the last day; FlickOnClick earlier 9.79× (NII 27.6×). Close-of-day figure not captured yet. ' + NEEDSUB };
  IP('krishna').sub = { asof: '2026-12-24 14:24', s: 'reader24', label: 'Final day, 2:24 PM (not the close)', st: 'estimated', rows: [], total: 3.35, note: 'The Reader: 3.35× by 2:24 PM on the last day. Close-of-day figure not captured yet. ' + NEEDSUB };
  IP('sagar').sub = { asof: '2026-12-24 14:24', s: 'reader24', label: 'Final day, 2:24 PM (not the close)', st: 'estimated', rows: [], total: 1.32, note: 'The Reader: 1.32× by 2:24 PM on the last day, up from 0.25× after Day 2. Close-of-day figure not captured yet. ' + NEEDSUB };
  IP('supreet').gmp = { now: G(15, 'flicksup3', '2026-12-24 12:00', 142, 'FlickOnClick, 24 Dec.', 'Single source today (+10.6%, yellow). Yesterday trackers ranged ₹5–15.'), alt: [], hist: [['20 Dec', 10], ['22 Dec', 15], ['23 Dec', 12], ['24 Dec', 15]] };
  IP('transline').gmp = { now: STALE(18, 'gmptodaytrans', '2026-12-22 19:32', 265, 'GMPToday ₹18 (+6.8%) on 22 Dec 7:32 PM; no report in the last 24 hours.'), alt: [], hist: [['22 Dec', 18]] };

  // 25 Dec morning (market holiday)
  IP('transline').anchor = F(128.7, 'readertrans', '2026-12-24 20:00', 'verified', { note: 'The Reader and NewsBytes agree: about ₹128.7 Cr from 10 anchor investors on 24 Dec, including Samsung India, Tiger Strategies Fund and Visionary Value Fund.' });
  IP('supreet').dates.allot = '2026-12-28'; IP('supreet').dates.list = '2026-12-30';
  IP('supreet').dates.note = 'Allotment 28 Dec and listing 30 Dec per IPONest and FlickOnClick (tentative; 25 Dec is a market holiday).';
  IP('supreet').sub.note = 'Category split at 1:08 PM on the last day (FlickOnClick): QIB 2.08×, NII 27.6×, retail 6.57×, total 9.79×; The Reader 17.77× by 2:21 PM. Close-of-day figure not captured yet. ' + NEEDSUB;
  IP('supreet').sub.rows = [['QIB', 2.08], ['NII', 27.6], ['Retail', 6.57]];
  IP('sagar').dates.list = '2026-12-30';
  IP('maharaja').gmp = { now: G(0, 'flickmah', '2026-12-24 17:00', null, 'FlickOnClick, 24 Dec.', 'No grey-market premium. Single source.'), alt: [], hist: [['24 Dec', 0]] };
  IP('maharaja').sub = { asof: '2026-12-24 17:00', s: 'flickmah', label: 'Final day (fully booked)', st: 'estimated', rows: [], total: 1, note: 'FlickOnClick: fully subscribed on Day 3; exact multiple not reported. Shown as 1× (the floor). ' + NEEDSUB };

  // 25 Dec evening (market holiday)
  IP('krishna').sub = { asof: '2026-12-24 17:00', s: 'ipomaster25', label: 'Final (Day 3 close)', st: 'verified', rows: [], total: 6.52, note: 'Two trackers agree on 6.52× at the close (24 Dec); category split not captured. ' + NEEDSUB };
  IP('supreet').sub = { asof: '2026-12-24 17:00', s: 'ipowiz25', label: 'Final (Day 3 close, one source)', st: 'estimated', rows: [['QIB', 2.08], ['NII', 27.6], ['Retail', 6.57]], total: 45.24, note: 'One tracker gives 45.24× at the close; not yet confirmed by a second outlet. Category rows are from 1:08 PM on the last day (FlickOnClick), before the final surge. ' + NEEDSUB };
  IP('sagar').sub = { asof: '2026-12-24 17:00', s: 'ipowiz25', label: 'Final (Day 3 close, one source)', st: 'estimated', rows: [], total: 1.84, note: 'One tracker gives 1.84× at the close (1.32× at 2:24 PM per The Reader). ' + NEEDSUB };
  IP('supreet').gmp = { now: G(15, 'alphave25', '2026-12-25 19:06', 142, 'Alphave, 25 Dec 7:06 PM.', 'FlickOnClick ₹15 on 24 Dec (older than 24 h for agreement purposes). +10.6%, yellow.'), alt: [], hist: [['20 Dec', 10], ['22 Dec', 15], ['23 Dec', 12], ['24 Dec', 15], ['25 Dec', 15]] };
  IP('krishna').gmp = { now: G(10, 'alphave25', '2026-12-25 19:06', 136, 'Alphave, 25 Dec 7:06 PM.', 'IPOMaster ₹4.50 (+3.3%). Two trackers, ₹5.50 apart; both red.'), alt: [A(4.5, 'ipomaster25', '2026-12-25 12:00')], hist: [['22 Dec', 10], ['23 Dec', 10], ['25 Dec', 10]] };
  IP('sagar').gmp = { now: G(1, 'alphave25', '2026-12-25 19:06', 98, 'Alphave, 25 Dec 7:06 PM.', 'Single source today; about flat, red.'), alt: [], hist: [['20 Dec', 4.5], ['22 Dec', 2.75], ['23 Dec', 1], ['25 Dec', 1]] };
  IP('transline').gmp = { now: G(18, 'alphave25', '2026-12-25 19:06', 265, 'Alphave, 25 Dec 7:06 PM.', 'Single source; unchanged from GMPToday ₹18 on 22 Dec. +6.8%, red. Opens Mon.'), alt: [], hist: [['22 Dec', 18], ['25 Dec', 18]] };
  IP('supreet').dates.note = 'Allotment 28 Dec per IPONest and FlickOnClick; one tracker says 29 Dec. Listing 30 Dec. Tentative.';
  IP('krishna').dates.list = '2026-12-30';

  // 25 Dec evening: next week's new issues (two outlets each for price and dates)
  ipos.push(base({
    id: 'oswal', name: 'Oswal Cables', short: 'Oswal Cables', sector: 'Cables and wires', board: 'Mainboard', exch: 'NSE, BSE',
    dates: { open: '2026-12-28', close: '2026-12-30', allot: '2026-12-31', list: '2027-01-04', note: 'Allotment 31 Dec and listing 4 Jan 2027 are tentative.' },
    band: F([100, 106], 'btoswal', '2026-12-22 12:00', 'verified', { note: 'Business Today, Groww, 5paisa and News24 agree on ₹100–106.' }),
    lot: F(141, 'growwoswal', '2026-12-22 12:00', 'verified', { note: '141 shares a lot (₹14,946 at the upper band); Groww and Alice Blue agree.' }),
    size: F(435, 'btoswal', '2026-12-22 12:00', 'verified', { note: 'Up to ₹435 Cr: fresh issue up to ₹300 Cr plus offer for sale up to ₹135 Cr. Valuation about ₹2,303 Cr at the upper band.' }),
    fresh: F(300, 'btoswal', '2026-12-22 12:00', 'verified'), ofs: F(135, 'btoswal', '2026-12-22 12:00', 'verified'),
    lead: 'Not captured yet'
  }));
  ipos.push(base({
    id: 'shriram', name: 'Shriram Food Industry', short: 'Shriram Food', sector: 'Rice processing and export', board: 'Mainboard', exch: 'NSE, BSE',
    dates: { open: '2026-12-28', close: '2026-12-30', allot: '2026-12-31', list: '2027-01-04', note: 'Allotment 31 Dec is tentative; listing given as 4 Jan 2027 by most outlets, 1 Jan by one.' },
    band: F([52, 57], 'growwshri', '2026-12-22 12:00', 'verified', { note: 'Groww, Free Press Journal and BusinessWorld agree on ₹52–57.' }),
    lot: F(260, 'growwshri', '2026-12-22 12:00', 'verified', { note: '260 shares a lot (₹14,820 at the upper band).' }),
    size: F(150.43, 'fpjshri', '2026-12-22 12:00', 'verified', { note: 'About ₹150.4 Cr (outlets give ₹150.43–150.48 Cr): fresh issue about ₹120.8 Cr plus offer for sale about ₹29.6 Cr.' }),
    lead: 'Not captured yet'
  }));
  ipos.push(base({
    id: 'conceptia', name: 'Conceptia Technologies', short: 'Conceptia Technologies', sector: 'Technology services', board: 'SME (NSE Emerge)', exch: 'NSE Emerge',
    dates: { open: '2026-12-28', close: '2026-12-30', allot: '2026-12-31', list: '2027-01-04', note: 'Most outlets say NSE SME; one says NSE/BSE. Dates tentative.' },
    band: F([77, 81], 'multiconc', '2026-12-24 12:00', 'verified', { note: 'Multibagg, Zerodha and Finology agree on ₹77–81.' }),
    lot: F(1600, 'multiconc', '2026-12-24 12:00', 'verified', { note: '1,600 shares a lot; retail minimum is 2 lots (3,200 shares, ₹2,59,200) on most outlets.' }),
    size: F(21.07, 'multiconc', '2026-12-24 12:00', 'verified', { note: '26,01,600 shares, fresh issue only, up to ₹21.07 Cr.' }),
    lead: 'Not captured yet'
  }));
  ipos.push(base({
    id: 'utazzo', name: 'Utazzo Services', short: 'Utazzo Services', sector: 'Services', board: 'SME (BSE SME)', exch: 'BSE SME',
    dates: { open: '2026-12-28', close: '2026-12-30', allot: '2026-12-31', list: '2027-01-04', note: 'One tracker shows 27–29 Dec; Zerodha and Groww show 28–30 Dec. Tentative.' },
    band: F([63, 63], 'zerodhautz', '2026-12-24 12:00', 'verified', { note: 'Fixed price ₹63; Zerodha and Groww agree.' }),
    lot: F(2000, 'zerodhautz', '2026-12-24 12:00', 'verified', { note: '2,000 shares a lot; retail must apply for 2 lots (4,000 shares, ₹2,52,000).' }),
    size: F(17.49, 'zerodhautz', '2026-12-24 12:00', 'conflict', { note: '₹17.49 Cr (about 27.76 lakh shares) on most outlets; one shows 33 lakh shares.' }),
    lead: 'Not captured yet'
  }));

  // 25 Dec 23:00: GMP cross-check across trackers. When trackers disagree, the main value is the middle report and the GMP is marked as disputed.
  const C = (g) => { g.now.st = 'conflict'; return g; };
  IP('transline').gmp = { now: G(16, 'ipomtrans', '2026-12-25 21:30', 265, 'IPOMaster, 25 Dec 9:30 PM.', 'Alphave ₹18 (25 Dec 7:06 PM); IPOWiz, IPOGuru and GMPonIPO ₹18 earlier in the week. ₹16–18 on every tracker: +6–7%, red.'), alt: [A(18, 'alphave25', '2026-12-25 19:06'), A(18, 'ipowiztrans', '2026-12-23 18:00')], hist: [['22 Dec', 18], ['23 Dec', 18], ['25 Dec', 16]] };
  IP('oswal').gmp = C({ now: G(1.75, 'gyanioswal', '2026-12-25 12:00', 106, 'IPOGyani (middle of three reports).', 'IPOMaster ₹5.47 (25 Dec), Alphave ₹0 (25 Dec 9:15 AM, unchanged since 22 Dec). Trackers disagree; all under 10%, red.'), alt: [A(5.47, 'ipomoswal', '2026-12-25 12:00'), A(0, 'alphoswal', '2026-12-25 09:15')], hist: [['22 Dec', 0], ['25 Dec', 1.75]] });
  IP('shriram').gmp = { now: G(0, 'ipomshri', '2026-12-25 12:00', 57, 'IPOMaster, 25 Dec.', 'Alphave and IPOMarket also ₹0. Three trackers agree: no premium.'), alt: [A(0, 'alphshri', '2026-12-22 19:06'), A(0, 'ipomktshri', '2026-12-22 19:32')], hist: [['22 Dec', 0], ['25 Dec', 0]] };
  IP('conceptia').gmp = { now: G(50, 'listconc', '2026-12-25 18:00', 81, 'The IPO List, 25 Dec.', 'IPOMaster live GMP table also ₹50 (25 Dec): two trackers agree today. Earlier: ₹20 on Alphave, IPOGuru and IPO India Hub (24 Dec), ₹0 on 22 Dec before trading started. Premium has risen through the week.'), alt: [A(50, 'ipomconc', '2026-12-25 12:00'), A(20, 'alphconc', '2026-12-24 09:15'), A(20, 'gurucon', '2026-12-24 12:00'), A(20, 'hubconc', '2026-12-24 12:00')], hist: [['22 Dec', 0], ['24 Dec', 20], ['25 Dec', 50]] };
  IP('utazzo').gmp = { now: G(0, 'alphave25', '2026-12-25 19:06', 63, 'Alphave, 25 Dec.', 'Every tracker found shows ₹0 or "paused".'), alt: [], hist: [['25 Dec', 0]] };
  IP('supreet').gmp = C({ now: G(6, 'listsup', '2026-12-24 18:00', 142, 'The IPO List, 24 Dec (middle of three reports).', 'IPOMaster ₹4 (25 Dec 1:30 PM), Alphave ₹15 (25 Dec 7:06 PM). Range ₹4–15: red to yellow; most trackers under 10%.'), alt: [A(4, 'ipomsup25', '2026-12-25 13:30'), A(15, 'alphave25', '2026-12-25 19:06')], hist: [['20 Dec', 10], ['22 Dec', 15], ['23 Dec', 12], ['24 Dec', 6], ['25 Dec', 6]] });
  IP('krishna').gmp = C({ now: G(5, 'mbgmp', '2026-12-24 12:00', 136, 'MainboardGMP (middle of three reports).', 'IPOMaster ₹4.50 (25 Dec), Alphave ₹10 (25 Dec 7:06 PM). Range ₹4.50–10, all red.'), alt: [A(4.5, 'ipomaster25', '2026-12-25 12:00'), A(10, 'alphave25', '2026-12-25 19:06')], hist: [['22 Dec', 10], ['23 Dec', 10], ['25 Dec', 5]] });
  IP('sagar').gmp = { now: G(1, 'alphave25', '2026-12-25 19:06', 98, 'Alphave, 25 Dec 7:06 PM.', 'MainboardGMP also about ₹1. Two trackers agree; about flat, red.'), alt: [A(1, 'mbgmp', '2026-12-24 12:00')], hist: [['20 Dec', 4.5], ['22 Dec', 2.75], ['23 Dec', 1], ['25 Dec', 1]] };
  IP('ecofuel').gmp = C({ now: G(12, 'ipomeco', '2026-12-24 13:30', 108, 'IPOMaster, 24 Dec 1:30 PM.', 'The IPO List also ₹12; Alphave ₹17, IPO360 ₹23. Range ₹12–23 (+11–21%); two trackers agree on ₹12, yellow.'), alt: [A(12, 'listeco', '2026-12-24 12:00'), A(17, 'alphave25', '2026-12-24 12:00'), A(23, 'ipo360eco', '2026-12-24 12:00')], hist: [['22 Dec', 17], ['24 Dec', 12]] });

  // Discovery record (checked by tools/validate.js): every refresh lists the IPO names it saw in this week's calendars and GMP tables.
  // Any name here that is not in the dataset fails the check, so a newly announced IPO can never be left out.
  const discovery = {
    at: '2027-01-02 20:05',
    searched: ['IPO GMP today 1 January 2027', 'upcoming IPOs 4–8 January 2027', 'IPOs next week 4 January 2027 new IPO opening', 'Nexa Defence IPO price band lot size', 'allotment status 31 December', 'Utazzo final subscription', 'GMP today 31 December'],
    seen: ['Nexa Defence (I)', 'Transline Technologies', 'Oswal Cables', 'Shriram Food Industry', 'Conceptia Technologies', 'Utazzo Services']
  };
  // Trackers searched for an IPO whose GMP has fewer than 3 trackers quoting it (checked by tools/validate.js)
  IP('utazzo').gmp.now.tried = ['Alphave', 'IPOMaster', 'IPOMarket', 'Zerodha list'];
  IP('utazzo').gmp.now.note += ' Searched Alphave, IPOMaster and IPOMarket: all ₹0 or paused.';
  IP('sagar').gmp.now.tried = ['Alphave', 'MainboardGMP', 'IPOMaster'];
  IP('conceptia').gmp.now.st = 'conflict';   // reports range ₹20–50: shown as the consensus (the two trackers updated today)

  // 26 Dec morning (Saturday): Apar Advertisers found in this refresh's calendar search, added the same refresh (rule R3)
  ipos.push(base({
    id: 'apar', name: 'Apar Advertisers', short: 'Apar Advertisers', sector: 'Advertising', board: 'SME (BSE SME)', exch: 'BSE SME',
    dates: { open: '2026-12-18', close: '2026-12-22', allot: '2026-12-23', list: '2026-12-28', note: 'Listing on BSE SME Mon 28 Dec per Arthneeti and IPO Platform; one page header says 22 Dec (error).' },
    band: F([71, 75], 'plapar', '2026-12-18 10:00', 'verified', { note: 'PL India, Alphave and IPO Platform agree on ₹71–75; one page lists ₹75 only.' }),
    lot: F(1600, 'plapar', '2026-12-18 10:00', 'verified', { note: '1,600 shares a lot; retail minimum 2 lots (3,200 shares, ₹2,40,000).' }),
    size: F(18.74, 'alphapar', '2026-12-18 10:00', 'verified', { note: 'About ₹18.74 Cr, all fresh issue (one outlet ₹18.80 Cr).' }),
    lead: 'Not captured yet'
  }));
  IP('apar').sub = { asof: '2026-12-22 17:00', s: 'platapar', label: 'Final (Day 3 close, one source)', st: 'estimated', rows: [['QIB', 4.93], ['NII', 11.85], ['Retail', 10.57]], total: 9.42, note: 'One tracker gives 9.42× at the close; not yet confirmed by a second outlet. ' + NEEDSUB };
  IP('apar').gmp = { now: G(0, 'alphapar', '2026-12-25 19:06', 75, 'Alphave.', 'IPO Platform and GMP IPO Watch also show ₹0 / unquoted.'), alt: [A(0, 'platapar', '2026-12-25 12:00')], hist: [['25 Dec', 0]] };
  IP('apar').gmp.now.tried = ['Alphave', 'IPO Platform', 'GMP IPO Watch'];
  IP('supreet').dates.allot = '2026-12-28'; IP('supreet').registrar = 'MUFG Intime India';
  IP('supreet').dates.note = 'Allotment Mon 28 Dec (Kotak Neo and Arthneeti agree); listing Wed 30 Dec.';
  IP('utazzo').dates.note = 'Most outlets (Zerodha, Groww, IPO Watch, INDmoney) show bidding 28–30 Dec; Dhan and Alphave say it closed 24 Dec. No withdrawal reported. Tentative.';

  // 26 Dec evening: GMP refreshed from trackers updated today
  IP('anjali').gmp = { now: G(271, 'alphave26', '2026-12-26 13:00', 539, 'Alphave, 26 Dec 1 PM.', 'IPOMaster ₹264.50 (26 Dec). Two trackers updated today agree: about +49–50%, green. Lists Mon 28 Dec.'), alt: [A(264.5, 'ipomasteranj', '2026-12-26 12:00'), A(271, 'theipolistanj', '2026-12-23 12:00')], hist: [['20 Dec', 255], ['22 Dec', 271], ['23 Dec', 271], ['26 Dec', 271]] };
  IP('conceptia').gmp.now = G(50, 'alphave26', '2026-12-26 13:00', 81, 'Alphave, 26 Dec 1 PM.', 'The IPO List and IPOMaster also ₹50 (25 Dec). Earlier ₹20 (24 Dec) and ₹0 (22 Dec). Three trackers now at ₹50: +62%, green.');
  IP('conceptia').gmp.now.st = 'conflict'; IP('conceptia').gmp.alt.unshift(A(50, 'listconc', '2026-12-25 18:00')); IP('conceptia').gmp.hist.push(['26 Dec', 50]);
  IP('ecofuel').gmp = C({ now: G(17, 'alphave26', '2026-12-26 13:00', 108, 'Alphave, 26 Dec 1 PM (the only tracker updated today).', 'IPOMaster and The IPO List ₹12, IPO360 ₹23 (24 Dec). Range ₹12–23; consensus ₹17, +15.7%, yellow. Lists Tue 29 Dec.'), alt: [A(12, 'ipomeco', '2026-12-24 13:30'), A(12, 'listeco', '2026-12-24 12:00'), A(23, 'ipo360eco', '2026-12-24 12:00')], hist: [['22 Dec', 17], ['24 Dec', 12], ['26 Dec', 17]] });
  IP('oswal').gmp = C({ now: G(6, 'alphave26', '2026-12-26 13:00', 106, 'Alphave, 26 Dec 1 PM.', 'IPOMaster ₹5.47: two trackers agree today (+5–6%, red). IPOGyani ₹1.75 and Alphave ₹0 earlier in the week.'), alt: [A(5.47, 'ipomoswal', '2026-12-26 12:00'), A(1.75, 'gyanioswal', '2026-12-25 12:00')], hist: [['22 Dec', 0], ['25 Dec', 1.75], ['26 Dec', 6]] });
  IP('sagar').gmp = { now: G(1, 'alphave26', '2026-12-26 13:00', 98, 'Alphave, 26 Dec 1 PM.', 'IPOMaster ₹0.45 (26 Dec), MainboardGMP about ₹1. All about flat, red. Lists Wed 30 Dec.'), alt: [A(0.45, 'ipomsag', '2026-12-26 12:00'), A(1, 'mbgmp', '2026-12-24 12:00')], hist: [['20 Dec', 4.5], ['22 Dec', 2.75], ['23 Dec', 1], ['26 Dec', 1]] };
  IP('supreet').gmp = C({ now: G(6, 'ipomsup25', '2026-12-26 12:00', 142, 'IPOMaster, 26 Dec.', 'The IPO List also ₹6; Alphave ₹15 (25 Dec). Consensus ₹6, +4.2%, red. Allotment Mon, lists Wed.'), alt: [A(6, 'listsup', '2026-12-24 18:00'), A(15, 'alphave25', '2026-12-25 19:06')], hist: [['20 Dec', 10], ['22 Dec', 15], ['23 Dec', 12], ['24 Dec', 6], ['26 Dec', 6]] });
  IP('shriram').gmp = { now: G(0, 'ipomshri', '2026-12-26 12:00', 57, 'IPOMaster, 26 Dec.', 'Alphave and IPOMarket also ₹0. No premium.'), alt: [A(0, 'alphshri', '2026-12-22 19:06'), A(0, 'ipomktshri', '2026-12-22 19:32')], hist: [['22 Dec', 0], ['26 Dec', 0]] };
  // Maharaja Polyfab: price and dates now reported by several outlets
  IP('maharaja').band = F([84, 84], 'ipojimah', '2026-12-26 12:00', 'verified', { note: 'Fixed price ₹84 (IPO Ji and ETV Bharat).' });
  IP('maharaja').lot = F(1600, 'ipojimah', '2026-12-26 12:00', 'estimated', { note: '1,600 shares a lot (IPO Ji); retail minimum 2 lots.' });
  Object.assign(IP('maharaja').dates, { allot: '2026-12-28', list: '2026-12-30', note: 'Allotment 28 Dec, listing 30 Dec on BSE SME (Zerodha, IPOGyani and GMP IPO Watch agree). Tentative.' });
  IP('maharaja').registrar = 'Purva Sharegistry'; IP('maharaja').board = 'SME (BSE SME)'; IP('maharaja').exch = 'BSE SME';
  IP('maharaja').gmp = { now: G(0, 'indiaipomah', '2026-12-26 12:00', 84, 'IndiaIPO.', 'GMP IPO Watch shows TBA; IPO Ji publishes no GMP. No premium.'), alt: [], hist: [['22 Dec', 0], ['26 Dec', 0]] };
  IP('maharaja').gmp.now.tried = ['IndiaIPO', 'GMP IPO Watch', 'IPO Ji', 'Alphave'];

  // 27 Dec morning (Sunday)
  IP('conceptia').gmp.alt.unshift(A(50, 'ipowizconc', '2026-12-26 18:00'));
  IP('conceptia').gmp.now.note = IP('conceptia').gmp.now.note.replace('Three trackers now at ₹50', 'Four trackers now at ₹50 (IPOWiz too)');
  IP('krishna').gmp = C({ now: G(4.75, 'ipo360kri', '2026-12-26 12:00', 136, 'IPO360 (middle of five reports).', 'IPOTrack ₹5, IPOMaster ₹4.50, IPO Watch ₹3.50, Alphave ₹10 (24 Dec). Consensus ₹4.75, +3.5%, red. IPOTrack says its GMP updates are paused.'), alt: [A(5, 'trackkri', '2026-12-26 12:00'), A(4.5, 'ipomaster25', '2026-12-25 12:00'), A(3.5, 'watchkri', '2026-12-26 12:00'), A(10, 'alphave25', '2026-12-24 16:45')], hist: [['22 Dec', 10], ['23 Dec', 10], ['25 Dec', 5], ['26 Dec', 4.75]] });
  IP('krishna').dates.allot = '2026-12-28';
  IP('krishna').dates.note = 'Allotment Mon 28 Dec on most outlets (IPO Guide says 29 Dec); listing Wed 30 Dec (IPO Watch and others).';
  IP('apar').sub.total = 10.11; IP('apar').sub.st = 'verified'; IP('apar').sub.s = 'trackhome'; IP('apar').sub.label = 'Final (Day 3 close)';
  IP('apar').sub.note = 'IPOTrack 10.11× and IPO Platform 9.42× at the close: two trackers within 7%. Category rows from IPO Platform. ' + NEEDSUB;
  IP('apar').gmp.now.note += ' One aggregator shows ₹24 but labels Apar as mainboard; rejected as unreliable.';
  IP('utazzo').dates.note = 'Chanakya, Zerodha, Groww and IPO Watch show bidding 28–30 Dec; Dhan and Alphave say it closed 24 Dec; Times Indian mentions only one SME issue. No withdrawal reported. Tentative.';

  // 27 Dec evening
  IP('anjali').gmp = { now: G(263, 'alphanj', '2026-12-27 18:00', 539, 'Alphave, 27 Dec 6 PM.', 'IPOMaster ₹264.50 (26 Dec), The IPO List ₹271 (23 Dec). Three trackers within ₹8: about +49%, green. Lists tomorrow.'), alt: [A(264.5, 'ipomasteranj', '2026-12-26 12:00'), A(271, 'theipolistanj', '2026-12-23 12:00')], hist: [['20 Dec', 255], ['22 Dec', 271], ['23 Dec', 271], ['26 Dec', 271], ['27 Dec', 263]] };
  IP('transline').gmp = C({ now: G(14.25, 'alphave27', '2026-12-27 18:00', 265, 'Alphave, 27 Dec (middle of the reports).', 'Another GMP list shows ₹7 (+2.6%) today; IPOMaster ₹16 and Alphave ₹18 on 25 Dec. Premium easing: consensus ₹14.25, +5.4%, red. Opens tomorrow.'), alt: [A(7, 'otherlist27', '2026-12-27 12:00'), A(16, 'ipomtrans', '2026-12-25 21:30'), A(18, 'alphave25', '2026-12-25 19:06')], hist: [['22 Dec', 18], ['23 Dec', 18], ['25 Dec', 16], ['27 Dec', 14.25]] });
  IP('conceptia').gmp.now = Object.assign(G(50, 'alphave27', '2026-12-27 18:00', 81, 'Alphave, 27 Dec.', 'IPOWiz, IPOMaster and The IPO List also ₹50. Steady at +62%, green. Opens tomorrow.'), { st: 'conflict' });
  IP('oswal').gmp = C({ now: G(5.47, 'ipomoswal', '2026-12-26 12:00', 106, 'IPOMaster (middle of the reports).', 'Alphave ₹6 today (27 Dec); IPOGyani ₹1.75 earlier. Consensus ₹5.47, +5.2%, red. Opens tomorrow.'), alt: [A(6, 'alphave27', '2026-12-27 18:00'), A(1.75, 'gyanioswal', '2026-12-25 12:00')], hist: [['22 Dec', 0], ['25 Dec', 1.75], ['26 Dec', 6], ['27 Dec', 5.47]] });

  // 28 Dec morning
  IP('oswal').gmp = { now: G(6, 'ipowizoswal', '2026-12-28 07:00', 106, 'IPOWiz, 28 Dec.', 'Alphave ₹5.47 (27 Dec evening), IPOMaster ₹6. Two trackers updated in the last 24 h agree: +5–6%, red. Open today.'), alt: [A(5.47, 'alphave27', '2026-12-27 18:00'), A(6, 'ipomoswal', '2026-12-26 12:00')], hist: [['22 Dec', 0], ['25 Dec', 1.75], ['26 Dec', 6], ['27 Dec', 5.47], ['28 Dec', 6]] };
  IP('ecofuel').gmp = C({ now: G(12, 'ipomeco', '2026-12-24 13:30', 108, 'IPOMaster (middle of five reports).', 'IPOTrack ₹0 (28 Dec), The IPO List ₹12, Alphave ₹17 (26 Dec), IPO360 ₹23. Reports ₹0–23; consensus ₹12, +11%, yellow, and fading. Lists Tue 29 Dec.'), alt: [A(0, 'trackhome28', '2026-12-28 07:00'), A(12, 'listeco', '2026-12-24 12:00'), A(17, 'alphave26', '2026-12-26 13:00'), A(23, 'ipo360eco', '2026-12-24 12:00')], hist: [['22 Dec', 17], ['24 Dec', 12], ['26 Dec', 17], ['28 Dec', 12]] });
  IP('neptune').gmp = { now: G(0, 'mbgmpnep', '2026-12-28 07:00', 72, 'MainboardGMP, 28 Dec.', 'IPOTrack also ₹0. No premium. Lists Tue 29 Dec.'), alt: [A(0, 'trackhome28', '2026-12-28 07:00')], hist: [['28 Dec', 0]] };
  IP('neptune').gmp.now.tried = ['MainboardGMP', 'IPOTrack', 'Alphave', 'IPOMaster'];
  IP('apar').gmp.now = G(0, 'trackhome28', '2026-12-28 07:00', 75, 'IPOTrack, 28 Dec.', 'Most trackers show ₹0. An older ₹24 report labelled Apar as mainboard and was rejected. Lists today.');
  IP('apar').gmp.now.tried = ['IPOTrack', 'IPOWiz', 'Alphave', 'IPO4U'];

  // 28 Dec evening: listings and Day 1 subscription
  IP('anjali').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(807.4, 'angelanjl', '2026-12-28 10:00', 'verified', { note: 'NSE open ₹807.40 (+49.8%); BSE ₹805.40 (+49.4%). Angel One, NewsBytes and Daily Jagran agree. Last GMP ₹263 pointed to ~₹802: right on. Intraday high ₹853 reported.' }) };
  IP('apar').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(80, 'hdfcapar', '2026-12-28 10:00', 'verified', { note: 'BSE SME open ₹80 (+6.7%). HDFC Sky and Lapaas Voice agree. Last GMP ₹0 pointed to ₹75: listed a little better.' }) };
  track.push(['Anjali Labtech', 'Mainboard', 539, 263, 807.4], ['Apar Advertisers', 'SME', 75, 0, 80]);
  IP('transline').sub = { asof: '2026-12-28 17:20', s: 'flicktrans1', label: 'Day 1 close', st: 'verified', rows: [['QIB', 0.66], ['NII', 4.99], ['bNII', 7.25], ['Retail', 0.64]], total: 1.63, note: 'FlickOnClick 1.63× at 5:20 PM; HDFC Sky 1.55× at 5:10 PM (within 5%). NII led, retail under 1×. QIB/NII from HDFC Sky. ' + NEEDSUB };
  IP('oswal').sub = { asof: '2026-12-28 17:20', s: 'flickoswal1', label: 'Day 1 close', st: 'estimated', rows: [['QIB', 0.17], ['NII', 0.41], ['Retail', 0.56]], total: 0.42, note: 'FlickOnClick 0.42× at 5:20 PM; HDFC Sky 0.33× at 5:04 PM. Slow start; retail leads. ' + NEEDSUB };
  IP('shriram').sub = { asof: '2026-12-28 17:20', s: 'flickshri1', label: 'Day 1 close', st: 'estimated', rows: [['QIB', 7.82]], total: 2.82, note: 'FlickOnClick 2.82× at 5:20 PM; Kotak Neo 1.86× (earlier, QIB 7.82×). Outlets differ by more than 15%; QIB and big HNI demand led. ' + NEEDSUB };
  IP('conceptia').sub = { asof: '2026-12-28 17:00', s: 'ipomconc', label: 'Day 1 close', st: 'verified', rows: [['Retail', 48.04]], total: 37.07, note: 'IPOMaster 37.07×, IPOTrack 36.95×, FlickOnClick 37× (all within 1%); Alphave 33.2× at 4:38 PM with retail 48.04×. ' + NEEDSUB };
  IP('conceptia').gmp = C({ now: G(47.5, 'alphconc', '2026-12-28 16:30', 81, 'Alphave, 28 Dec (middle of three reports today).', 'IPOWiz ₹42 and IPOMaster ₹50 today. Range ₹42–50; consensus ₹47.5, +58.6%, green. 37× subscribed on Day 1.'), alt: [A(42, 'ipowizconc', '2026-12-28 12:00'), A(50, 'ipomconc', '2026-12-28 12:00')], hist: [['22 Dec', 0], ['24 Dec', 20], ['25 Dec', 50], ['27 Dec', 50], ['28 Dec', 47.5]] });
  IP('transline').gmp = C({ now: G(11.25, 'alphtrans', '2026-12-28 10:55', 265, 'Alphave, 28 Dec 10:55 AM (middle of five reports today).', 'The IPO List ₹12 agrees; IPOWiz ₹18, others ₹7 and ₹5 (4:20 PM). Range ₹5–18; consensus ₹11.25, +4.2%, red. 1.6× on Day 1.'), alt: [A(12, 'listtrans', '2026-12-28 12:00'), A(18, 'ipowiztrans', '2026-12-28 12:00'), A(7, 'otherlist27', '2026-12-28 12:00')], hist: [['22 Dec', 18], ['25 Dec', 16], ['27 Dec', 14.25], ['28 Dec', 11.25]] });
  IP('utazzo').gmp.now = G(0, 'trackhome28', '2026-12-28 12:00', 63, 'No tracker quotes a premium.', 'Multibagg notes no Utazzo GMP on 28 Dec. Alphave still says its bidding closed 24 Dec; IPO Trend lists 28–30 Dec.');
  IP('utazzo').gmp.now.tried = ['IPOTrack', 'Alphave', 'IPOWiz', 'IPOMaster', 'Multibagg'];

  // 29 Dec morning
  IP('transline').gmp = C({ now: G(5, 'alphave29', '2026-12-28 21:20', 265, 'Alphave list (29 Dec).', 'Another tracker ₹7 agrees (two fresh reports). The IPO List ₹12, IPOMaster ₹14.25, IPOWiz ₹18 on 28 Dec. Falling fast: ₹5, +1.9%, red.'), alt: [A(7, 'otherlist27', '2026-12-28 12:00'), A(12, 'listtrans', '2026-12-28 12:00'), A(14.25, 'ipomtrans', '2026-12-28 12:00'), A(18, 'ipowiztrans', '2026-12-28 12:00')], hist: [['22 Dec', 18], ['25 Dec', 16], ['27 Dec', 14.25], ['28 Dec', 11.25], ['29 Dec', 5]] });
  IP('oswal').gmp = { now: G(4, 'alphave29', '2026-12-28 21:20', 106, 'Alphave list (29 Dec).', 'IPOMaster ₹5 and IPOWiz ₹6 (28 Dec): three trackers within ₹2. About +4%, red.'), alt: [A(5, 'ipomaster28', '2026-12-28 12:00'), A(6, 'ipowizoswal', '2026-12-28 07:00')], hist: [['22 Dec', 0], ['26 Dec', 6], ['27 Dec', 5.47], ['28 Dec', 6], ['29 Dec', 4]] };
  IP('ecofuel').gmp = C({ now: G(3, 'alphave29', '2026-12-28 21:20', 108, 'Alphave list (29 Dec).', 'IPOTrack ₹0 (28 Dec). Earlier ₹12–23 (24–26 Dec). Premium nearly gone: ₹3, +2.8%, red. Lists today.'), alt: [A(0, 'trackhome28', '2026-12-28 07:00'), A(12, 'listeco', '2026-12-24 12:00'), A(23, 'ipo360eco', '2026-12-24 12:00')], hist: [['22 Dec', 17], ['24 Dec', 12], ['26 Dec', 17], ['28 Dec', 12], ['29 Dec', 3]] });
  IP('conceptia').gmp.now.t = '2026-12-28 21:20'; IP('conceptia').gmp.now.note = 'Alphave, 28 Dec 9:20 PM.';
  IP('shriram').gmp.now = G(0, 'ipomaster28', '2026-12-28 12:00', 57, 'IPOMaster, 28 Dec.', 'Alphave and IPOMarket also ₹0 earlier. No premium, though QIBs bid 7.8× on Day 1.');
  IP('conceptia').sub = { asof: '2026-12-28 17:05', s: 'hdfcconc1', label: 'Day 1 close', st: 'verified', rows: [['QIB', 0.01], ['NII', 56.96], ['Retail', 50]], total: 37.14, note: 'HDFC Sky 37.14× at 5:05 PM; IPOMaster 37.07×, IPOTrack 36.95×, FlickOnClick 37.55× at 5:54 PM. QIB about 0.01× on every outlet, NII about 57×, individual investors about 49.5–50.4× (shown as 50). ' + NEEDSUB };
  IP('utazzo').noQIB = true; IP('utazzo').dates.note += ' No QIB quota (50% retail, 50% HNI). No Day 1 subscription published yet.';

  // 29 Dec evening: listings and Day 2 subscription
  IP('ecofuel').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(90, 'hdfceco', '2026-12-29 10:00', 'estimated', { note: 'NSE SME open ₹90 (−16.7%); traded ₹85.50 at 10:43 AM. HDFC Sky; one aggregator page shows the same ₹90 but is otherwise inconsistent. Not added to the track record until a second outlet confirms. Last GMP ₹3 pointed to ~₹111.' }) };
  IP('neptune').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(72, 'hdfcnep', '2026-12-29 10:00', 'estimated', { note: 'BSE SME open ₹72 (flat), ₹73.90 at 11:06 AM. HDFC Sky only so far; not added to the track record until a second outlet confirms. GMP ₹0 pointed to ₹72.' }) };
  IP('transline').sub = { asof: '2026-12-29 17:05', s: 'hdfctrans2', label: 'Day 2 close', st: 'verified', rows: [['QIB', 0.79], ['NII', 9.12], ['Retail', 2.24]], total: 3.3, note: 'HDFC Sky 3.30× at 5:05 PM; FlickOnClick 3.23× at 4:37 PM (QIB 0.79×, NII 8.94×, retail 2.18×). Day 1 was 1.6×. ' + NEEDSUB };
  IP('oswal').sub = { asof: '2026-12-29 17:04', s: 'hdfcoswal2', label: 'Day 2 close', st: 'verified', rows: [['QIB', 0.46], ['NII', 1.83], ['Retail', 1.75]], total: 1.4, note: 'HDFC Sky 1.40× at 5:04 PM; another tracker about 1.3×. Fully subscribed on Day 2; Kotak Neo had 0.97× at 1:45 PM. ' + NEEDSUB };
  IP('shriram').sub = { asof: '2026-12-29 16:28', s: 'alphsub29', label: 'Day 2 close', st: 'verified', rows: [['QIB', 15.74], ['NII', 13.39], ['Retail', 2.13]], total: 5.52, note: 'Alphave 5.52× at 4:28 PM; IPO Platform 5.05× (QIB 15.74×, NII 12.34×). Within 9%. QIB-led. ' + NEEDSUB };
  IP('conceptia').sub = { asof: '2026-12-29 16:28', s: 'alphsub29', label: 'Day 2 close', st: 'verified', rows: [['NII', 205.91], ['Retail', 232.88]], total: 164.06, note: 'Alphave 164.06× at 4:28 PM; FlickOnClick 160.34× at 4:20 PM (individual investors 228×). Day 2 QIB figure not reported (Day 1 was 0.01×). ' + NEEDSUB };
  IP('conceptia').gmp = { now: G(45, 'listconc29', '2026-12-29 15:55', 81, 'The IPO List, 29 Dec 3:55 PM.', 'Alphave ₹47.5 (28 Dec night), IPOWiz ₹42: three trackers within 15%. About +56%, green. 164× subscribed.'), alt: [A(47.5, 'alphconc', '2026-12-28 21:20'), A(42, 'ipowizconc', '2026-12-28 12:00')], hist: [['24 Dec', 20], ['25 Dec', 50], ['27 Dec', 50], ['28 Dec', 47.5], ['29 Dec', 45]] };

  IP('transline').gmp = C({ now: G(5, 'alphtrans', '2026-12-29 15:55', 265, 'Alphave, 29 Dec 3:55 PM.', 'IPOMaster ₹4 and IPO4U ₹7 today: consensus of three trackers, range ₹4–7. About +2%, red. Down from ₹18 a week ago.'), alt: [A(4, 'ipomtrans29', '2026-12-29 12:00'), A(7, 'ipo4utrans', '2026-12-29 12:00'), A(6, 'listtrans', '2026-12-28 18:00')], hist: [['22 Dec', 18], ['25 Dec', 16], ['27 Dec', 14.25], ['28 Dec', 11.25], ['29 Dec', 5]] });
  IP('oswal').gmp = { now: G(4, 'alphoswal', '2026-12-29 10:30', 106, 'Alphave, 29 Dec 10:30 AM.', 'IPOWiz ₹3 today, IPOMaster ₹5 (28 Dec): three trackers within ₹2. About +4%, red.'), alt: [A(3, 'ipowizoswal', '2026-12-29 12:00'), A(5, 'ipomaster28', '2026-12-28 12:00')], hist: [['22 Dec', 0], ['26 Dec', 6], ['27 Dec', 5.47], ['28 Dec', 6], ['29 Dec', 4]] };

  // 30 Dec morning: last bidding day; four listings today
  IP('supreet').gmp = C({ now: G(9, 'mbagg30', '2026-12-29 18:00', 142, 'Listing-day roundup, 29 Dec (middle of three reports).', 'MainboardGMP ₹15, IPOMaster ₹6 (26 Dec). Range ₹6–15; consensus ₹9, +6.3%, red. About 45× subscribed. Lists today.'), alt: [A(15, 'mbgmpsup', '2026-12-29 12:00'), A(6, 'ipomsup25', '2026-12-26 12:00')], hist: [['22 Dec', 15], ['24 Dec', 6], ['26 Dec', 6], ['29 Dec', 9]] });
  IP('krishna').gmp.alt.unshift(A(2, 'mbagg30', '2026-12-29 18:00'), A(7, 'gmplist30', '2026-12-29 12:00'));
  IP('krishna').gmp.now.note = IP('krishna').gmp.now.note + ' Listing-day reports ₹2–7 (29 Dec). Lists today.';
  IP('sagar').gmp = C({ now: G(1, 'mbagg30', '2026-12-29 18:00', 98, 'Listing-day roundup, 29 Dec.', 'Alphave ₹1 (26 Dec), IPOMaster ₹0.45, another list ₹3. Consensus ₹1, about flat, red. 1.8× subscribed. Lists today.'), alt: [A(3, 'gmplist30', '2026-12-29 12:00'), A(1, 'alphave26', '2026-12-26 13:00'), A(0.45, 'ipomsag', '2026-12-26 12:00')], hist: [['20 Dec', 4.5], ['23 Dec', 1], ['26 Dec', 1], ['29 Dec', 1]] });
  IP('maharaja').gmp = { now: G(0, 'mbagg30', '2026-12-29 18:00', 84, 'Listing-day roundup, 29 Dec.', 'IndiaIPO also ₹0. No premium. Lists today on BSE SME.'), alt: [A(0, 'indiaipomah', '2026-12-26 12:00')], hist: [['22 Dec', 0], ['26 Dec', 0], ['29 Dec', 0]] };
  IP('maharaja').gmp.now.tried = ['Multibagg', 'IndiaIPO', 'GMP IPO Watch', 'IPO Ji', 'Alphave'];
  IP('shriram').gmp = { now: G(0, 'gmplist30', '2026-12-29 12:00', 57, 'GMP lists, 29 Dec.', 'IPOMaster also ₹0 (28 Dec). No premium, though QIBs bid 15.7× by Day 2. Last day today.'), alt: [A(0, 'ipomaster28', '2026-12-28 12:00')], hist: [['22 Dec', 0], ['28 Dec', 0], ['29 Dec', 0]] };
  IP('shriram').gmp.now.tried = ['IPO4U', 'ipo-gmp.in', 'IPOMaster', 'Alphave', 'IPOMarket'];
  IP('neptune').listing.price.note = 'HDFC Sky: ₹72 in the pre-open (flat) and ₹73.90 at 11:06 AM. A confirmed opening print from a second outlet is still missing; not in the track record.';

  // 30 Dec evening: listings and final subscription
  IP('supreet').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(153, 'upxsup', '2026-12-30 10:00', 'verified', { note: 'NSE open ₹153 (+7.75%); BSE ₹155 (+9.15%). Upstox, HDFC Sky and Zee Business agree. Last GMP ₹9 pointed to ~₹151: close. Rose to ₹159 by 10 AM.' }) };
  IP('sagar').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(105, 'upxsag', '2026-12-30 10:00', 'verified', { note: 'NSE open ₹105 (+7.1%); BSE ₹104.90. Upstox, HDFC Sky and Free Press Journal agree. Last GMP ₹1 pointed to ~₹99: listed better, then slipped to about ₹97 by afternoon.' }) };
  IP('krishna').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(138.99, 'upxkri', '2026-12-30 10:00', 'estimated', { note: 'NSE open ₹138.99 (+2.2%), Upstox. Business Today confirms a positive debut but gives no price; not in the track record until a second outlet gives the price. GMP ₹4.75 pointed to ~₹141.' }) };
  IP('maharaja').listing = { last: NA('Closing price not captured yet', 'Exchange end-of-day price'), price: F(84, 'hdfcmah', '2026-12-30 10:00', 'estimated', { note: 'BSE SME open ₹84 (flat), HDFC Sky. Single outlet; not in the track record yet. GMP ₹0 pointed to ₹84.' }) };
  track.push(['Supreet Chemicals', 'Mainboard', 142, 9, 153], ['Sagar Defence Engineering', 'Mainboard', 98, 1, 105]);
  IP('transline').sub = { asof: '2026-12-30 17:00', s: 'hdfctrans3', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 1.64], ['NII', 36.42], ['Retail', 7.84]], total: 12.19, note: 'HDFC Sky 12.19× at 4:59 PM. Only end-of-day report found (NewsBytes 5.46× was intraday). Allotment Thu 31 Dec. ' + NEEDSUB };
  IP('oswal').sub = { asof: '2026-12-30 17:00', s: 'hdfcoswal3', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 1.46], ['NII', 14.59], ['Retail', 5.08]], total: 6.08, note: 'HDFC Sky 6.08× at 4:59 PM; a tracker had 4.95× at 3:24 PM (QIB 0.89×). Allotment Thu 31 Dec. ' + NEEDSUB };
  IP('shriram').sub = { asof: '2026-12-30 17:05', s: 'hdfcshri3', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 23.03], ['NII', 24.68], ['Retail', 7.36]], total: 12.53, note: 'HDFC Sky 12.53× at 5:05 PM; intraday 8.62× at 1:16 PM and 11.2× at 3:24 PM. Allotment Thu 31 Dec. ' + NEEDSUB };
  IP('conceptia').sub = { asof: '2026-12-30 17:05', s: 'hdfcconc3', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 239.27], ['NII', 1996.73], ['Retail', 1076.6]], total: 1037.31, note: 'HDFC Sky and a second report both 1,037.31× (exchange data). Retail allotment will be a lottery with very low odds. ' + NEEDSUB };
  IP('conceptia').gmp = { now: G(45, 'alphave30', '2026-12-30 14:15', 81, 'Alphave, 30 Dec 2:15 PM.', 'The IPO List ₹45 (29 Dec), IPOWiz ₹42: three trackers within 15%. About +56%, green. Lists Mon 4 Jan.'), alt: [A(45, 'listconc29', '2026-12-29 15:55'), A(42, 'ipowizconc', '2026-12-28 12:00')], hist: [['25 Dec', 50], ['27 Dec', 50], ['28 Dec', 47.5], ['29 Dec', 45], ['30 Dec', 45]] };
  IP('transline').gmp = { now: G(2.75, 'alphave30', '2026-12-30 14:15', 265, 'Alphave, 30 Dec 2:15 PM.', 'IPOMaster ₹4 (29 Dec) agrees. Premium almost gone: about +1%, red. Was ₹18 on 22 Dec.'), alt: [A(4, 'ipomtrans29', '2026-12-29 12:00')], hist: [['22 Dec', 18], ['27 Dec', 14.25], ['28 Dec', 11.25], ['29 Dec', 5], ['30 Dec', 2.75]] };
  IP('transline').gmp.now.tried = ['Alphave', 'IPOMaster', 'IPO4U', 'The IPO List', 'IPOWiz'];
  IP('oswal').gmp = { now: G(2, 'alphave30', '2026-12-30 14:15', 106, 'Alphave, 30 Dec 2:15 PM.', 'IPOWiz ₹3 and Alphave ₹4 (29 Dec): within ₹2. About +2%, red.'), alt: [A(3, 'ipowizoswal', '2026-12-29 12:00'), A(4, 'alphoswal', '2026-12-29 10:30')], hist: [['26 Dec', 6], ['28 Dec', 6], ['29 Dec', 4], ['30 Dec', 2]] };
  IP('oswal').gmp.now.tried = ['Alphave', 'IPOWiz', 'IPOMaster', 'IPO4U'];
  IP('shriram').gmp.now = G(0, 'alphave30', '2026-12-30 14:15', 57, 'Alphave, 30 Dec.', 'IPO4U list and IPOMaster also ₹0. No premium despite 12.5× subscription (QIB 23×).');
  IP('shriram').gmp.now.tried = ['Alphave', 'IPO4U', 'IPOMaster', 'IPOMarket'];

  // 31 Dec morning: second outlet confirms four listings
  for (const [id, px, old, first] of [['krishna', 138.99, 'Upstox', 'NSE open ₹138.99 (+2.2%)'], ['maharaja', 84, 'HDFC Sky', 'BSE SME open ₹84 (flat)'], ['neptune', 72, 'HDFC Sky', 'BSE SME open ₹72 (flat)'], ['ecofuel', 90, 'HDFC Sky', 'NSE SME open ₹90 (−16.7%)']]) {
    const i = IP(id); i.listing.price.st = 'verified'; i.listing.price.note = `${first}. ${old} and the IPOMarket/5paisa listing tracker agree. Added to the track record.`;
    track.push([i.name, /SME/i.test(i.board) ? 'SME' : 'Mainboard', i.band.v[1], i.gmp.now.v, px]);
  }

  // 31 Dec evening: new SME IPO announced; allotment done; registrars
  ipos.push(base({
    id: 'nexa', name: 'Nexa Defence (I)', short: 'Nexa Defence', sector: 'Defence', board: 'SME (NSE Emerge)', exch: 'NSE SME',
    dates: { open: '2027-01-07', close: '2027-01-11', list: '2027-01-14', note: 'Opens Thu 7 Jan, closes Mon 11 Jan, listing about 14 Jan on NSE SME (IPO Watch, Kotak Neo, IPO Index, UnlistedGain agree). Tentative.' },
    band: F([119, 125], 'watchnexa', '2026-12-31 18:00', 'verified', { note: '₹119–125 a share; IPO Watch, Kotak Neo and IPO Index agree.' }),
    lot: F(1000, 'watchnexa', '2026-12-31 18:00', 'conflict', { note: 'IPO Watch says 1,000 shares a lot; Kotak Neo and IPO Index say 2,000. Retail minimum 2 lots at 1,000 (₹2.5 lakh) matches the widely quoted minimum. Check the prospectus.' }),
    size: F(42.05, 'watchnexa', '2026-12-31 18:00', 'verified', { note: 'About ₹42.05 Cr (0.34 Cr shares); Kotak Neo gives ₹40.03–42.05 Cr.' }),
    lead: 'Not captured yet'
  }));
  IP('nexa').gmp = { now: G(0, 'igainnexa', '2026-12-31 18:00', 125, 'No grey-market trading yet.', 'InvestorGain, IPO360 and IPOGuru show no GMP figure (blank) a week before opening. Shown as ₹0 until a tracker quotes a premium.'), alt: [], hist: [] };
  IP('nexa').gmp.now.tried = ['InvestorGain', 'IPO360', 'IPOGuru', 'IPO Watch', 'Alphave'];
  Object.assign(IP('transline'), { registrar: 'Bigshare Services' });
  Object.assign(IP('oswal'), { registrar: 'MUFG Intime' });
  Object.assign(IP('shriram'), { registrar: 'MUFG Intime' });
  Object.assign(IP('conceptia'), { registrar: 'Integrated Registry' });
  Object.assign(IP('utazzo'), { registrar: 'Mas Services' });
  IP('conceptia').gmp = C({ now: G(45, 'alphave31', '2026-12-31 13:25', 81, 'Alphave, 31 Dec 1:25 PM.', 'Another tracker shows ₹52 (+64%) today; The IPO List ₹45. Consensus ₹45, +56%, green. Lists Mon 4 Jan.'), alt: [A(52, 'chanakya31', '2026-12-31 12:00'), A(45, 'listconc29', '2026-12-29 15:55')], hist: [['25 Dec', 50], ['28 Dec', 47.5], ['29 Dec', 45], ['30 Dec', 45], ['31 Dec', 45]] });
  IP('transline').gmp = { now: G(1.75, 'alphave31', '2026-12-31 13:25', 265, 'Alphave, 31 Dec 1:25 PM.', 'Alphave ₹2.75 (30 Dec), IPOMaster ₹4 (29 Dec). About +0.7%, flat. Lists Mon 4 Jan.'), alt: [A(2.75, 'alphave30', '2026-12-30 14:15')], hist: [['22 Dec', 18], ['28 Dec', 11.25], ['29 Dec', 5], ['30 Dec', 2.75], ['31 Dec', 1.75]] };
  IP('transline').gmp.now.tried = ['Alphave', 'IPOMaster', 'IPO4U', 'IPOWiz'];
  IP('oswal').gmp = { now: G(1, 'alphave31', '2026-12-31 13:25', 106, 'Alphave, 31 Dec 1:25 PM.', 'Alphave ₹2 (30 Dec), IPOWiz ₹3 (29 Dec). About +1%, flat. Lists Mon 4 Jan.'), alt: [A(2, 'alphave30', '2026-12-30 14:15'), A(3, 'ipowizoswal', '2026-12-29 12:00')], hist: [['28 Dec', 6], ['29 Dec', 4], ['30 Dec', 2], ['31 Dec', 1]] };
  IP('oswal').gmp.now.tried = ['Alphave', 'IPOWiz', 'IPOMaster', 'IPO4U'];
  IP('shriram').gmp.now = G(0, 'alphave31', '2026-12-31 13:25', 57, 'Alphave, 31 Dec.', 'IPO4U and IPOMaster also ₹0. No premium. Lists Mon 4 Jan (one tracker says 1 Jan).');
  IP('shriram').gmp.now.tried = ['Alphave', 'IPO4U', 'IPOMaster', 'IPOMarket'];
  IP('utazzo').dates.note = 'Zerodha: open 28–30 Dec, allotment 31 Dec, listing Mon 4 Jan on BSE SME. Registrar Mas Services. No subscription figure published by any tracker. No QIB quota.';

  // 1 Jan morning
  IP('shriram').gmp = { now: G(0, 'ipo4ushri', '2027-01-01 07:00', 57, 'IPO4U, 1 Jan.', 'Alphave ₹0 (31 Dec) agrees. No premium. Lists Mon 4 Jan.'), alt: [A(0, 'alphave31', '2026-12-31 13:25')], hist: [['22 Dec', 0], ['29 Dec', 0], ['31 Dec', 0], ['1 Jan', 0]] };
  IP('shriram').gmp.now.tried = ['IPO4U', 'Alphave', 'IPOMaster', 'IPOMarket'];
  IP('nexa').gmp.now.note = 'InvestorGain, IPO360 and IPOGuru show no GMP yet; one GMP list shows ₹0 (1 Jan). Grey-market trading usually starts a few days before opening.';

  // 1 Jan evening
  IP('oswal').gmp = { now: G(2, 'alphave0101', '2027-01-01 11:45', 106, 'Alphave, 1 Jan 11:45 AM.', 'Alphave ₹1 (31 Dec), IPOWiz ₹3 (29 Dec): within ₹2. About +2%, red. Lists Mon 4 Jan.'), alt: [A(1, 'alphave31', '2026-12-31 13:25'), A(3, 'ipowizoswal', '2026-12-29 12:00')], hist: [['28 Dec', 6], ['29 Dec', 4], ['30 Dec', 2], ['31 Dec', 1], ['1 Jan', 2]] };
  IP('oswal').gmp.now.tried = ['Alphave', 'IPOWiz', 'IPOMaster', 'IPO4U'];
  IP('transline').gmp = { now: G(1.75, 'alphave0101', '2027-01-01 11:45', 265, 'Alphave, 1 Jan 11:45 AM.', 'Unchanged from 31 Dec; IPOMaster ₹4 (29 Dec). About +0.7%, flat. Lists Mon 4 Jan.'), alt: [A(1.75, 'alphave31', '2026-12-31 13:25')], hist: [['22 Dec', 18], ['28 Dec', 11.25], ['29 Dec', 5], ['30 Dec', 2.75], ['31 Dec', 1.75], ['1 Jan', 1.75]] };
  IP('transline').gmp.now.tried = ['Alphave', 'IPOMaster', 'IPO4U', 'IPOWiz', 'GlobeCapital'];
  IP('conceptia').gmp = C({ now: G(52, 'neogreeks', '2027-01-01 12:00', 81, 'GMP list, 1 Jan (+64.2%).', 'Another tracker ₹52 (31 Dec); Alphave ₹45 (31 Dec). Range ₹45–52; consensus ₹52, +64%, green. Lists Mon 4 Jan on NSE SME.'), alt: [A(52, 'chanakya31', '2026-12-31 12:00'), A(45, 'alphave31', '2026-12-31 13:25')], hist: [['25 Dec', 50], ['28 Dec', 47.5], ['29 Dec', 45], ['31 Dec', 45], ['1 Jan', 52]] });
  IP('nexa').gmp = { now: G(0, 'ipomnexa', '2027-01-01 12:00', 125, 'IPOMaster, 1 Jan.', 'IPOTrack also ₹0; InvestorGain and IPO360 blank. No grey-market trading yet. Opens Thu 7 Jan.'), alt: [A(0, 'tracknexa', '2027-01-01 12:00')], hist: [['1 Jan', 0]] };
  IP('nexa').gmp.now.tried = ['IPOMaster', 'IPOTrack', 'InvestorGain', 'IPO360', 'IPOGuru'];

  // 2 Jan morning
  IP('oswal').gmp = { now: G(3, 'ipomoswal0101', '2027-01-01 18:00', 106, 'IPOMaster, 1 Jan (+2.8%).', 'Alphave ₹2 (1 Jan 11:45 AM) agrees within ₹2. About +2–3%, red. Lists Mon 4 Jan.'), alt: [A(2, 'alphave0101', '2027-01-01 11:45'), A(1, 'alphave31', '2026-12-31 13:25')], hist: [['28 Dec', 6], ['29 Dec', 4], ['30 Dec', 2], ['31 Dec', 1], ['1 Jan', 3]] };
  IP('oswal').gmp.now.tried = ['IPOMaster', 'Alphave', 'IPOWiz', 'IPO4U'];
  IP('conceptia').gmp = C({ now: G(52, 'ipomgmp0101', '2027-01-01 18:00', 81, 'IPOMaster live table, 1 Jan (+64.2%).', 'NeoGreeks ₹52 (1 Jan) agrees; Alphave ₹45 (31 Dec). Range ₹45–52; consensus ₹52, +64%, green. Lists Mon 4 Jan on NSE SME.'), alt: [A(52, 'neogreeks', '2027-01-01 12:00'), A(45, 'alphave31', '2026-12-31 13:25')], hist: [['25 Dec', 50], ['28 Dec', 47.5], ['29 Dec', 45], ['31 Dec', 45], ['1 Jan', 52]] });
  IP('nexa').dates.note = 'Opens Thu 7 Jan, closes Mon 11 Jan (IPO Watch, Kotak Neo, IPO Index, UnlistedGain, IPOTrack agree; IndiaIPO shows 6–10 Jan). Listing 13 or 14 Jan on NSE SME. Tentative.';

  // 2 Jan evening
  IP('conceptia').gmp = C({ now: G(52, 'alphave0201', '2027-01-02 12:00', 81, 'GMP list, 2 Jan: ₹52 (+64.2%), estimated listing ₹133.', 'IPOMaster and NeoGreeks ₹52 (1 Jan); Alphave ₹45 (31 Dec). Range ₹45–52; consensus ₹52, +64%, green. Lists Mon 4 Jan on NSE SME.'), alt: [A(52, 'ipomgmp0101', '2027-01-01 18:00'), A(52, 'neogreeks', '2027-01-01 12:00'), A(45, 'alphave31', '2026-12-31 13:25')], hist: [['25 Dec', 50], ['28 Dec', 47.5], ['29 Dec', 45], ['31 Dec', 45], ['1 Jan', 52], ['2 Jan', 52]] });

  const changes = [
    ['conceptia', 'gmp', 'Conceptia holds at ₹52 (+64%, est. listing ₹133) for Monday. Oswal ₹2–3, Transline ₹1.5–5, Shriram ₹0 across trackers (1–2 Jan)', 'Alphave, IPO Insights, IPOMaster', '2027-01-02 12:00'],
    ['nexa', 'dates', 'No new IPO announced; Nexa Defence (7–11 Jan) still the only January issue', 'IPOMarket, UnlistedGain, IPOGuru', '2027-01-02 20:05']
  ];

  const connectors = window.SAMPLE.connectors.map(c => c.id === 'ipp' ? { ...c, last: T, access: c.access + ' Today\'s values entered from the public open-IPO table with a citation.' } : c);
  const failures = [
    { id: 'l1', job: 'nse.subscription.poll', ipo: 'oyo', at: ASOF, err: 'No permitted live feed: subscription shows only Day 1 media figures', tries: 0, next: 'Needs licensed exchange or vendor feed' },
    { id: 'l2', job: 'fetch.chittorgarh', ipo: 'atomberg', at: ASOF, err: 'Not fetched: robots.txt disallows AI agents; IPO Premium not fetched: bot check', tries: 0, next: 'Figures used only as quoted by other outlets' },
    { id: 'l4', job: 'gmp.crosscheck', ipo: 'oswal', at: ASOF, err: 'Weekend: 2 Jan search results give ranges (Oswal ₹2–3, Transline ₹1.5–5, Shriram ₹0) without a dated figure per tracker, so those keep their 1 Jan values (marked stale). Utazzo: no data.', tries: 5, next: 'Retry at 8:00 AM' },
    { id: 'l5', job: 'discovery', ipo: 'nexa', at: ASOF, err: 'One calendar shows no January dates at all, conflicting with IPOMarket, UnlistedGain and others on Nexa (7–11 Jan). Nexa allotment 12 Jan, listing 13/14 Jan.', tries: 4, next: 'Retry at 8:00 AM' },
    { id: 'l3', job: 'rhp.parse', ipo: 'atomberg', at: ASOF, err: 'RHP financials not parsed yet for any live IPO', tries: 0, next: 'Pilot phase' }
  ];

  // Rule enforcement (docs/LIVE_DATA.md, GMP rule): a GMP older than 24 h at snapshot time is stale and never shown as current.
  // Applied automatically so a missed report can never slip through as "unofficial/current". Listed IPOs keep their last pre-listing GMP.
  {
    const pt = s => { const m = /^(\d{4})-(\d\d)-(\d\d)(?: (\d\d):(\d\d))?$/.exec(s || ''); return m ? Date.UTC(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : NaN; };
    const A = pt(ASOF);
    for (const i of ipos) {
      const n = i.gmp && i.gmp.now, listed = i.dates.list && pt(i.dates.list) + 10 * 36e5 <= A;
      if (!listed && n && n.st === 'unofficial' && A - pt(n.t) > 24 * 36e5) {
        n.st = 'stale';
        n.note = `${n.note || ''} Marked stale automatically: last report ${n.t}, more than 24 hours before this snapshot; no fresh report found.`.trim();
      }
    }
  }
  return { ASOF, F, sources, ipos, track, changes, connectors, failures, discovery, deliveries: window.SAMPLE.deliveries, live: true };
})();
