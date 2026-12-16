'use strict';
/* ===== CONFIG ===== */
const WA = '919270213733', PHONE = '9270213733', FREE_ABOVE = 5000, FLAT_DELIVERY = 99;
const IC = {'phone': 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z', 'home': 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', 'grid': 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', 'heart': 'M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z', 'bag': 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2', 'search': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5', 'swap': 'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7', 'menu': 'M4 6h16M4 12h16M4 18h16', 'shield': 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', 'tag': 'M3 12V3h9l9 9-9 9zM7.5 7.5h.01', 'truck': 'M2 6h11v10H2zM13 9h5l3 3v4h-8zM6 19a2 2 0 1 0 .01 0M17 19a2 2 0 1 0 .01 0', 'user': 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6', 'chat': 'M4 5h16v11H9l-5 4z', 'check': 'M5 12l5 5 9-10', 'star': 'M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.2L12 17.2l-5.6 3 1.2-6.2L3 9.6l6.3-.8z', 'box': 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10'};
const I = (n, s = 22) => `<svg class="i" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('lc_' + k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('lc_' + k, JSON.stringify(v)); } catch {} }
};

/* ===== PRODUCT DATABASE (demo data) ===== */
const CATS = [
  ['Smartphones', '📱', 'MOB', 'Flagship & value phones', ['6.7" AMOLED 120Hz display', '5000 mAh battery', '128 GB storage']],
  ['Laptops', '💻', 'LAP', 'Work, study & creation', ['15.6" FHD display', '16 GB RAM / 512 GB SSD', '8-hour battery']],
  ['Tablets', '📲', 'TAB', 'Slim screens for everything', ['11" 2K display', '8 GB RAM / 128 GB', 'Quad speakers']],
  ['Smart TVs', '📺', 'TV', 'Big-screen entertainment', ['4K UHD panel', 'Dolby Audio', 'Built-in streaming apps']],
  ['Headphones & Earbuds', '🎧', 'AUD', 'Immersive personal audio', ['Active noise cancellation', '30-hour battery case', 'Bluetooth 5.3']],
  ['Smartwatches', '⌚', 'WAT', 'Fitness & notifications', ['1.4" AMOLED display', 'Heart-rate & SpO2', '7-day battery']],
  ['Speakers', '🔊', 'SPK', 'Room-filling sound', ['20W stereo output', 'IPX6 water resistance', '12-hour playtime']],
  ['Cameras', '📷', 'CAM', 'Capture every moment', ['24 MP sensor', '4K video', 'Wi-Fi sharing']],
  ['Gaming Accessories', '🎮', 'GAM', 'Level up your setup', ['Low-latency wireless', 'RGB lighting', 'Ergonomic design']],
  ['Computer Accessories', '⌨️', 'ACC', 'Keyboards, mice & more', ['Wireless 2.4GHz + BT', 'Rechargeable battery', 'Compact build']],
  ['Home Appliances', '🏠', 'HOM', 'Smart home essentials', ['Energy-efficient motor', 'App control', 'Quiet operation']],
  ['Power Banks & Chargers', '🔋', 'PWR', 'Stay powered anywhere', ['Fast-charge support', 'USB-C PD', 'Multi-device charging']]
];
const HUES = [['#f6e3c0', '#e2b66f'], ['#e9dcc3', '#b99467'], ['#f3e3d3', '#d9a98a'], ['#e5e0cf', '#a9a07a'], ['#f4dfcf', '#d3956c'], ['#efe2c4', '#c9a45a'], ['#ead9c2', '#b48a5a'], ['#f2e4cc', '#cfa66b'], ['#e8dac7', '#a88660'], ['#f0e6d0', '#c2a878'], ['#f5e6c9', '#d8b36e'], ['#efdcc0', '#c58f55']];
// cat | name | brand | price | original | rating | reviews | flags (N new, B best, F featured)
const RAW = `0|Nova X Pro 5G 128GB|Nova|27999|32999|4.5|1280|BF
0|Nova Lite 5G 64GB|Nova|13999|15999|4.2|860|B
1|Aeris Slim 15 Laptop|Aeris|52990|62990|4.4|540|BF
1|Zenith Book Air 14|Zenith|44990|44990|4.3|310|N
2|Orbit Pad 11 Wi-Fi|Orbit|19999|24999|4.3|420|B
2|Zenith Tab Pro 12|Zenith|34999|39999|4.6|260|NF
3|Lumen 43" 4K Smart TV|Lumen|27990|36990|4.4|970|B
3|Lumen 55" QLED Smart TV|Lumen|49990|64990|4.6|450|NF
4|Pulse ANC Wireless Headphones|Pulse|5999|9999|4.5|2100|BF
4|Pulse Buds Mini TWS|Pulse|1999|3499|4.1|3400|B
5|Kyra Fit Watch S2|Kyra|3499|5999|4.2|1900|B
5|Kyra Pro AMOLED Smartwatch|Kyra|7999|9999|4.5|640|N
6|Vertex Boom 20W Speaker|Vertex|2499|3999|4.3|1500|B
6|Vertex Soundbar 2.1|Vertex|8999|12999|4.4|380|N
7|Aeris Click 24MP Mirrorless|Aeris|46990|52990|4.6|190|F
7|Orbit Action Cam 4K|Orbit|8999|11999|4.2|520|N
8|Pulse Pro Gaming Controller|Pulse|2999|3999|4.4|740|B
8|Vertex RGB Gaming Mouse|Vertex|1499|2499|4.3|1100|
9|Zenith Mechanical Keyboard|Zenith|3999|5499|4.5|830|BN
9|Orbit Wireless Mouse|Orbit|899|1299|4.1|2600|
10|Kyra Robot Vacuum Lite|Kyra|14999|21999|4.2|330|N
10|Lumen Air Purifier 360|Lumen|9999|13999|4.4|610|F
11|Nova 20000mAh Power Bank|Nova|1799|2799|4.4|2900|B
11|Nova 65W GaN Charger|Nova|2199|2999|4.5|1200|N`;

/* ===== STUDIO ILLUSTRATIONS (fallback when real photo is missing) ===== */
const CC = ['#ffd9c2', '#d6e7ff', '#e5dcff', '#cfeedd', '#ffe4a6', '#ffd0dc', '#cdeef0', '#eadfc6', '#dcebb5', '#ffd2a8', '#cfe3f6', '#f3d3e8'];
const KEYS = (() => { let k = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 13; c++) k += `<rect x="${64 + c * 21}" y="${158 + r * 24}" width="17" height="18" rx="4" fill="#3d2f22"/>`; return k; })();
const DEV = [
  '<rect x="145" y="52" width="110" height="256" rx="24" fill="#2b2118"/><rect x="152" y="60" width="96" height="240" rx="18" fill="url(#s)"/><rect x="186" y="68" width="28" height="7" rx="3.5" fill="#2b2118"/>',
  '<rect x="92" y="104" width="216" height="146" rx="10" fill="#2b2118"/><rect x="100" y="112" width="200" height="130" rx="5" fill="url(#s)"/><path d="M56 250h288l-14 22q-6 8-18 8H88q-12 0-18-8z" fill="#5a4634"/><rect x="170" y="252" width="60" height="6" rx="3" fill="#3a2d22"/>',
  '<rect x="78" y="98" width="244" height="188" rx="20" fill="#2b2118"/><rect x="88" y="108" width="224" height="168" rx="11" fill="url(#s)"/>',
  '<rect x="58" y="98" width="284" height="172" rx="8" fill="#2b2118"/><rect x="65" y="105" width="270" height="158" rx="4" fill="url(#s)"/><rect x="188" y="270" width="24" height="28" fill="#4a3a2a"/><rect x="140" y="296" width="120" height="8" rx="4" fill="#4a3a2a"/>',
  '<path d="M112 232v-44a88 88 0 0 1 176 0v44" fill="none" stroke="#2b2118" stroke-width="16" stroke-linecap="round"/><rect x="92" y="212" width="46" height="86" rx="20" fill="#2b2118"/><rect x="262" y="212" width="46" height="86" rx="20" fill="#2b2118"/><rect x="126" y="226" width="12" height="58" rx="6" fill="url(#s)"/><rect x="262" y="226" width="12" height="58" rx="6" fill="url(#s)"/>',
  '<rect x="166" y="36" width="68" height="330" rx="22" fill="#5a4634"/><rect x="132" y="120" width="136" height="160" rx="38" fill="#2b2118"/><rect x="141" y="129" width="118" height="142" rx="30" fill="url(#s)"/><rect x="268" y="184" width="9" height="30" rx="4" fill="#4a3a2a"/>',
  '<rect x="112" y="96" width="176" height="208" rx="44" fill="#2b2118"/><circle cx="200" cy="182" r="52" fill="#3d2f22" stroke="url(#s)" stroke-width="5"/><circle cx="200" cy="182" r="20" fill="#1d1510"/><circle cx="200" cy="262" r="16" fill="#3d2f22" stroke="url(#s)" stroke-width="4"/>',
  '<rect x="70" y="146" width="260" height="150" rx="22" fill="#2b2118"/><path d="M150 146l12-30h76l12 30z" fill="#3d2f22"/><circle cx="200" cy="220" r="64" fill="#1d1510" stroke="#6b5440" stroke-width="6"/><circle cx="200" cy="220" r="42" fill="url(#s)" opacity=".85"/><circle cx="200" cy="220" r="16" fill="#1d1510"/><circle cx="302" cy="172" r="7" fill="#d9a95b"/>',
  '<path d="M108 148q92-30 184 0 42 24 36 112-8 44-40 24l-26-34H138l-26 34q-32 20-40-24-6-88 36-112z" fill="#2b2118"/><circle cx="262" cy="190" r="10" fill="#d9a95b"/><circle cx="286" cy="214" r="10" fill="#b8733a"/><circle cx="238" cy="214" r="10" fill="#8a4f22"/><circle cx="262" cy="238" r="10" fill="#f0d9a8"/><rect x="118" y="196" width="46" height="14" rx="5" fill="#5a4634"/><rect x="134" y="180" width="14" height="46" rx="5" fill="#5a4634"/>',
  '<rect x="48" y="140" width="304" height="132" rx="16" fill="#2b2118"/>' + KEYS + '<rect x="130" y="236" width="140" height="18" rx="5" fill="#3d2f22"/>',
  '<rect x="128" y="68" width="144" height="250" rx="34" fill="#2b2118"/><circle cx="200" cy="128" r="30" fill="none" stroke="url(#s)" stroke-width="6"/><path d="M156 190h88M156 212h88M156 234h88M156 256h88M156 278h88" stroke="#4a3a2a" stroke-width="6" stroke-linecap="round"/>',
  '<rect x="128" y="86" width="144" height="228" rx="30" fill="#2b2118"/><rect x="146" y="110" width="108" height="64" rx="14" fill="url(#s)"/><circle cx="166" cy="212" r="5" fill="#d9a95b"/><circle cx="184" cy="212" r="5" fill="#d9a95b"/><circle cx="202" cy="212" r="5" fill="#4a3a2a"/><circle cx="220" cy="212" r="5" fill="#4a3a2a"/><rect x="172" y="276" width="56" height="12" rx="6" fill="#4a3a2a"/>'
];
const art = (ci, k = 0, t = 0) => {
  const bg = [CC[ci], CC[ci]];
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8c294"/><stop offset="1" stop-color="#8b6a45"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs>${t ? '' : '<rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="200" r="' + (150 + k * 14) + '" fill="#fff" opacity=".38"/><ellipse cx="200" cy="330" rx="120" ry="12" fill="#6b4a25" opacity=".18"/>'}<g transform="${k == 1 ? 'rotate(-6 200 200)' : k == 2 ? 'translate(200 200) scale(1.18) translate(-200 -200)' : ''}">${DEV[ci]}</g></svg>`);
};
const SPEC = [
  ['Display|6.7" FHD+ AMOLED, 120 Hz|6.6" FHD+ LCD, 90 Hz', 'Processor|Octa-core 5G chipset, up to 3.0 GHz|Octa-core 5G chipset, up to 2.4 GHz', 'RAM|8 GB|6 GB', 'Storage|128 GB UFS 3.1|64 GB UFS 2.2', 'Rear camera|50 MP + 8 MP + 2 MP|50 MP + 2 MP', 'Front camera|32 MP|16 MP', 'Battery|5000 mAh, 67 W fast charging|5000 mAh, 33 W fast charging', 'Operating system|Android 15|Android 14', 'Network|5G, Dual SIM, Wi-Fi 6, NFC|5G, Dual SIM, Wi-Fi 5', 'Weight|189 g|198 g'],
  ['Display|15.6" FHD IPS, 300 nits|14" WUXGA IPS, 300 nits', 'Processor|8-core, up to 4.7 GHz|6-core, up to 4.4 GHz', 'RAM|16 GB DDR5|8 GB DDR4', 'Storage|512 GB NVMe SSD|512 GB NVMe SSD', 'Graphics|Integrated|Integrated', 'Battery|56 Wh, up to 8 hrs|45 Wh, up to 10 hrs', 'Ports|2× USB-C, 2× USB-A, HDMI, 3.5 mm|2× USB-C, 1× USB-A, HDMI', 'Wireless|Wi-Fi 6, Bluetooth 5.2|Wi-Fi 6, Bluetooth 5.2', 'Operating system|Windows 11 Home|Windows 11 Home', 'Weight|1.7 kg|1.35 kg'],
  ['Display|11" 2K LCD, 90 Hz|12" 2.8K OLED, 120 Hz', 'Processor|Octa-core|Octa-core flagship-class', 'RAM|6 GB|8 GB', 'Storage|128 GB|256 GB', 'Rear camera|13 MP|13 MP + 8 MP', 'Battery|7040 mAh|10090 mAh', 'Audio|Quad speakers|Quad speakers, Dolby Atmos', 'Connectivity|Wi-Fi 6, Bluetooth 5.3|Wi-Fi 6E, Bluetooth 5.3', 'Operating system|Android 14|Android 15', 'Weight|480 g|590 g'],
  ['Screen size|43 inch (108 cm)|55 inch (139 cm)', 'Resolution|4K Ultra HD, 3840×2160|4K Ultra HD, 3840×2160', 'Panel|LED, 60 Hz|QLED, 120 Hz', 'HDR|HDR10, HLG|HDR10+, Dolby Vision', 'Sound|24 W, Dolby Audio|40 W, Dolby Atmos', 'Smart platform|Smart TV with major streaming apps|Smart TV with major streaming apps', 'Ports|3× HDMI, 2× USB|4× HDMI (1 eARC), 2× USB', 'Connectivity|Wi-Fi, Bluetooth 5.0|Wi-Fi 6, Bluetooth 5.2', 'VESA mount|200×200 mm|300×300 mm'],
  ['Type|Over-ear, wireless|True wireless earbuds', 'Driver|40 mm|10 mm', 'Noise control|Hybrid ANC|Passive isolation', 'Battery life|Up to 40 hrs|Up to 28 hrs with case', 'Charging|USB-C, 10 min = 5 hrs|USB-C, 10 min = 2 hrs', 'Bluetooth|5.3, multipoint|5.3', 'Microphones|Dual with ENC|Dual with ENC', 'Water resistance|Not rated|IPX4', 'Weight|255 g|4.2 g per bud'],
  ['Display|1.43" AMOLED|1.85" AMOLED, always-on', 'Health sensors|Heart rate, SpO2|Heart rate, SpO2, skin temperature', 'Sports modes|100+|120+', 'Battery life|Up to 7 days|Up to 10 days', 'Water resistance|5 ATM|5 ATM', 'Connectivity|Bluetooth 5.3 calling|Bluetooth 5.3 calling, GPS', 'Compatibility|Android 8+, iOS 13+|Android 8+, iOS 13+', 'Strap|Silicone, 22 mm|Silicone, 22 mm', 'Weight|38 g|42 g'],
  ['Output|20 W RMS|100 W RMS', 'Channels|Stereo|2.1 with wireless subwoofer', 'Playtime|Up to 12 hrs|Mains powered', 'Connectivity|Bluetooth 5.3, AUX|HDMI ARC, Optical, Bluetooth 5.3', 'Water resistance|IPX6|Not rated', 'Charging|USB-C|AC power', 'Dimensions|190×75×75 mm|900×85×65 mm (soundbar)', 'Weight|650 g|3.2 kg (set)'],
  ['Sensor|24.2 MP APS-C CMOS|1/2.3" CMOS', 'Video|4K 30 fps|4K 60 fps', 'Lens|Interchangeable mount|Fixed wide-angle', 'Display|3" tilting touchscreen|2" rear + 1.4" front', 'Stabilisation|5-axis in-body|Electronic (EIS)', 'Connectivity|Wi-Fi, Bluetooth, USB-C|Wi-Fi, Bluetooth, USB-C', 'Battery|1080 mAh, ~380 shots|1350 mAh, ~100 min video', 'Storage|SD UHS-I|microSD up to 256 GB', 'Weight|480 g (body)|125 g'],
  ['Type|Wireless gamepad|Wired gaming mouse', 'Connectivity|2.4 GHz + Bluetooth|USB-A, 1.8 m braided cable', 'Compatibility|PC, Android|PC, Mac', 'Battery|Up to 20 hrs|Not applicable', 'Sensor|Hall-effect triggers|Optical, up to 12,000 DPI', 'Buttons|Dual vibration motors|6 programmable buttons', 'Lighting|Not applicable|RGB, 16.8M colours', 'Polling rate|1000 Hz|1000 Hz', 'Weight|250 g|85 g'],
  ['Type|Mechanical keyboard, 75%|Wireless mouse', 'Connectivity|2.4 GHz, Bluetooth, USB-C|2.4 GHz + Bluetooth 5.0', 'Switches / sensor|Hot-swappable tactile switches|Optical sensor, 1600 DPI', 'Battery|4000 mAh, up to 200 hrs|1× AA, up to 12 months', 'Layout|82 keys, ANSI|3 buttons + scroll wheel', 'Backlight|White LED|Not applicable', 'Compatibility|Windows, macOS, Android|Windows, macOS, Linux', 'Weight|780 g|78 g'],
  ['Type|Robot vacuum with mop|HEPA air purifier', 'Performance|3000 Pa suction|CADR 360 m³/h', 'Coverage|Up to 150 m²|Up to 400 sq ft', 'Power|5200 mAh, ~150 min runtime|45 W, 220–240 V', 'Filtration|Washable dust bin|True HEPA H13 + carbon', 'Noise level|≤ 65 dB|≤ 52 dB', 'Control|App + voice assistants|Touch panel + app', 'Dimensions|Ø 330×92 mm|Ø 260×500 mm', 'Weight|3.3 kg|5.2 kg'],
  ['Capacity|20,000 mAh (74 Wh)|65 W GaN wall charger', 'Output|22.5 W USB-C PD, 18 W USB-A|65 W USB-C PD 3.0 (max)', 'Ports|1× USB-C, 2× USB-A|2× USB-C, 1× USB-A', 'Input|18 W USB-C|100–240 V AC', 'Protection|Over-charge, short-circuit|Over-voltage, over-temperature', 'Dimensions|152×70×27 mm|60×60×30 mm', 'Weight|420 g|150 g', 'In the box|USB-C cable|Charger only']
];
const specsFor = (c, i) => SPEC[c].map(r => { const a = r.split('|'); return [a[0], a[1 + i] || a[1]]; });
const D0 = new Date('2026-12-01').getTime();
const imgFor = (p, k = 0) => art(p.ci, k);
const cnt = {};
const PRODUCTS = RAW.split('\n').map((l, i) => {
  const [ci, name, brand, price, orig, rating, rev, fl] = l.split('|'); const c = +ci; cnt[c] = (cnt[c] || 0) + 1;
  const id = `LOT-${CATS[c][2]}-${String(cnt[c]).padStart(3, '0')}`, pr = +price, og = +orig;
  return {
    id, name, brand, ci: c, category: CATS[c][0], subcategory: CATS[c][0], price: pr, originalPrice: og,
    discountPercentage: og > pr ? Math.round((og - pr) / og * 100) : 0, rating: +rating, reviewCount: +rev,
    availability: 'In Stock (demo)', stockStatus: 'in-stock', isNew: fl.includes('N'), isBestSeller: fl.includes('B'), isFeatured: fl.includes('F'),
    isDeal: og > pr * 1.15, dateAdded: D0 - i * 864e5 * 2, warranty: '1 Year Brand Warranty (demo info)',
    shortDescription: CATS[c][3], description: `${name} by ${brand} — a sample ${CATS[c][0].toLowerCase()} listing. ${CATS[c][3]}. This is demo content; final specifications, price and availability are confirmed by the store owner.`,
    specifications: specsFor(c, cnt[c] - 1), features: CATS[c][4], variants: ['Midnight Black', 'Cream White', 'Sky Blue'], tags: [brand, CATS[c][0], ...name.split(' ')].map(s => s.toLowerCase()),
    image: `imgs/${id}.jpg`
  };
});
/* data validation (logs issues in console) */
(function validate() {
  const seen = new Set();
  PRODUCTS.forEach(p => {
    if (seen.has(p.id)) console.error('Duplicate ID', p.id); seen.add(p.id);
    if (!(p.price > 0) || p.originalPrice < p.price) console.error('Bad price', p.id);
    if (!CATS[p.ci]) console.error('Bad category', p.id);
  });
})();
const byId = id => PRODUCTS.find(p => p.id === id);
const BRANDS = [...new Set(PRODUCTS.map(p => p.brand))].sort();

