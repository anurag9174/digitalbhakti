// Every morning: writes today's panchang into the pages as plain HTML (search engines and AI assistants do not run JavaScript),
// plus llms.txt, today.json and the sitemap dates. Run: node .github/daily.js
const fs = require('fs'), path = require('path'), R = path.resolve(__dirname, '..'), P = require(R + '/panchang.js'), J = n => JSON.parse(fs.readFileSync(`${R}/${n}.json`, 'utf8'));
const B = '/digitalbhakti', U = 'https://anurag9174.github.io' + B, day = process.argv[2] || P.ist().slice(0, 10), p = P.make(J('days'), J('fest'), J('cities'));
if (!p.facts(day, 'new-delhi', 'hi')) { console.error('no data for ' + day + ': run WebsiteDates for more years'); process.exit(1); }
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), changed = new Set();
function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (f.name === '.git') continue; const q = path.join(d, f.name); if (f.isDirectory()) walk(q); else if (f.name === 'index.html') page(q); } }
function page(f) {
  const a = fs.readFileSync(f, 'utf8'), m = a.match(/<!--D (\w+) (\w+) ([\w-]+)-->/); if (!m) return;
  const [, kind, lang, city] = m, F = p.facts(day, city, lang), h = lang === 'hi', c = F.city[lang], ts = P.clock(F.rise), te = P.clock(F.set), q = p.qa(F, lang);
  const html = kind === 'full' ? p.full(F, lang, B) : kind === 'sun' ? `<h2>${F.weekday}, ${F.date}</h2>` + p.src(F, lang) + p.cityTable(day, lang, B)
    : `<p class="today"><b>${F.date}, ${F.weekday}.</b> ${q[0][1]} ${q[1][1]} ${q[2][1]}</p>`;
  let o = a.replace(/(<!--D [^>]*-->)[\s\S]*?(<!--\/D-->)/, (_, x, y) => x + html + y);
  if (kind !== 'line') {
    o = o.replace(/<script type="application\/ld\+json" id="day">.*?<\/script>\n?/, '').replace('</head>', () => `<script type="application/ld+json" id="day">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', url: U + '/' + path.relative(R, path.dirname(f)).replace(/\\/g, '/') + '/', inLanguage: lang, dateModified: day, publisher: { '@type': 'Organization', name: 'Digital Bhakti' } })}</script>\n</head>`);
    const main = !/\/panchang\/[^/]+\/index\.html$/.test(f.replace(/\\/g, '/'));
    const t = kind === 'sun' ? (h ? `आज का सूर्योदय और सूर्यास्त, ${F.date}: सभी शहर` : `Sunrise and Sunset Today, ${F.date}: All Cities`) : h ? `आज का पंचांग${main ? '' : ' ' + c}, ${F.date}: तिथि, राहु काल` : `Today's Panchang${main ? '' : ' ' + c}, ${F.date}: Tithi, Rahu Kaal`;
    const d = h ? `${F.date}: ${F.tithi}, ${F.paksha}, ${F.nak} नक्षत्र। ${c} में सूर्योदय ${ts}, सूर्यास्त ${te}, राहु काल ${P.clock(F.rahu[0])} से।` : `${F.date}: ${F.tithi}, ${F.paksha}, ${F.nak} nakshatra. ${c}: sunrise ${ts}, sunset ${te}, Rahu Kaal from ${P.clock(F.rahu[0])}.`;
    o = o.replace(/<title>.*?<\/title>/, () => `<title>${esc(t)}</title>`).replace(/(<meta name="description" content=")[^"]*/, (_, x) => x + esc(d)).replace(/(<meta property="og:title" content=")[^"]*/, (_, x) => x + esc(t)).replace(/(<meta property="og:description" content=")[^"]*/, (_, x) => x + esc(d));
  }
  changed.add('/' + path.relative(R, path.dirname(f)).replace(/\\/g, '/') + '/');
  if (o !== a) fs.writeFileSync(f, o);
}
walk(R);
const sm = fs.readFileSync(R + '/sitemap.xml', 'utf8');
fs.writeFileSync(R + '/sitemap.xml', sm.replace(/<url><loc>([^<]*)<\/loc>.*?<\/url>/g, (x, u) => changed.has(u.slice(U.length).replace(/^\/\/$/, '/')) || u === U + '/' ? x.replace(/<lastmod>[^<]*/, '<lastmod>' + day) : x));
const F = { hi: p.facts(day, 'new-delhi', 'hi'), en: p.facts(day, 'new-delhi', 'en') }, T = (a, x) => P.clock(a[0]) + (x || ' to ') + P.clock(a[1]), e = F.en;
fs.writeFileSync(R + '/today.json', JSON.stringify({ date: day, city: 'New Delhi', timezone: 'Asia/Kolkata', weekday: e.weekday, tithi: e.tithi, tithiUntil: e.tithiEnd, paksha: e.paksha, month: e.month, nakshatraAtSunrise: e.nak, sunrise: P.clock(e.rise), sunset: P.clock(e.set), brahmaMuhurat: T(e.brahma), abhijitMuhurat: e.abhijit ? T(e.abhijit) : null, rahuKaal: T(e.rahu), festivals: e.fest.map(x => x.n), source: U + '/en/panchang/' }, null, 1) + '\n');
fs.writeFileSync(R + '/llms.txt', `# Digital Bhakti (डिजिटल भक्ति)

> Hindu devotional website and Android app in Hindi and English: daily panchang, vrat and festival dates, vrat katha, puja vidhi, chalisa, aarti, stotra, granths with meanings, a 108-bead online jap counter and live darshan.

## Today, ${e.date} (New Delhi, IST)

${p.qa(e, 'en').map(x => `- ${x[0]} ${x[1]}`).join('\n')}

## आज, ${F.hi.date} (नई दिल्ली)

${p.qa(F.hi, 'hi').map(x => `- ${x[0]} ${x[1]}`).join('\n')}

## Pages

${[['panchang', "Today's panchang: tithi, nakshatra, choghadiya, Rahu Kaal, for 76 cities"], ['sunrise-sunset', 'Sunrise and sunset today in Indian cities'], ['calendar-2027', 'Hindu calendar 2027 with all vrats and festivals'], ['vrat', 'Vrats and festivals: dates, puja vidhi, katha, rules'], ['vrat-katha', 'Vrat kathas'], ['puja-vidhi', 'Puja at home, step by step'], ['chalisa', 'Chalisas with meaning'], ['aarti', 'Aartis with meaning'], ['stotra', 'Stotras with meaning'], ['granth', 'Bhagavad Gita, Ramcharitmanas, Sundarkand, Durga Saptashati, 108 names, stories'], ['jap-counter', 'Online 108-bead jap counter with music'], ['live-aarti', 'Live aarti and darshan, aarti times of temples'], ['gyan', 'Guides: meditation, mantra jap, rahu kaal, kundli, vastu, char dham'], ['about', 'About and contact']].map(x => `- [${x[1]}](${U}/en/${x[0]}/) · Hindi: ${U}/${x[0]}/`).join('\n')}
- [Today's panchang as JSON](${U}/today.json)
- [Android app on Google Play](https://play.google.com/store/apps/details?id=com.digitalbhakti.app)
`);
console.log(day, changed.size + ' daily pages');
