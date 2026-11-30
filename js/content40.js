/* Kisötös – tartalom, 40. csomag: az egyetem 2–3-as tanterv maradéka.
   Inverziók és a determináns definíciója, metrikák, kétváltozós határérték, momentumgeneráló függvény,
   khi-négyzet- és t-eloszlás, mesterséges változók a kétfázisú szimplex módszerben. */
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
  function sub(n) { return String(n).split('').map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'[+c]; }).join(''); }

  /* ---------- Inverziók ---------- */
  topic('egyetem2', 'Mátrixok és determináns', 'u-inverzio', 'Permutációk inverziói és a determináns definíciója', ['u-det3'],
    L('A determináns szigorú definíciója permutációkon alapul: minden tag előjelét a permutáció inverzióinak száma dönti el. Ebből jön a Sarrus-szabály és a determináns minden tulajdonsága.',
      'Egy permutációban inverzió minden olyan pár, ahol a nagyobb szám áll elöl. Számolás: minden számra nézd meg, hány nála kisebb áll tőle jobbra, és add össze. A permutáció páros, ha az inverziók száma páros, különben páratlan. Az n × n-es determináns n! tag összege; a a₁σ₍₁₎ · a₂σ₍₂₎ · … · aₙσ₍ₙ₎ tag (minden sorból és oszlopból pontosan egy elem) előjele (−1)^(inverziók száma).',
      'det A = Σ_σ (−1)^I(σ) · a₁σ₍₁₎ · … · aₙσ₍ₙ₎, ahol I(σ) az inverziók száma.',
      'σ = (3; 1; 4; 2)',
      ['A 3 után kisebb: 1 és 2 → 2 inverzió. Az 1 után: 0.', 'A 4 után kisebb: 2 → 1 inverzió. A 2 után: 0.', 'Összesen 3 inverzió: páratlan permutáció, a a₁₃a₂₁a₃₄a₄₂ tag előjele −.'],
      ['Csak a jobbra álló kisebb számokat számold, különben minden párt kétszer számolnál.', 'A tag oszlopindexei adják a permutációt (a sorindexek sorrendben vannak).'],
      null, null));
  reg('u-inverzio', 'inverzio', 2, function (r) {
    var n = r.pick([4, 4, 5]), p = r.shuffle([1, 2, 3, 4, 5].slice(0, n)), I = 0, i, j, cnt = [];
    for (i = 0; i < n; i++) { var c = 0; for (j = i + 1; j < n; j++) if (p[j] < p[i]) c++; cnt.push(c); I += c; }
    var askSign = r.next() < 0.4, ans, wr;
    if (!askSign) {
      ans = I; wr = uniqW([W(n * (n - 1) / 2 - I, 'forditva', 'Ezek a „rendben lévő” párok; inverzió az, ahol a nagyobb áll elöl.'), W(I + 1, 'eggyel-el', 'Számold meg újra számonként a jobbra álló kisebbeket: ' + cnt.join(' + ') + '.'), W(Math.max(0, I - 1), 'eggyel-el', 'Számold meg újra számonként a jobbra álló kisebbeket.')], ans);
    } else { ans = I % 2 ? '−' : '+'; wr = [W(I % 2 ? '+' : '−', 'paros-paratlan', 'Az inverziók száma ' + I + ', ez ' + (I % 2 ? 'páratlan' : 'páros') + '.'), W('a tag nem szerepel a determinánsban', 'elmeleti-tevhit', 'Minden sorból és oszlopból egy elem van benne, így ez a determináns egy tagja.')]; }
    var term = p.map(function (v, k) { return 'a' + sub(k + 1) + sub(v); }).join(' · ');
    return {
      data: { p: p, askSign: askSign }, prompt: askSign ? 'Milyen előjellel szerepel a tag ' + (n === 5 ? 'az 5 × 5-ös' : 'a 4 × 4-es') + ' determináns kifejtésében?' : 'Hány inverziója van a permutációnak?', math: askSign ? term : 'σ = (' + p.join('; ') + ')', vtype: askSign ? 'text' : 'int', kind: askSign ? 'choice' : 'input', answer: ans, wrongs: wr,
      tips: [askSign ? 'Az oszlopindexek permutációja: (' + p.join('; ') + ').' : 'Minden számra számold meg, hány nála kisebb áll tőle jobbra.', 'Számonként: ' + cnt.join(' + ') + ' = ' + I + '.', askSign ? I + ' inverzió, ' + (I % 2 ? 'páratlan: az előjel −.' : 'páros: az előjel +.') : 'Az inverziók száma ' + I + '.'],
      solution: cnt.join(' + ') + ' = ' + I + ' inverzió' + (askSign ? ', az előjel ' + ans + '.' : '.')
    };
  });

  /* ---------- Metrikák ---------- */
  var PYT = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13], [9, 12, 15]];
  var MET = { 1: 'd₁ (Manhattan-, taxi-metrika)', 2: 'd₂ (euklideszi metrika)', 3: 'd∞ (maximum-metrika)' };
  topic('egyetem2', 'Vektorok', 'u-metrika', 'Metrikák és távolság', ['u-vektor'],
    L('A távolság nemcsak a megszokott légvonalbeli lehet: a városi úthálózaton a taxi-távolság, a sakktáblán a király lépésszáma (maximum-távolság) a természetes mérték. A metrikus terek fogalma ezeket közösen kezeli.',
      'Metrika minden olyan d(P; Q) függvény, amely nemnegatív, csak P = Q esetén 0, szimmetrikus, és teljesíti a háromszög-egyenlőtlenséget. A síkon (és a térben) három gyakori metrika: a koordinátakülönbségek abszolút értékeinek összege (d₁), a négyzetösszeg gyöke (d₂, a szokásos távolság), és a legnagyobb abszolút különbség (d∞). Mindig d∞ ≤ d₂ ≤ d₁. Egy halmaz nyílt, ha minden pontjának van a halmazba eső kis környezete; zárt, ha a komplementere nyílt.',
      'd₁ = |x₁ − x₂| + |y₁ − y₂|,  d₂ = √((x₁ − x₂)² + (y₁ − y₂)²),  d∞ = max(|x₁ − x₂|; |y₁ − y₂|).',
      'P(1; 2), Q(4; 6)',
      ['A különbségek: 3 és 4.', 'd₁ = 3 + 4 = 7, d₂ = √(9 + 16) = 5.', 'd∞ = max(3; 4) = 4. Valóban 4 ≤ 5 ≤ 7.'],
      ['A d₁-nél abszolút értékeket adunk össze, nem előjeles különbségeket.', 'A d∞ a legnagyobb különbség, nem az összeg.'],
      null, null));
  reg('u-metrika', 'metrika', 2, function (r) {
    var t = r.pick(PYT), dx = t[0] * r.pick([-1, 1]), dy = t[1] * r.pick([-1, 1]), P = [r.int(-6, 6), r.int(-6, 6)], Q = [P[0] + dx, P[1] + dy], m = r.int(1, 3);
    var d1 = t[0] + t[1], d2 = t[2], di = Math.max(t[0], t[1]), ans = [0, d1, d2, di][m];
    var wr = uniqW([W(d1, 'keplet-hiba', 'Ez a d₁ (abszolút különbségek összege).'), W(d2, 'keplet-hiba', 'Ez a d₂ (euklideszi távolság).'), W(di, 'keplet-hiba', 'Ez a d∞ (a legnagyobb különbség).'), W(Math.abs(dx + dy), 'elojel', 'Az abszolút értékeket kell összeadni.'), W(t[2] * t[2], 'gyokvonas-elmaradt', 'A négyzetösszegből gyököt kell vonni.')], ans).slice(0, 3);
    return {
      data: { P: P, Q: Q, m: m }, prompt: 'Mekkora a P és Q pont távolsága a ' + MET[m] + ' szerint?', math: 'P(' + P.map(num).join('; ') + '),   Q(' + Q.map(num).join('; ') + ')', vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: ['A koordinátakülönbségek abszolút értéke: ' + t[0] + ' és ' + t[1] + '.', m === 1 ? 'd₁ = ' + t[0] + ' + ' + t[1] + '.' : m === 2 ? 'd₂ = √(' + t[0] * t[0] + ' + ' + t[1] * t[1] + ').' : 'd∞ = max(' + t[0] + '; ' + t[1] + ').', 'A távolság ' + ans + '.'],
      solution: 'd₁ = ' + d1 + ', d₂ = ' + d2 + ', d∞ = ' + di + '; a kérdezett ' + ans + '.'
    };
  });

  /* ---------- Kétváltozós határérték ---------- */
  var LIMF = [
    { s: '[[x^2 · y/x^2 + y^2]]', ok: true, why: '|f| ≤ |y| → 0, így a határérték 0.' },
    { s: '[[x^3/x^2 + y^2]]', ok: true, why: '|f| ≤ |x| → 0, így a határérték 0.' },
    { s: '[[x · y^2/x^2 + y^2]]', ok: true, why: '|f| ≤ |x| → 0, így a határérték 0.' },
    { s: '[[x · y/x^2 + y^2]]', ok: false, why: 'Az y = mx egyenes mentén [[m/1 + m^2]], ez függ m-től.' },
    { s: '[[x^2 − y^2/x^2 + y^2]]', ok: false, why: 'Az x tengely mentén 1, az y tengely mentén −1.' },
    { s: '[[x^2 · y/x^4 + y^2]]', ok: false, why: 'Egyenesek mentén 0, de az y = x² parabola mentén [[1/2]].' },
    { s: '[[x + y/x − y]]', ok: false, why: 'Az x tengely mentén 1, az y tengely mentén −1.' }
  ];
  topic('egyetem2', 'Többváltozós deriválás', 'u-ketvaltozos', 'Kétváltozós függvény határértéke', ['u-parcialis', 'u-sinhatar'],
    L('Két változónál egy pontot végtelen sok irányból (és görbe mentén) lehet megközelíteni; a határérték csak akkor létezik, ha minden úton ugyanaz jön ki. Ez a folytonosság és a deriválhatóság vizsgálatának alapja.',
      'A határérték nemlétezését úgy mutatjuk meg, hogy két különböző úton (például két egyenes, y = mx, vagy egy parabola mentén) különböző értéket kapunk. A létezést becsléssel igazoljuk: ha |f(x; y) − A| ≤ g(x; y) → 0, akkor a határérték A. Polárkoordinátákkal (x = r cos φ, y = r sin φ) gyakran látszik: ha f − A ≤ (valami) · r alakra hozható, a határérték létezik. Az y = mx menti határérték behelyettesítéssel jön: f(x; mx), majd x → 0.',
      'lim f létezik ⟹ minden út mentén ugyanaz. Két különböző útmenti érték ⟹ nem létezik.',
      'f(x; y) = [[x · y/x^2 + y^2]], (x; y) → (0; 0)',
      ['Az y = mx egyenes mentén: [[x · mx/x^2 + m^2x^2]] = [[m/1 + m^2]].', 'm = 0 esetén 0, m = 1 esetén [[1/2]].', 'Különböző utakon különböző érték: a határérték nem létezik.'],
      ['Ha minden egyenes mentén ugyanaz jön ki, az még nem bizonyítja a létezést (parabola mentén eltérhet).', 'A két tengely menti iterált határérték egyezése sem elég.'],
      null, null));
  reg('u-ketvaltozos', 'ketvaltozos', 3, function (r) {
    if (r.next() < 0.55) {
      var a = r.int(1, 5), b = r.int(1, 4), m = r.pick([-3, -2, -1, 2, 3, 1]), ans = frac(a * m, 1 + b * m * m);
      var wr = uniqW([W(frac(0, 1), 'elmeleti-tevhit', 'Behelyettesítés után x²-tel egyszerűsíthetsz: nem 0 marad.'), W(frac(a * m, 1 + m * m), 'reszleges-szamolas', 'A nevezőben ' + (b === 1 ? '' : b) + 'y² = ' + (b === 1 ? '' : b + ' · ') + 'm²x².'), W(frac(a, 1 + b * m * m), 'reszleges-szamolas', 'A számlálóban x · mx = mx².'), W(frac(a, 1 + b), 'rossz-valtozo', 'Az adott m-mel kell számolni.')], ans).filter(function (w) { return JSON.stringify(w.v) !== JSON.stringify(ans); }).slice(0, 3);
      return {
        data: { kind: 0, a: a, b: b, m: m }, prompt: 'Mennyi a határérték az y = ' + (m === 1 ? '' : m === -1 ? '−' : num(m)) + 'x egyenes mentén, ha (x; y) → (0; 0)?', math: 'f(x; y) = [[' + (a === 1 ? '' : a) + 'x · y/x^2 + ' + (b === 1 ? '' : b) + 'y^2]]', vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr,
        tips: ['Helyettesíts y = ' + num(m) + 'x-et.', '[[' + num(a * m) + 'x^2/x^2 + ' + b * m * m + 'x^2]] = [[' + num(a * m) + '/' + (1 + b * m * m) + ']].', 'Az egyenes menti határérték ' + ft(ans) + '. (Mivel m-től függ, a kétváltozós határérték nem létezik.)'],
        solution: 'f(x; ' + num(m) + 'x) = ' + ft(ans) + ' minden x ≠ 0-ra.'
      };
    }
    var neg = r.next() < 0.4, okL = LIMF.filter(function (f) { return f.ok; }), noL = LIMF.filter(function (f) { return !f.ok; });
    var ansF = r.pick(neg ? noL : okL), oth = r.shuffle((neg ? okL : noL).slice()).slice(0, 3);
    return {
      data: { kind: 1, neg: neg, ans: LIMF.indexOf(ansF), oth: oth.map(function (f) { return LIMF.indexOf(f); }) }, prompt: neg ? 'Melyik függvénynek NINCS határértéke a (0; 0) pontban?' : 'Melyik függvénynek van határértéke a (0; 0) pontban?', vtype: 'text', kind: 'choice', answer: ansF.s,
      wrongs: oth.map(function (f) { return W(f.s, 'elmeleti-tevhit', f.why); }),
      tips: ['Próbálj ki több utat: a két tengelyt, y = mx egyeneseket, esetleg parabolát.', 'Létezéshez becsüld |f|-et egy nullához tartó kifejezéssel.', ansF.why],
      solution: ansF.s + ': ' + ansF.why
    };
  });

  /* ---------- Momentumgeneráló függvény ---------- */
  topic('egyetem3', 'Nevezetes eloszlások', 'u-momgen', 'Momentumgeneráló függvény', ['u-varhato', 'u-poisson'],
    L('A momentumgeneráló függvényből deriválással megkapjuk a várható értéket, a második momentumot és a szórásnégyzetet; független változók összegének eloszlását is ezzel a legkönnyebb meghatározni.',
      'A momentumgeneráló függvény M(t) = E(e^(tX)). A k-adik momentum a k-adik derivált értéke a 0-ban: E(X) = M′(0), E(X²) = M″(0), így D²(X) = M″(0) − M′(0)². Nevezetes példák: Poisson(λ): M(t) = exp(λ(eᵗ − 1)); binomiális(n; p): M(t) = (1 − p + peᵗ)ⁿ; exponenciális(λ): M(t) = [[λ/λ − t]] (t < λ). Független változók összegének momentumgeneráló függvénye a momentumgeneráló függvények szorzata. A ferdeség és a lapultság a harmadik és negyedik (centrált) momentumból számolható.',
      'E(Xᵏ) = M⁽ᵏ⁾(0);  D²(X) = M″(0) − (M′(0))².',
      'M(t) = exp(3(eᵗ − 1))',
      ['M′(t) = 3eᵗ · M(t), tehát M′(0) = 3.', 'M″(t) = (3eᵗ + 9e²ᵗ) · M(t), tehát M″(0) = 12.', 'E(X) = 3, E(X²) = 12, D²(X) = 12 − 9 = 3 (ez a Poisson(3) eloszlás).'],
      ['A deriváltat a t = 0 helyen kell kiértékelni.', 'A szórásnégyzet nem M″(0), hanem M″(0) − M′(0)².'],
      null, null));
  reg('u-momgen', 'momgen', 3, function (r) {
    var fam = r.int(0, 2), ask = r.int(0, 2), m1, m2, math, par;
    if (fam === 0) { var lam = r.int(1, 6); par = { lam: lam }; m1 = frac(lam, 1); m2 = frac(lam + lam * lam, 1); math = 'M(t) = exp(' + (lam === 1 ? '' : lam) + '(eᵗ − 1))'; }
    else if (fam === 1) { var n = r.int(2, 6), p = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]); par = { n: n, p: p }; m1 = frac(n * p[0], p[1]); m2 = frac(n * p[0] * (p[1] - p[0]) * 1 + n * n * p[0] * p[0], p[1] * p[1]); math = 'M(t) = ([[' + (p[1] - p[0]) + '/' + p[1] + ']] + [[' + p[0] + '/' + p[1] + ']]eᵗ)^' + n; }
    else { var l2 = r.int(1, 6); par = { lam: l2 }; m1 = frac(1, l2); m2 = frac(2, l2 * l2); math = 'M(t) = [[' + l2 + '/' + l2 + ' − t]],  t < ' + l2; }
    var vr = frac(m2.n * m1.d * m1.d - m1.n * m1.n * m2.d, m2.d * m1.d * m1.d), ans = [m1, m2, vr][ask];
    var nm = ['E(X)', 'E(X²)', 'D²(X)'][ask];
    var wr = uniqW([W(m1, 'kerdes-felreertes', 'Ez E(X) = M′(0).'), W(m2, 'kerdes-felreertes', 'Ez E(X²) = M″(0); a szórásnégyzethez még ki kell vonni E(X)²-et.'), W(vr, 'kerdes-felreertes', 'Ez a szórásnégyzet.'), W(frac(1, 1), 'elmeleti-tevhit', 'M(0) mindig 1; a deriváltakat kell a 0-ban kiértékelni.'), W(frac(m1.n * m1.n, m1.d * m1.d), 'negyzet-elmaradt', 'Ez E(X)², nem E(X²).')], ans).slice(0, 3);
    return {
      data: { fam: fam, ask: ask, par: par }, prompt: 'Az X valószínűségi változó momentumgeneráló függvénye adott. Mennyi ' + nm + '?', math: math, vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['E(X) = M′(0), E(X²) = M″(0), D²(X) = M″(0) − M′(0)².', ['Ez a Poisson-eloszlás', 'Ez a binomiális eloszlás', 'Ez az exponenciális eloszlás'][fam] + ' momentumgeneráló függvénye: M′(0) = ' + ft(m1) + ', M″(0) = ' + ft(m2) + '.', nm + ' = ' + ft(ans) + '.'],
      solution: 'M′(0) = ' + ft(m1) + ', M″(0) = ' + ft(m2) + ', D²(X) = ' + ft(vr) + '; ' + nm + ' = ' + ft(ans) + '.'
    };
  });

  /* ---------- Khi-négyzet- és t-eloszlás ---------- */
  topic('egyetem3', 'Statisztika', 'u-specelo', 'Khi-négyzet-, t- és F-eloszlás', ['u-szabadsagfok', 'u-standard'],
    L('A statisztikai próbák (t-próba, khi-négyzet-próba, F-próba) ezekre az eloszlásokra épülnek; a szabadsági fokot és a momentumaikat tudni kell a táblázat használatához.',
      'Ha Z₁, …, Zₖ független standard normálisak, akkor Z₁² + … + Zₖ² khi-négyzet-eloszlású k szabadsági fokkal: várható értéke k, szórásnégyzete 2k. Független khi-négyzet változók összege is khi-négyzet, a szabadsági fokok összeadódnak. Normális mintánál [[(n − 1)s^2/σ^2]] eloszlása khi-négyzet n − 1 szabadsági fokkal. A t-eloszlás [[Z/√(χ²ₖ / k)]]: szimmetrikus, várható értéke 0 (k > 1), szórásnégyzete [[k/k − 2]] (k > 2). Két független khi-négyzet változó szabadsági fokkal osztott hányadosa F-eloszlású.',
      'χ²ₖ: E = k, D² = 2k;  tₖ: E = 0, D² = [[k/k − 2]];  [[(n − 1)s^2/σ^2]] ~ χ²ₙ₋₁.',
      'Z₁, …, Z₅ független standard normális, Y = Z₁² + … + Z₅²',
      ['Y ~ χ²₅.', 'E(Y) = 5.', 'D²(Y) = 2 · 5 = 10.'],
      ['A khi-négyzet szórásnégyzete 2k, nem k.', 'A mintából számolt szórásnégyzetnél a szabadsági fok n − 1.'],
      null, null));
  reg('u-specelo', 'specelo', 2, function (r) {
    var t = r.int(0, 4), k = r.int(3, 12), a2 = r.int(2, 8), ans, prompt, wr, tips, vt = 'int';
    if (t === 0) { ans = k; prompt = 'Z₁, …, Z' + sub(k) + ' független standard normális. Mennyi az Y = Z₁² + … + Z' + sub(k) + '² várható értéke?'; wr = [W(2 * k, 'kerdes-felreertes', 'Ez a szórásnégyzet (2k).'), W(0, 'elmeleti-tevhit', 'Négyzetek összege, nem lehet 0 a várható értéke.'), W(k * k, 'elmeleti-tevhit', 'E(Zᵢ²) = 1, így az összeg várható értéke k.')]; tips = ['Y khi-négyzet-eloszlású ' + k + ' szabadsági fokkal.', 'E(Zᵢ²) = D²(Zᵢ) = 1.', 'E(Y) = ' + k + '.']; }
    else if (t === 1) { ans = 2 * k; prompt = 'Y khi-négyzet-eloszlású ' + k + ' szabadsági fokkal. Mennyi a szórásnégyzete?'; wr = [W(k, 'kerdes-felreertes', 'Ez a várható érték.'), W(Math.round(Math.sqrt(2 * k) * 100) / 100 === Math.round(Math.sqrt(2 * k)) ? Math.round(Math.sqrt(2 * k)) : 4 * k, 'kerdes-felreertes', 'A szórásnégyzet 2k.'), W(k - 1, 'eggyel-el', 'A szórásnégyzet 2k, nincs −1.')]; tips = ['χ²ₖ: E = k, D² = 2k.', 'k = ' + k + '.', 'D² = ' + 2 * k + '.']; }
    else if (t === 2) { ans = k + a2; prompt = 'X ~ χ²' + sub(k) + ' és Y ~ χ²' + sub(a2) + ' függetlenek. Hány szabadsági fokú az X + Y khi-négyzet-eloszlás?'; wr = [W(k * a2, 'muvelet-csere', 'A szabadsági fokok összeadódnak.'), W(k + a2 - 1, 'eggyel-el', 'Független khi-négyzet változóknál nincs −1.'), W(Math.max(k, a2), 'elmeleti-tevhit', 'Mindkét változó szabadsági foka hozzáadódik.')]; tips = ['Független khi-négyzet változók összege khi-négyzet.', 'A szabadsági fokok összeadódnak.', k + ' + ' + a2 + ' = ' + ans + '.']; }
    else if (t === 3) { var n = r.int(5, 30); ans = n - 1; prompt = 'Normális eloszlásból vett ' + n + ' elemű minta korrigált szórásnégyzete s². Hány szabadsági fokú khi-négyzet-eloszlású [[(n − 1)s^2/σ^2]]?'; wr = [W(n, 'eggyel-el', 'A becsült átlag miatt egy szabadsági fok elvész: n − 1.'), W(n - 2, 'eggyel-el', 'Csak egy paramétert (az átlagot) becsültünk: n − 1.'), W(2 * (n - 1), 'kerdes-felreertes', 'Ez a szórásnégyzete lenne.')]; tips = ['[[(n − 1)s^2/σ^2]] ~ χ²ₙ₋₁.', 'n = ' + n + '.', 'A szabadsági fok ' + ans + '.']; k = n; }
    else { vt = 'frac'; ans = frac(k, k - 2); prompt = 'T ~ t' + sub(k) + ' (Student-féle t-eloszlás ' + k + ' szabadsági fokkal). Mennyi a szórásnégyzete?'; wr = uniqW([W(frac(1, 1), 'elmeleti-tevhit', 'A t-eloszlás szórásnégyzete nagyobb 1-nél: [[k/k − 2]].'), W(frac(k - 2, k), 'reciprok', 'Fordítva: [[k/k − 2]].'), W(frac(0, 1), 'kerdes-felreertes', 'A várható érték 0, a szórásnégyzet nem.'), W(frac(2 * k, 1), 'kerdes-felreertes', 'Ez a khi-négyzet szórásnégyzete lenne.')], ans).slice(0, 3); tips = ['tₖ szórásnégyzete [[k/k − 2]] (k > 2).', 'k = ' + k + ': [[' + k + '/' + k + ' − 2]] = ' + ft(ans) + '.', 'D² = ' + ft(ans) + '.']; }
    return { data: { t: t, k: k, a2: a2 }, prompt: prompt, vtype: vt, kind: vt === 'frac' ? 'choice' : 'input', answer: ans, wrongs: vt === 'frac' ? wr : uniqW(wr, ans), tips: tips, solution: tips[1] + ' ' + tips[2] };
  });

  /* ---------- Kétfázisú szimplex: mesterséges változók ---------- */
  function conT(c) { var s = '', vs = ['x₁', 'x₂', 'x₃']; c.a.forEach(function (v, i) { if (!v) return; var ab = Math.abs(v), body = (ab === 1 ? '' : ab) + vs[i]; s += s === '' ? (v < 0 ? '−' : '') + body : (v < 0 ? ' − ' : ' + ') + body; }); return s + ' ' + c.op + ' ' + num(c.b); }
  topic('egyetem3', 'Lineáris programozás', 'u-mesterseges', 'Kétfázisú szimplex: eltérés- és mesterséges változók', ['u-szimplexhanyados'],
    L('A szimplex módszer csak akkor indulhat, ha van kézenfekvő kezdő bázismegoldás. ≥ és = feltételeknél ilyen nincs, ezért mesterséges változókat vezetünk be, és az első fázisban ezeket „kiűzzük” a bázisból.',
      'Először minden feltétel jobb oldalát tedd nemnegatívvá: ha negatív, szorozd meg −1-gyel, és fordítsd meg a relációt (≤ ↔ ≥). Utána: a ≤ feltételhez egy pozitív eltérésváltozót (slack) adunk, ez rögtön bázisváltozó lehet. A ≥ feltételből egy eltérésváltozót levonunk (surplus), és mivel ez nem lehet bázisban +1 együtthatóval, egy mesterséges változót is hozzáadunk. Az = feltételhez csak mesterséges változó kell. Az első fázisban a mesterséges változók összegét minimalizáljuk; ha a minimum 0, van lehetséges megoldás. Degeneráció akkor van, ha egy bázisváltozó értéke 0.',
      'Jobb oldal ≥ 0 után: ≤ → +s;  ≥ → −s + m;  = → +m. Mesterséges változók száma = (≥ feltételek) + (= feltételek).',
      'x₁ + x₂ ≤ 8,  2x₁ − x₂ ≥ 3,  x₁ + 3x₂ = 9',
      ['Minden jobb oldal nemnegatív.', 'Eltérésváltozó: az első kettőhöz (≤ és ≥), összesen 2.', 'Mesterséges változó: a ≥ és az = feltételhez, összesen 2.'],
      ['Negatív jobb oldalnál előbb −1-gyel szorozz: a ≤ ebből ≥ lesz, és mesterséges változó kell hozzá.', 'Az = feltételhez nem kell eltérésváltozó.'],
      null, null));
  reg('u-mesterseges', 'mesterseges', 3, function (r) {
    var m = r.int(3, 4), cons = [], i;
    for (i = 0; i < m; i++) { var a = [r.int(-3, 4), r.int(-3, 4), r.int(-2, 3)]; if (!a[0] && !a[1]) a[0] = 1; cons.push({ a: a, op: r.pick(['≤', '≤', '≥', '=']), b: r.int(1, 12) * (r.next() < 0.2 ? -1 : 1) }); }
    var eff = cons.map(function (c) { return c.b >= 0 ? c.op : c.op === '≤' ? '≥' : c.op === '≥' ? '≤' : '='; });
    var nArt = eff.filter(function (o) { return o !== '≤'; }).length, nSl = eff.filter(function (o) { return o !== '='; }).length, askArt = r.next() < 0.65, ans = askArt ? nArt : nSl;
    var naive = cons.filter(function (c) { return c.op !== '≤'; }).length, flipped = cons.some(function (c) { return c.b < 0 && c.op !== '='; });
    var wr = uniqW(askArt ? [W(naive, 'elojel', 'Negatív jobb oldalnál előbb −1-gyel kell szorozni, ami megfordítja a relációt.'), W(cons.filter(function (c) { return eff[cons.indexOf(c)] === '≥'; }).length, 'reszleges-szamolas', 'Az = feltételekhez is kell mesterséges változó.'), W(m, 'elmeleti-tevhit', 'A ≤ feltételek eltérésváltozója maga is jó kezdő bázisváltozó.')]
      : [W(m, 'elmeleti-tevhit', 'Az = feltételhez nem kell eltérésváltozó.'), W(eff.filter(function (o) { return o === '≤'; }).length, 'reszleges-szamolas', 'A ≥ feltételekhez is kell (levonandó) eltérésváltozó.'), W(nArt + nSl, 'kerdes-felreertes', 'A mesterséges változókat ne számold bele.')], ans);
    if (wr.length < 2) wr.push(W(ans + 1, 'eggyel-el', 'Számold végig feltételenként.'));
    return {
      data: { cons: cons, askArt: askArt }, prompt: 'Az LP feltételei (x₁, x₂, x₃ ≥ 0) adottak. ' + (askArt ? 'Hány mesterséges változó kell a kétfázisú szimplex módszer első fázisához?' : 'Hány eltérésváltozó (slack és surplus együtt) kell a standard alakhoz?'), fig: { type: 'table', head: true, rows: [['Feltételek']].concat(cons.map(function (c) { return [conT(c)]; })), alt: 'Az LP feltételei' }, vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: [flipped ? 'Előbb tedd nemnegatívvá a jobb oldalakat (−1-gyel szorozva a reláció megfordul).' : 'Minden jobb oldal nemnegatív, nézd a relációkat.', 'A relációk a jobb oldalak rendezése után: ' + eff.join(', ') + '.', askArt ? 'Mesterséges változó a ≥ és = feltételekhez: ' + nArt + '.' : 'Eltérésváltozó a ≤ és ≥ feltételekhez: ' + nSl + '.'],
      solution: 'Relációk: ' + eff.join(', ') + '; ' + (askArt ? 'mesterséges változó ' + nArt : 'eltérésváltozó ' + nSl) + '.'
    };
  });

  KO.regroup();
})(globalThis.KO = globalThis.KO || {});
