/* IPO Signal Desk — LIVE dataset, snapshot 16 Dec 2026 20:05 IST (evening refresh).
   Compiled by automated web search of public news and GMP tracker reports. GMP cross-checked across
   independent trackers (IPO Premium, IPOGuru, InvestorGain, IPOWatch, IPOKey); issue facts need two outlets. Exchange (NSE/BSE) confirmation is pending a
   licensed feed, so nothing here is marked "verified" unless two independent sources agree.
   Refresh: re-run the daily update (see docs/LIVE_DATA.md). */
window.LIVE = (() => {
  const F = (v, s, t, st = 'verified', x = {}) => ({ v, s, t, st, ...x });
  const NA = (why, need) => ({ v: null, s: null, t: null, st: 'unavailable', why, need });
  const ASOF = '2026-12-16 20:05';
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
      gmp: { now: STALE(5, 'ipo360', '2026-12-14 08:00', 179, 'No GMP report for Fibe in the last 24 h.'), alt: [], hist: [['12 Dec 2:30 PM', 4.25], ['14 Dec 8:00 AM', 5]] },
      sub: { asof: '2026-12-14 17:00', s: 'kotakfibe', label: 'Final (Day 3 close)', st: 'estimated', rows: [['QIB', 7.37]], total: 2.73, note: 'Final-day report: 2.73× overall, QIB 7.37×. Single outlet for the closing figure. Monday afternoon exchange data (IUX24) had 1.49× (QIB 4.17×, NII 1.03×, retail 0.21×). Retail/NII closing figures not found. ' + NEEDSUB }
    }),
    base({
      id: 'lalbaba', name: 'Lalbaba Engineering Ltd', short: 'Lalbaba Engineering', sector: 'Engineering', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-10', close: '2026-12-14', allot: '2026-12-15', list: '2026-12-17' },
      band: F([400, 422], 'ipp', T, 'verified', { note: X2 }), lot: F(35, 'ipp', T, 'estimated', { note: X1 }),
      size: F(967, 'ipp', T, 'verified', { note: X2 }),
      lead: 'IIFL Capital Services and 2 others',
      gmp: { now: G(99, 'ipogurulal', '2026-12-16 12:00', 422, 'IPOGuru listing preview, 16 Dec (time not stated).', 'Other trackers reported ₹97 (15 Dec, a new high) and ₹90–94 on 15 Dec; those are older than 24 h now.'), alt: [], hist: [['13 Dec 11:45 AM', 82], ['14 Dec 7:32 PM', 95], ['15 Dec 2:15 PM', 94], ['16 Dec', 99]] },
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
      gmp: { now: STALE(0.4, 'ipotrack', '2026-12-15 18:00', 13, 'No OYO GMP report found on 16 Dec.'), alt: [], hist: [['12 Dec 12:06 PM', 1], ['13 Dec 9:30 AM', 0.55], ['14 Dec', 0.5], ['15 Dec', 0.4]] },
      sub: { asof: '2026-12-15 17:08', s: 'hdfcoyo3', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 1.71], ['NII', 1.58], ['Retail', 2.88]], total: 1.89, note: 'Final day: 1.89× at 5:08 PM (HDFC Sky) and 1.89× in a 5:54 PM update; earlier 1.28× at 1:06 PM. Employee bids over 8× (Kotak Neo). ' + NEEDSUB }
    }),
    base({
      id: 'atomberg', name: 'Atomberg Technologies Ltd', short: 'Atomberg Technologies', sector: 'Consumer appliances', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([120, 127], 'ipp', T, 'verified', { note: X2 }), lot: F(118, 'ipp', T, 'estimated', { note: X1 }),
      size: F(1329.56, 'ipp', T, 'estimated', { note: X1 }),
      anchor: F(595.6, 'upstox', '2026-12-10 20:00', 'estimated', { note: '4.69 crore shares allotted to anchors at ₹127, as reported; amount computed.' }),
      lead: 'Avendus Capital and 2 others',
      gmp: { now: G(54, 'gmpwala', '2026-12-16 13:02', 127, 'GMPWala, 16 Dec 1:02 PM.', 'Another page shows ₹60 (undated, not counted); range on 16 Dec ₹46–60.'), alt: [A(55, 'gmpagg', '2026-12-16 11:57')], hist: [['12 Dec 3:45 PM', 64], ['13 Dec', 60], ['14 Dec 5:37 PM', 58], ['15 Dec', 52], ['16 Dec 1:02 PM', 54]] },
      sub: { asof: '2026-12-15 17:00', s: 'hdfcatom3', label: 'Final (Day 3 close)', st: 'verified', rows: [['QIB', 143.6], ['NII', 146.42], ['Retail', 82.15], ['Employee', 22.7]], total: 132.64, note: 'Final day: HDFC Sky 132.64× at 5:08 PM; IPOGuru 132.55× (retail 82.15×); Entrackr 132×+. QIB about 143.6× and NII about 146.4× across reports. Two or more outlets agree. ' + NEEDSUB }
    }),
    base({
      id: 'govindah', name: 'Govindah Nutrition Ltd', short: 'Govindah Nutrition', sector: 'Nutrition products', board: 'SME (BSE SME)', exch: 'BSE SME',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([169, 178], 'ipp', T, 'verified', { note: X2 }), lot: F(800, 'ipp', T, 'verified', { note: X2 + ' Minimum application is 2 lots (1,600 shares, ₹2,84,800).' }),
      size: F(72.08, 'ipp', T, 'verified', { note: X2 }),
      lead: 'Corpwis Advisors',
      gmp: { now: G(1, 'gmpagg', '2026-12-16 12:00', 178, 'One aggregator list, 16 Dec.', 'A sharp fall from ₹34 on 14 Dec, single source and not attributable to a named page; treat with great caution.'), alt: [], hist: [['12 Dec 2:24 PM', 20], ['13 Dec 11:45 AM', 19], ['14 Dec', 34], ['16 Dec', 1]] }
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
  ipos.find(i => i.id === 'sillverton').gmp = { now: G(6, 'gmpagg', '2026-12-16 17:02', 72, 'Tracker update 16 Dec 5:02 PM (page not individually attributable).', 'Range across trackers ₹6–10; IPOGuru also shows ₹6.'), alt: [A(8, 'ipomarket', '2026-12-15 19:00')], hist: [['11 Dec', 10], ['12 Dec', 7], ['15 Dec 4:37 PM', 8.5], ['15 Dec evening', 8], ['16 Dec 5:02 PM', 6]] };
  ipos.find(i => i.id === 'svatantra').sub = { asof: '2026-12-16 17:00', s: 'hdfcsvat', label: 'Day 1 close', st: 'estimated', rows: [['QIB', 1.13], ['NII', 0.05], ['Retail', 0.12]], total: 0.39, note: 'HDFC Sky 0.39× at 5:00 PM (QIB 1.13×, NII 0.05×, retail 0.12×). Earlier: Upstox 4% at 12:35 PM (NSE), Kotak Neo 2% at 10:45 AM; ScanX reports QIB at nil (early snapshot). Single outlet for the close. Anchor book ~₹631 Cr. ' + NEEDSUB };
  ipos.find(i => i.id === 'svatantra').gmp = { now: F(3, 'gmpagg', '2026-12-15 20:00', 'stale', { note: 'Trackers disagree: ₹2–8 on 15 Dec (IPOmetrics ₹7.6, others ₹2, ₹3, ₹5, ₹6). Lower end shown. No fresh report on 16 Dec, so marked stale.' }), alt: [], hist: [] };
  ipos.find(i => i.id === 'applcont').gmp = { now: F(18, 'gmpagg', '2026-12-15 18:00', 'stale', { note: 'Trackers on 15 Dec disagreed (₹18–24); one tracker shows ₹0 as of 11 Dec. No fresh report on 16 Dec.' }), alt: [], hist: [] };
  ipos.find(i => i.id === 'applcont').dates = { open: '2026-12-17', close: '2026-12-21', allot: '2026-12-22', list: '2026-12-24' };
  const an = ipos.find(i => i.id === 'anjali');
  an.dates = { open: '2026-12-18', close: '2026-12-22', allot: null, list: null };
  an.size = F(1225, 'gr', '2026-12-12 09:00', 'verified', { note: 'Goodreturns and Multibagg agree on ₹1,225 Cr (fresh ₹925 Cr + OFS ₹300 Cr per Multibagg). Opening date 18 Dec is from one outlet; several trackers still show dates as not announced.' });

  const changes = [
    ['lalbaba', 'gmp', 'Lists tomorrow: GMP ₹99 (+23.5%, green), a new high; single 16 Dec report', 'IPOGuru · unofficial', '2026-12-16 12:00'],
    ['svatantra', 'sub', 'Day 1 closed 0.39× (QIB 1.13×, retail 0.12×), single outlet', 'HDFC Sky', '2026-12-16 17:00'],
    ['sillverton', 'gmp', 'GMP slipped to ₹6 (+8.3%, now red) from ₹8; Day 1 subscription not found', 'Trackers · unofficial', '2026-12-16 17:02'],
    ['atomberg', 'gmp', 'GMP ₹54–55 (+42.5%) on allotment day; two trackers agree', 'GMPWala, tracker · unofficial', '2026-12-16 13:02'],
    ['govindah', 'conflict', 'GMP reported at ₹1 on one aggregator, down from ₹34; unconfirmed', 'Aggregator · unofficial', '2026-12-16 12:00'],
    ['applcont', 'data', 'Opens tomorrow (17–21 Dec), ₹774–819, lot 18; allotment 22 Dec, listing 24 Dec', 'IPOMarket, Kotak Neo', ASOF],
    ['fibe', 'data', 'Fibe and Lalbaba list tomorrow, Thu 17 Dec', 'Kotak Neo News', ASOF]
  ];

  const connectors = window.SAMPLE.connectors.map(c => c.id === 'ipp' ? { ...c, last: T, access: c.access + ' Today\'s values entered from the public open-IPO table with a citation.' } : c);
  const failures = [
    { id: 'l1', job: 'nse.subscription.poll', ipo: 'oyo', at: ASOF, err: 'No permitted live feed: subscription shows only Day 1 media figures', tries: 0, next: 'Needs licensed exchange or vendor feed' },
    { id: 'l2', job: 'fetch.chittorgarh', ipo: 'atomberg', at: ASOF, err: 'Not fetched: robots.txt disallows AI agents; IPO Premium not fetched: bot check', tries: 0, next: 'Figures used only as quoted by other outlets' },
    { id: 'l4', job: 'gmp.crosscheck', ipo: 'fibe', at: ASOF, err: 'No GMP reached 3 named trackers on 16 Dec; Sillverton Day 1 subscription and OYO GMP not found; Govindah ₹1 GMP unconfirmed', tries: 7, next: 'Retry at 8:00 AM' },
    { id: 'l5', job: 'subscription.eod', ipo: 'oyo', at: ASOF, err: 'Final subscription: Fibe from one outlet only; Lalbaba trackers disagree (38.54× vs 50.10×); no NSE/BSE final data accessible', tries: 1, next: 'Exchange final figures needed for verification' },
    { id: 'l3', job: 'rhp.parse', ipo: 'atomberg', at: ASOF, err: 'RHP financials not parsed yet for any live IPO', tries: 0, next: 'Pilot phase' }
  ];

  return { ASOF, F, sources, ipos, track: window.SAMPLE.track, changes, connectors, failures, deliveries: window.SAMPLE.deliveries, live: true };
})();