/* ===== STATE ===== */
let cart = store.get('cart', []), wish = store.get('wish', []), cmp = store.get('cmp', []), recent = store.get('recent', []), recentQ = store.get('rq', []);
let cartWarn = '';
(function sanitizeCart() {
  const n = cart.length;
  cart = (Array.isArray(cart) ? cart : []).filter(i => i && byId(i.id) && Number.isInteger(i.q) && i.q > 0).map(i => ({ id: i.id, v: i.v || 'Midnight Black', q: Math.min(i.q, 10) }));
  if (n !== cart.length) cartWarn = 'Some saved cart items were unavailable or invalid and have been removed.';
  save();
})();
function save() { store.set('cart', cart); store.set('wish', wish); store.set('cmp', cmp); store.set('recent', recent); badges(); }
function badges() {
  [['cWish', wish.length], ['cCmp', cmp.length], ['cCart', cart.reduce((a, i) => a + i.q, 0)]].forEach(([id, n]) => { const e = $('#' + id); e.textContent = n; e.classList.toggle('on', n > 0); });
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); }

/* ===== COMPONENTS ===== */
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IMG = (p, k = 0) => `<img src="${k ? 'imgs/' + p.id + '-' + (k + 1) + '.jpg' : p.image}" alt="${esc(p.name)} — ${esc(p.category)}${k ? ' (view ' + (k + 1) + ')' : ''}" width="400" height="400" loading="lazy" onerror="this.onerror=null;this.classList.add('ph');this.src=imgFor(byId('${p.id}'),${k})">`;
const priceHTML = p => `<div class="price"><b>${inr(p.price)}</b>${p.discountPercentage ? `<s>${inr(p.originalPrice)}</s><i>${p.discountPercentage}% off</i>` : ''}</div>`;
function card(p) {
  return `<article class="card rv"><a class="im" href="#p-${p.id}" data-act="pd" data-id="${p.id}">${IMG(p)}${p.discountPercentage ? `<span class="badge">${p.isDeal ? 'Demo Deal ' : ''}-${p.discountPercentage}%</span>` : p.isNew ? '<span class="badge n">New</span>' : ''}</a>
  <div class="tools"><button class="${wish.includes(p.id) ? 'on' : ''}" data-act="wish" data-id="${p.id}" aria-label="Toggle wishlist">${I('heart', 18)}</button><button class="${cmp.includes(p.id) ? 'on' : ''}" data-act="cmp" data-id="${p.id}" aria-label="Toggle compare">${I('swap', 18)}</button></div>
  <div class="cb"><div class="meta"><span>${p.brand}</span><span>${p.category}</span></div><h3><a href="#p-${p.id}" data-act="pd" data-id="${p.id}">${esc(p.name)}</a></h3>
  <div class="meta"><span>${p.id}</span><span class="avail">${p.availability}</span></div><ul class="hlc">${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
  <div class="rtrow"><span class="rt">${p.rating} ★</span><small>(${p.reviewCount.toLocaleString('en-IN')})</small></div>${priceHTML(p)}<div class="dl">${p.price >= FREE_ABOVE ? 'Free demo delivery' : 'Delivery ' + inr(FLAT_DELIVERY) + ' (demo)'}</div>
  <div class="cbtn"><button class="btn soft sm" data-act="add" data-id="${p.id}">Add to Cart</button><button class="btn pri sm" data-act="buy" data-id="${p.id}">Buy Now</button><a class="full" href="#p-${p.id}" data-act="pd" data-id="${p.id}">View Details →</a></div></div></article>`;
}
const grid = list => list.length ? `<div class="grid">${list.map(card).join('')}</div>` : empty('🔎', 'No products found', 'Try different keywords or clear your filters.', '<button class="btn pri" data-act="fclear">Clear filters</button>');
const empty = (e, t, d, a = '') => `<div class="empty rv"><div class="e">${I('box', 56)}</div><h3>${t}</h3><p class="note" style="margin:8px 0 16px">${d}</p>${a}</div>`;
const crumbs = (...p) => `<nav class="crumbs"><a href="#/">Home</a>${p.map(x => ' / ' + (x[1] ? `<a href="${x[1]}">${x[0]}</a>` : x[0])).join('')}</nav>`;
const page = (title, body, ...c) => `<div class="wrap view">${crumbs(...c)}<h1 class="ptitle">${title}</h1>${body}</div>`;
const secHead = (t, l) => `<div class="sh2 rv"><h2>${t}</h2>${l ? `<a href="${l}">View all →</a>` : ''}</div>`;

