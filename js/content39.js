/* Kisötös – tartalom, 39. csomag: az egyetem 1-es tanterv maradéka.
   Sorozat monotonitása és korlátossága, torlódási pontok, gyökkritérium, összehasonlító kritérium,
   deriválhatóság és folytonosság, kritikus határérték-alakok, Rolle-tétel, trigonometrikus integrálok. */
(function (KO) {
  'use strict';
  var reg = KO.reg, num = KO.num, frac = KO.frac;
  function W(v, err, fb) { return { v: v, err: err, fb: fb }; }
  function L(why, how, rule, exMath, exSteps, warn, fig, cap) {
    var b = [{ t: 'p', h: 'Miért kell ez?', x: why }, { t: 'p', h: 'Hogyan gondolkodj?', x: how }, { t: 'rule', x: rule }];
    if (fig) b.push({ t: 'fig', fig: fig, cap: cap });
    return b.concat([{ t: 'steps', h: 'Kidolgozott példa', math: exMath, s: exSteps }, { t: 'warn', s: warn }]);
  }
  function topic(trackKey, group, id, name, pre, lesson) {
    KO.topics[id] = { name: name, pre: pre, lesson: lesson };
    var g = KO.tracks[trackKey].groups.filter(function (x) { return x.name === group; })[0];
    if (!g) throw new Error('Nincs ilyen témakör: ' + trackKey + ' / ' + group);
    g.ids.push(id);
  }
  function uniqW(list, ans) { var seen = {}; return list.filter(function (w) { var k = JSON.stringify(w.v); if (k === JSON.stringify(ans) || seen[k]) return false; seen[k] = 1; return true; }); }
  function ft(f) { return f.d === 1 ? num(f.n) : (f.n < 0 ? '−' : '') + '[[' + Math.abs(f.n) + '/' + f.d + ']]'; }
  function sgn(v) { return v < 0 ? '− ' + (-v) : '+ ' + v; }

  /* ---------- Monotonitás és korlátosság ---------- */
  var MON = ['szigorúan monoton növő', 'szigorúan monoton csökkenő', 'állandó', 'nem monoton'];
  topic('egyetem1', 'Sorozatok és sorok', 'u-sorozatmonoton', 'Sorozat monotonitása és korlátossága', ['u-hatarertek'],
    L('A monoton és korlátos sorozat mindig konvergens: ez a tétel sok határérték létezését bizonyítja, ezért a vizsgán gyakran kérik a monotonitás és a korlátok formális igazolását.',
      'A monotonitást az aₙ₊₁ − aₙ különbség előjeléből döntjük el: ha minden n-re pozitív, a sorozat szigorúan monoton növő, ha negatív, csökkenő. Törtes sorozatnál hozd közös nevezőre a különbséget: a nevező pozitív, így a számláló előjele dönt. Monoton növő sorozat legkisebb tagja az első tag (ez az alsó korlát, sőt az infimum), felső korlátja a határértéke (a szuprémum, amelyet nem ér el). Csökkenő sorozatnál fordítva.',
      'aₙ₊₁ − aₙ > 0 ∀n ⇒ szigorúan növő. [[pn + q/n + d]]-nél aₙ₊₁ − aₙ = [[pd − q/(n + d)(n + d + 1)]].',
      'aₙ = [[2n − 1/n + 1]]',
      ['aₙ₊₁ − aₙ = [[2 · 1 − (−1)/(n + 1)(n + 2)]] = [[3/(n + 1)(n + 2)]] > 0: szigorúan növő.', 'A legkisebb tag a₁ = [[1/2]], ez az infimum.', 'A határérték 2, ez a szuprémum; a sorozat korlátos, tehát konvergens.'],
      ['A határérték nem tagja a sorozatnak: a szuprémumot nem éri el.', 'A különbség előjelét minden n-re igazolni kell, nem elég néhány tagot kiszámolni.'],
      null, null));
  reg('u-sorozatmonoton', 'sorozatmonoton', 3, function (r) {
    var p, q, d, D;
    do { p = r.int(1, 5); q = r.int(-9, 9); d = r.int(1, 6); D = p * d - q; } while (D === 0);
    var kind = r.int(0, 2), up = D > 0, a1 = frac(p + q, 1 + d), math = 'aₙ = [[' + (p === 1 ? '' : p) + 'n ' + sgn(q) + '/n + ' + d + ']]', ans, wr, vt, prompt;
    if (kind === 0) {
      ans = up ? MON[0] : MON[1]; vt = 'text'; prompt = 'Milyen a sorozat monotonitása?';
      wr = MON.filter(function (m) { return m !== ans; }).map(function (m) { return W(m, 'elojel', 'Vizsgáld az aₙ₊₁ − aₙ különbség előjelét: a számlálója ' + num(D) + '.'); });
    } else if (kind === 1) {
      ans = a1; vt = 'frac'; prompt = 'Mennyi a sorozat ' + (up ? 'legkisebb' : 'legnagyobb') + ' tagja?';
      wr = uniqW([W(frac(p, 1), 'elmeleti-tevhit', 'A határérték (' + p + ') nem tagja a sorozatnak; ' + (up ? 'növő' : 'csökkenő') + ' sorozatnál az első tag a ' + (up ? 'legkisebb' : 'legnagyobb') + '.'), W(frac(2 * p + q, 2 + d), 'index-eltolas', 'Ez a második tag; az első tag a₁.'), W(frac(q, d), 'index-eltolas', 'Ez n = 0-nál lenne; a sorozat n = 1-gyel kezdődik.')], ans);
    } else {
      ans = p; vt = 'int'; prompt = 'Mennyi a sorozat ' + (up ? 'szuprémuma (legkisebb felső korlátja)' : 'infimuma (legnagyobb alsó korlátja)') + '?';
      wr = uniqW([W(Math.round((p + q) / (1 + d)) === p ? p + 1 : Math.round((p + q) / (1 + d)), 'elmeleti-tevhit', (up ? 'Növő' : 'Csökkenő') + ' sorozatnál az első tag a ' + (up ? 'legkisebb' : 'legnagyobb') + ' tag; a ' + (up ? 'szuprémum' : 'infimum') + ' a határérték.'), W(q, 'domin-tag', 'A határértéket a főegyütthatók hányadosa adja.'), W(p + 1, 'eggyel-el', 'A határérték [[' + p + 'n/n]] = ' + p + '.')], ans);
    }
    return {
      data: { p: p, q: q, d: d, kind: kind }, prompt: prompt, math: math, vtype: vt, kind: kind === 2 ? 'input' : 'choice', answer: ans, wrongs: wr,
      tips: ['aₙ₊₁ − aₙ = [[' + num(D) + '/(n + ' + d + ')(n + ' + (d + 1) + ')]], ennek előjele ' + (up ? 'pozitív' : 'negatív') + '.', 'A sorozat szigorúan monoton ' + (up ? 'növő' : 'csökkenő') + ', a₁ = ' + ft(a1) + ', a határérték ' + p + '.', kind === 0 ? 'Monotonitás: ' + ans + '.' : kind === 1 ? 'A ' + (up ? 'legkisebb' : 'legnagyobb') + ' tag a₁ = ' + ft(a1) + '.' : (up ? 'Szuprémum' : 'Infimum') + ': ' + p + '.'],
      solution: 'A sorozat szigorúan monoton ' + (up ? 'növő' : 'csökkenő') + '; a₁ = ' + ft(a1) + ', határértéke ' + p + '.'
    };
  });

  /* ---------- Torlódási pontok ---------- */
  function setS(a) { return '{' + a.slice().sort(function (x, y) { return x - y; }).map(num).join('; ') + '}'; }
  topic('egyetem1', 'Sorozatok és sorok', 'u-torlodasi', 'Torlódási pontok, Bolzano–Weierstrass-tétel', ['u-cauchy'],
    L('A nem konvergens sorozatok viselkedését a torlódási pontok írják le; a Bolzano–Weierstrass-tétel szerint minden korlátos sorozatnak van konvergens részsorozata, vagyis legalább egy torlódási pontja.',
      'Egy szám torlódási pontja a sorozatnak, ha bármely kis környezetében a sorozatnak végtelen sok tagja van; ezzel egyenértékű, hogy van hozzá tartó részsorozat. A legnagyobb torlódási pont a limesz szuperior, a legkisebb a limesz inferior; a sorozat pontosan akkor konvergens, ha ez a kettő egyenlő (és véges). Gyakorlatban: bontsd a sorozatot részsorozatokra (például páros és páratlan indexek, vagy n maradéka szerint 4 részre), és számold ki mindegyik határértékét.',
      'Bolzano–Weierstrass: korlátos sorozatnak van konvergens részsorozata. lim sup = legnagyobb, lim inf = legkisebb torlódási pont.',
      'aₙ = (−1)ⁿ · 3 + [[1/n]]',
      ['Páros n: aₙ = 3 + [[1/n]] → 3.', 'Páratlan n: aₙ = −3 + [[1/n]] → −3.', 'A torlódási pontok: {−3; 3}; lim sup = 3, lim inf = −3, a sorozat divergens.'],
      ['Az [[1/n]] tag nullához tart, nem befolyásolja a torlódási pontokat.', 'A torlódási pont nem feltétlenül tagja a sorozatnak.'],
      null, null));
  reg('u-torlodasi', 'torlodasi', 3, function (r) {
    var p = r.int(1, 5), q = r.int(-4, 4), c = r.int(1, 5), cosv = r.next() < 0.45, askSup = r.next() < 0.3;
    var pts = cosv ? [q - p, q, q + p] : [q - p, q + p];
    var math = 'aₙ = ' + (q ? num(q) + ' ' : '') + (q ? (cosv ? '+ ' : '+ ') : '') + (p === 1 ? '' : p + ' · ') + (cosv ? 'cos([[nπ/2]])' : '(−1)ⁿ') + ' + [[' + c + '/n]]';
    var ans, wr, vt;
    if (askSup) { ans = q + p; vt = 'int'; wr = uniqW([W(q - p, 'min-max', 'Ez a legkisebb torlódási pont (lim inf).'), W(q, 'elmeleti-tevhit', 'A részsorozatok határértékei közül a legnagyobb kell.'), W(q + p + c, 'reszleges-szamolas', 'A [[' + c + '/n]] tag nullához tart.')], ans); }
    else {
      ans = setS(pts); vt = 'text';
      wr = uniqW([W(setS([q]), 'elmeleti-tevhit', 'A sorozat nem konvergens: a részsorozatok határértéke különböző.'), W(setS(cosv ? [q - p, q + p] : [q - p, q, q + p]), 'reszleges-szamolas', cosv ? 'Páratlan n-re cos([[nπ/2]]) = 0, így ' + num(q) + ' is torlódási pont.' : 'A (−1)ⁿ csak ±1 lehet.'), W(setS(pts.map(function (v) { return v + c; })), 'reszleges-szamolas', 'A [[' + c + '/n]] tag nullához tart, nem tolja el a határértékeket.')], ans);
    }
    return {
      data: { p: p, q: q, c: c, cosv: cosv, askSup: askSup }, prompt: askSup ? 'Mennyi a sorozat limesz szuperiorja (legnagyobb torlódási pontja)?' : 'Mik a sorozat torlódási pontjai?', math: math, vtype: vt, kind: askSup ? 'input' : 'choice', answer: ans, wrongs: wr,
      tips: [cosv ? 'Bontsd négy részsorozatra n maradéka szerint: cos([[nπ/2]]) értéke 0, −1, 0, 1.' : 'Bontsd páros és páratlan indexű részsorozatra.', 'A [[' + c + '/n]] tag nullához tart; a részsorozatok határértékei: ' + pts.map(num).join(', ') + '.', askSup ? 'lim sup = ' + num(q + p) + '.' : 'A torlódási pontok: ' + ans + '.'],
      solution: 'A torlódási pontok: ' + setS(pts) + '; lim sup = ' + num(q + p) + '.'
    };
  });

  /* ---------- Gyökkritérium ---------- */
  var GYK = ['konvergens', 'divergens', 'a gyökkritérium nem dönt'];
  topic('egyetem1', 'Sorozatok és sorok', 'u-gyokkrit', 'Cauchy-féle gyökkritérium', ['u-hanyadoskrit'],
    L('Ha a sor tagja n-edik hatvány (például ([[2n + 1/3n]])ⁿ), a hányadoskritérium nehézkes, a gyökkritérium viszont azonnal eredményt ad.',
      'A Σaₙ sorra számold ki L = lim ⁿ√|aₙ| értékét. Ha L < 1, a sor (abszolút) konvergens; ha L > 1, divergens (a tagok nem tartanak 0-hoz); ha L = 1, a kritérium nem dönt, más módszer kell. Ha aₙ = (bₙ)ⁿ, akkor ⁿ√|aₙ| = |bₙ|, így elég bₙ határértékét kiszámolni. Hasznos: ⁿ√(nᵏ) → 1 minden rögzített k-ra.',
      'L = lim ⁿ√|aₙ|: L < 1 ⇒ konvergens, L > 1 ⇒ divergens, L = 1 ⇒ nem dönt.',
      'Σ ([[2n + 1/3n − 1]])ⁿ',
      ['ⁿ√(aₙ) = [[2n + 1/3n − 1]].', 'Ennek határértéke L = [[2/3]].', 'L < 1, tehát a sor konvergens.'],
      ['L = 1 esetén nem lehet következtetni (például Σ[[1/n]] divergens, Σ[[1/n^2]] konvergens).', 'ⁿ√(nᵏ) → 1, nem nᵏ⁄ⁿ marad.'],
      null, null));
  reg('u-gyokkrit', 'gyokkrit', 3, function (r) {
    var t = r.int(0, 1), askL = r.next() < 0.5, a, b, c, d, k, B, L, math;
    if (t === 0) { do { a = r.int(1, 6); c = r.int(1, 6); } while (askL && a === c); b = r.int(-5, 5); d = r.int(-5, 5); if (c + d <= 0) d = 1 - c + r.int(0, 3); L = frac(a, c); math = 'Σ ([[' + (a === 1 ? '' : a) + 'n ' + sgn(b) + '/' + (c === 1 ? '' : c) + 'n ' + sgn(d) + ']])ⁿ'; }
    else { k = r.int(1, 4); B = r.pick([2, 3, 4, 5]); var up = r.next() < 0.4; L = up ? frac(B, 1) : frac(1, B); math = up ? 'Σ [[' + B + '^n/n^' + k + ']]' : 'Σ [[n^' + k + '/' + B + '^n]]'; }
    var dec = L.n < L.d ? GYK[0] : L.n > L.d ? GYK[1] : GYK[2], ans, wr;
    if (askL) {
      ans = L; wr = uniqW([W(frac(L.d, L.n), 'reciprok', 'Fordítva: a számláló főegyütthatója kerül a számlálóba.'), W(frac(1, 1), 'elmeleti-tevhit', t === 0 ? 'ⁿ√ a hatványt eltünteti: ' + 'a zárójelben lévő tört határértéke kell.' : 'ⁿ√(nᵏ) → 1, de a ' + B + 'ⁿ n-edik gyöke ' + B + '.'), W(t === 0 ? frac(a + b, c + d) : frac(k, B), 'reszleges-szamolas', t === 0 ? 'Ez n = 1-nél a tört értéke; a határérték kell.' : 'ⁿ√(nᵏ) határértéke 1, nem k.')], ans);
    } else { ans = dec; wr = GYK.filter(function (g) { return g !== ans; }).map(function (g) { return W(g, 'elmeleti-tevhit', 'L = ' + ft(L) + '; L < 1 konvergens, L > 1 divergens, L = 1 esetén nem dönt.'); }); }
    return {
      data: { t: t, a: a, b: b, c: c, d: d, k: k, B: B, L: L, askL: askL }, prompt: askL ? 'Mennyi L = lim ⁿ√(aₙ) a sorra?' : 'Mit mond a gyökkritérium a sorról?', math: math, vtype: askL ? 'frac' : 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: [t === 0 ? 'ⁿ√(aₙ) a zárójelben lévő tört.' : 'ⁿ√(nᵏ) → 1, és ⁿ√(' + B + 'ⁿ) = ' + B + '.', t === 0 ? 'A tört határértéke a főegyütthatók hányadosa.' : 'ⁿ√(aₙ) határértéke tehát ' + (L.n > L.d ? B : '[[1/' + B + ']]') + '.', askL ? 'L = ' + ft(L) + '.' : (dec === GYK[2] ? 'L = 1: a kritérium nem dönt.' : 'L ' + (L.n < L.d ? '<' : '>') + ' 1: a sor ' + dec + '.')],
      solution: 'L = ' + ft(L) + ', a sor ' + (dec === GYK[2] ? 'konvergenciájáról a gyökkritérium nem dönt' : dec) + '.'
    };
  });

  /* ---------- Összehasonlító kritérium ---------- */
  function serT(it) {
    var k = it.k;
    switch (it.t) {
      case 'n2k': return 'Σ [[1/n^2 + ' + k + ']]';
      case 'n32': return 'Σ [[1/n√(n) + ' + k + ']]';
      case 'geo': return 'Σ [[1/' + k + '^n + n]]';
      case 'n3': return 'Σ [[n/n^3 + ' + k + ']]';
      case 'nk': return 'Σ [[1/n + ' + k + ']]';
      case 'sq': return 'Σ [[1/√(n + ' + k + ')]]';
      case 'lin': return 'Σ [[1/' + k + 'n − 1]]';
      case 'quad': return 'Σ [[n/n^2 + ' + k + ']]';
      default: return 'Σ [[ln(n + ' + k + ')/n]]';
    }
  }
  var CONV = ['n2k', 'n32', 'geo', 'n3'], DIV = ['nk', 'sq', 'lin', 'quad', 'ln'];
  topic('egyetem1', 'Sorozatok és sorok', 'u-osszehasonlito', 'Majoráns és minoráns kritérium', ['u-psor'],
    L('Sok sor tagjai bonyolultak, de „nagyjából” egy ismert sorra hasonlítanak; az összehasonlító kritériummal a jól ismert Σ[[1/n^p]] és a mértani sor konvergenciáját visszük át rájuk.',
      'Ha 0 ≤ aₙ ≤ bₙ és Σbₙ konvergens, akkor Σaₙ is (konvergens majoráns). Ha aₙ ≥ bₙ ≥ 0 és Σbₙ divergens, akkor Σaₙ is (divergens minoráns). A határérték-alak egyszerűbb: ha [[aₙ/bₙ]] pozitív véges számhoz tart, a két sor egyszerre konvergens vagy divergens. Ehhez nézd meg, milyen hatványként viselkedik a tag nagy n-re: [[1/n^2 + 5]] ≈ [[1/n^2]] (konvergens), [[n/n^2 + 3]] ≈ [[1/n]] (divergens). A Σ[[1/n^p]] sor pontosan p > 1 esetén konvergens.',
      'Σ[[1/n^p]] konvergens ⟺ p > 1. 0 ≤ aₙ ≤ bₙ: Σbₙ konv. ⇒ Σaₙ konv.; Σaₙ div. ⇒ Σbₙ div.',
      'Σ [[n/n^3 + 4]]',
      ['Nagy n-re [[n/n^3 + 4]] ≈ [[1/n^2]].', 'Pontosan: [[n/n^3 + 4]] < [[n/n^3]] = [[1/n^2]], és Σ[[1/n^2]] konvergens.', 'A majoráns kritérium szerint a sor konvergens.'],
      ['A tagok nullához tartása nem elég a konvergenciához (Σ[[1/n]] divergens).', 'Majoránssal csak konvergenciát, minoránssal csak divergenciát lehet igazolni.'],
      null, null));
  reg('u-osszehasonlito', 'osszehasonlito', 3, function (r) {
    var negQ = r.next() < 0.4, mk = function (t) { return { t: t, k: t === 'geo' ? r.int(2, 5) : t === 'lin' ? r.int(2, 5) : r.int(1, 9) }; };
    var ansIt = mk(r.pick(negQ ? DIV : CONV)), others = r.shuffle((negQ ? CONV : DIV).slice()).slice(0, 3).map(mk);
    var ans = serT(ansIt);
    var HINT = { n2k: '≈ [[1/n^2]]', n32: '≈ [[1/n^(3/2)]]', geo: 'mértani sorral becsülhető', n3: '≈ [[1/n^2]]', nk: '≈ [[1/n]]', sq: '≈ [[1/√(n)]]', lin: '≈ [[1/n]]', quad: '≈ [[1/n]]', ln: '≥ [[1/n]]' };
    return {
      data: { neg: negQ, ans: ansIt, items: others }, prompt: negQ ? 'Melyik sor divergens?' : 'Melyik sor konvergens?', vtype: 'text', kind: 'choice', answer: ans,
      wrongs: others.map(function (it) { return W(serT(it), 'elmeleti-tevhit', 'Nagy n-re a tag ' + HINT[it.t] + ', ezért a sor ' + (negQ ? 'konvergens.' : 'divergens.')); }),
      tips: ['Nézd meg, milyen hatványként viselkedik a tag nagy n-re.', 'Σ[[1/n^p]] pontosan p > 1 esetén konvergens; a mértani sor q < 1 esetén.', (negQ ? 'Divergens: ' : 'Konvergens: ') + ans + ' (a tag ' + HINT[ansIt.t] + ').'],
      solution: ans + ': a tag ' + HINT[ansIt.t] + ', ezért ' + (negQ ? 'divergens' : 'konvergens') + '.'
    };
  });

  /* ---------- Deriválhatóság és folytonosság ---------- */
  var DST = ['folytonos és deriválható', 'folytonos, de nem deriválható', 'nem folytonos (így nem is deriválható)'];
  topic('egyetem1', 'Differenciálszámítás', 'u-derivalhato', 'Deriválhatóság és folytonosság', ['u-folytonosparameter', 'u-derivalt'],
    L('A deriválhatóság erősebb a folytonosságnál: a „törés” (például |x| a 0-ban) folytonos, de nincs érintője. Ezt kell látni a függvényvizsgálatnál és az összeillesztett függvényeknél.',
      'Ha f deriválható egy pontban, ott folytonos is; fordítva nem igaz. Egy pontban deriválható, ha a bal és jobb oldali derivált létezik és egyenlő. Összeillesztett (több képlettel megadott) függvénynél a csatlakozási pontban két feltétel kell: a két képlet ugyanazt az értéket adja (folytonosság), és a deriváltjaik is egyenlők (deriválhatóság). Abszolútértékes függvénynél a „csúcsban” általában törés van.',
      'f deriválható x₀-ban ⇒ f folytonos x₀-ban. Összeillesztésnél: f₁(a) = f₂(a) és f₁′(a) = f₂′(a).',
      'f(x) = x², ha x < 1;  f(x) = mx + b, ha x ≥ 1',
      ['Deriváltak egyezése: 2 · 1 = m, tehát m = 2.', 'Folytonosság: 1² = m · 1 + b, tehát b = 1 − 2 = −1.', 'm = 2, b = −1 esetén f deriválható az 1-ben.'],
      ['A folytonosság önmagában nem elég a deriválhatósághoz.', 'Mindkét feltételt (érték és derivált) ugyanabban a pontban kell felírni.'],
      null, null));
  reg('u-derivalhato', 'derivalhato', 3, function (r) {
    var a = r.int(-3, 3), kind = r.int(0, 2), xa = a === 0 ? 'x' : 'x ' + sgn(-a);
    if (kind < 2) {
      var m = 2 * a, b = -a * a, ans = kind === 0 ? m : b;
      var wr = uniqW(kind === 0 ? [W(a * a, 'nem-derivalt', 'A deriváltakat kell egyenlővé tenni: (x²)′ = 2x.'), W(a, 'reszleges-szamolas', '(x²)′ = 2x, az x = ' + num(a) + ' helyen ' + num(2 * a) + '.'), W(m + 1, 'eggyel-el', 'Számold újra: m = 2 · ' + KO.par(a) + '.')] : [W(a * a, 'reszleges-szamolas', 'b = a² − m · a, ahol m = ' + num(m) + '.'), W(a * a + m * a, 'elojel', 'b = ' + num(a * a) + ' − ' + KO.par(m) + ' · ' + KO.par(a) + '.'), W(0, 'elmeleti-tevhit', 'A folytonosság feltételéből számold ki b-t.')], ans);
      return {
        data: { kind: kind, a: a }, prompt: 'Mennyi ' + (kind === 0 ? 'm' : 'b') + ' értéke, ha f deriválható az x = ' + num(a) + ' helyen?', math: 'f(x) = x^2, ha x < ' + num(a) + ';   f(x) = mx + b, ha x ≥ ' + num(a), vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
        tips: ['Deriválhatóság: a deriváltak egyezzenek: 2 · ' + KO.par(a) + ' = m, tehát m = ' + num(m) + '.', 'Folytonosság: ' + KO.par(a) + '² = m · ' + KO.par(a) + ' + b.', kind === 0 ? 'm = ' + num(m) + '.' : 'b = ' + num(a * a) + ' − ' + KO.par(m * a) + ' = ' + num(b) + '.'],
        solution: 'm = ' + num(m) + ', b = ' + num(b) + '.'
      };
    }
    var t = r.int(0, 3), F = ['|' + xa + '|', '(' + xa + ') · |' + xa + '|', '[[|' + xa + '|/' + xa + ']], ha x ≠ ' + num(a) + ';   f(' + num(a) + ') = 0', '³√(' + xa + ')'][t];
    var ans2 = [DST[1], DST[0], DST[2], DST[1]][t];
    var why = ['Az x = ' + num(a) + ' helyen törés van: a bal oldali derivált −1, a jobb oldali 1.', 'A bal és jobb oldali derivált is 0, így deriválható.', 'A bal oldali határérték −1, a jobb oldali 1: ugrás van.', 'Folytonos, de az érintő függőleges: a derivált végtelen.'][t];
    return {
      data: { kind: 2, a: a, t: t }, prompt: 'Milyen az f függvény az x = ' + num(a) + ' helyen?', math: 'f(x) = ' + F, vtype: 'text', kind: 'choice', answer: ans2,
      wrongs: DST.filter(function (s) { return s !== ans2; }).map(function (s) { return W(s, 'elmeleti-tevhit', why); }),
      tips: ['Először a folytonosságot nézd: egyezik-e a két oldali határérték a függvényértékkel?', 'Utána a bal és jobb oldali deriváltat hasonlítsd össze.', why],
      solution: ans2 + '. ' + why
    };
  });

  /* ---------- Kritikus határérték-alakok ---------- */
  topic('egyetem1', 'Függvények határértéke', 'u-kritikusalak', 'Határérték-alakok: 0 · ∞ és ∞ − ∞', ['u-lhopital', 'u-egyhatvany'],
    L('A L’Hôpital-szabály csak [[0/0]] vagy [[∞/∞]] alakra alkalmazható; a 0 · ∞ és ∞ − ∞ alakokat előbb át kell írni. Ezek a vizsgán gyakoriak.',
      'A 0 · ∞ alakot törtté alakítjuk: f · g = f : [[1/g]], így [[0/0]] alakú lesz (például x · sin([[a/x]]) a t = [[1/x]] helyettesítéssel [[sin(at)/t]] alakú, ami a-hoz tart). A √(…) − x típusú ∞ − ∞ alakot a konjugálttal bővítjük: (√A − √B) = [[A − B/√A + √B]]. Az x · ln x típusú alaknál felhasználjuk, hogy a hatványfüggvény gyorsabban tart 0-hoz, mint ahogy a logaritmus a végtelenbe.',
      '0 · ∞ → törtté írás, ∞ − ∞ → közös nevező vagy konjugálttal bővítés; lim (x → 0⁺) xᵏ · ln x = 0.',
      'lim (x → ∞) (√(x² + 6x) − x)',
      ['Bővítünk a konjugálttal: [[x^2 + 6x − x^2/√(x^2 + 6x) + x]] = [[6x/√(x^2 + 6x) + x]].', 'x-szel osztva: [[6/√(1 + 6/x) + 1]].', 'A határérték [[6/2]] = 3.'],
      ['∞ − ∞ nem 0: ki kell számolni.', '0 · ∞ sem 0 automatikusan.'],
      null, null));
  reg('u-kritikusalak', 'kritikusalak', 3, function (r) {
    var t = r.int(0, 4), a = r.int(1, 9), b = r.int(1, 5), ans, math, tips, wr;
    if (t === 0) { ans = frac(a, b); math = 'lim (x → ∞) x · sin([[' + a + '/' + (b === 1 ? '' : b) + 'x]])'; tips = ['0 · ∞ alak: t = [[1/x]] → 0 helyettesítéssel törtté írjuk.', 'Így [[sin(ct)/t]] alakot kapunk, ahol c = ' + ft(frac(a, b)) + ', és ez c-hez tart.', 'A határérték ' + ft(ans) + '.']; }
    else if (t === 1) { ans = frac(a, b); math = 'lim (x → ∞) x · (e^([[' + a + '/' + (b === 1 ? '' : b) + 'x]]) − 1)'; tips = ['0 · ∞ alak: t = [[1/x]] → 0 helyettesítéssel [[e^(ct) − 1/t]], ahol c = ' + ft(frac(a, b)) + '.', '[[e^(ct) − 1/t]] → c (L’Hôpital vagy nevezetes határérték).', 'A határérték ' + ft(ans) + '.']; }
    else if (t === 2) { ans = frac(a, 2); math = 'lim (x → ∞) (√(x^2 + ' + (a === 1 ? '' : a) + 'x) − x)'; tips = ['∞ − ∞ alak: bővíts a konjugálttal.', '[[' + (a === 1 ? '' : a) + 'x/√(x^2 + ' + (a === 1 ? '' : a) + 'x) + x]], és x-szel osztva a nevező 2-höz tart.', 'A határérték ' + ft(ans) + '.']; }
    else if (t === 3) { var c = r.int(1, 9); if (c === a) c = a === 9 ? 1 : a + 1; ans = frac(a - c, 2); math = 'lim (x → ∞) (√(x^2 + ' + (a === 1 ? '' : a) + 'x) − √(x^2 + ' + (c === 1 ? '' : c) + 'x))'; b = c; tips = ['∞ − ∞ alak: bővíts a két gyök összegével.', 'A számláló ' + num(a - c) + 'x, a nevező kb. 2x.', 'A határérték ' + ft(ans) + '.']; }
    else { var k = r.int(1, 3); b = k; ans = frac(0, 1); math = 'lim (x → 0⁺) x' + (k === 1 ? '' : '^' + k) + ' · ln x'; tips = ['0 · (−∞) alak: írd át [[ln x/x^(−' + k + ')]] alakba.', 'L’Hôpital: a deriváltak hányadosa (1 : x) : (−' + k + 'x^(−' + (k + 1) + ')) = −[[x^' + k + '/' + k + ']] → 0.', 'A határérték 0.']; }
    var wrs = t === 4 ? [W(frac(-1, 1), 'hatarozatlan', 'A hatványfüggvény gyorsabban tart 0-hoz, mint ahogy ln x a −∞-be.'), W(frac(1, 1), 'hatarozatlan', 'Írd át törtté, és alkalmazd a L’Hôpital-szabályt.'), W(frac(-b, 1), 'reszleges-szamolas', 'A deriválás után még x → 0⁺ határértéket kell venni.')]
      : [W(frac(0, 1), 'hatarozatlan', t >= 2 ? '∞ − ∞ nem feltétlenül 0: bővíts a konjugálttal.' : '0 · ∞ nem feltétlenül 0: írd át törtté.'), W(t === 2 ? frac(a, 1) : t === 3 ? frac(a - b, 1) : frac(b, a), t >= 2 ? 'felezes-elmaradt' : 'reciprok', t >= 2 ? 'A nevező 2x-hez hasonlít (két tag), ezért 2-vel osztani kell.' : 'Fordítva: a határérték ' + ft(ans) + ' alakú.'), W(frac(1, 1), 'hatarozatlan', 'Számold ki pontosan: átírás után alkalmazd a nevezetes határértéket.')];
    wr = uniqW(wrs, ans);
    return { data: { t: t, a: a, b: b }, prompt: 'Mennyi a határérték?', math: math, vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr, tips: tips, solution: tips[1] + ' ' + tips[2] };
  });

  /* ---------- Rolle-tétel ---------- */
  function polyT(cs) { var s = '', i, pw = ['', 'x', 'x^2', 'x^3']; for (i = 3; i >= 0; i--) { var c = cs[i]; if (!c) continue; var ab = Math.abs(c), body = i === 0 ? String(ab) : (ab === 1 ? '' : ab) + pw[i]; s += s === '' ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body; } return s || '0'; }
  topic('egyetem1', 'Differenciálszámítás', 'u-rolle', 'Rolle-tétel', ['u-lagrangekozep'],
    L('A Rolle-tétel a középértéktételek alapja: ebből jön a Lagrange- és a Cauchy-féle középértéktétel, és sok egyenlet gyökeinek számát is ezzel becsüljük.',
      'Ha f folytonos [a; b]-n, deriválható (a; b)-n, és f(a) = f(b), akkor van olyan ξ ∈ (a; b), ahol f′(ξ) = 0: a grafikonnak van vízszintes érintője. A ξ megkereséséhez először ellenőrizd, hogy f(a) = f(b), majd oldd meg az f′(x) = 0 egyenletet, és válaszd ki az intervallum belsejébe eső megoldást. A Cauchy-féle középértéktétel két függvényre általánosít: [[f′(ξ)/g′(ξ)]] = [[f(b) − f(a)/g(b) − g(a)]].',
      'f ∈ C[a; b], deriválható (a; b)-n, f(a) = f(b) ⇒ ∃ξ ∈ (a; b): f′(ξ) = 0.',
      'f(x) = x³ − 6x² + 9x a [0; 3] intervallumon',
      ['f(0) = 0 és f(3) = 27 − 54 + 27 = 0: teljesül a feltétel.', 'f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3).', 'A belső megoldás ξ = 1 (a 3 végpont, nem jó).'],
      ['A végpontban lévő megoldás nem megfelelő ξ: a nyílt intervallumból kell.', 'Ellenőrizd az f(a) = f(b) feltételt.'],
      null, null));
  reg('u-rolle', 'rolle', 3, function (r) {
    var t = r.int(0, 2), a = r.int(1, 9), cs, lo, hi, xi, xiOther;
    if (t === 0) { cs = [0, a * a, -2 * a, 1]; lo = 0; hi = a; xi = frac(a, 3); xiOther = frac(a, 1); }
    else if (t === 1) { cs = [0, 0, -a, 1]; lo = 0; hi = a; xi = frac(2 * a, 3); xiOther = frac(0, 1); }
    else { var p = r.int(-5, 3); hi = p + r.int(1, 6); lo = p; cs = [r.int(-5, 5), -(lo + hi), 1, 0]; xi = frac(lo + hi, 2); xiOther = frac(lo, 1); }
    var wr = uniqW([W(xiOther, 'vegpont-hiba', 'Ez az f′(x) = 0 másik megoldása, de nem belső pontja az intervallumnak (vagy végpont).'), W(frac(lo + hi, 2), 'elmeleti-tevhit', 'A ξ nem mindig az intervallum közepe: az f′(x) = 0 egyenletből kell kiszámolni.'), W(frac(2 * xi.n, xi.d), 'reszleges-szamolas', 'Számold újra az f′(x) = 0 egyenlet gyökeit.'), W(frac(hi, 2) , 'elmeleti-tevhit', 'Az f′(x) = 0 egyenletet kell megoldani.')], xi).slice(0, 3);
    var der = [cs[1], 2 * cs[2], 3 * cs[3], 0];
    return {
      data: { cs: cs, lo: lo, hi: hi }, prompt: 'Melyik ξ ∈ (' + num(lo) + '; ' + num(hi) + ') pontra igaz a Rolle-tétel, azaz f′(ξ) = 0?', math: 'f(x) = ' + polyT(cs), vtype: 'frac', kind: 'choice', answer: xi, wrongs: wr,
      tips: ['Ellenőrizd: f(' + num(lo) + ') = f(' + num(hi) + ').', 'f′(x) = ' + polyT(der) + '; oldd meg az f′(x) = 0 egyenletet.', 'A belső megoldás ξ = ' + ft(xi) + '.'],
      solution: 'f′(x) = ' + polyT(der) + ' = 0, a (' + num(lo) + '; ' + num(hi) + ') intervallumba eső gyök ξ = ' + ft(xi) + '.'
    };
  });

  /* ---------- Trigonometrikus integrálok ---------- */
  var UP = { 1: '(π)', 2: '(π/2)' };
  topic('egyetem1', 'Integrálszámítás', 'u-trigint', 'Trigonometrikus függvények integrálása', ['u-helyettesites', 'm-koszinuszketszeres'],
    L('Rezgések, váltakozó áram teljesítménye vagy Fourier-sorok számolásánál folyton sin²x, sin x · cos x és hasonló integrálok jönnek elő.',
      'A szögfüggvények négyzeteit a kétszeres szög képletével „linearizáljuk”: sin²x = [[1 − cos 2x/2]], cos²x = [[1 + cos 2x/2]]. A sin x · cos x = [[sin 2x/2]] azonosság szintén segít. Páratlan kitevőnél (például sin³x) leválasztunk egy tényezőt, és u = cos x helyettesítést alkalmazunk: sin³x = (1 − cos²x) · sin x. Racionális törtfüggvényeknél az univerzális t = tg [[x/2]] helyettesítés mindig célravezető: sin x = [[2t/1 + t^2]], cos x = [[1 − t^2/1 + t^2]], dx = [[2/1 + t^2]]dt.',
      'sin²x = [[1 − cos 2x/2]],  cos²x = [[1 + cos 2x/2]],  sin x cos x = [[sin 2x/2]];  t = tg [[x/2]].',
      '∫₀^(π) sin²x dx',
      ['sin²x = [[1 − cos 2x/2]].', '∫₀^(π) [[1 − cos 2x/2]] dx = [[x/2]] − [[sin 2x/4]] |₀^(π).', '= [[π/2]] − 0 = [[π/2]].'],
      ['sin²x integrálja nem [[sin^3 x/3]]: ez csak u = sin x helyettesítéssel és cos x tényezővel működne.', 'A cos 2x tag egész periódusokon 0-t ad.'],
      null, null));
  reg('u-trigint', 'trigint', 3, function (r) {
    var t = r.int(0, 3), k, ans, math, wr, tips, up;
    if (t === 0) { k = r.int(1, 3); up = r.pick([1, 2]); var f = r.pick(['sin', 'cos']); ans = up === 1 ? '[[π/2]]' : '[[π/4]]'; math = '∫₀^' + UP[up] + ' ' + f + '^2(' + (k === 1 ? '' : k) + 'x) dx';
      wr = [W(up === 1 ? 'π' : '[[π/2]]', 'felezes-elmaradt', 'A linearizálásnál 2-vel osztani kell: [[1 ∓ cos(2kx)/2]].'), W('0', 'elmeleti-tevhit', 'A négyzet nemnegatív, az integrál nem lehet 0.'), W(up === 1 ? '[[π/4]]' : '[[π/8]]', 'reszleges-szamolas', 'Számold újra: a konstans tag integrálja [[x/2]].')];
      tips = [(f === 'sin' ? 'sin²' : 'cos²') + '(kx) = [[1 ' + (f === 'sin' ? '−' : '+') + ' cos(2kx)/2]].', 'A cos(' + 2 * k + 'x) tag integrálja a határok között 0.', 'Marad [[1/2]] · ' + (up === 1 ? 'π' : '[[π/2]]') + ' = ' + ans + '.'];
      k = { k: k, up: up, f: f };
    } else if (t === 1) { ans = '[[1/2]]'; math = '∫₀^(π/2) sin x · cos x dx'; wr = [W('1', 'felezes-elmaradt', 'sin x cos x = [[sin 2x/2]]: a [[1/2]] szorzó megmarad.'), W('0', 'elmeleti-tevhit', 'Az integrandus pozitív a (0; [[π/2]]) intervallumon.'), W('[[π/4]]', 'kerdes-felreertes', 'Az eredményben nincs π: u = sin x helyettesítéssel ∫₀¹ u du.')]; tips = ['u = sin x, du = cos x dx.', '∫₀¹ u du = [[u^2/2]] |₀¹.', 'Az eredmény [[1/2]].']; k = { k: 1 }; }
    else if (t === 2) { k = r.int(1, 5); ans = k % 2 ? ft(frac(2, k)) : '0'; math = '∫₀^(π) sin(' + (k === 1 ? '' : k) + 'x) dx'; wr = [W(k % 2 ? '0' : ft(frac(2, k)), 'elojel', 'cos(' + k + 'π) = ' + (k % 2 ? '−1' : '1') + '.'), W(ft(frac(1, k)), 'reszleges-szamolas', '[−[[cos(' + k + 'x)/' + k + ']]]₀^(π) = [[1 − cos(' + k + 'π)/' + k + ']].'), W(ft(frac(2 * k, 1)), 'belso-derivalt', 'A belső függvény deriváltjával osztani kell, nem szorozni.')]; tips = ['∫ sin(kx) dx = −[[cos(kx)/k]].', '[[1 − cos(' + k + 'π)/' + k + ']], és cos(' + k + 'π) = ' + (k % 2 ? '−1' : '1') + '.', 'Az eredmény ' + ans + '.']; k = { k: k }; }
    else { var g = r.pick(['sin', 'cos']); ans = '[[2/3]]'; math = '∫₀^(π/2) ' + g + '^3 x dx'; wr = [W('[[1/4]]', 'integral-derivalt', g + '³x integrálja nem [[' + g + '^4 x/4]]: helyettesítés kell.'), W('[[1/3]]', 'reszleges-szamolas', '(1 − u²)-et kell integrálni 0-tól 1-ig: 1 − [[1/3]].'), W('[[3π/16]]', 'kerdes-felreertes', 'Páratlan kitevőnél az eredményben nincs π.')]; tips = [g + '³x = (1 − ' + (g === 'sin' ? 'cos' : 'sin') + '²x) · ' + g + ' x; u = ' + (g === 'sin' ? 'cos' : 'sin') + ' x.', '∫₀¹ (1 − u²) du = 1 − [[1/3]].', 'Az eredmény [[2/3]].']; k = { g: g }; }
    return { data: { t: t, p: k, math: math }, prompt: 'Mennyi az integrál értéke?', math: math, vtype: 'text', kind: 'choice', answer: ans, wrongs: uniqW(wr, ans), tips: tips, solution: tips[1] + ' ' + tips[2] };
  });

  KO.regroup();
})(globalThis.KO = globalThis.KO || {});
