/* Panchang of one day for one city: used by the pages in the browser and by the daily job (.github/daily.js) in Node.
   days.json = New Delhi, from the app's own engine; sunrise / sunset of the other cities = NOAA formula. All times IST. */
(function (root) {
  const W = { hi: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
  const MN = { hi: 'जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'.split(' '), en: 'January February March April May June July August September October November December'.split(' ') };
  const T = { hi: 'प्रतिपदा द्वितीया तृतीया चतुर्थी पंचमी षष्ठी सप्तमी अष्टमी नवमी दशमी एकादशी द्वादशी त्रयोदशी चतुर्दशी'.split(' '), en: 'Pratipada Dwitiya Tritiya Chaturthi Panchami Shashthi Saptami Ashtami Navami Dashami Ekadashi Dwadashi Trayodashi Chaturdashi'.split(' ') };
  const M = { hi: 'चैत्र वैशाख ज्येष्ठ आषाढ़ श्रावण भाद्रपद आश्विन कार्तिक मार्गशीर्ष पौष माघ फाल्गुन'.split(' '), en: 'Chaitra Vaishakha Jyeshtha Ashadha Shravana Bhadrapada Ashwin Kartik Margashirsha Pausha Magha Phalguna'.split(' ') };
  const N = { hi: 'अश्विनी,भरणी,कृत्तिका,रोहिणी,मृगशिरा,आर्द्रा,पुनर्वसु,पुष्य,आश्लेषा,मघा,पूर्वा फाल्गुनी,उत्तरा फाल्गुनी,हस्त,चित्रा,स्वाती,विशाखा,अनुराधा,ज्येष्ठा,मूल,पूर्वाषाढ़ा,उत्तराषाढ़ा,श्रवण,धनिष्ठा,शतभिषा,पूर्वा भाद्रपद,उत्तरा भाद्रपद,रेवती'.split(','),
    en: 'Ashwini,Bharani,Krittika,Rohini,Mrigashira,Ardra,Punarvasu,Pushya,Ashlesha,Magha,Purva Phalguni,Uttara Phalguni,Hasta,Chitra,Swati,Vishakha,Anuradha,Jyeshtha,Mula,Purva Ashadha,Uttara Ashadha,Shravana,Dhanishta,Shatabhisha,Purva Bhadrapada,Uttara Bhadrapada,Revati'.split(',') };
  const DEITY = { hi: ['सूर्य देव', 'भगवान शिव', 'हनुमान जी', 'श्री गणेश', 'भगवान विष्णु', 'माँ लक्ष्मी और माँ दुर्गा', 'शनि देव और हनुमान जी'], en: ['Surya Dev', 'Lord Shiva', 'Hanuman Ji', 'Shri Ganesh', 'Lord Vishnu', 'Maa Lakshmi and Maa Durga', 'Shani Dev and Hanuman Ji'] };
  const GR = ['care', 'mid', 'good', 'good', 'care', 'good', 'care'], GN = { hi: { good: 'शुभ', mid: 'सामान्य', care: 'सावधानी' }, en: { good: 'good', mid: 'neutral', care: 'caution' } };
  const C = { hi: ['उद्वेग', 'चर', 'लाभ', 'अमृत', 'काल', 'शुभ', 'रोग'], en: ['Udveg', 'Char', 'Labh', 'Amrit', 'Kaal', 'Shubh', 'Rog'] };
  // Sunday first
  const RAHU = [7, 1, 6, 4, 5, 3, 2], YAMA = [4, 3, 2, 1, 0, 6, 5], GUL = [6, 5, 4, 3, 2, 1, 0], CH = [0, 3, 6, 2, 5, 1, 4];
  const wd = d => new Date(d + 'T12:00:00Z').getUTCDay();
  const add = (d, k) => new Date(Date.parse(d + 'T12:00:00Z') + k * 864e5).toISOString().slice(0, 10);
  const ist = t => new Date((t || Date.now()) + 198e5).toISOString();   // IST clock written as ISO

  function sun(lat, lon, day) { // [sunrise, sunset] in minutes after 0:00 IST
    const r = Math.PI / 180, jd0 = Date.parse(day + 'T00:00:00Z') / 864e5 + 2440587.5;
    return [1, -1].map(sg => {
      let m = 720 - 4 * lon - sg * 360;   // UTC minutes, first guess
      for (let i = 0; i < 4; i++) {
        const t = (jd0 + m / 1440 - 2451545) / 36525, L = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360, A = 357.52911 + t * (35999.05029 - 0.0001537 * t), e = 0.016708634 - t * 0.000042037;
        const c = Math.sin(A * r) * (1.914602 - t * 0.004817) + Math.sin(2 * A * r) * (0.019993 - 0.000101 * t) + Math.sin(3 * A * r) * 0.000289;
        const o = 125.04 - 1934.136 * t, l = L + c - 0.00569 - 0.00478 * Math.sin(o * r), ep = 23.439291 - 0.0130042 * t + 0.00256 * Math.cos(o * r);
        const dec = Math.asin(Math.sin(ep * r) * Math.sin(l * r)), y = Math.tan(ep * r / 2) ** 2;
        const eq = 4 / r * (y * Math.sin(2 * L * r) - 2 * e * Math.sin(A * r) + 4 * e * y * Math.sin(A * r) * Math.cos(2 * L * r) - .5 * y * y * Math.sin(4 * L * r) - 1.25 * e * e * Math.sin(2 * A * r));
        const h = Math.acos(Math.cos(90.833 * r) / (Math.cos(lat * r) * Math.cos(dec)) - Math.tan(lat * r) * Math.tan(dec)) / r;
        m = 720 - 4 * (lon + sg * h) - eq;
      }
      return m + 330;
    });
  }
  const mins = s => +s.slice(0, 2) * 60 + +s.slice(3, 5);
  function clock(m) { m = ((Math.floor(m + 1e-6) % 1440) + 1440) % 1440; const h = Math.floor(m / 60); return (h % 12 || 12) + ':' + String(m % 60).padStart(2, '0') + (h < 12 ? ' AM' : ' PM'); }

  function make(days, fest, cities) {
    const at = {}; days.forEach((d, i) => { at[d[0]] = i; });
    const city = s => cities.find(c => c.s === s) || cities[0];
    function sunOf(c, day) { const d = days[at[day]]; return c.s === 'new-delhi' && d ? [mins(d[6]), mins(d[7])] : sun(c.lat, c.lon, day); }
    function facts(day, cs, lang) {
      const d = days[at[day]]; if (!d) return null;
      const c = city(cs), w = wd(day), [r, s] = sunOf(c, day), r2 = sunOf(c, add(day, 1))[0] + 1440, s0 = sunOf(c, add(day, -1))[1] - 1440, p = (s - r) / 8, q = (r2 - s) / 8, nm = (r - s0) / 15, t = d[1];
      const part = k => [r + p * k, r + p * (k + 1)], name = t === 15 ? { hi: 'पूर्णिमा', en: 'Purnima' }[lang] : t === 30 ? { hi: 'अमावस्या', en: 'Amavasya' }[lang] : T[lang][(t - 1) % 15];
      const end = d[2] ? clock(mins(d[2])) + (d[2].endsWith('+') ? (lang === 'hi' ? ' (अगले दिन)' : ' (next day)') : '') : '';
      const ch = [];
      for (let i = 0; i < 8; i++) ch.push([(CH[w] + i) % 7, r + p * i, r + p * (i + 1), 0]);
      for (let i = 0; i < 8; i++) ch.push([(CH[w] + 5 + 5 * i) % 7, s + q * i, s + q * (i + 1), 1]);
      return { day, city: c, w, weekday: W[lang][w], date: +day.slice(8) + ' ' + MN[lang][+day.slice(5, 7) - 1] + ' ' + day.slice(0, 4), tithi: name, tithiEnd: end,
        paksha: t <= 15 ? { hi: 'शुक्ल पक्ष', en: 'Shukla Paksha' }[lang] : { hi: 'कृष्ण पक्ष', en: 'Krishna Paksha' }[lang], month: (d[4] ? { hi: 'अधिक ', en: 'Adhik ' }[lang] : '') + M[lang][d[3] - 1], nak: N[lang][d[5] - 1],
        rise: r, set: s, rahu: part(RAHU[w]), yama: part(YAMA[w]), gulika: part(GUL[w]), abhijit: w === 3 ? null : [r + (s - r) * 7 / 15, r + (s - r) * 8 / 15], brahma: [r - 2 * nm, r - nm], ch, deity: DEITY[lang][w],
        fest: (fest[day] || []).map(f => ({ n: f[lang === 'hi' ? 0 : 1], s: f[2] })) };
    }
    const span = (a, lang) => clock(a[0]) + (lang === 'hi' ? ' से ' : ' to ') + clock(a[1]);
    const nm = (c, lang) => c[lang];
    function table(f, lang, base) {
      const h = lang === 'hi', L = base + (h ? '' : '/en');
      const till = f.tithiEnd ? (h ? f.tithiEnd + ' तक' : 'until ' + f.tithiEnd) : '';
      const key = [[h ? 'तिथि' : 'Tithi', f.tithi, till], [h ? 'नक्षत्र' : 'Nakshatra', f.nak, h ? 'सूर्योदय के समय' : 'at sunrise'], [h ? 'सूर्योदय' : 'Sunrise', clock(f.rise), ''], [h ? 'सूर्यास्त' : 'Sunset', clock(f.set), ''],
        [h ? 'अभिजीत मुहूर्त' : 'Abhijit Muhurat', f.abhijit ? span(f.abhijit, lang) : (h ? 'आज नहीं' : 'Not today'), f.abhijit ? (h ? 'शुभ माना जाता है' : 'considered good') : (h ? 'बुधवार को नहीं माना जाता' : 'not taken on Wednesday'), 'good'], [h ? 'राहु काल' : 'Rahu Kaal', span(f.rahu, lang), h ? 'सावधानी का समय' : 'time of caution', 'care']];
      const rows = [[h ? 'पक्ष और मास' : 'Paksha and month', f.paksha + ', ' + f.month], [h ? 'वार' : 'Weekday', f.weekday],
        [h ? 'ब्रह्म मुहूर्त' : 'Brahma Muhurat', span(f.brahma, lang)],
        [h ? 'यमगंड' : 'Yamaganda', span(f.yama, lang)], [h ? 'गुलिक काल' : 'Gulika Kaal', span(f.gulika, lang)], [h ? 'आज की पूजा' : 'Worship of the day', f.deity]];
      const fs = f.fest.length ? `<p class="fest"><b>${h ? 'व्रत और पर्व' : 'Vrat and festival'}:</b> ` + f.fest.map(x => `<a href="${L}/vrat/${x.s}/">${x.n}</a>`).join(', ') + '</p>' : '';
      const C2 = (n) => f.ch.filter(x => x[3] === n).map(x => `<tr data-a="${Math.round(x[1])}" data-b="${Math.round(x[2])}"><th scope="row">${C[lang][x[0]]} <small class="${GR[x[0]]}">${GN[lang][GR[x[0]]]}</small></th><td>${span([x[1], x[2]], lang)}</td></tr>`).join('');
      return `<h2>${f.weekday}, ${f.date}, ${nm(f.city, lang)}</h2>${fs}<dl class="key">${key.map(k => `<div${k[3] ? ` class="${k[3]}"` : ''}><dt>${k[0]}</dt><dd>${k[1].replace(/ (AM|PM)/g, '&nbsp;$1')}${k[2] ? ` <small>${k[2]}</small>` : ''}</dd></div>`).join('')}</dl><table>${rows.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>
<h2>${h ? 'चौघड़िया' : 'Choghadiya'}</h2><p class="m">${h ? 'शुभ, लाभ और अमृत अच्छे माने जाते हैं, चर सामान्य है। उद्वेग, काल और रोग में सावधानी मानी जाती है।' : 'Shubh, Labh and Amrit are considered good, Char is neutral. Udveg, Kaal and Rog are times of caution.'}</p><div class="two"><div><h3>${h ? 'दिन' : 'Day'}</h3><table>${C2(0)}</table></div><div><h3>${h ? 'रात' : 'Night'}</h3><table>${C2(1)}</table></div></div>`;
    }
    function qa(f, lang) { // direct answers in plain sentences
      const c = nm(f.city, lang), h = lang === 'hi', fs = f.fest.map(x => x.n).join(', ');
      return h ? [['आज कौन सी तिथि है?', `आज, ${f.date} (${f.weekday}) को ${f.month} मास, ${f.paksha} की ${f.tithi} तिथि है${f.tithiEnd ? `, जो ${f.tithiEnd} तक है` : ''}।`],
        [`आज ${c} में सूर्योदय और सूर्यास्त कितने बजे है?`, `${f.date} को ${c} में सूर्योदय ${clock(f.rise)} और सूर्यास्त ${clock(f.set)} पर है।`], [`आज ${c} में राहु काल कब है?`, `${f.date} को ${c} में राहु काल ${span(f.rahu, lang)} तक है।`],
        ['आज का शुभ मुहूर्त क्या है?', (f.abhijit ? `अभिजीत मुहूर्त ${span(f.abhijit, lang)} तक और ` : 'आज बुधवार है, इसलिए अभिजीत मुहूर्त नहीं माना जाता। ') + `ब्रह्म मुहूर्त ${span(f.brahma, lang)} तक है।`],
        ['आज कौन सा व्रत या त्योहार है?', fs ? `आज ${fs} है।` : `आज हमारी सूची में कोई बड़ा व्रत या त्योहार नहीं है। ${f.weekday} को परंपरा से ${f.deity} की पूजा की जाती है।`], ['आज कौन सा नक्षत्र है?', `आज सूर्योदय के समय ${f.nak} नक्षत्र है।`]]
        : [["What is today's tithi?", `Today, ${f.date} (${f.weekday}), is ${f.tithi} of ${f.paksha} in the month of ${f.month}${f.tithiEnd ? `, until ${f.tithiEnd}` : ''}.`],
        [`What time are sunrise and sunset in ${c} today?`, `On ${f.date}, sunrise in ${c} is at ${clock(f.rise)} and sunset at ${clock(f.set)}.`], [`When is Rahu Kaal in ${c} today?`, `On ${f.date}, Rahu Kaal in ${c} is ${span(f.rahu, lang)}.`],
        ['What is the shubh muhurat today?', (f.abhijit ? `Abhijit Muhurat is ${span(f.abhijit, lang)}. ` : 'Abhijit Muhurat is not taken on Wednesday. ') + `Brahma Muhurat is ${span(f.brahma, lang)}.`],
        ['Which vrat or festival is today?', fs ? `Today is ${fs}.` : `There is no major vrat or festival in our list today. ${f.weekday} is traditionally the day of ${f.deity}.`], ["What is today's nakshatra?", `The nakshatra at sunrise today is ${f.nak}.`]];
    }
    const src = (f, lang) => lang === 'hi' ? `<p class="m">अंतिम अपडेट: <time datetime="${f.day}">${f.date}</time>। गणना: डिजिटल भक्ति ऐप का अपना पंचांग, सूर्य और चंद्र की स्थिति से (लाहिड़ी अयनांश)। दूसरे शहरों का सूर्योदय और सूर्यास्त NOAA के सूत्र से।</p>`
      : `<p class="m">Last updated: <time datetime="${f.day}">${f.date}</time>. Worked out by the Digital Bhakti app's own panchang from the positions of the Sun and Moon (Lahiri ayanamsa). Sunrise and sunset of other cities use the NOAA formula.</p>`;
    const full = (f, lang, base) => table(f, lang, base) + src(f, lang) + `<section class="qa">${qa(f, lang).map((x, i) => `<details${i ? '' : ' open'}><summary><h3>${x[0]}</h3></summary><p>${x[1]}</p></details>`).join('')}</section>`;
    function cityTable(day, lang, base) {
      const h = lang === 'hi', L = base + (h ? '' : '/en');
      return `<table class="city"><tr><th>${h ? 'शहर' : 'City'}</th><th>${h ? 'सूर्योदय' : 'Sunrise'}</th><th>${h ? 'सूर्यास्त' : 'Sunset'}</th><th>${h ? 'राहु काल' : 'Rahu Kaal'}</th></tr>` + cities.map(c => { const f = facts(day, c.s, lang); return `<tr><td><a href="${L}/panchang/${c.s}/">${nm(c, lang)}</a></td><td>${clock(f.rise)}</td><td>${clock(f.set)}</td><td>${span(f.rahu, lang)}</td></tr>`; }).join('') + '</table>';
    }
    return { facts, table, full, qa, cityTable, src, at };
  }
  const api = { make, sun, clock, ist, add, CH: C, mins };
  if (typeof module !== 'undefined') { module.exports = api; return; }
  root.Panchang = api;
  // ---- in the page ----
  const me = document.currentScript, B = me.dataset.base, lang = document.documentElement.lang, hi = lang === 'hi', $ = i => document.getElementById(i), box = $('pan'), pick = $('city');
  Promise.all(['days', 'fest', 'cities'].map(n => fetch(B + '/' + n + '.json').then(r => r.json()))).then(([d, f, c]) => {
    const P = make(d, f, c); let day = ist().slice(0, 10), cs = me.dataset.city;
    function mark() { // the choghadiya running now
      const now = ist(), t = +now.slice(11, 13) * 60 + +now.slice(14, 16), today = now.slice(0, 10), base = day === today ? t : day === add(today, -1) ? t + 1440 : -1;
      document.querySelectorAll('#pan [data-a]').forEach(r => r.classList.toggle('now', base >= +r.dataset.a && base < +r.dataset.b));
      const k = $('clock'); if (k) k.textContent = clock(t).replace(/ (AM|PM)/, ':' + now.slice(17, 19) + ' $1');
      const run = $('running');
      if (run) { let D = today, F = P.facts(D, cs, lang), m = t; if (F && t < F.rise) { D = add(today, -1); F = P.facts(D, cs, lang) || F; m = t + 1440; }
        const x = F && F.ch.find(q => m >= q[1] && m < q[2]), g = P.facts(today, cs, lang), inn = a => a && t >= a[0] && t < a[1], also = g ? [[g.rahu, hi ? 'राहु काल' : 'Rahu Kaal'], [g.abhijit, hi ? 'अभिजीत मुहूर्त' : 'Abhijit Muhurat'], [g.brahma, hi ? 'ब्रह्म मुहूर्त' : 'Brahma Muhurat']].filter(q => inn(q[0])).map(q => q[1]) : [];
        run.textContent = x ? (hi ? 'अभी चौघड़िया: ' : 'Choghadiya now: ') + C[lang][x[0]] + (hi ? ', ' + clock(x[2]) + ' तक' : ', until ' + clock(x[2])) + (also.length ? (hi ? '। ' : '. ') + also.join(', ') + (hi ? ' भी चल रहा है' : ' is also running') : '') : ''; }
    }
    function show() { const F = P.facts(day, cs, lang); if (box) { if (F) box.innerHTML = day === ist().slice(0, 10) ? P.full(F, lang, B) : P.table(F, lang, B); else box.textContent = hi ? 'इस तारीख का पंचांग यहाँ नहीं है।' : 'No panchang here for this date.'; } if ($('date')) $('date').value = day; mark(); }
    const st = (id, fn) => { if ($(id)) $(id).addEventListener(id === 'date' || id === 'city' ? 'change' : 'click', fn); };
    st('pv', () => { day = add(day, -1); show(); }); st('nx', () => { day = add(day, 1); show(); }); st('td', () => { day = ist().slice(0, 10); show(); });
    st('date', e => { if (e.target.value) { day = e.target.value; show(); } });
    st('city', e => { cs = e.target.value; try { localStorage.setItem('db_city', cs); } catch (x) { } show(); });
    if (pick) { let v = null; try { v = localStorage.getItem('db_city'); } catch (x) { } if (v && me.dataset.keep === '1' && c.some(x => x.s === v)) cs = v; pick.value = cs; }
    const all = $('cities'); if (all) all.innerHTML = P.cityTable(day, lang, B);
    show(); setInterval(mark, 1000);
  }).catch(() => { });   // the page keeps the values written by the daily job
})(typeof self !== 'undefined' ? self : this);
