/* Kisötös – tartalom, 37. csomag: a tanterv maradék iskolai, emelt és egyetem 1-es témái.
   Alsó: írásbeli összeadás és kivonás. Felső: aránypár. Emelt: n-edik gyök, félszögek, indirekt bizonyítás.
   Egyetem 1: küszöbindex, Cauchy-sorozat, Weierstrass-tétel. */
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
  function vel(n) { return { 2: 'vel', 3: 'mal', 5: 'tel', 7: 'tel', 11: 'gyel', 13: 'mal' }[n]; }
  function nal(n) { var d = n % 10, t = Math.floor(n / 10) % 10; var back = d === 0 ? [0, 0, 1, 1, 0, 0, 1, 0, 1, 0][t] : [0, 0, 0, 1, 0, 0, 1, 0, 1, 0][d]; return back ? 'nál' : 'nél'; }
  function az(v) { var t = String(Math.abs(v)); return v >= 0 && (t[0] === '5' || (t[0] === '1' && t.length % 3 === 1)) ? 'az' : 'a'; }

  /* ===================== ALSÓ ===================== */
  var HEAD = ['', 'E', 'Sz', 'T', 'E'];
  function colTable(a, b, op) {
    var row = function (sign, n) { var s = String(n); while (s.length < 4) s = ' ' + s; return [sign].concat(s.split('').map(function (c) { return c === ' ' ? '' : c; })); };
    return { type: 'table', head: true, rows: [HEAD, row('', a), row(op, b)], alt: 'Az írásbeli művelet helyiérték-táblázata' };
  }
  function digits(n) { var s = String(n); while (s.length < 4) s = '0' + s; return s.split('').map(Number); }
  topic('also', 'Összeadás és kivonás', 'a4-irasbeliossz', 'Írásbeli összeadás átvitellel', ['a4-haromjegyu'],
    L('Nagy számokat (például egy havi bevásárlás tételeit vagy két város lakosságát) fejben nehéz összeadni; az írásbeli összeadás mindig biztosan működik.',
      'Írd a számokat egymás alá úgy, hogy az egyesek az egyesek alá, a tízesek a tízesek alá kerüljenek. Jobbról, az egyeseknél kezdd. Ha egy oszlop összege 10 vagy több, az egyeseit leírod, a tízesét pedig átviszed a következő oszlopba (fölé írhatsz egy kis számot), és ott hozzáadod.',
      'Jobbról balra haladunk; ha egy oszlop összege legalább 10, 1-et (vagy többet) viszünk át a következő helyiértékre.',
      '2758 + 1467',
      ['Egyesek: 8 + 7 = 15, leírjuk az 5-öt, maradt 1.', 'Tízesek: 5 + 6 + 1 = 12, leírjuk a 2-t, maradt 1. Százasok: 7 + 4 + 1 = 12, leírjuk a 2-t, maradt 1.', 'Ezresek: 2 + 1 + 1 = 4. Az eredmény 4225.'],
      ['Az átvitelt ne felejtsd el hozzáadni a következő oszlophoz.', 'A helyiértékek pontosan egymás alá kerüljenek.'],
      colTable(2758, 1467, '+'), 'A két szám helyiértékek szerint egymás alá írva.'));
  reg('a4-irasbeliossz', 'irasbeliossz', 2, function (r) {
    var a, b, carries;
    do { a = r.int(1000, 6999); b = r.int(100, 9999 - a); var da = digits(a), db = digits(b), c = 0; carries = 0; for (var i = 3; i >= 0; i--) { c = (da[i] + db[i] + c) >= 10 ? 1 : 0; carries += c; } } while (carries < 2 || a + b > 9999);
    var ans = a + b, A = digits(a), B = digits(b), nc = Number(A.map(function (x, i) { return (x + B[i]) % 10; }).join(''));
    var wr = uniqW([W(nc, 'tizes-elmaradt', 'Az átvitelt hozzá kell adni a következő oszlophoz.'), W(ans - 10, 'tizes-elmaradt', 'Valamelyik átvitel kimaradt; nézd végig oszloponként.'), W(ans + 100, 'eggyel-el', 'Csak ott van átvitel, ahol az oszlop összege legalább 10.')], ans);
    return {
      data: { a: a, b: b }, prompt: 'Számold ki írásban!', math: a + ' + ' + b, fig: colTable(a, b, '+'), vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: ['Írd egymás alá a számokat, és az egyeseknél kezdd.', 'Egyesek: ' + A[3] + ' + ' + B[3] + ' = ' + (A[3] + B[3]) + (A[3] + B[3] >= 10 ? ', leírod ' + az((A[3] + B[3]) % 10) + ' ' + ((A[3] + B[3]) % 10) + '-' + ['t', 'et', 't', 'at', 'et', 'öt', 'ot', 'et', 'at', 'et'][(A[3] + B[3]) % 10] + ', maradt 1.' : '.'), 'Végig az átvitelekkel: ' + a + ' + ' + b + ' = ' + ans + '.'],
      solution: a + ' + ' + b + ' = ' + ans
    };
  });

  topic('also', 'Összeadás és kivonás', 'a4-irasbelikiv', 'Írásbeli kivonás pótlással', ['a4-haromjegyukivon', 'a4-irasbeliossz'],
    L('Ha tudni akarod, mennyi pénz marad, vagy mennyivel nagyobb az egyik szám a másiknál, kivonást végzel; nagy számoknál ezt írásban érdemes.',
      'Írd egymás alá a számokat helyiértékek szerint, a kisebbítendőt felülre. Jobbról kezdve oszloponként pótolsz: „mennyit kell a lenti számjegyhez adni, hogy a fentit kapjam?”. Ha a lenti számjegy nagyobb, a fentit 10-zel nagyobbnak veszed, és a következő oszlopban a lenti számjegyhez 1-et hozzáadsz (ez az átvitel).',
      'Oszloponként pótlunk; ha a lenti jegy nagyobb, a fentihez 10-et veszünk, és 1-et átviszünk a következő oszlop lenti jegyéhez.',
      '5203 − 1748',
      ['Egyesek: 8-hoz 5 kell a 13-hoz, leírjuk az 5-öt, maradt 1.', 'Tízesek: 4 + 1 = 5, az 5-höz 5 kell a 10-hez, maradt 1. Százasok: 7 + 1 = 8, a 8-hoz 4 kell a 12-höz, maradt 1.', 'Ezresek: 1 + 1 = 2, a 2-höz 3 kell az 5-höz. Az eredmény 3455.'],
      ['Nem a kisebb számjegyet vonjuk ki a nagyobból: mindig a lentit pótoljuk a fentire.', 'Ellenőrizd összeadással: különbség + kivonandó = kisebbítendő.'],
      colTable(5203, 1748, '−'), 'A kisebbítendő felül, a kivonandó alatta, helyiértékek szerint.'));
  reg('a4-irasbelikiv', 'irasbelikiv', 2, function (r) {
    var a, b, borrows;
    do { a = r.int(2000, 9999); b = r.int(1000, a - 100); var da = digits(a), db = digits(b), c = 0; borrows = 0; for (var i = 3; i >= 0; i--) { c = (db[i] + c) > da[i] ? 1 : 0; borrows += c; } } while (borrows < 2);
    var ans = a - b, A = digits(a), B = digits(b), nb = Number(A.map(function (x, i) { return Math.abs(x - B[i]); }).join(''));
    var wr = uniqW([W(nb, 'nagyobbbol-kisebb', 'Nem a kisebb számjegyet kell a nagyobból kivonni: a lentit pótold a fentire, és vidd át az 1-et.'), W(ans + 10, 'tizes-elmaradt', 'Az átvitelt a következő oszlop lenti számjegyéhez hozzá kell adni.'), W(ans - 100, 'eggyel-el', 'Csak ott van átvitel, ahol a lenti jegy (az átvitellel együtt) nagyobb a fentinél.')], ans);
    return {
      data: { a: a, b: b }, prompt: 'Számold ki írásban!', math: a + ' − ' + b, fig: colTable(a, b, '−'), vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: ['Az egyeseknél kezdd: a lenti jegyet pótold a fentire.', 'Ha a lenti jegy nagyobb, a fentit 10-zel nagyobbnak veszed, és 1-et átviszel.', 'Ellenőrzés: ' + ans + ' + ' + b + ' = ' + a + '.'],
      solution: a + ' − ' + b + ' = ' + ans + ', mert ' + ans + ' + ' + b + ' = ' + a + '.'
    };
  });

  /* ===================== FELSŐ ===================== */
  topic('tortek', 'Arány és százalék', 't6-aranypar', 'Aránypár: a hiányzó tag', ['t6-aranyegyszerusit', 't6-arany2'],
    L('Recept átszámításánál, térképen vagy keverési aránynál két egyenlő arányt írunk fel, és ebből számoljuk ki az ismeretlen mennyiséget.',
      'Az aránypár két egyenlő arány: a : b = c : d. Ugyanannyiszor nagyobb a második arány mindkét tagja, mint az elsőé. Keresd meg, hányszorosára változott az ismert tag (például 3-ból 12 lett, ez négyszeres), és ugyanennyiszer szorozd a másikat. Másik út: a beltagok szorzata egyenlő a kültagok szorzatával (a · d = b · c).',
      'a : b = c : d  ⟺  a · d = b · c  (kültagok szorzata = beltagok szorzata).',
      '3 : 5 = 12 : x',
      ['3-ból 12 lett: négyszeres.', 'Az 5-öt is négyszerezzük: x = 20.', 'Ellenőrzés: 3 · 20 = 5 · 12 = 60.'],
      ['A tagokat szorozni kell, nem ugyanannyit hozzáadni.', 'Figyelj, melyik tag melyiknek felel meg.'],
      null, null));
  reg('t6-aranypar', 'aranypar', 2, function (r) {
    var a = r.int(2, 9), b, k = r.int(2, 9), pos = r.int(0, 2);
    do { b = r.int(2, 12); } while (b === a);
    var c = a * k, d = b * k, math, ans;
    if (pos === 0) { math = a + ' : ' + b + ' = ' + c + ' : x'; ans = d; }
    else if (pos === 1) { math = a + ' : ' + b + ' = x : ' + d; ans = c; }
    else { math = 'x : ' + b + ' = ' + c + ' : ' + d; ans = a; }
    var wr = uniqW(pos === 0 ? [W(b + c - a, 'aranyossag', 'Arányosságnál szorozni kell: ' + a + '-ból ' + c + ' lett, ez ' + k + '-szoros.'), W(Math.round(a * c / b) || 1, 'forditva', 'Rossz tagokat szoroztál össze: a kültagok szorzata egyenlő a beltagokéval.'), W(c * b, 'reszleges-szamolas', 'A beltagok szorzatát még el kell osztani a másik kültaggal.')]
      : pos === 1 ? [W(a + d - b, 'aranyossag', 'Arányosságnál szorozni kell: ' + b + '-ból ' + d + ' lett, ez ' + k + '-szoros.'), W(Math.round(b * d / a) || 1, 'forditva', 'Rossz tagokat szoroztál össze.'), W(a * d, 'reszleges-szamolas', 'A kültagok szorzatát még el kell osztani a másik beltaggal.')]
      : [W(c - (d - b), 'aranyossag', 'Arányosságnál szorozni kell, nem kivonni.'), W(Math.round(d * b / c) || 1, 'forditva', 'Rossz tagokat szoroztál össze.'), W(b * c, 'reszleges-szamolas', 'A beltagok szorzatát még el kell osztani a másik kültaggal.')], ans);
    return {
      data: { a: a, b: b, c: c, d: d, pos: pos }, prompt: 'Mennyi az x értéke az aránypárban?', math: math, vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: ['Az aránypárban mindkét arány ugyanannyiszorosa egymásnak.', 'A szorzó: ' + k + ' (például ' + a + ' · ' + k + ' = ' + c + ').', 'x = ' + ans + '. Ellenőrzés: ' + a + ' · ' + d + ' = ' + b + ' · ' + c + ' = ' + a * d + '.'],
      solution: 'x = ' + ans + ', mert ' + a + ' · ' + d + ' = ' + b + ' · ' + c + '.'
    };
  });

  /* ===================== EMELT ===================== */
  var SUP = { 3: '³', 4: '⁴', 5: '⁵' };
  function rt(n, x) { return SUP[n] + '√(' + x + ')'; }
  topic('emelt', 'Algebra', 'm-nedikgyok', 'Az n-edik gyök és azonosságai', ['e-gyok', 'e-tortkitevo'],
    L('A térfogatból az élhossz (köbgyök), a kamatos kamatból az éves kamatláb (n-edik gyök) visszaszámolásához az n-edik gyök kell.',
      'Az a szám n-edik gyöke az a szám, amelynek n-edik hatványa a: ³√(8) = 2, mert 2³ = 8. Páratlan n esetén negatív számból is vonhatunk gyököt (³√(−8) = −2), páros n esetén csak nemnegatívból. Az azonosságok ugyanazok, mint a négyzetgyöknél: azonos kitevőjű gyököket összeszorozhatunk egy gyökjel alá, és a gyökjel alól kihozhatjuk a teljes n-edik hatványokat.',
      'ⁿ√(a) · ⁿ√(b) = ⁿ√(a · b);  ⁿ√(aⁿ · b) = a · ⁿ√(b) (a ≥ 0);  ⁿ√(aᵐ) = a^([[m/n]]).',
      '³√(54) egyszerűsítése',
      ['Keressünk köbszámot az 54 osztói között: 54 = 27 · 2.', '³√(54) = ³√(27) · ³√(2).', '³√(54) = 3 · ³√(2).'],
      ['Köbgyöknél köbszámot (8, 27, 64, 125) kell kiemelni, nem négyzetszámot.', 'Csak azonos gyökkitevőjű gyököket vonhatunk össze egy gyökjel alá.'],
      null, null));
  reg('m-nedikgyok', 'nedikgyok', 3, function (r) {
    var kind = r.int(0, 1), n = r.pick([3, 3, 4]), ans, math, wr, tips;
    if (kind === 0) {
      var k = n === 3 ? r.int(2, 5) : r.int(2, 3), m = n === 3 ? r.pick([2, 3, 4, 5, 6, 7, 9, 10]) : r.pick([2, 3, 5, 6, 7]), N = Math.pow(k, n) * m;
      math = rt(n, N); ans = k + ' · ' + rt(n, m);
      wr = uniqW([W(k * k + ' · ' + rt(n, m), 'kitevo-szabaly', 'A gyökjel alól ' + k + ' jön ki, mert ' + Math.pow(k, n) + ' = ' + k + SUP[n] + '.'), W(m + ' · ' + rt(n, k), 'felcserelte', 'A teljes ' + n + '. hatvány (' + Math.pow(k, n) + ') jön ki a gyökjel alól.'), W(Math.pow(k, n) + ' · ' + rt(n, m), 'gyokvonas-elmaradt', 'A kiemelt tényezőből is gyököt kell vonni.')], ans);
      tips = ['Keress ' + (n === 3 ? 'köbszámot' : 'negyedik hatványt') + ' a ' + N + ' osztói között.', N + ' = ' + Math.pow(k, n) + ' · ' + m + ', és ' + Math.pow(k, n) + ' = ' + k + SUP[n] + '.', rt(n, N) + ' = ' + ans + '.'];
    } else {
      var v = r.int(2, 5), x, y, P = Math.pow(v, n);
      var ds = []; for (var i = 2; i < P; i++) if (P % i === 0 && Math.round(Math.pow(i, 1 / n)) ** n !== i) ds.push(i);
      x = r.pick(ds); y = P / x;
      math = rt(n, x) + ' · ' + rt(n, y); ans = String(v);
      wr = uniqW([W(String(P), 'gyokvonas-elmaradt', 'A szorzatból még ' + n + '. gyököt kell vonni.'), W(String(v * v), 'kitevo-szabaly', 'Az eredmény ' + n + '. hatványa adja a szorzatot: ' + v + SUP[n] + ' = ' + P + '.'), W(rt(n, x + y), 'muvelet-csere', 'Szorzásnál a gyökjel alatti számokat össze kell szorozni, nem összeadni.')], ans);
      tips = ['Azonos kitevőjű gyököket egy gyökjel alá szorozhatsz.', rt(n, x) + ' · ' + rt(n, y) + ' = ' + rt(n, P) + '.', P + ' = ' + v + SUP[n] + ', tehát az eredmény ' + v + '.'];
    }
    return { data: { kind: kind, n: n, math: math }, prompt: kind === 0 ? 'Hozd egyszerűbb alakra!' : 'Mennyi a szorzat értéke?', math: math, vtype: 'text', kind: 'choice', answer: ans, wrongs: wr, tips: tips, solution: math + ' = ' + ans + '.' };
  });

  topic('emelt', 'Trigonometria és geometria', 'm-felszog', 'Félszögek szögfüggvényei', ['m-koszinuszketszeres'],
    L('A félszögképletekkel olyan szögek szögfüggvényeit is pontosan kiszámíthatjuk, amelyek nem nevezetesek (például 15° vagy 22,5°), és sok integrál is ezekkel egyszerűsödik.',
      'A kétszeres szög koszinuszának képletéből indulunk: cos α = 1 − 2 sin²[[α/2]] = 2 cos²[[α/2]] − 1. Ezekből kifejezzük a félszög szinuszának és koszinuszának négyzetét. Ha α 0° és 180° között van, akkor [[α/2]] hegyesszög, így a szinusza és a koszinusza is pozitív, a négyzetgyök pozitív ágát vesszük.',
      'sin²[[α/2]] = [[1 − cos α/2]],  cos²[[α/2]] = [[1 + cos α/2]].',
      'cos α = [[7/9]], 0° < α < 180°; sin [[α/2]] = ?',
      ['sin²[[α/2]] = [[1 − 7/9/2]] = [[2/9]] : 2 = [[1/9]].', '[[α/2]] hegyesszög, ezért a szinusza pozitív.', 'sin [[α/2]] = [[1/3]].'],
      ['Ne felejtsd el a 2-vel való osztást.', 'A végén gyököt kell vonni, és az előjelet a félszög síknegyede dönti el.'],
      null, null));
  reg('m-felszog', 'felszog', 3, function (r) {
    var b = r.int(2, 6), a = r.int(1, b - 1), sinv = r.next() < 0.5, q = b * b, p, s, ans;
    if (sinv) { p = q - 2 * a * a; } else { p = 2 * a * a - q; }
    if (p === 0 || Math.abs(p) >= q) { a = 1; b = 3; q = 9; p = sinv ? 7 : -7; }
    s = frac(a, b); ans = s;
    var cosT = ft(frac(p, q)), sq = frac(a * a, b * b);
    var wr = uniqW([W(sq, 'gyokvonas-elmaradt', 'Ez a négyzete; még gyököt kell vonni.'), W(frac(b * b - a * a, b * b), 'szogfv-csere', sinv ? 'A szinuszhoz az 1 − cos α kell, a koszinuszhoz az 1 + cos α.' : 'A koszinuszhoz az 1 + cos α kell, a szinuszhoz az 1 − cos α.'), W(frac(2 * a * a, b * b), 'felezes-elmaradt', 'Az 1 ' + (sinv ? '−' : '+') + ' cos α értéket még 2-vel osztani kell, és gyököt vonni.')], ans).filter(function (w) { return w.v.n < w.v.d; });
    return {
      data: { p: p, q: q, sinv: sinv }, prompt: 'Tudjuk, hogy cos α = ' + cosT + ', és 0° < α < 180°. Mennyi ' + (sinv ? 'sin' : 'cos') + ' [[α/2]]?', vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr,
      tips: [(sinv ? 'sin' : 'cos') + '²[[α/2]] = [[1 ' + (sinv ? '−' : '+') + ' cos α/2]].', (sinv ? 'sin' : 'cos') + '²[[α/2]] = (1 ' + (sinv ? '−' : '+') + ' ' + (p < 0 ? '(' + cosT + ')' : cosT) + ') : 2 = ' + ft(sq) + '.', '[[α/2]] hegyesszög, így ' + (sinv ? 'sin' : 'cos') + ' [[α/2]] = ' + ft(ans) + '.'],
      solution: (sinv ? 'sin' : 'cos') + ' [[α/2]] = √(' + ft(sq) + ') = ' + ft(ans) + '.'
    };
  });

  var PR = [2, 3, 5, 7, 11, 13];
  topic('emelt', 'Számelmélet', 'm-indirekt', 'Az indirekt bizonyítás felépítése', ['e-logika', 'e-megforditas'],
    L('Sok fontos tételt (például hogy √2 irracionális, vagy hogy végtelen sok prímszám van) csak indirekt úton lehet bizonyítani; az emelt érettségin a bizonyítás felépítését is pontozzák.',
      'Indirekt bizonyításnál feltesszük, hogy az állítás nem igaz, vagyis annak tagadását tesszük fel, és ebből ellentmondáshoz jutunk. Ha egy „ha A, akkor B” alakú állítást bizonyítunk, akkor a tagadása: „A teljesül, de B nem”. Egy „minden…” állítás tagadása „van olyan, amelyre nem…”, egy „végtelen sok” tagadása „csak véges sok”. Az ellentmondás azt mutatja, hogy a feltevésünk hamis, tehát az eredeti állítás igaz.',
      'Indirekt bizonyítás: feltesszük az állítás tagadását, és ellentmondásra jutunk. „Ha A, akkor B” tagadása: „A és nem B”.',
      'Állítás: ha n² páros, akkor n páros.',
      ['A tagadás: n² páros, de n páratlan.', 'Ha n = 2k + 1, akkor n² = 4k² + 4k + 1, ami páratlan.', 'Ez ellentmond annak, hogy n² páros, tehát az állítás igaz.'],
      ['Nem a megfordítást kell feltenni, hanem a tagadást.', '„Ha A, akkor B” tagadásában A megmarad, csak B-t tagadjuk.'],
      null, null));
  reg('m-indirekt', 'indirekt', 2, function (r) {
    var p = r.pick(PR), k = r.int(2, 9), t = r.int(0, 4), st, ans, w;
    if (t === 0) { st = '√(' + p + ') irracionális szám.'; ans = 'Tegyük fel, hogy √(' + p + ') racionális, azaz felírható két egész szám hányadosaként.'; w = [['Tegyük fel, hogy √(' + p + ') irracionális.', 'Ez maga az állítás; indirekt bizonyításnál a tagadásából indulunk.'], ['Tegyük fel, hogy √(' + p + ') egész szám.', 'Ez nem a tagadás: a racionális számok nem csak az egészek.'], ['Tegyük fel, hogy ' + p + ' nem négyzetszám.', 'Ez igaz feltétel, nem az állítás tagadása.']]; }
    else if (t === 1) { st = 'Ha n² osztható ' + p + '-' + vel(p) + ', akkor n is osztható ' + p + '-' + vel(p) + '.'; ans = 'Tegyük fel, hogy n² osztható ' + p + '-' + vel(p) + ', de n nem osztható vele.'; w = [['Tegyük fel, hogy n osztható ' + p + '-' + vel(p) + ', de n² nem.', 'Ez a megfordítás tagadása; a feltétel (n² osztható) megmarad.'], ['Tegyük fel, hogy n² nem osztható ' + p + '-' + vel(p) + '.', 'A feltételt nem tagadjuk, csak a következményt.'], ['Tegyük fel, hogy n sem és n² sem osztható vele.', '„Ha A, akkor B” tagadása: A igaz, B hamis.']]; }
    else if (t === 2) { st = 'Végtelen sok prímszám van.'; ans = 'Tegyük fel, hogy csak véges sok prímszám van.'; w = [['Tegyük fel, hogy nincs prímszám.', 'A „végtelen sok” tagadása „véges sok”, nem „egy sem”.'], ['Tegyük fel, hogy végtelen sok összetett szám van.', 'Ez nem az állítás tagadása.'], ['Tegyük fel, hogy minden szám prím.', 'Ez nem az állítás tagadása.']]; }
    else if (t === 3) { st = 'Ha két egész szám összege nagyobb ' + 2 * k + '-' + nal(2 * k) + ', akkor legalább az egyik nagyobb ' + k + '-' + nal(k) + '.'; ans = 'Tegyük fel, hogy az összegük nagyobb ' + 2 * k + '-' + nal(2 * k) + ', de mindkettő legfeljebb ' + k + '.'; w = [['Tegyük fel, hogy mindkettő nagyobb ' + k + '-' + nal(k) + '.', 'A „legalább az egyik” tagadása „egyik sem”.'], ['Tegyük fel, hogy az összegük legfeljebb ' + 2 * k + '.', 'A feltételt nem tagadjuk.'], ['Tegyük fel, hogy az egyik nagyobb ' + k + '-' + nal(k) + ', a másik nem.', 'Ez nem az állítás tagadása: így is teljesülne a következmény.']]; }
    else { st = 'Nincs legnagyobb páros szám.'; ans = 'Tegyük fel, hogy van legnagyobb páros szám.'; w = [['Tegyük fel, hogy nincs legnagyobb páratlan szám.', 'Ez egy másik állítás, nem a tagadás.'], ['Tegyük fel, hogy minden szám páros.', 'Ez nem az állítás tagadása.'], ['Tegyük fel, hogy van legkisebb páros szám.', 'A „nincs legnagyobb” tagadása „van legnagyobb”.']]; }
    ans = ans.replace(/\.$/, ''); w = w.map(function (x) { return [x[0].replace(/\.$/, ''), x[1]]; });
    return {
      data: { t: t, p: p, k: k }, prompt: 'Indirekt módon bizonyítjuk az állítást. Mit teszünk fel a bizonyítás elején?', math: st, vtype: 'text', kind: 'choice', answer: ans, wrongs: w.map(function (x) { return W(x[0], 'logikai-muvelet', x[1]); }),
      tips: ['Indirekt bizonyításnál az állítás tagadását tesszük fel.', t === 1 || t === 3 ? '„Ha A, akkor B” tagadása: A teljesül, de B nem.' : t === 2 ? 'A „végtelen sok” tagadása: „csak véges sok”.' : 'Fogalmazd meg pontosan, mikor lenne hamis az állítás.', 'A helyes feltevés: ' + ans + '.'],
      solution: ans + '. Ebből ellentmondásra jutunk, így az állítás igaz.'
    };
  });

  /* ===================== EGYETEM 1 ===================== */
  function seqT(p, q, d) { return '[[' + (p === 1 ? '' : p) + 'n ' + (q < 0 ? '− ' + (-q) : '+ ' + q) + '/n ' + (d < 0 ? '− ' + (-d) : '+ ' + d) + ']]'; }
  topic('egyetem1', 'Sorozatok és sorok', 'u-kuszobindex', 'Konvergencia definíciója: küszöbindex', ['m-sorozathatar', 'u-hatarertek'],
    L('A határérték pontos definíciója a matematika egyik alapköve: a vizsgán gyakran kérik, hogy egy adott ε-hoz konkrétan határozd meg a küszöbindexet.',
      'Az (aₙ) sorozat határértéke A, ha minden ε > 0-hoz van olyan N küszöbindex, hogy minden n > N esetén |aₙ − A| < ε. A küszöbindex kiszámítása: írd fel |aₙ − A|-t egyszerűsített alakban (törtnél közös nevezőre hozva), majd oldd meg az |aₙ − A| < ε egyenlőtlenséget n-re. A legkisebb jó n az első egész szám, amely már kielégíti az egyenlőtlenséget.',
      'aₙ → A, ha ∀ε > 0 ∃N: n > N ⇒ |aₙ − A| < ε.  [[pn + q/n + d]] − p = [[q − pd/n + d]].',
      'aₙ = [[2n + 1/n + 3]], ε = [[1/100]]',
      ['A határérték 2, és aₙ − 2 = [[2n + 1 − 2n − 6/n + 3]] = [[−5/n + 3]].', '|aₙ − 2| < [[1/100]] ⟺ n + 3 > 500 ⟺ n > 497.', 'A legkisebb ilyen n a 498.'],
      ['Az egyenlőtlenség szigorú: az egyenlőség esete még nem jó.', 'A határértéket a főegyütthatók hányadosa adja.'],
      null, null));
  reg('u-kuszobindex', 'kuszobindex', 3, function (r) {
    var p, q, d, K, E = r.pick([10, 20, 50, 100, 1000]);
    do { p = r.int(1, 5); q = r.int(-9, 9); d = r.int(1, 9); K = Math.abs(q - p * d); } while (K === 0);
    var ans = K * E - d + 1;
    var wr = uniqW([W(K * E - d, 'eggyel-el', 'n = ' + (K * E - d) + ' esetén |aₙ − ' + p + '| éppen [[1/' + E + ']], ez még nem kisebb.'), W(K * E + 1, 'reszleges-szamolas', 'A nevezőben n + ' + d + ' áll: n + ' + d + ' > ' + K * E + '.'), W(Math.abs(q) * E - d + 1 > 0 && Math.abs(q) * E - d + 1 !== ans ? Math.abs(q) * E - d + 1 : ans + d, 'keplet-hiba', 'Az aₙ − A különbséget közös nevezőre hozva: [[' + num(q) + ' − ' + p * d + '/n + ' + d + ']].')], ans);
    return {
      data: { p: p, q: q, d: d, E: E }, prompt: 'Legalább mekkora n esetén teljesül, hogy |aₙ − A| < [[1/' + E + ']], ahol A a sorozat határértéke?', math: 'aₙ = ' + seqT(p, q, d), vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: ['A határérték A = ' + p + '.', 'aₙ − ' + p + ' = [[' + num(q - p * d) + '/n + ' + d + ']], tehát |aₙ − ' + p + '| = [[' + K + '/n + ' + d + ']].', '[[' + K + '/n + ' + d + ']] < [[1/' + E + ']] ⟺ n + ' + d + ' > ' + K * E + ' ⟺ n > ' + (K * E - d) + '; a legkisebb ilyen n = ' + ans + '.'],
      solution: 'n > ' + (K * E - d) + ', a legkisebb ilyen n = ' + ans + '.'
    };
  });

  var CAU = ['[[1/n]]', '[[(−1)^n/n]]', '(1 + [[1/n]])^n', '[[1/2^n]]', '[[n/n + 1]]', '[[sin n/n]]', '1 + [[1/2]] + [[1/4]] + … + [[1/2^n]]', '[[1/n^2]]'];
  var NCAU = ['(−1)^n', 'n^2', 'ln n', '1 + [[1/2]] + [[1/3]] + … + [[1/n]]', '√(n)', 'sin([[nπ/2]])', '(−1)^n · [[n/n + 1]]', '2^n'];
  topic('egyetem1', 'Sorozatok és sorok', 'u-cauchy', 'Cauchy-sorozatok', ['u-kuszobindex'],
    L('A Cauchy-kritériummal úgy dönthetjük el egy sorozat konvergenciáját, hogy nem kell előre tudnunk a határértéket; a sorok konvergenciájának vizsgálata is erre épül.',
      'Egy sorozat Cauchy-sorozat, ha a tagjai egymáshoz kerülnek tetszőlegesen közel: minden ε > 0-hoz van N, hogy n, m > N esetén |aₙ − aₘ| < ε. A valós számok körében ez pontosan akkor teljesül, ha a sorozat konvergens. Tehát: a konvergens sorozatok Cauchy-sorozatok, a divergensek (végtelenbe tartók vagy oszcillálók) nem. Figyelj: az, hogy a szomszédos tagok különbsége 0-hoz tart, még nem elég (a harmonikus sor részletösszegei is ilyenek, mégis végtelenbe tartanak).',
      'A valós számok körében: (aₙ) Cauchy-sorozat ⟺ (aₙ) konvergens.',
      'Cauchy-sorozat-e sₙ = 1 + [[1/2]] + … + [[1/n]]?',
      ['A szomszédos tagok különbsége [[1/n + 1]] → 0, ez még nem dönt.', 's₂ₙ − sₙ = [[1/n + 1]] + … + [[1/2n]] ≥ n · [[1/2n]] = [[1/2]].', 'Ez nem lesz kisebb [[1/2]]-nél, tehát nem Cauchy-sorozat (sₙ → ∞).'],
      ['A Cauchy-tulajdonsághoz bármely két késői tag közel kell legyen, nem csak a szomszédosak.', 'Korlátosság sem elég: a (−1)ⁿ korlátos, de nem Cauchy.'],
      null, null));
  reg('u-cauchy', 'cauchysor', 3, function (r) {
    var neg = r.next() < 0.4, ans, wr;
    if (!neg) { ans = r.pick(CAU); wr = r.shuffle(NCAU.slice()).slice(0, 3).map(function (s) { return W(s, 'elmeleti-tevhit', 'Ez a sorozat divergens (végtelenbe tart vagy oszcillál), ezért nem Cauchy-sorozat.'); }); }
    else { ans = r.pick(NCAU); wr = r.shuffle(CAU.slice()).slice(0, 3).map(function (s) { return W(s, 'elmeleti-tevhit', 'Ez a sorozat konvergens, ezért Cauchy-sorozat.'); }); }
    return {
      data: { neg: neg }, prompt: neg ? 'Melyik sorozat NEM Cauchy-sorozat?' : 'Melyik sorozat Cauchy-sorozat?', vtype: 'text', kind: 'choice', answer: 'aₙ = ' + ans, wrongs: wr.map(function (w) { return W('aₙ = ' + w.v, w.err, w.fb); }),
      tips: ['A valós számok körében a Cauchy-sorozatok pontosan a konvergens sorozatok.', 'Nézd meg mindegyiknél: van-e véges határértéke?', (neg ? 'Nem konvergens, így nem Cauchy-sorozat: ' : 'Konvergens, így Cauchy-sorozat: ') + 'aₙ = ' + ans + '.'],
      solution: 'aₙ = ' + ans + (neg ? ' divergens, ezért nem Cauchy-sorozat.' : ' konvergens, ezért Cauchy-sorozat.')
    };
  });

  function qf(a, b, c) { var s = (a === 1 ? '' : a === -1 ? '−' : num(a)) + 'x^2'; if (b) s += (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x'; if (c) s += (c < 0 ? ' − ' : ' + ') + Math.abs(c); return s; }
  topic('egyetem1', 'Függvények határértéke', 'u-weierstrass', 'Weierstrass-tétel: szélsőérték zárt intervallumon', ['u-bolzano', 'e-ertekkeszlet'],
    L('Optimalizálásnál (legnagyobb haszon, legkisebb költség) mindig korlátos tartományon keresünk; a Weierstrass-tétel garantálja, hogy ott a szélsőérték létezik.',
      'Weierstrass tétele: zárt, korlátos [a; b] intervallumon folytonos függvény felveszi a legnagyobb és a legkisebb értékét. Ezek vagy az intervallum belsejében vannak (ahol a derivált 0, parabolánál a csúcspontban), vagy a végpontokban. Ezért elég kiszámolni a függvényértéket a végpontokban és a belső stacionárius pontokban, és ezek közül kiválasztani a legnagyobbat, illetve a legkisebbet.',
      'Folytonos f: [a; b] → ℝ felveszi a maximumát és a minimumát. Jelöltek: f(a), f(b) és f a belső stacionárius pontokban.',
      'f(x) = x² − 4x + 1 a [−1; 3] intervallumon, maximum?',
      ['A csúcspont x = 2, ez benne van: f(2) = −3.', 'A végpontokban: f(−1) = 6, f(3) = −2.', 'A legnagyobb érték 6 (x = −1-ben), a legkisebb −3.'],
      ['A végpontokat is meg kell vizsgálni, nem csak a stacionárius pontot.', 'Ha a csúcspont kívül esik az intervallumon, nem jelölt.'],
      null, null));
  reg('u-weierstrass', 'weierstrass', 2, function (r) {
    var a = r.pick([1, -1, 2, -2]), u = r.int(-4, 4), v = r.int(-6, 6), lo, hi, wantMax = r.next() < 0.5;
    do { lo = r.int(-6, 4); hi = lo + r.int(2, 6); } while (hi > 8);
    var f = function (x) { return a * (x - u) * (x - u) + v; }, b = -2 * a * u, c = a * u * u + v;
    var cands = [lo, hi]; if (u > lo && u < hi) cands.push(u);
    var vals = cands.map(f), ans = wantMax ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
    var other = wantMax ? Math.min.apply(null, vals) : Math.max.apply(null, vals);
    var wr = uniqW([W(f(u), 'vegpont-hiba', u > lo && u < hi ? 'A csúcspontban ' + (a > 0 ? 'minimum' : 'maximum') + ' van; nézd meg a végpontokat is.' : 'A csúcspont (x = ' + num(u) + ') nincs az intervallumban, ezért nem jelölt.'), W(other, 'min-max', 'Ez a ' + (wantMax ? 'legkisebb' : 'legnagyobb') + ' érték.'), W(f(lo) === ans ? f(hi) : f(lo), 'vegpont-hiba', 'Hasonlítsd össze az összes jelöltet: f(' + num(lo) + ') = ' + num(f(lo)) + ', f(' + num(hi) + ') = ' + num(f(hi)) + '.'), W(ans + (wantMax ? 1 : -1), 'reszleges-szamolas', 'Számold újra a függvényértékeket.')], ans).slice(0, 3);
    return {
      data: { a: a, b: b, c: c, lo: lo, hi: hi, wantMax: wantMax }, prompt: 'Mennyi az f függvény ' + (wantMax ? 'legnagyobb' : 'legkisebb') + ' értéke a [' + num(lo) + '; ' + num(hi) + '] intervallumon?', math: 'f(x) = ' + qf(a, b, c), vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: ['Jelöltek: a két végpont és a csúcspont, ha az intervallumba esik. A csúcspont x = ' + num(u) + (u > lo && u < hi ? ', ez benne van.' : ', ez nincs benne.'), 'f(' + num(lo) + ') = ' + num(f(lo)) + ', f(' + num(hi) + ') = ' + num(f(hi)) + (u > lo && u < hi ? ', f(' + num(u) + ') = ' + num(f(u)) : '') + '.', 'A ' + (wantMax ? 'legnagyobb' : 'legkisebb') + ': ' + num(ans) + '.'],
      solution: 'A jelöltek közül a ' + (wantMax ? 'legnagyobb' : 'legkisebb') + ' érték ' + num(ans) + '.'
    };
  });

  KO.regroup();
})(globalThis.KO = globalThis.KO || {});