/* ===== CART MATH ===== */
function totals(items = cart) {
  let sub = 0, disc = 0;
  items.forEach(i => { const p = byId(i.id); sub += p.originalPrice * i.q; disc += (p.originalPrice - p.price) * i.q; });
  const net = sub - disc, del = net === 0 ? 0 : net >= FREE_ABOVE ? 0 : FLAT_DELIVERY;
  return { sub, disc, del, total: net + del };
}
function addCart(id, q = 1, v = 'Midnight Black') {
  const ex = cart.find(i => i.id === id && i.v === v);
  if (ex) ex.q = Math.min(10, ex.q + q); else cart.push({ id, v, q });
  save();
}

/* ===== SINGLE-PAGE SECTIONS ===== */
let F = { ci: '', brand: '', min: '', max: '', rating: 0, sort: 'rec', disc: 0, flag: '', q: '' };
const FRESET = () => ({ ci: '', brand: '', min: '', max: '', rating: 0, sort: F.sort, disc: 0, flag: '', q: '' });
let pv = { v: '', q: 1 }, curP = '', buyItems = [], lastFocus = null;
const catCards = () => CATS.map((c, i) => `<a class="cat rv" style="--c:${CC[i]}" href="#shop" data-act="cat" data-i="${i}"><div class="cimg"><img src="${art(i, 0)}" alt="" loading="lazy"></div><h3>${c[0]}</h3><p>${c[3]}</p><small>${PRODUCTS.filter(p => p.ci === i).length} products</small></a>`).join('');
const row = l => `<div class="hscroll">${l.map(card).join('')}</div>`;
const head = (eb, t, link = '') => `<div class="sh2 rv"><div><span class="eyebrow">${eb}</span><h2>${t}</h2></div>${link}</div>`;
const sec = (id, eb, t, body, link = '', cls = '') => `<section class="psec ${cls}" id="${id}"><div class="wrap">${head(eb, t, link)}${body}</div></section>`;
const vall = (k, l = 'View all →') => `<a href="#shop" data-act="vall" data-k="${k}">${l}</a>`;

