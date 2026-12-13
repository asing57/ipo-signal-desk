/* IPO Signal Desk — LIVE dataset, snapshot 13 Dec 2026 20:05 IST (evening refresh).
   Compiled by automated web search of public news and GMP tracker reports. GMP cross-checked across
   independent trackers (IPO Premium, IPOGuru, InvestorGain, IPOWatch, IPOKey); issue facts need two outlets. Exchange (NSE/BSE) confirmation is pending a
   licensed feed, so nothing here is marked "verified" unless two independent sources agree.
   Refresh: re-run the daily update (see docs/LIVE_DATA.md). */
window.LIVE = (() => {
  const F = (v, s, t, st = 'verified', x = {}) => ({ v, s, t, st, ...x });
  const NA = (why, need) => ({ v: null, s: null, t: null, st: 'unavailable', why, need });
  const ASOF = '2026-12-13 20:05';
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
      gmp: { now: STALE(4.25, 'investorgain', '2026-12-12 14:30', 179, 'No 13 Dec GMP report found for Fibe.'), alt: [], hist: [] },
      sub: { asof: '2026-12-10 17:00', s: 'inc42', label: 'Day 1 close', st: 'stale', rows: [['QIB', 1.05], ['Retail', 0.04]], total: 0.31, note: 'Day 1 close: 1.78 Cr shares bid of 5.65 Cr offered (BSE data via Inc42); IPOGuru and JM Financial also report 0.31× (Dhan: 0.32×). Day 2 (11 Dec) figure not found by the evening search. ' + NEEDSUB }
    }),
    base({
      id: 'lalbaba', name: 'Lalbaba Engineering Ltd', short: 'Lalbaba Engineering', sector: 'Engineering', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-10', close: '2026-12-14', allot: '2026-12-15', list: '2026-12-17' },
      band: F([400, 422], 'ipp', T, 'verified', { note: X2 }), lot: F(35, 'ipp', T, 'estimated', { note: X1 }),
      size: F(967, 'ipp', T, 'verified', { note: X2 }),
      lead: 'IIFL Capital Services and 2 others',
      gmp: { now: G(82, 'ipomarket', '2026-12-13 11:45', 422, 'IPOMarket GMP table, 13 Dec 11:45 AM.', 'Earlier reports ₹80–83 on 12 Dec are older than 24 h and no longer counted.'), alt: [], hist: [['12 Dec 1:05 PM', 80], ['12 Dec 2:24 PM', 81], ['12 Dec evening', 83], ['13 Dec 11:45 AM', 82]] },
      sub: { asof: '2026-12-11 17:00', s: 'ipoguru', label: 'Day 2 close (Fri)', st: 'stale', rows: [['Retail', 1.86]], total: 1.53, note: 'IPOGuru live table as of the weekend (no timestamp; Friday is the last bidding day before it). An earlier Day 2 media report showed 0.63× intraday. Day 1 close was 0.39× (Choice India, NSE data) to 0.41× (Dhan). ' + NEEDSUB }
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
      gmp: { now: G(0.55, 'ipomaster', '2026-12-13 09:30', 13, 'IPOMaster, 13 Dec 9:30 AM.', 'Another 13 Dec tracker shows ₹0.6 (not attributable to a named page, so not counted).'), alt: [], hist: [['12 Dec 12:06 PM', 1], ['12 Dec 2:28 PM', 0.65], ['13 Dec 9:30 AM', 0.55]] },
      sub: { asof: '2026-12-11 17:00', s: 'ipoguru', label: 'Day 1 close (Fri)', st: 'stale', rows: [['Retail', 0.47], ['Employee', 2.15]], total: 0.40, note: 'IPOGuru live table as of the weekend (no timestamp). Kotak Neo had 19% at 12:45 PM (employee 2.15×); another report gives 13% at 11:27 AM. Friday closing figure not found. ' + NEEDSUB }
    }),
    base({
      id: 'atomberg', name: 'Atomberg Technologies Ltd', short: 'Atomberg Technologies', sector: 'Consumer appliances', board: 'Mainboard', exch: 'NSE, BSE',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([120, 127], 'ipp', T, 'verified', { note: X2 }), lot: F(118, 'ipp', T, 'estimated', { note: X1 }),
      size: F(1329.56, 'ipp', T, 'estimated', { note: X1 }),
      anchor: F(595.6, 'upstox', '2026-12-10 20:00', 'estimated', { note: '4.69 crore shares allotted to anchors at ₹127, as reported; amount computed.' }),
      lead: 'Avendus Capital and 2 others',
      gmp: { now: G(60, 'ipomarket', '2026-12-13 11:45', 127, 'IPOMarket GMP table, 13 Dec.', 'One tracker still showed ₹50 dated 12 Dec (older than 24 h, not counted).'), alt: [A(60, 'ipowiz', '2026-12-13 10:00')], hist: [['12 Dec 8:08 AM', 50], ['12 Dec 1:45 PM', 59], ['12 Dec 3:45 PM', 64], ['13 Dec', 60]] },
      sub: { asof: '2026-12-11 17:00', s: 'ipoguru', label: 'Day 1 close (Fri)', st: 'stale', rows: [['QIB', 0.35], ['NII', 1.14], ['Retail', 4.92]], total: 2.0, note: 'Fully subscribed by about 1:20 PM on Day 1 (ET, BSE data: retail 2.51×, NII 1.01×, QIB 0.35×); Kotak Neo had 0.59× at 12:15 PM. IPOGuru shows 2× total (retail 4.92×) as of the weekend; another tracker shows 2.42× (no timestamp). QIB/NII shown are the 1:23 PM figures. Friday closing figure not found. ' + NEEDSUB }
    }),
    base({
      id: 'govindah', name: 'Govindah Nutrition Ltd', short: 'Govindah Nutrition', sector: 'Nutrition products', board: 'SME (BSE SME)', exch: 'BSE SME',
      dates: { open: '2026-12-11', close: '2026-12-15', allot: '2026-12-16', list: '2026-12-18' },
      band: F([169, 178], 'ipp', T, 'verified', { note: X2 }), lot: F(800, 'ipp', T, 'verified', { note: X2 + ' Minimum application is 2 lots (1,600 shares, ₹2,84,800).' }),
      size: F(72.08, 'ipp', T, 'verified', { note: X2 }),
      lead: 'Corpwis Advisors',
      gmp: { now: G(19, 'ipomarket', '2026-12-13 11:45', 178, 'IPOMarket GMP table, 13 Dec 11:45 AM.'), alt: [A(20, 'alphave', '2026-12-13 10:00')], hist: [['12 Dec 2:24 PM', 20], ['13 Dec 11:45 AM', 19]] }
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
  ipos.find(i => i.id === 'sillverton').gmp = { now: STALE(7, 'investorgain', '2026-12-12 14:30', 72, 'No 13 Dec report found.'), alt: [], hist: [] };
  ipos.find(i => i.id === 'svatantra').gmp = { now: STALE(5, 'alphave', '2026-12-12 20:00', 110, 'Single tracker, dated 12 Dec.'), alt: [], hist: [] };
  ipos.find(i => i.id === 'applcont').gmp = { now: STALE(18, 'alphave', '2026-12-12 20:00', 819, 'Single tracker, dated 12 Dec.'), alt: [], hist: [] };
  const an = ipos.find(i => i.id === 'anjali');
  an.dates = { open: '2026-12-18', close: '2026-12-22', allot: null, list: null };
  an.size = F(1225, 'gr', '2026-12-12 09:00', 'verified', { note: 'Goodreturns and Multibagg agree on ₹1,225 Cr (fresh ₹925 Cr + OFS ₹300 Cr per Multibagg). Opening date 18 Dec is from one outlet; several trackers still show dates as not announced.' });

  const changes = [
    ['atomberg', 'sub', 'Day 1 closed about 2× (retail 4.92×), the most subscribed open IPO', 'IPOGuru (no timestamp)', '2026-12-11 17:00'],
    ['lalbaba', 'sub', 'Subscribed 1.53× after Day 2 (retail 1.86×); closes Monday', 'IPOGuru (no timestamp)', '2026-12-11 17:00'],
    ['oyo', 'sub', 'Day 1 closed about 0.40× (retail 0.47×)', 'IPOGuru (no timestamp)', '2026-12-11 17:00'],
    ['atomberg', 'gmp', 'GMP eased to ₹60 (+47.2%) from ₹64; two trackers agree', 'IPOMarket, IPOWiz · unofficial', '2026-12-13 11:45'],
    ['lalbaba', 'gmp', 'GMP ₹82 (+19.4%), one 13 Dec tracker', 'IPOMarket · unofficial', '2026-12-13 11:45'],
    ['govindah', 'gmp', 'GMP ₹19–20 (+10.7%), two trackers', 'IPOMarket, Alphave · unofficial', '2026-12-13 11:45'],
    ['fibe', 'stale', 'No GMP report on 13 Dec; last ₹4.25 (12 Dec) marked stale', 'Search', ASOF],
    ['anjali', 'data', 'Size ₹1,225 Cr confirmed by a second outlet; price band still not announced', 'Goodreturns, Multibagg', ASOF]
  ];

  const connectors = window.SAMPLE.connectors.map(c => c.id === 'ipp' ? { ...c, last: T, access: c.access + ' Today\'s values entered from the public open-IPO table with a citation.' } : c);
  const failures = [
    { id: 'l1', job: 'nse.subscription.poll', ipo: 'oyo', at: ASOF, err: 'No permitted live feed: subscription shows only Day 1 media figures', tries: 0, next: 'Needs licensed exchange or vendor feed' },
    { id: 'l2', job: 'fetch.chittorgarh', ipo: 'atomberg', at: ASOF, err: 'Not fetched: robots.txt disallows AI agents; IPO Premium not fetched: bot check', tries: 0, next: 'Figures used only as quoted by other outlets' },
    { id: 'l4', job: 'gmp.crosscheck', ipo: 'fibe', at: ASOF, err: 'Weekend: fewer GMP updates. Only 1–2 trackers per IPO on 13 Dec (target 3); Fibe, Sillverton, Svatantra and Appl have no 13 Dec report', tries: 1, next: 'Retry at 8:00 AM Monday' },
    { id: 'l5', job: 'subscription.eod', ipo: 'oyo', at: ASOF, err: 'Friday closing subscription only from one tracker without timestamp (IPOGuru); none found for Fibe or Govindah', tries: 3, next: 'Monday figures will supersede' },
    { id: 'l3', job: 'rhp.parse', ipo: 'atomberg', at: ASOF, err: 'RHP financials not parsed yet for any live IPO', tries: 0, next: 'Pilot phase' }
  ];

  return { ASOF, F, sources, ipos, track: window.SAMPLE.track, changes, connectors, failures, deliveries: window.SAMPLE.deliveries, live: true };
})();
