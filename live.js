/* IPO Signal Desk — LIVE dataset, snapshot 13 Dec 2026 08:05 IST (morning refresh).
   Compiled by automated web search of public news and GMP tracker reports. GMP cross-checked across
   independent trackers (IPO Premium, IPOGuru, InvestorGain, IPOWatch, IPOKey); issue facts need two outlets. Exchange (NSE/BSE) confirmation is pending a
   licensed feed, so nothing here is marked "verified" unless two independent sources agree.
   Refresh: re-run the daily update (see docs/LIVE_DATA.md). */
window.LIVE = (() => {
  const F = (v, s, t, st = 'verified', x = {}) => ({ v, s, t, st, ...x });
  const NA = (why, need) => ({ v: null, s: null, t: null, st: 'unavailable', why, need });
  const ASOF = '2026-12-13 08:05';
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
    bt: { name: 'Business Today', kind: 'Media report', url: 'https://www.businesstoday.in/markets/trending-stocks/story/fibe-ipo-opens-for-bidding-today-should-you-subscribe-to-social-worth-technologies-issue-572264-2026-12-10' }
  };
  const gmp = (unl, upper, t = T) => F(+(unl - upper).toFixed(2), 'ipp', t, 'unofficial', { note: `Unlisted price ₹${unl} on IPO Premium minus upper price band ₹${upper}` });
  // cross-checked GMP: main = most recent report, alt = other trackers' reports from the last 24 h
  const G = (v, s, t, band, note, more = '') => F(v, s, t, 'unofficial', { note: `${note} GMP ₹${v} over upper band ₹${band}.` + (more ? ' ' + more : '') });
  const A = (v, s, t) => ({ v, s, via: s, t });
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
      gmp: { now: G(4.25, 'investorgain', '2026-12-12 14:30', 179, 'InvestorGain, 12 Dec.', 'Other trackers on 12 Dec evening reported ₹2 and ₹5 (not attributable to a named page, so not counted).'), alt: [A(4.25, 'ipp', T)], hist: [] },
      sub: { asof: '2026-12-10 17:00', s: 'inc42', label: 'Day 1 close', st: 'stale', rows: [['QIB', 1.05], ['Retail', 0.04]], total: 0.31, note: 'Day 1 close: 1.78 Cr shares bid of 5.65 Cr offered (BSE data via Inc42); IPOGuru and JM Financial also report 0.31× (Dhan: 0.32×). Day 2 (11 Dec) figure not found by the evening search. ' + NEEDSUB }
    }),
    base({
      id: 'lalbaba', name: 'Lalbaba Engineering Ltd', short: 'Lalbaba Engineering', sector: 'Engineering', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-10', close: '2026-12-14', allot: '2026-12-15', list: '2026-12-17' },
      band: F([400, 422], 'ipp', T, 'verified', { note: X2 }), lot: F(35, 'ipp', T, 'estimated', { note: X1 }),
      size: F(967, 'ipp', T, 'verified', { note: X2 }),
      lead: 'IIFL Capital Services and 2 others',
      gmp: { now: G(83, 'ipomarket', '2026-12-12 19:30', 422, 'IPOMarket GMP table, 12 Dec evening.'), alt: [A(81, 'ipoguru', '2026-12-12 14:24'), A(81, 'ipp', T), A(80, 'ipowatch', '2026-12-12 13:05')], hist: [['12 Dec 1:05 PM', 80], ['12 Dec 2:24 PM', 81], ['12 Dec evening', 83]] },
      sub: { asof: '2026-12-11 17:00', s: 'kotak', label: 'Day 2 (time not stated)', st: 'stale', rows: [['NII', 0.96], ['Retail', 0.82]], total: 0.63, note: 'Day 2 media report; snapshot time not stated. Day 1 close was 0.39× (Choice India, NSE data) to 0.41× (Dhan). ' + NEEDSUB }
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
      gmp: { now: G(0.65, 'investorgain', '2026-12-12 14:28', 13, 'InvestorGain, 12 Dec 2:28 PM.', 'Another tracker reported ₹0.45 on 12 Dec evening (not counted, page not attributable).'), alt: [A(0.55, 'ipp', T), A(1, 'ipokey', '2026-12-12 12:06')], hist: [['12 Dec 12:06 PM', 1], ['12 Dec 1:45 PM', 0.55], ['12 Dec 2:28 PM', 0.65]] },
      sub: { asof: '2026-12-11 12:45', s: 'kotakoyo', label: 'Day 1, 12:45 PM', st: 'stale', rows: [['Retail', 0.31], ['Employee', 2.15]], total: 0.19, note: 'Latest figure found is intraday Day 1 (19% at 12:45 PM); another report gives 13% at 11:27 AM. Friday closing figure not found. ' + NEEDSUB }
    }),
    base({
      id: 'atomberg', name: 'Atomberg Technologies Ltd', short: 'Atomberg Technologies', sector: 'Consumer appliances', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([120, 127], 'ipp', T, 'verified', { note: X2 }), lot: F(118, 'ipp', T, 'estimated', { note: X1 }),
      size: F(1329.56, 'ipp', T, 'estimated', { note: X1 }),
      anchor: F(595.6, 'upstox', '2026-12-10 20:00', 'estimated', { note: '4.69 crore shares allotted to anchors at ₹127, as reported; amount computed.' }),
      lead: 'Avendus Capital and 2 others',
      gmp: { now: G(64, 'investorgain', '2026-12-12 15:45', 127, 'InvestorGain, 12 Dec 3:45 PM (its 8:08 AM report was ₹50, superseded).', 'Later 12 Dec evening reports ranged ₹58–60 (7:30 PM), within the agreement band; one undated page shows ₹40 (rejected: no date).'), alt: [A(61, 'ipoguru', '2026-12-12 14:24'), A(59, 'ipp', T)], hist: [['12 Dec 8:08 AM', 50], ['12 Dec 1:45 PM', 59], ['12 Dec 2:24 PM', 61], ['12 Dec 3:45 PM', 64]] },
      sub: { asof: '2026-12-11 13:23', s: 'upstox', label: 'Day 1, 1:23 PM', st: 'stale', rows: [['QIB', 0.35], ['NII', 1.14], ['Retail', 2.75]], total: null, note: 'Fully subscribed by about 1:20 PM on Day 1 (ET, BSE data: retail 2.51×, NII 1.01×, QIB 0.35×); Kotak Neo had 0.59× at 12:15 PM. One tracker shows 2.42× total with no timestamp (not used). Friday closing figure not found. ' + NEEDSUB }
    }),
    base({
      id: 'govindah', name: 'Govindah Nutrition Ltd', short: 'Govindah Nutrition', sector: 'Nutrition products', board: 'SME (BSE SME)', exch: 'BSE SME',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([169, 178], 'ipp', T, 'verified', { note: X2 }), lot: F(800, 'ipp', T, 'verified', { note: X2 + ' Minimum application is 2 lots (1,600 shares, ₹2,84,800).' }),
      size: F(72.08, 'ipp', T, 'verified', { note: X2 }),
      lead: 'Corpwis Advisors',
      gmp: { now: G(20, 'ipomarket', '2026-12-12 19:30', 178, 'IPOMarket GMP table, 12 Dec evening.'), alt: [A(20, 'ipoguru', '2026-12-12 14:24'), A(20, 'ipp', T)], hist: [] }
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
  ipos.find(i => i.id === 'sillverton').gmp = { now: F(7, 'investorgain', '2026-12-12 14:30', 'unofficial', { note: 'InvestorGain, 12 Dec, ₹7 over the upper band ₹72 announced the same day.' }), alt: [], hist: [] };

  const changes = [
    ['svatantra', 'data', 'Price band ₹104–110 announced; size ₹2,116.21 Cr confirmed by a second outlet (conflict resolved)', 'Upstox, Goodreturns', '2026-12-12 18:00'],
    ['sillverton', 'data', 'Price band ₹68–72, lot 208; opens 16 Dec, closes 18 Dec', 'YourStory (PTI)', '2026-12-12 18:00'],
    ['applcont', 'data', 'Price band ₹774–819, lot 18; opens 17 Dec', 'Upstox', '2026-12-12 18:00'],
    ['sillverton', 'gmp', 'GMP ₹7 = +9.7% on the new band (single source)', 'InvestorGain · unofficial', '2026-12-12 14:30'],
    ['lalbaba', 'gmp', 'GMP up to ₹83 (+19.7%); four tracker reports between ₹80 and ₹83', 'Cross-checked · unofficial', '2026-12-12 19:30'],
    ['govindah', 'gmp', 'GMP ₹20 now confirmed by three trackers', 'Cross-checked · unofficial', '2026-12-12 19:30'],
    ['oyo', 'sub', 'Day 1 reached 19% by 12:45 PM (employee 2.15×, retail 0.31×)', 'Kotak Neo News', '2026-12-11 12:45'],
    ['atomberg', 'sub', 'Fully subscribed by ~1:20 PM on Day 1 (BSE data via ET)', 'ET, Upstox', '2026-12-11 13:20'],
    ['fibe', 'stale', 'No bidding over the weekend; Day 2 figure still not found. Closes Monday', 'Search', ASOF]
  ];

  const connectors = window.SAMPLE.connectors.map(c => c.id === 'ipp' ? { ...c, last: T, access: c.access + ' Today\'s values entered from the public open-IPO table with a citation.' } : c);
  const failures = [
    { id: 'l1', job: 'nse.subscription.poll', ipo: 'oyo', at: ASOF, err: 'No permitted live feed: subscription shows only Day 1 media figures', tries: 0, next: 'Needs licensed exchange or vendor feed' },
    { id: 'l2', job: 'fetch.chittorgarh', ipo: 'atomberg', at: ASOF, err: 'Not fetched: robots.txt disallows AI agents; IPO Premium not fetched: bot check', tries: 0, next: 'Figures used only as quoted by other outlets' },
    { id: 'l4', job: 'gmp.crosscheck', ipo: 'atomberg', at: ASOF, err: 'Rejected stale reports: Atomberg ₹0–26 (8 Dec, pre-open), Lalbaba ₹50 (pre-open), Govindah ₹0 (8 Dec)', tries: 1, next: 'Older than 24 h; not used' },
    { id: 'l5', job: 'subscription.eod', ipo: 'oyo', at: ASOF, err: 'Friday 11 Dec closing subscription still not found for OYO, Atomberg, Govindah, or Day 2 for Fibe/Lalbaba', tries: 2, next: 'Monday figures will supersede' },
    { id: 'l3', job: 'rhp.parse', ipo: 'atomberg', at: ASOF, err: 'RHP financials not parsed yet for any live IPO', tries: 0, next: 'Pilot phase' }
  ];

  return { ASOF, F, sources, ipos, track: window.SAMPLE.track, changes, connectors, failures, deliveries: window.SAMPLE.deliveries, live: true };
})();