/* legal + info content */
const LEGAL = {
  privacy: ['Privacy Policy', 'Legal', [
    ['Overview', `<p>Demo by Lotuscraftt is a frontend-only demo store operated by Akshaet Shukla. It has no server or database of its own. Anything you type here stays in your browser unless you choose to send it through WhatsApp.</p>`],
    ['What is saved on your device', `<p>To make shopping convenient, this site saves the following in your browser’s local storage:</p><ul><li>Cart, wishlist and compare list</li><li>Recently viewed products and recent searches</li><li>Checkout details you type (name, phone, address and so on) so you do not have to retype them</li></ul><p>This data is never uploaded by the site.</p>`],
    ['What we do not collect', `<p>There are no customer accounts or passwords. We do not collect card, UPI or bank details, and we do not use advertising cookies or analytics trackers.</p>`],
    ['Third parties', `<ul><li><b>WhatsApp:</b> when you tap a WhatsApp button, your message opens in WhatsApp and you can review it before sending. After that, WhatsApp’s own terms and privacy policy apply.</li><li><b>Google Fonts:</b> page fonts are loaded from Google’s servers, so your IP address is visible to Google when the page loads.</li><li><b>Hosting provider:</b> the host of this website may keep standard server logs (for example IP address and browser type).</li></ul>`],
    ['Your choices', `<p>You can erase everything this site has saved on this device:</p><p><button class="btn out sm" data-act="wipe">Clear my saved data</button></p><p>You can also clear site data from your browser settings.</p>`],
    ['Contact', `<p>Questions about privacy? Call or WhatsApp the owner on ${PHONE}.</p>`]
  ]],
  terms: ['Terms & Conditions', 'Legal', [
    ['About this site', `<p>This is a demonstration store. It is not a real, working shop, and everything shown is for display only. By using it you agree to these terms. If you do not agree, please do not use the site.</p>`],
    ['Listings, prices and availability', `<p>Products, prices, discounts, specifications and availability shown here are sample data. They are not an offer for sale. The store owner confirms the real price and availability for every enquiry and may correct errors at any time.</p>`],
    ['Enquiries and purchases', `<p>Checkout creates a WhatsApp enquiry; it does not place a paid order. No order is confirmed until the owner says yes — on a phone call, or through a confirmation message sent by the owner on WhatsApp — and confirms price, availability, delivery and payment method with you. This site never takes payments. Before paying anyone, confirm their details directly with the owner on ${PHONE}.</p>`],
    ['Product information, images and reviews', `<p>Specifications are illustrative. Placeholder illustrations may differ from the real product. Brand names shown are fictional demo names. Ratings and reviews are sample content and are not genuine customer testimonials.</p>`],
    ['Intellectual property', `<p>The design, logo and text of this site belong to Demo by Lotuscraftt. Please do not copy them without permission.</p>`],
    ['Acceptable use', `<p>Do not misuse the site, attempt to disrupt it, or use it to send abusive or unlawful messages.</p>`],
    ['Limitation of liability', `<p>The site is provided “as is” for demonstration. To the extent permitted by law, we are not liable for loss arising from reliance on demo information.</p>`],
    ['Changes', `<p>These terms may be updated from time to time. Continued use means you accept the updated terms.</p>`]
  ]],
  shipping: ['Shipping & Returns', 'Delivery', [
    ['Delivery charges', `<p>Free demo delivery applies to orders of ${inr(FREE_ABOVE)} or more (after product discounts). Below that, a flat ${inr(FLAT_DELIVERY)} delivery estimate is shown. These are estimates; the owner confirms final charges.</p>`],
    ['Delivery time and serviceability', `<p>The pincode checker on each product page shows an illustrative 3–7 working day estimate. It is not a commitment and is not connected to any courier. The owner confirms whether your pincode can be served and the real delivery time.</p>`],
    ['How an order is confirmed', `<ul><li>Add products to the cart and fill in the checkout form.</li><li>Send the enquiry to the owner on WhatsApp.</li><li>The owner replies with availability, final price, delivery details and how to pay.</li><li>Your order is confirmed only when the owner says yes on a phone call, or sends a confirmation message on WhatsApp.</li></ul>`],
    ['Cancellations', `<p>To cancel an enquiry or an order that has not shipped, message the owner on WhatsApp as early as possible.</p>`],
    ['Returns and replacements', `<p>Return and replacement terms are confirmed by the owner in writing when you buy. Products usually need to be unused and returned with their box, accessories and invoice. Ask for the exact conditions before you pay.</p>`],
    ['Warranty', `<p>Warranty information on this site is sample data. The actual warranty depends on the brand and is stated on the product and invoice. Ask the owner how to make a claim.</p>`],
    ['Damaged or wrong item', `<p>Check the parcel when it arrives. If an item is damaged or incorrect, take photos and contact the owner immediately on ${PHONE}.</p>`]
  ]]
};
const legalSec = (id, cls) => { const L = LEGAL[id]; return sec(id, L[1], L[0], `<div class="acc legal rv">${L[2].map((x, i) => `<details ${i ? '' : 'open'}><summary>${x[0]}</summary><div class="lp">${x[1]}</div></details>`).join('')}</div>`, '', cls); };
const FAQ = [['Is this a real store?', 'No. This is a demo website. All products, prices and details are for display only; please do not treat them as real.'], ['When is my order confirmed?', 'Only when the shop owner confirms it: when the owner says yes on a phone call, or sends a confirmation message on WhatsApp. Adding to the cart or sending an enquiry does not confirm an order.'], ['How can I purchase a product?', 'Add items to your cart, open checkout, fill in your details and send the enquiry to the store owner on WhatsApp. The owner confirms availability and the purchase process.'], ['Is online payment available?', 'No. This is a frontend demo with no payment gateway. Payment is agreed directly with the owner.'], ['How do I contact the store owner?', `WhatsApp or call ${PHONE}. Both are in the Contact section.`], ['Are product prices final?', 'No. Prices are demo prices; the owner confirms final pricing.'], ['How can I check product availability?', 'Availability shown is sample data. Confirm it with the owner on WhatsApp.'], ['Can I cancel an enquiry?', 'An enquiry is only a message. Tell the owner on WhatsApp if you want to cancel.'], ['Is delivery available everywhere?', 'Not guaranteed. The pincode checker is illustrative only; the owner confirms serviceability.'], ['Are the products demo listings?', 'Yes. All products, prices, specifications and reviews are demo content.'], ['How can I get warranty information?', 'Warranty shown is sample information. Ask the owner for the actual warranty of the product you want.'], ['How do I compare products?', 'Tap the ⇄ icon on up to four products, then open Compare from the top bar.'], ['Where is my wishlist and cart saved?', 'In your own browser only. Nothing is sent to a server, and you can erase it from the Privacy Policy section.'], ['Where can I read the policies?', 'Privacy Policy, Terms & Conditions and Shipping & Returns are further down this page and linked in the footer.']];

/* shop (all products) */
const words = q => q.toLowerCase().trim().split(/\s+/).filter(Boolean);
const hay = p => [p.name, p.brand, p.id, p.category, p.subcategory, p.description, ...p.tags].join(' ').toLowerCase();
function applyF(list) {
  const w = words(F.q);
  const r = list.filter(p => (F.ci === '' || p.ci === +F.ci) && (!F.brand || p.brand === F.brand) && (F.min === '' || p.price >= +F.min) && (F.max === '' || p.price <= +F.max) && p.rating >= F.rating && p.discountPercentage >= F.disc && (!F.flag || (F.flag === 'new' ? p.isNew : F.flag === 'best' ? p.isBestSeller : p.discountPercentage > 0)) && w.every(x => hay(p).includes(x)));
  const s = { price: (a, b) => a.price - b.price, priceD: (a, b) => b.price - a.price, new: (a, b) => b.dateAdded - a.dateAdded, rated: (a, b) => b.rating - a.rating, disc: (a, b) => b.discountPercentage - a.discountPercentage, pop: (a, b) => b.reviewCount - a.reviewCount }[F.sort];
  return s ? r.sort(s) : r;
}
function shopBody() {
  const r = applyF(PRODUCTS), FL = { new: 'New arrivals', best: 'Best sellers', deals: 'Deals' };
  const chips = [F.q && ['q', '“' + F.q + '”'], F.flag && ['flag', FL[F.flag]], F.ci !== '' && ['ci', CATS[F.ci][0]], F.brand && ['brand', F.brand], F.min !== '' && ['min', 'Min ' + inr(F.min)], F.max !== '' && ['max', 'Max ' + inr(F.max)], F.rating && ['rating', F.rating + '★ & up'], F.disc && ['disc', F.disc + '%+ off']].filter(Boolean);
  const sel = (k, opts) => `<select data-f="${k}" aria-label="${k}">${opts.map(o => `<option value="${o[0]}" ${String(F[k]) === String(o[0]) ? 'selected' : ''}>${o[1]}</option>`).join('')}</select>`;
  return `<div class="shop"><aside class="filters" id="filters"><button class="btn soft sm fbtn" data-act="filt" style="margin-bottom:8px">Close ✕</button><b>Filters${chips.length ? ' (' + chips.length + ')' : ''}</b>
  <h4>Category</h4>${sel('ci', [['', 'All categories'], ...CATS.map((c, i) => [i, c[0]])])}<h4>Brand</h4>${sel('brand', [['', 'All brands'], ...BRANDS.map(b => [b, b])])}
  <h4>Price (₹)</h4><div class="prow"><input type="number" min="0" placeholder="Min" data-f="min" value="${F.min}" aria-label="Minimum price"><input type="number" min="0" placeholder="Max" data-f="max" value="${F.max}" aria-label="Maximum price"></div>
  <h4>Rating</h4>${sel('rating', [[0, 'Any'], [4, '4★ & up'], [4.5, '4.5★ & up']])}<h4>Discount</h4>${sel('disc', [[0, 'Any'], [10, '10%+'], [25, '25%+'], [30, '30%+']])}
  <button class="btn out sm" style="margin-top:16px;width:100%" data-act="fclear">Clear all</button><button class="btn pri sm fbtn" style="margin-top:8px;width:100%" data-act="filt">Show ${r.length} products</button></aside>
  <div><div class="bar"><span aria-live="polite"><b>${r.length}</b> product${r.length === 1 ? '' : 's'}</span><div><button class="btn soft sm fbtn" data-act="filt">Filters${chips.length ? ' (' + chips.length + ')' : ''}</button> ${sel('sort', [['rec', 'Recommended'], ['price', 'Price: Low to High'], ['priceD', 'Price: High to Low'], ['new', 'Newest'], ['rated', 'Highest rated'], ['disc', 'Highest discount'], ['pop', 'Most popular']])}</div></div>
  <div class="chips">${chips.map(c => `<span class="chip">${esc(c[1])}<button data-act="fchip" data-k="${c[0]}" aria-label="Remove filter">✕</button></span>`).join('')}</div>${grid(r)}</div></div>`;
}
function renderShop() { const on = $('#filters') && $('#filters').classList.contains('on'); $('#shopMount').innerHTML = shopBody(); if (on) $('#filters').classList.add('on'); $$('#shopMount .rv').forEach(e => e.classList.add('in')); }
function runSearch(v) { F = FRESET(); F.q = v; renderShop(); goto('shop'); }
const recentHTML = () => { const l = recent.map(byId).filter(Boolean); return l.length ? `<div class="row" style="margin-top:0"><button class="btn soft sm" data-act="clrrecent">Clear history</button></div>${row(l)}` : empty('', 'Nothing viewed yet', 'Products you open will appear here. This list is stored only on your device.', ''); };
function refreshRecent() { const m = $('#recentMount'); if (!m) return; m.innerHTML = recentHTML(); $$('.rv', m).forEach(e => e.classList.add('in')); }

const noticeSec = () => `<section class="psec notice" id="notice"><div class="wrap"><div class="nbox rv"><div class="nhead"><span class="nicon">${I('shield', 26)}</span><div><span class="eyebrow">Please read</span><h2>Important Note</h2></div></div>
<div class="ngrid"><div class="nitem"><b>1</b><div><h3>This is a demo, not a real store</h3><p>This website is only for demonstration. It is not an actual working shop. Every product, price, specification, rating and review here is for display only — please do not take any of it as real.</p><p class="hi" lang="hi">यह सिर्फ़ डेमो है, कोई असली वेबसाइट या दुकान नहीं है। यहाँ के सभी प्रोडक्ट और उनकी जानकारी सिर्फ़ दिखाने के लिए हैं, इन्हें असली न समझें।</p></div></div>
<div class="nitem"><b>2</b><div><h3>Confirm every order with the shop owner</h3><p>Prices, variants and availability can change. To know complete details about an order, please speak to the shop owner once. An order is confirmed only when the owner says yes — on a phone call, or through a confirmation message sent by the owner on WhatsApp. Until then, your order is not confirmed.</p><p class="hi" lang="hi">कीमत, वेरिएंट और उपलब्धता बदल सकती है। ऑर्डर की पूरी जानकारी के लिए एक बार दुकान के मालिक से ज़रूर बात करें। ऑर्डर तभी कन्फ़र्म माना जाएगा जब मालिक कॉल पर हाँ बोलें, या WhatsApp पर मालिक की तरफ़ से कन्फ़र्मेशन मैसेज आए। उससे पहले ऑर्डर कन्फ़र्म नहीं है।</p></div></div></div>
<div class="row" style="margin:0"><a class="btn pri" href="tel:${PHONE}">Call the owner · ${PHONE}</a><a class="btn wa" href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp the owner</a></div></div></div></section>`;

