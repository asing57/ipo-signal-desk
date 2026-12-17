/* IPO Signal Desk — LIVE dataset, snapshot 17 Dec 2026 08:05 IST (morning refresh).
   Compiled by automated web search of public news and GMP tracker reports. GMP cross-checked across
   independent trackers (IPO Premium, IPOGuru, InvestorGain, IPOWatch, IPOKey); issue facts need two outlets. Exchange (NSE/BSE) confirmation is pending a
   licensed feed, so nothing here is marked "verified" unless two independent sources agree.
   Refresh: re-run the daily update (see docs/LIVE_DATA.md). */
window.LIVE = (() => {
  const F = (v, s, t, st = 'verified', x = {}) => ({ v, s, t, st, ...x });
  const NA = (why, need) => ({ v: null, s: null, t: null, st: 'unavailable', why, need });
  const ASOF = '2026-12-17 08:05';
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
    bt: { name: 'Business Today', kind: 'Media report', url: 'https://www.businesstoday.in/markets/trending-stocks/story/fibe-ipo-opens-for-bidding-today-should-you-subscribe-to-social-worth-technologies-issue-572264-2026-12-10' }
  };
  const gmp = (unl, upper, t = T) => F(+(unl - upper).toFixed(2), 'ipp', t, 'unofficial', { note: `Unlisted price ₹${unl} on IPO Premium minus upper price band ₹${upper}` });
  // cross-checked GMP: main = most recent report, alt = other trackers' reports from the last 24 h
  const G = (v, s, t, band, note, more = '') => F(v, s, t, 'unofficial', { note: `${note} GMP ₹${v} over upper band ₹${band}.` + (more ? ' ' + more : '') });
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
      gmp: { now: STALE(0.4, 'ipotrack', '2026-12-15 18:00', 13, 'Pages found on 17 Dec morning are undated and disagree (₹0.05, ₹0.6; one shows ₹11, rejected as an outlier on a ₹13 band).'), alt: [], hist: [['12 Dec 12:06 PM', 1], ['13 Dec 9:30 AM', 0.55], ['14 Dec', 0.5], ['15 Dec', 0.4]] },
      sub: { asof: '2026-12-15 17:08', s: 'hdfcoyo3', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 1.71], ['NII', 1.58], ['Retail', 2.88]], total: 1.89, note: 'Final day: 1.89× at 5:08 PM (HDFC Sky) and 1.89× in a 5:54 PM update; earlier 1.28× at 1:06 PM. Employee bids over 8× (Kotak Neo). ' + NEEDSUB }
    }),
    base({
      id: 'atomberg', name: 'Atomberg Technologies Ltd', short: 'Atomberg Technologies', sector: 'Consumer appliances', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([120, 127], 'ipp', T, 'verified', { note: X2 }), lot: F(118, 'ipp', T, 'estimated', { note: X1 }),
      size: F(1329.56, 'ipp', T, 'estimated', { note: X1 }),
      anchor: F(595.6, 'upstox', '2026-12-10 20:00', 'estimated', { note: '4.69 crore shares allotted to anchors at ₹127, as reported; amount computed.' }),
      lead: 'Avendus Capital and 2 others',
      gmp: { now: G(56, 'alphaveatom', '2026-12-16 21:20', 127, 'Alphave, 16 Dec 9:20 PM.', 'GMPToday median of 7 trackers ₹53 (range ₹46–57); GMPWala ₹54 at 1:02 PM. InvestorGain shows ₹48 (time not stated, not counted). A report of 75.47× subscription is an earlier snapshot; final 132.6× stands.'), alt: [A(54, 'gmpwala', '2026-12-16 13:02'), A(53, 'gmptoday', '2026-12-16 18:00')], hist: [['12 Dec 3:45 PM', 64], ['13 Dec', 60], ['14 Dec 5:37 PM', 58], ['15 Dec', 52], ['16 Dec 1:02 PM', 54], ['16 Dec 9:20 PM', 56]] },
      sub: { asof: '2026-12-15 17:00', s: 'hdfcatom3', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 143.6], ['NII', 146.42], ['Retail', 82.15], ['Employee', 22.7]], total: 132.64, note: 'Final day: HDFC Sky 132.64× at 5:08 PM; IPOGuru 132.55× (retail 82.15×); Entrackr 132×+. QIB about 143.6× and NII about 146.4× across reports. Two or more outlets agree. ' + NEEDSUB }
    }),
    base({
      id: 'govindah', name: 'Govindah Nutrition Ltd', short: 'Govindah Nutrition', sector: 'Nutrition products', board: 'SME (BSE SME)', exch: 'BSE SME',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([169, 178], 'ipp', T, 'verified', { note: X2 }), lot: F(800, 'ipp', T, 'verified', { note: X2 + ' Minimum application is 2 lots (1,600 shares, ₹2,84,800).' }),
      size: F(72.08, 'ipp', T, 'verified', { note: X2 }),
      lead: 'Corpwis Advisors',
      gmp: { now: G(1, 'alphave', '2026-12-16 21:20', 178, 'Alphave GMP list, 16 Dec.', 'InvestorGain also shows ₹1 (peak ₹34 on 14 Dec). An IPOGuru page title shows ₹10 (undated, not counted).'), alt: [A(1, 'iggov', '2026-12-16 12:00')], hist: [['12 Dec 2:24 PM', 20], ['13 Dec 11:45 AM', 19], ['14 Dec', 34], ['16 Dec', 1]] },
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
  sv.dates = { open: '2026-12-16', close: '2026-12-18', allot: null, list: '2026-12-23' };
  sv.size = F(2116.21, 'gr', '2026-12-12 09:00', 'conflict', { note: 'Goodreturns reports ₹2,116.21 Cr; GMP IPO Watch and other trackers report ₹3,000 Cr (fresh ₹1,500 Cr + OFS ₹1,500 Cr). Confirm against the RHP.' });
  sv.lead = 'Axis Capital (as reported)';
  const up = (id, lo, hi, lot, src, t, more = '') => { const i = ipos.find(x => x.id === id); i.band = F([lo, hi], src, t, 'estimated', { note: 'Single outlet so far. ' + more }); if (lot) i.lot = F(lot, src, t, 'estimated', { note: 'Single outlet so far.' }); return i; };
  up('svatantra', 104, 110, null, 'upx2', '2026-12-12 18:00', 'Lot size not yet reported.');
  sv.size = F(2116.21, 'upx2', '2026-12-12 18:00', 'verified', { note: 'Upstox and Goodreturns agree on ₹2,116.21 Cr. Some trackers still show ₹3,000 Cr (₹1,500 Cr fresh + ₹1,500 Cr OFS), likely the draft-stage size.' });
  const sl = up('sillverton', 68, 72, 208, 'ys', '2026-12-12 18:00');
  sl.dates = { open: '2026-12-16', close: '2026-12-18', allot: null, list: null };
  sl.size = F(425, 'ys', '2026-12-12 18:00', 'verified', { note: 'YourStory (PTI) and Goodreturns agree on ₹425 Cr.' });
  const ac = up('applcont', 774, 819, 18, 'upx2', '2026-12-12 18:00');
  ac.size = F(306.72, 'upx2', '2026-12-12 18:00', 'verified', { note: 'Upstox and Goodreturns agree on ₹306.72 Cr.' });
  ipos.find(i => i.id === 'sillverton').gmp = { now: G(6, 'igsil', '2026-12-16 18:00', 72, 'InvestorGain, 16 Dec (time not stated).', 'Another tracker update ₹6 at 5:02 PM; Alphave list ₹7; one live table shows ₹10. Trackers differ by ₹4.'), alt: [A(6, 'gmpagg', '2026-12-16 17:02'), A(7, 'alphave', '2026-12-16 21:20'), A(10, 'gmptable', '2026-12-16 17:15')], hist: [['11 Dec', 10], ['12 Dec', 7], ['15 Dec 4:37 PM', 8.5], ['15 Dec evening', 8], ['16 Dec 5:02 PM', 6]] };
  ipos.find(i => i.id === 'sillverton').sub = { asof: '2026-12-16 17:55', s: 'igsub', label: 'Day 1 close', st: 'estimated', rows: [['QIB', 0.75], ['NII', 2.56], ['Retail', 0.65]], total: 1.09, note: 'Day 1: 1.09× at 5:55 PM (QIB 0.75×, NII 2.56×, retail 0.65×); Univest reports about 1.06×. Two outlets within 3%. Day 2 figures come in today. ' + NEEDSUB };
  ipos.find(i => i.id === 'svatantra').sub = { asof: '2026-12-16 17:00', s: 'hdfcsvat', label: 'Day 1 close', st: 'estimated', rows: [['QIB', 1.13], ['NII', 0.05], ['Retail', 0.12]], total: 0.39, note: 'HDFC Sky 0.39× at 5:00 PM (QIB 1.13×, NII 0.05×, retail 0.12×). Earlier: Upstox 4% at 12:35 PM (NSE), Kotak Neo 2% at 10:45 AM; ScanX reports QIB at nil (early snapshot). Single outlet for the close. Anchor book ~₹631 Cr. ' + NEEDSUB };
  ipos.find(i => i.id === 'svatantra').gmp = { now: G(2, 'ipomktsvat', '2026-12-16 14:00', 110, 'IPOMarket, 16 Dec.', 'IPOMaster ₹1.50 and a live table ₹2, both 16 Dec. Falling from ₹8 earlier in the week. Day 2 subscription not yet published.'), alt: [A(1.5, 'ipomastersvat', '2026-12-16 12:00'), A(2, 'gmptable', '2026-12-16 17:15')], hist: [['14 Dec', 8], ['15 Dec', 3], ['16 Dec', 2]] };
  ipos.find(i => i.id === 'applcont').gmp = { now: F(24, 'gmpagg', '2026-12-15 18:00', 'stale', { note: 'Opens today. Trackers report ₹17, ₹24 and ₹26 with dates given only as 15–16 Dec; no timed report in the last 24 h, so shown as stale.' }), alt: [], hist: [['15 Dec', 18], ['15–16 Dec', 24]] };
  ipos.find(i => i.id === 'applcont').dates = { open: '2026-12-17', close: '2026-12-21', allot: '2026-12-22', list: '2026-12-24' };
  const an = ipos.find(i => i.id === 'anjali');
  an.dates = { open: '2026-12-18', close: '2026-12-22', allot: null, list: null };
  an.dates = { open: '2026-12-18', close: '2026-12-22', allot: '2026-12-23', list: '2026-12-28' };
  an.band = F([512, 539], 'ipoguruanj', '2026-12-16 12:00', 'verified', { note: 'IPOGuru and Groww agree on ₹512–539. Exchange confirmation pending.' });
  an.lot = F(27, 'ipoguruanj', '2026-12-16 12:00', 'verified', { note: 'IPOGuru and Groww agree: 27 shares (₹14,553 at the upper band).' });
  an.size = F(1100, 'growwanj', '2026-12-16 12:00', 'estimated', { note: 'Now reported as ₹1,100 Cr (fresh ₹925 Cr + OFS ₹175 Cr), down from ₹1,225 Cr reported on 12 Dec. Confirm against the RHP.' });
  an.gmp = { now: G(295, 'gmptable', '2026-12-16 17:15', 539, 'Live tracker table, 16 Dec, before opening.', 'Another tracker shows ₹303. Pre-opening GMP is thin and volatile.'), alt: [A(303, 'gmpagg', '2026-12-16 12:00')], hist: [['16 Dec', 295]] };

  const changes = [
    ['lalbaba', 'gmp', 'Lists today: GMP ₹102 (+24.2%, green); IPOGuru ₹99; two trackers agree', 'Tracker table, IPOGuru · unofficial', '2026-12-16 17:15'],
    ['fibe', 'gmp', 'Lists today: GMP ₹2.25 (+1.3%, red), single source', 'IPOGuru · unofficial', '2026-12-16 12:00'],
    ['atomberg', 'gmp', 'GMP ₹56 (+44.1%, green) before Friday listing; 3 trackers within ₹3', 'Alphave, GMPWala, GMPToday · unofficial', '2026-12-16 21:20'],
    ['sillverton', 'sub', 'Day 1 closed 1.09× (NII 2.56×); GMP ₹6–10, trackers differ', 'InvestorGain, Univest', '2026-12-16 17:55'],
    ['svatantra', 'gmp', 'GMP ₹1.50–2 (+1.8%, red); 3 trackers agree', 'IPOMarket, IPOMaster · unofficial', '2026-12-16 14:00'],
    ['govindah', 'sub', 'Final subscription 2.13× (single page); GMP ₹1 on two trackers', 'InvestorGain, Alphave', '2026-12-16 21:20'],
    ['anjali', 'data', 'Price band ₹512–539, lot 27; opens tomorrow 18–22 Dec, lists 28 Dec; size now ₹1,100 Cr', 'IPOGuru, Groww', '2026-12-16 12:00'],
    ['applcont', 'data', 'Opens today (17–21 Dec), ₹774–819; GMP stale', 'Trackers', ASOF]
  ];

  const connectors = window.SAMPLE.connectors.map(c => c.id === 'ipp' ? { ...c, last: T, access: c.access + ' Today\'s values entered from the public open-IPO table with a citation.' } : c);
  const failures = [
    { id: 'l1', job: 'nse.subscription.poll', ipo: 'oyo', at: ASOF, err: 'No permitted live feed: subscription shows only Day 1 media figures', tries: 0, next: 'Needs licensed exchange or vendor feed' },
    { id: 'l2', job: 'fetch.chittorgarh', ipo: 'atomberg', at: ASOF, err: 'Not fetched: robots.txt disallows AI agents; IPO Premium not fetched: bot check', tries: 0, next: 'Figures used only as quoted by other outlets' },
    { id: 'l4', job: 'gmp.crosscheck', ipo: 'oyo', at: ASOF, err: 'OYO and Appl Containers: no timed GMP in last 24 h; Fibe single source; Lalbaba ₹114 page unattributed; Svatantra Day 2 not out yet', tries: 9, next: 'Retry at 8:00 PM' },
    { id: 'l5', job: 'discovery.sme', ipo: 'govindah', at: ASOF, err: 'Not yet tracked: Meta Tech Ventures (BSE SME, 15–17 Dec, ₹77) and Paptech Corp (SME, closes 17 Dec, ₹95–100); Transline Technologies (21–23 Dec, ₹280) single source', tries: 1, next: 'Add once two outlets confirm dates and band' },
    { id: 'l3', job: 'rhp.parse', ipo: 'atomberg', at: ASOF, err: 'RHP financials not parsed yet for any live IPO', tries: 0, next: 'Pilot phase' }
  ];

  return { ASOF, F, sources, ipos, track: window.SAMPLE.track, changes, connectors, failures, deliveries: window.SAMPLE.deliveries, live: true };
})();