/* page */
function buildPage() {
  const nw = PRODUCTS.filter(p => p.isNew).sort((a, b) => b.dateAdded - a.dateAdded), bs = PRODUCTS.filter(p => p.isBestSeller), dl = PRODUCTS.filter(p => p.discountPercentage > 0).sort((a, b) => b.discountPercentage - a.discountPercentage), f = byId('LOT-AUD-001');
  const trust = a => `<div class="trust rv">${a.map(x => `<div><span>${I(x[0])}</span>${x[1]}</div>`).join('')}</div>`;
  const html = `
  <div id="home" class="wrap">${heroHTML()}${marquee()}</div>
  <div class="wrap" style="padding-top:20px">${trust([['shield', 'Quality-focused selection'], ['tag', 'Competitive demo pricing'], ['bag', 'Easy shopping'], ['user', 'Direct owner assistance'], ['chat', 'WhatsApp enquiries']])}</div>
  ${noticeSec()}
  ${sec('categories', 'Browse', 'Shop by Category', `<div class="cats cats-h">${catCards()}</div>`, vall('', 'All products →'))}
  ${sec('new', 'Just added', 'New Arrivals', row(nw), vall('new'), 'alt')}
  ${sec('best', 'Most loved', 'Best Sellers', row(bs), vall('best'))}
  <div class="wrap">${quads()}</div>
  ${sec('deals', 'Offers', 'Deals &amp; Offers', `<div class="demo rv">All offers are demo offers, calculated from each product’s listed original and current price. No countdowns and no scarcity claims.</div>${row(dl)}`, vall('deals'), 'alt')}
  <section class="psec" id="featured"><div class="wrap"><div class="feature rv"><div><span class="eyebrow" style="color:#e5c58a">Featured product</span><h2>${esc(f.name)}</h2><p>${f.description}</p><div class="price"><b style="color:#fff;font-size:1.8rem">${inr(f.price)}</b><s style="color:#cbb893">${inr(f.originalPrice)}</s></div><div class="row"><button class="btn pri" data-act="pd" data-id="${f.id}">View Details</button><button class="btn out" style="color:#f6e9d0;border-color:#f6e9d0" data-act="add" data-id="${f.id}">Add to Cart</button></div></div><div class="big"><img src="${art(4, 0, 1)}" alt=""></div></div></div></section>
  ${sec('shop', 'Catalogue', 'All Products', '<div id="shopMount"></div>', '', 'alt')}
  ${sec('recent', 'Pick up where you left', 'Recently Viewed', '<div id="recentMount"></div>')}
  ${sec('how', 'Simple', 'How It Works', `<div class="steps rv"><div><h3>Explore products</h3><p class="note">Browse, search, filter and compare with full specifications.</p></div><div><h3>Add to your cart</h3><p class="note">Pick a colour and quantity, then review the order summary.</p></div><div><h3>Contact the owner</h3><p class="note">Send the enquiry on WhatsApp. The owner confirms availability and price.</p></div></div>`, '', 'alt')}
  ${sec('brands', 'Our range', 'Featured Brands', `<div class="brands rv">${BRANDS.map(b => `<span>${b.toUpperCase()}</span>`).join('')}</div><p class="note rv" style="text-align:center;margin-top:12px">Brand names are fictional demo names.</p>`)}
  ${sec('about', 'Our story', 'About Us', `<div class="about"><div class="rv"><p>Demo by Lotuscraftt is a premium electronics store concept by <b>Akshaet Shukla</b>, powered by LOTUSCRAFTT. The idea is simple: browse gadgets in a clean, honest storefront, then talk to a real person before you buy.</p><p>Every listing shows full specifications, a transparent price breakdown and the owner’s direct contact, so you always know what you are asking about. There is no checkout trap and no payment is taken on this site.</p><p class="note">All products, prices and reviews here are demo content.</p></div><div class="avals rv">${[['shield', 'Quality-focused', 'Products are picked for dependable everyday use.'], ['tag', 'Transparent pricing', 'MRP, discount and delivery are always itemised.'], ['user', 'Real person', 'Chat directly with the owner on WhatsApp.'], ['check', 'No pressure', 'Compare, save and decide in your own time.']].map(x => `<div>${I(x[0], 26)}<b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div></div>${stats()}`, '', 'alt')}
  ${sec('faq', 'Help', 'Frequently Asked Questions', `<div class="acc rv">${FAQ.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div>`)}
  ${sec('contact', 'Get in touch', 'Contact Us', `<div class="ccards rv"><a class="cc" href="tel:${PHONE}"><span>${I('phone', 24)}</span><b>Call the owner</b><small>${PHONE}</small></a><a class="cc" href="https://wa.me/${WA}" target="_blank" rel="noopener"><span>${I('chat', 24)}</span><b>WhatsApp</b><small>+91 92702 13733</small></a><div class="cc"><span>${I('user', 24)}</span><b>Akshaet Shukla</b><small>Owner, Demo by Lotuscraftt</small></div></div>
    <form class="box form rv" id="cform" novalidate style="margin-top:16px"><div><label for="c_name">Your name *</label><input id="c_name" autocomplete="name"></div><div><label for="c_phone">Phone *</label><input id="c_phone" inputmode="tel" autocomplete="tel"></div><div class="f"><label for="c_msg">Message *</label><textarea id="c_msg" rows="3" placeholder="Which product are you interested in?"></textarea></div><div class="f"><button class="btn wa" style="width:100%">Send on WhatsApp</button><p class="note" style="margin-top:8px">This opens WhatsApp with your message ready to send. Nothing is stored by this site.</p></div></form>`, '', 'alt')}
  ${legalSec('privacy', '')}${legalSec('terms', 'alt')}${legalSec('shipping', '')}
  <section class="psec alt"><div class="wrap"><div class="news rv"><h2>Stay in the loop</h2><p class="note">Newsletter is a demo interaction — no email is stored or sent.</p><form id="nl"><input type="email" placeholder="you@example.com" aria-label="Email" required><button class="btn pri">Subscribe (demo)</button></form></div></div></section>`;
  $('#app').innerHTML = html; reveal(); initSlides();
  $$('.hscroll,.cats-h,.quads').forEach(e => e.insertAdjacentHTML('beforebegin', '<p class="swipe">Swipe for next →</p>'));
  $$('[data-n]').forEach(el => cio.observe(el));
  $$('#home,.psec[id]').forEach(s => spy.observe(s));
  return html;
}

/* ===== OVERLAY CONTENT ===== */
const cartRow = (i, k) => { const p = byId(i.id); return `<div class="ci"><a href="#p-${p.id}" data-act="pd" data-id="${p.id}">${IMG(p)}</a><div><b>${esc(p.name)}</b><div class="note">${p.id} · ${i.v}</div><div>${inr(p.price)} each</div><div class="qty" style="margin-top:6px"><button data-act="cq" data-k="${k}" data-d="-1" aria-label="Decrease quantity">−</button><span>${i.q}</span><button data-act="cq" data-k="${k}" data-d="1" aria-label="Increase quantity">+</button></div></div><div style="text-align:right"><b>${inr(p.price * i.q)}</b><br><button class="note" data-act="crm" data-k="${k}" style="color:var(--bad)">Remove</button></div></div>`; };
const sumHTML = t => `<div class="box sum" style="margin-top:14px"><div><span>Subtotal (MRP)</span><span>${inr(t.sub)}</span></div><div><span>Product discounts</span><span style="color:var(--ok)">−${inr(t.disc)}</span></div><div><span>Delivery estimate</span><span>${t.del ? inr(t.del) : 'Free (demo)'}</span></div><div class="t"><span>Estimated total</span><span>${inr(t.total)}</span></div><p class="note">Free demo delivery above ${inr(FREE_ABOVE)}, otherwise ${inr(FLAT_DELIVERY)} flat estimate. No taxes added; this is not an invoice.</p></div>`;
function setOv(n, title, body, foot = '') { const el = $('#ov-' + n), b = $('.ovb', el), st = b.scrollTop; $('h3', el).textContent = title; b.innerHTML = body; b.scrollTop = st; $('.ovf', el).innerHTML = foot; $$('.rv', el).forEach(e => e.classList.add('in')); }
function renderCart() {
  const t = totals(), n = cart.reduce((a, i) => a + i.q, 0);
  setOv('cart', `Your Cart (${n})`, cart.length ? `${cartWarn ? `<div class="demo">${cartWarn}</div>` : ''}<div class="demo"><b>This is not an order yet.</b> Your order is confirmed only when the shop owner says yes on a phone call, or sends a confirmation message on WhatsApp.</div>${cart.map(cartRow).join('')}${sumHTML(t)}` : empty('', 'Your cart is empty', 'Add something you love.', '<button class="btn pri" data-act="close">Continue shopping</button>'), cart.length ? `<div class="pbar"><div><small>Estimated total</small><b>${inr(t.total)}</b></div><button class="btn out sm" data-act="cclr">Clear</button><button class="btn pri" data-act="checkout">Checkout</button></div>` : '');
}
function renderWish() {
  const l = wish.map(byId).filter(Boolean);
  setOv('wishlist', `Wishlist (${l.length})`, l.length ? l.map(p => `<div class="ci"><a href="#p-${p.id}" data-act="pd" data-id="${p.id}">${IMG(p)}</a><div><b>${esc(p.name)}</b><div class="note">${p.id}</div>${priceHTML(p)}</div><div style="text-align:right"><button class="btn pri sm" data-act="wtocart" data-id="${p.id}">Move to Cart</button><br><button class="note" data-act="wish" data-id="${p.id}" style="color:var(--bad);margin-top:6px">Remove</button></div></div>`).join('') : empty('', 'Your wishlist is empty', 'Tap the heart on any product to save it here.', '<button class="btn pri" data-act="close">Discover products</button>'), l.length ? `<div class="pbar"><div></div><button class="btn out sm" data-act="clrwish">Clear all</button></div>` : '');
}
function renderCmp() {
  if (!cmp.length) return setOv('compare', 'Compare Products', empty('', 'Nothing to compare yet', 'Tap the ⇄ icon on 2–4 products to compare them side by side.', '<button class="btn pri" data-act="close">Pick products</button>'));
  const ps = cmp.map(byId), minP = Math.min(...ps.map(p => p.price)), maxR = Math.max(...ps.map(p => p.rating));
  const r = (l, f, hi) => `<tr><th>${l}</th>${ps.map(p => `<td class="${hi && hi(p) ? 'best' : ''}">${f(p)}</td>`).join('')}</tr>`;
  const keys = [...new Set(ps.flatMap(p => p.specifications.map(s => s[0])))];
  setOv('compare', `Compare (${ps.length})`, `<div class="cmp box"><table><tr><th></th>${ps.map(p => `<td><a href="#p-${p.id}" data-act="pd" data-id="${p.id}">${IMG(p)}<b>${esc(p.name)}</b></a><button class="btn soft sm" style="margin-top:8px" data-act="cmp" data-id="${p.id}">Remove</button></td>`).join('')}</tr>${r('Price', p => inr(p.price), p => p.price === minP)}${r('Rating', p => p.rating + ' ★', p => p.rating === maxR)}${r('Brand', p => p.brand)}${r('Category', p => p.category)}${r('Warranty', p => p.warranty)}${keys.map(k => r(k, p => (p.specifications.find(s => s[0] === k) || ['', '—'])[1])).join('')}</table></div><p class="note" style="margin-top:10px">Highlighted cells show the lowest price and highest rating. Specifications are sample data.</p>`, `<div class="pbar"><div></div><button class="btn out sm" data-act="clrcmp">Clear all</button></div>`);
}
function productBody(p) {
  const rel = PRODUCTS.filter(x => x.ci === p.ci && x.id !== p.id).slice(0, 4), fbt = PRODUCTS.filter(x => x.ci !== p.ci && x.brand === p.brand).slice(0, 2), rc = recent.filter(x => x !== p.id).slice(0, 4).map(byId).filter(Boolean);
  const dist = [[5, 62], [4, 24], [3, 8], [2, 4], [1, 2]];
  return `<div class="pd"><div class="gal"><div class="main" id="gmain" data-act="zoom">${IMG(p)}</div><div class="thumbs">${[0, 1, 2].map(i => `<button class="${i ? '' : 'on'}" data-act="thumb" data-id="${p.id}" data-k="${i}" aria-label="Image ${i + 1}">${IMG(p, i)}</button>`).join('')}</div></div>
  <div><span class="eyebrow">${p.brand}</span><h1>${esc(p.name)}</h1><div class="meta" style="justify-content:flex-start;gap:14px"><span>${p.id}</span><span>${p.category}</span></div>
  <div class="rtrow" style="margin:8px 0"><span class="rt">${p.rating} ★</span><small>${p.reviewCount.toLocaleString('en-IN')} ratings (demo)</small></div>${priceHTML(p)}
  <p class="avail" style="margin:6px 0">${p.availability}</p><div class="demo" style="margin:8px 0"><b>Demo listing.</b> Price, variants and availability may change. Please confirm with the shop owner before ordering — an order is confirmed only by the owner.</div><p class="note">Warranty: ${p.warranty}</p><p style="margin:12px 0;color:var(--mute)">${p.description}</p>
  <ul class="hl">${p.features.map(f => `<li>${I('check', 16)}${f}</li>`).join('')}</ul>
  <div class="pinfo"><div>${I('truck', 20)}<span>${p.price >= FREE_ABOVE ? 'Free demo delivery' : 'Delivery ' + inr(FLAT_DELIVERY) + ' (demo)'}</span></div><div>${I('shield', 20)}<span>${p.warranty.split(' (')[0]}</span></div><div>${I('chat', 20)}<span>Confirm on WhatsApp</span></div></div>
  <b>Colour</b><div class="opts">${p.variants.map((v, i) => `<button class="opt ${i ? '' : 'on'}" data-act="opt" data-v="${v}">${v}</button>`).join('')}</div>
  <div class="row"><div class="qty"><button data-act="qm" aria-label="Decrease quantity">−</button><span id="qv">1</span><button data-act="qp" aria-label="Increase quantity">+</button></div><button class="btn out sm ${wish.includes(p.id) ? 'on' : ''}" data-act="wish" data-id="${p.id}">${I('heart', 16)} Wishlist</button><button class="btn out sm ${cmp.includes(p.id) ? 'on' : ''}" data-act="cmp" data-id="${p.id}">${I('swap', 16)} Compare</button><button class="btn out sm" data-act="share" data-id="${p.id}">Share</button></div>
  <div class="box"><b>Delivery estimate (demo)</b><div class="row"><input id="dpin" inputmode="numeric" maxlength="6" placeholder="6-digit pincode" aria-label="Pincode" style="padding:10px 14px;border-radius:6px;border:1px solid var(--line);background:#fffdf8"><button class="btn soft sm" data-act="pin">Check</button></div><p class="note" id="dpinr">Delivery estimate is illustrative. Actual serviceability and delivery time must be confirmed by the store owner.</p></div></div></div>
  <div class="cols sec"><div class="box specs"><h3>Technical specifications</h3><p class="note" style="margin-bottom:8px">Sample specifications for this demo listing; the store owner confirms final details.</p><table>${p.specifications.map(s => `<tr><th>${s[0]}</th><td>${s[1]}</td></tr>`).join('')}<tr><th>Warranty</th><td>${p.warranty}</td></tr></table></div>
  <div class="box"><h3>Customer reviews</h3><div class="demo">Illustrative demo content — not real customer testimonials.</div>${dist.map(d => `<div style="display:flex;gap:8px;align-items:center;font-size:.8rem">${d[0]}★<div style="flex:1;height:6px;background:var(--bg2);border-radius:9px"><div style="width:${d[1]}%;height:100%;background:var(--gold);border-radius:9px"></div></div>${d[1]}%</div>`).join('')}${[['Aarav S.', 'Smooth experience, clean design.'], ['Meera K.', 'Good value for the price.']].map(r => `<div class="rev"><b>${r[0]}</b> <span class="stars">★★★★☆</span><p class="note">${r[1]} · Dec 2026 (demo)</p></div>`).join('')}</div></div>
  ${fbt.length ? `<div class="sec"><h3>Frequently bought together</h3><div class="grid" style="margin-top:12px">${fbt.map(card).join('')}</div></div>` : ''}
  <div class="sec"><h3>Related products</h3><div class="grid" style="margin-top:12px">${rel.map(card).join('')}</div></div>
  ${rc.length ? `<div class="sec"><h3>Recently viewed</h3><div class="grid" style="margin-top:12px">${rc.map(card).join('')}</div></div>` : ''}`;
}
function openProduct(id) {
  const p = byId(id); if (!p) return;
  curP = id; pv = { v: p.variants[0], q: 1 };
  recent = [id, ...recent.filter(x => x !== id)].slice(0, 12); save();
  setOv('product', p.name, productBody(p), `<div class="pbar"><div><small>${p.discountPercentage ? p.discountPercentage + '% off' : 'Price'}</small><b>${inr(p.price)}</b></div><button class="btn soft" data-act="addpd" data-id="${p.id}">Add to Cart</button><button class="btn pri" data-act="buypd" data-id="${p.id}">Buy Now</button></div>`);
  $('#ov-product .ovb').scrollTop = 0; openOv('product');
}
const orderMsg = (c, items) => { const t = totals(items); return `Hello Demo by Lotuscraftt,\n\nI am interested in purchasing the following products:\n\n` + items.map(i => { const p = byId(i.id); return `${p.name}\nID: ${p.id}\nVariant: ${i.v}\nQuantity: ${i.q}\nPrice: ${inr(p.price)} each`; }).join('\n\n') + `\n\nOrder Subtotal: ${inr(t.sub)}\nDiscount: ${inr(t.disc)}\nDelivery Estimate: ${inr(t.del)}\nEstimated Total: ${inr(t.total)}\n\nCustomer Name: ${c.name}\nCustomer Phone: ${c.phone}\nEmail: ${c.email || '-'}\nAddress: ${c.address}\nCity: ${c.city}\nState: ${c.state}\nPincode: ${c.pin}\n\nAdditional Instructions: ${c.notes || '-'}\n\nPlease confirm product availability, final pricing, delivery details, and the purchase process.\n\nI understand this is only an enquiry from the demo website, and my order is confirmed only when you confirm it on a call or on WhatsApp.\n\nThank you.`; };
function openCheckout(items) {
  items = items.filter(i => byId(i.id) && i.q > 0);
  if (!items.length) return toast('Your cart is empty');
  buyItems = items; const t = totals(items), saved = store.get('cust', {});
  const fld = (n, l, req, ex = '', ac = '') => `<div class="${ex}"><label for="${n}">${l}${req ? ' *' : ''}</label><input id="${n}" name="${n}" value="${esc(saved[n] || '')}" ${ac ? 'autocomplete="' + ac + '"' : ''}><div class="err" id="e_${n}"></div></div>`;
  setOv('checkout', 'Checkout', `<div class="demo"><b>Demo store — no payment is taken here.</b> This only sends an enquiry to the shop owner. Prices, variants and availability may change, so please speak to the owner once. <b>Your order is confirmed only when the owner says yes on a phone call, or sends a confirmation message on WhatsApp.</b></div><div class="cart"><form class="box form" id="cf" novalidate>
  ${fld('name', 'Full name', 1, '', 'name')}${fld('phone', 'Phone number', 1, '', 'tel')}${fld('email', 'Email (optional)', 0, 'f', 'email')}${fld('address', 'Address', 1, 'f', 'street-address')}${fld('city', 'City', 1, '', 'address-level2')}${fld('state', 'State', 1, '', 'address-level1')}${fld('pin', 'Pincode', 1, '', 'postal-code')}
  <div class="f"><label for="notes">Additional instructions (optional)</label><textarea id="notes" rows="3"></textarea></div><div class="f"><button class="btn wa" style="width:100%">CONTACT STORE OWNER ON WHATSAPP</button></div>
  <div class="f row"><a class="btn soft sm" href="tel:${PHONE}">Call Now</a><button type="button" class="btn soft sm" data-act="copyo">Copy Order Summary</button><button type="button" class="btn soft sm" data-act="close">Return to Shopping</button></div><p class="f note" id="waf"></p></form>
  <div class="box sum"><h3>Order Summary</h3>${items.map(i => { const p = byId(i.id); return `<div><span>${esc(p.name)}<br><small class="note">${p.id} · ${i.v} × ${i.q}</small></span><span>${inr(p.price * i.q)}</span></div>`; }).join('')}<div><span>Subtotal</span><span>${inr(t.sub)}</span></div><div><span>Discount</span><span>−${inr(t.disc)}</span></div><div><span>Delivery estimate</span><span>${inr(t.del)}</span></div><div class="t"><span>Estimated total</span><span>${inr(t.total)}</span></div></div></div>`);
  $('#ov-checkout .ovb').scrollTop = 0; openOv('checkout');
}

/* ===== SEARCH ===== */
function doSearch(q, lim = 6) {
  const w = q.toLowerCase().trim().split(/\s+/).filter(Boolean); if (!w.length) return [];
  return PRODUCTS.filter(p => { const h = [p.name, p.brand, p.id, p.category, p.subcategory, p.description, ...p.tags].join(' ').toLowerCase(); return w.every(x => h.includes(x)); }).slice(0, lim);
}
const qi = $('#q'), sg = $('#sugg'), sb = $('#searchBox'); let sidx = -1;
function showSugg() {
  const v = qi.value; sb.classList.toggle('has', !!v); sidx = -1;
  if (!v.trim()) { sg.innerHTML = recentQ.length ? `<div class="sh">Recent searches</div>${recentQ.map(r => `<a href="#shop" data-act="sq" data-q="${esc(r)}">${esc(r)}</a>`).join('')}` : ''; sg.classList.toggle('on', recentQ.length > 0); return; }
  const r = doSearch(v);
  sg.innerHTML = r.length ? r.map(p => `<a href="#p-${p.id}" data-act="pd" data-id="${p.id}"><img src="${imgFor(p)}" alt=""><span>${esc(p.name)}<br><small class="note">${p.id} · ${inr(p.price)}</small></span></a>`).join('') : '<div class="sh">No results</div>'; sg.classList.add('on');
}
let sdeb; qi.addEventListener('input', () => { clearTimeout(sdeb); sdeb = setTimeout(showSugg, 160); });
qi.addEventListener('focus', showSugg);
qi.addEventListener('keydown', e => {
  const items = $$('a', sg);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sidx = (sidx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % (items.length || 1); items.forEach((a, i) => a.classList.toggle('act', i === sidx)); }
  else if (e.key === 'Enter') { e.preventDefault(); if (sidx >= 0 && items[sidx]) items[sidx].click(); else if (qi.value.trim()) { const v = qi.value.trim(); recentQ = [v, ...recentQ.filter(x => x !== v)].slice(0, 5); store.set('rq', recentQ); runSearch(v); } sg.classList.remove('on'); }
  else if (e.key === 'Escape') { sg.classList.remove('on'); qi.blur(); }
});
document.addEventListener('click', e => { if (!sb.contains(e.target)) sg.classList.remove('on'); });
sg.addEventListener('click', () => { sg.classList.remove('on'); sb.classList.remove('open'); });


/* ===== MARKETPLACE HELPERS ===== */
const maxOff = ci => Math.max(...PRODUCTS.filter(p => p.ci === ci).map(p => p.discountPercentage));
const SL = [['Smartphones', 0, '', 'a', 'Latest phones, fresh prices', ['5G', 'AMOLED', '120 Hz']], ['Laptops', 1, '', 'b', 'Work, study & create', ['16 GB RAM', 'SSD', '8 hr battery']], ['Headphones & Earbuds', 4, '', 'c', 'Sound you can feel', ['ANC', '40 hr', 'Bluetooth 5.3']]];
function heroHTML() {
  return `<section class="mk"><div class="slides" id="slides">${SL.map(x => `<a class="slide ${x[3]}" href="#shop" data-act="cat" data-i="${x[1]}"><i class="shp s1"></i><i class="shp s2"></i><div><span class="eyebrow">Owner’s picks</span><h1>${x[0]}<br><span>up to ${maxOff(x[1])}% off</span></h1><p>${x[4]}</p><span class="btn pri">Shop now →</span></div><div class="big"><img src="${art(x[1], x[1] % 3, 1)}" alt=""></div>${x[5].map((t, i) => `<span class="chipf c${i + 1}">${t}</span>`).join('')}</a>`).join('')}
  <button class="sa sp" aria-label="Previous">‹</button><button class="sa sn" aria-label="Next">›</button><div class="dots">${SL.map((x, i) => `<button aria-label="Slide ${i + 1}"></button>`).join('')}</div></div>
  <div class="side"><a href="#deals" class="tile t1"><small>Deals & Offers</small><b>Biggest demo discounts</b><span>${I('tag', 44)}</span></a><a href="#best" class="tile t2"><small>Best Sellers</small><b>Most loved picks</b><span>${I('star', 44)}</span></a></div></section>`;
}
const marquee = () => { const t = ['Free demo delivery above ' + inr(FREE_ABOVE), 'WhatsApp enquiries', 'Direct owner support', CATS.length + ' categories', 'Detailed specifications', 'Compare before you buy'].map(x => `<span>${x} ✦</span>`).join(''); return `<div class="marq" aria-hidden="true"><div class="mt">${t}${t}</div></div>`; };
const stats = () => `<section class="stats rv">${[[PRODUCTS.length, 'Products listed', '', ''], [CATS.length, 'Categories', '', ''], [BRANDS.length, 'Brands', '', ''], [FREE_ABOVE, 'Free demo delivery above', '', '₹']].map((x, i) => `<div style="--c:${CC[[0, 3, 2, 4][i]]}"><b>${x[3]}<span data-n="${x[0]}">0</span>${x[2]}</b><small>${x[1]}</small></div>`).join('')}</section>`;
const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target); const n = +e.target.dataset.n, t0 = performance.now(); const f = t => { const p = Math.min(1, (t - t0) / 1200); e.target.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN'); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }), { threshold: .4 });
const bump = () => { const e = $('#cCart').parentElement; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); };
function quads() {
  return `<section class="quads">${[0, 4, 5, 1].map(c => { const ps = PRODUCTS.filter(p => p.ci === c).slice(0, 2); return `<div class="quad rv"><h3>${CATS[c][0]}</h3><p class="off">Up to ${maxOff(c)}% off</p><div class="q2">${ps.map(p => `<a href="#p-${p.id}" data-act="pd" data-id="${p.id}">${IMG(p)}<span>${esc(p.name.split(' ').slice(0, 3).join(' '))}</span><b>From ${inr(p.price)}</b></a>`).join('')}</div><a class="more" href="#shop" data-act="cat" data-i="${c}">See all →</a></div>`; }).join('')}</section>`;
}
let st;
function initSlides() {
  clearInterval(st); const s = $$('.slide'), d = $$('.dots button'); if (!s.length) return; let i = 0;
  const go = n => { i = (n + s.length) % s.length; s.forEach((x, k) => x.classList.toggle('on', k === i)); d.forEach((x, k) => x.classList.toggle('on', k === i)); };
  go(0); d.forEach((b, k) => b.onclick = () => go(k)); $('.sp').onclick = () => go(i - 1); $('.sn').onclick = () => go(i + 1);
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) st = setInterval(() => go(i + 1), 4500);
}
$('#strip').innerHTML = CATS.map((c, i) => `<a href="#shop" data-act="cat" data-i="${i}"><span><img src="${art(i, 0)}" alt="" loading="lazy"></span>${c[0]}</a>`).join('');


/* ===== PAGE INFRA ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
function reveal(root = document) { $$('.rv:not(.in)', root).forEach((el, i) => { el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms'; io.observe(el); }); }
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
function goto(id) { const el = document.getElementById(id); if (!el) return; id === 'home' ? window.scrollTo({ top: 0, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth', block: 'start' }); try { history.replaceState(null, '', '#' + id); } catch {} }
function closeMenu() { $('#drawer').classList.remove('on'); $('.scrim').classList.remove('on'); const f = $('#filters'); if (f) f.classList.remove('on'); if (!$('.ov.on')) document.body.classList.remove('lock'); }
function openOv(n) {
  const el = $('#ov-' + n); if (!el) return;
  const was = !!$('.ov.on');
  $$('.ov.on').forEach(o => o !== el && o.classList.remove('on'));
  if (!lastFocus) lastFocus = document.activeElement;
  el.classList.add('on'); document.body.classList.add('lock');
  try { history[was || (history.state && history.state.ov) ? 'replaceState' : 'pushState']({ ov: n }, '', '#' + (n === 'product' ? 'p-' + curP : n)); } catch {}
  setTimeout(() => { const x = $('.ovx', el); if (x) x.focus(); }, 80);
}
function closeOv(sync = true) {
  if (!$('.ov.on')) return;
  $$('.ov.on').forEach(o => o.classList.remove('on')); document.body.classList.remove('lock');
  if (sync && history.state && history.state.ov) { try { history.back(); } catch {} }
  if (lastFocus && lastFocus.focus) lastFocus.focus(); lastFocus = null; refreshRecent();
}
window.addEventListener('popstate', () => { if ($('.ov.on')) closeOv(false); });
function refreshOv() { const o = $('.ov.on'); if (!o) return; const n = o.id.slice(3); if (n === 'cart') renderCart(); else if (n === 'wishlist') renderWish(); else if (n === 'compare') renderCmp(); }
function formData() { const g = n => (($('#' + n) || {}).value || '').trim(); return { name: g('name'), phone: g('phone'), email: g('email'), address: g('address'), city: g('city'), state: g('state'), pin: g('pin'), notes: g('notes') }; }

/* ===== EVENTS ===== */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) { const l = e.target.closest('a[href^="#"]'); if (l && l.getAttribute('href').length > 1) { e.preventDefault(); const id = l.getAttribute('href').slice(1); closeMenu(); setTimeout(() => goto(id), 80); } return; }
  const h = b.getAttribute('href'); if (b.tagName === 'A' && h && h.startsWith('#')) e.preventDefault();
  const a = b.dataset.act, id = b.dataset.id, k = +b.dataset.k;
  const tog = (arr, x, mA, mR, max) => { const i = arr.indexOf(x); if (i > -1) { arr.splice(i, 1); toast(mR); } else { if (max && arr.length >= max) return toast('You can compare up to 4 products'); arr.push(x); toast(mA); } save(); };
  switch (a) {
    case 'menu': { const on = $('#drawer').classList.toggle('on'); $('.scrim').classList.toggle('on', on); document.body.classList.toggle('lock', on || !!$('.ov.on')); break; }
    case 'filt': { const on = $('#filters').classList.toggle('on'); $('.scrim').classList.toggle('on', on); document.body.classList.toggle('lock', on); break; }
    case 'srch': sb.classList.toggle('open'); qi.focus(); break;
    case 'clearq': qi.value = ''; showSugg(); qi.focus(); break;
    case 'wish': tog(wish, id, 'Added to wishlist', 'Removed from wishlist'); $$(`[data-act=wish][data-id="${id}"]`).forEach(x => x.classList.toggle('on', wish.includes(id))); refreshOv(); break;
    case 'cmp': tog(cmp, id, 'Added to compare', 'Removed from compare', 4); $$(`[data-act=cmp][data-id="${id}"]`).forEach(x => x.classList.toggle('on', cmp.includes(id))); refreshOv(); break;
    case 'add': addCart(id); toast('Added to cart ✓'); bump(); break;
    case 'buy': openCheckout([{ id, v: byId(id).variants[0], q: 1 }]); break;
    case 'addpd': addCart(id, pv.q, pv.v); toast('Added to cart ✓'); bump(); break;
    case 'buypd': openCheckout([{ id, v: pv.v, q: pv.q }]); break;
    case 'opt': pv.v = b.dataset.v; $$('.opt').forEach(x => x.classList.toggle('on', x === b)); break;
    case 'qp': pv.q = Math.min(10, pv.q + 1); $('#qv').textContent = pv.q; break;
    case 'qm': pv.q = Math.max(1, pv.q - 1); $('#qv').textContent = pv.q; break;
    case 'zoom': b.classList.toggle('z'); break;
    case 'thumb': $$('.thumbs button').forEach(x => x.classList.toggle('on', x === b)); $('#gmain').innerHTML = IMG(byId(id), +b.dataset.k); break;
    case 'share': { const u = location.href.split('#')[0] + '#p-' + id; navigator.share ? navigator.share({ title: document.title, url: u }).catch(() => {}) : navigator.clipboard && navigator.clipboard.writeText(u).then(() => toast('Link copied')); break; }
    case 'pin': { const v = $('#dpin').value.trim(); $('#dpinr').textContent = /^[1-9]\d{5}$/.test(v) ? `Pincode ${v}: estimated 3–7 working days (illustrative). Actual serviceability must be confirmed by the store owner.` : 'Please enter a valid 6-digit Indian pincode.'; break; }
    case 'cq': cart[k].q = Math.max(1, Math.min(10, cart[k].q + +b.dataset.d)); cartWarn = ''; save(); renderCart(); break;
    case 'crm': cart.splice(k, 1); save(); renderCart(); break;
    case 'cclr': cart = []; save(); renderCart(); break;
    case 'wtocart': addCart(id); wish = wish.filter(x => x !== id); save(); toast('Moved to cart'); bump(); $$(`[data-act=wish][data-id="${id}"]`).forEach(x => x.classList.remove('on')); renderWish(); break;
    case 'clrwish': wish = []; save(); $$('[data-act=wish].on').forEach(x => x.classList.remove('on')); renderWish(); break;
    case 'clrcmp': cmp = []; save(); $$('[data-act=cmp].on').forEach(x => x.classList.remove('on')); renderCmp(); break;
    case 'clrrecent': recent = []; save(); refreshRecent(); break;
    case 'fclear': F = FRESET(); renderShop(); break;
    case 'fchip': F[b.dataset.k] = ['rating', 'disc'].includes(b.dataset.k) ? 0 : ''; renderShop(); break;
    case 'copyo': { const c = formData(); navigator.clipboard && navigator.clipboard.writeText(orderMsg(c, buyItems)).then(() => toast('Order summary copied'), () => toast('Copy failed')); break; }
    case 'ov': closeMenu(); ({ cart: renderCart, wishlist: renderWish, compare: renderCmp })[b.dataset.ov](); openOv(b.dataset.ov); break;
    case 'checkout': openCheckout(cart); break;
    case 'close': closeOv(); break;
    case 'pd': openProduct(id); break;
    case 'cat': closeMenu(); F = FRESET(); F.ci = +b.dataset.i; renderShop(); goto('shop'); break;
    case 'vall': { const kk = b.dataset.k; F = FRESET(); if (kk) { F.flag = kk; F.sort = { new: 'new', best: 'pop', deals: 'disc' }[kk]; } renderShop(); goto('shop'); break; }
    case 'sq': runSearch(b.dataset.q); sg.classList.remove('on'); break;
    case 'wipe': try { Object.keys(localStorage).filter(x => x.startsWith('lc_')).forEach(x => localStorage.removeItem(x)); } catch {} cart = []; wish = []; cmp = []; recent = []; recentQ = []; cartWarn = ''; save(); refreshRecent(); showSugg(); $$('[data-act=wish].on,[data-act=cmp].on').forEach(x => x.classList.remove('on')); toast('Saved data cleared'); break;
  }
});
document.addEventListener('change', e => {
  const f = e.target.dataset && e.target.dataset.f; if (!f) return; let v = e.target.value;
  if (f === 'min' || f === 'max') { if (v !== '' && +v < 0) v = ''; const o = { ...F, [f]: v }; if (o.min !== '' && o.max !== '' && +o.min > +o.max) { toast('Min price cannot exceed max price'); return renderShop(); } }
  F[f] = ['rating', 'disc'].includes(f) ? +v : v; renderShop();
});
document.addEventListener('submit', e => {
  const id = e.target.id;
  if (id === 'nl') { e.preventDefault(); toast('Demo only — no email was subscribed'); e.target.reset(); }
  if (id === 'cform') {
    e.preventDefault(); const g = n => $('#' + n).value.trim(), n = g('c_name'), ph = g('c_phone'), m = g('c_msg'); let ok = true;
    [['c_name', n.length > 1], ['c_phone', /^[6-9]\d{9}$/.test(ph.replace(/\D/g, '').slice(-10))], ['c_msg', m.length > 4]].forEach(([i, v]) => { $('#' + i).classList.toggle('bad', !v); if (!v) ok = false; });
    if (!ok) return toast('Please fill the highlighted fields');
    const w = window.open(`https://wa.me/${WA}?text=` + encodeURIComponent(`Hello Demo by Lotuscraftt,\n\n${m}\n\nName: ${n}\nPhone: ${ph}`), '_blank', 'noopener'); if (!w) toast('Popup blocked — please allow popups');
  }
  if (id === 'cf') {
    e.preventDefault(); const c = formData(); let ok = true;
    const rules = { name: v => v.length > 1, phone: v => /^[6-9]\d{9}$/.test(v.replace(/\D/g, '').slice(-10)), address: v => v.length > 4, city: v => v.length > 1, state: v => v.length > 1, pin: v => /^[1-9]\d{5}$/.test(v) };
    Object.entries(rules).forEach(([k, fn]) => { const bad = !fn(c[k]); $('#' + k).classList.toggle('bad', bad); $('#e_' + k).textContent = bad ? 'Please enter a valid value' : ''; if (bad) ok = false; });
    if (c.email && !/^\S+@\S+\.\S+$/.test(c.email)) { ok = false; $('#e_email').textContent = 'Invalid email'; }
    if (!ok) return toast('Please fix the highlighted fields');
    if (buyItems.some(i => !byId(i.id))) return toast('Some items are unavailable');
    store.set('cust', c);
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(orderMsg(c, buyItems))}`, w = window.open(url, '_blank', 'noopener');
    $('#waf').innerHTML = w ? 'WhatsApp opened. This is only an enquiry — your order is not confirmed until the owner says yes on a call or confirms it on WhatsApp.' : `Popup blocked. <a class="btn wa sm" href="${url}" target="_blank" rel="noopener">Open WhatsApp</a>`;
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('.ov.on')) closeOv(); else closeMenu(); } });
$('.scrim').addEventListener('click', closeMenu);
$$('.ov').forEach(o => o.addEventListener('click', e => { if (e.target === o) closeOv(); }));
window.addEventListener('scroll', () => { $('#header').classList.toggle('sc', scrollY > 10); const m = document.documentElement.scrollHeight - innerHeight; $('#prog').style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`; }, { passive: true });
if (matchMedia('(hover:hover)').matches) document.addEventListener('pointermove', e => { const t = e.target.closest && e.target.closest('.card,.cat,.quad'); if (!t) return; const r = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.btn'); if (!b) return; const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), sp = document.createElement('span'); sp.className = 'ripple'; sp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`; b.appendChild(sp); setTimeout(() => sp.remove(), 650); });

/* announcement rotation */
const AN = ['Explore the latest electronics', 'Special demo offers inside', 'Convenient WhatsApp purchase enquiries', 'Shopping made simple with Lotuscraftt']; let ai = 0;
const an = () => { const e = $('#announce'); e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; e.textContent = AN[ai++ % AN.length]; };
an(); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setInterval(an, 3500);

/* ===== START ===== */
buildPage(); renderShop(); refreshRecent(); badges();
{ const h0 = location.hash.slice(1);
  setTimeout(() => { if (h0.startsWith('p-') && byId(h0.slice(2))) openProduct(h0.slice(2)); else if (h0 === 'cart') { renderCart(); openOv('cart'); } else if (h0 === 'wishlist') { renderWish(); openOv('wishlist'); } else if (h0 === 'compare') { renderCmp(); openOv('compare'); } else if (h0) goto(h0); }, 150); }
