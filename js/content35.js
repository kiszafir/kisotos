/* Kisötös – tartalom, 35. csomag: a tanterv még hiányzó témái.
   Alsó: alaki, helyi és valódi érték a 10 000-es számkörben. Felső: tizedes tört osztása tizedes törttel, törtes egyenlet,
   henger felszíne és térfogata, sokszögek külső szögei, módusz és terjedelem.
   Érettségi: másodfokú függvény értékkészlete, törlesztőrészlet. Emelt: teljes indukció, harmadfokú egyenlet gyöktényezővel,
   átváltás tetszőleges alapú számrendszerbe. Egyetem: 1^∞ alakú határérték, speciális mátrixok, Jacobi-determináns,
   az exponenciális eloszlás örökifjú tulajdonsága, Markov-egyenlőtlenség. */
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
  /* Ezres tagolás nem törő szóközzel (10 000 fölött), és a helyes névelő a szám elé. */
  function grp(v) { var neg = v < 0, t = String(Math.abs(v)); if (t.length > 4) t = t.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); return (neg ? '−' : '') + t; }
  function az(v) { if (v < 0) return 'a'; var t = String(v); return (t[0] === '5' || (t[0] === '1' && t.length % 3 === 1)) ? 'az' : 'a'; }
  function azw(w) { return /^[aáeéiíoóöőuúüű]/i.test(w) ? 'az' : 'a'; }
  var VEL = { 2: '-vel', 3: '-mal', 4: '-gyel', 5: '-tel', 6: '-tal', 7: '-tel', 8: '-cal', 9: '-cel' };
  var SUF = { 3: '-as', 4: '-es', 5: '-ös', 6: '-os', 7: '-es', 8: '-as', 9: '-es' };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /* Egész szám tizedes alakban: dstr(352, 2) = "3,52". */
  function dstr(v, dec) {
    var neg = v < 0, s = String(Math.abs(v)); while (s.length <= dec) s = '0' + s;
    var out = dec ? s.slice(0, s.length - dec) + ',' + s.slice(s.length - dec) : s;
    if (dec) out = out.replace(/0+$/, '').replace(/,$/, '');
    return (neg ? '−' : '') + out;
  }
  function poly(cs, v) { var out = '', d = cs.length - 1; cs.forEach(function (c, i) { if (c === 0) return; var p = d - i, sx = p === 0 ? '' : p === 1 ? v : v + '^' + p, ab = Math.abs(c), t = (ab === 1 && sx ? '' : String(ab)) + sx; out += out === '' ? (c < 0 ? '−' : '') + t : (c < 0 ? ' − ' : ' + ') + t; }); return out || '0'; }

  /* ===================== ALSÓ TAGOZAT ===================== */
  var PLACES = ['egyesek', 'tízesek', 'százasok', 'ezresek', 'tízezresek'], PLACE1 = ['egyes', 'tízes', 'százas', 'ezres', 'tízezres'];
  function digitsTable(n) {
    var s = String(n), cols = PLACE1.slice(0, s.length).reverse().map(function (p) { return p.charAt(0).toUpperCase() + p.slice(1); });
    return { type: 'table', head: true, rows: [cols, s.split('')], alt: 'Helyiérték-táblázat: ' + num(n) };
  }
  topic('also', 'Számok és számlálás', 'a4-tizezer', 'Alaki, helyi és valódi érték a 10 000-es számkörben', ['a4-helyi1000'],
    L('A nagyobb számokat (például egy autó árát vagy egy város lakóinak számát) csak akkor értjük, ha tudjuk, melyik számjegy mennyit ér.',
      'Minden számjegynek három „értéke” van. Az alaki érték maga a számjegy (például 3). A helyi érték azt mondja meg, hol áll: egyesek, tízesek, százasok, ezresek vagy tízezresek helyén. A valódi érték a kettő szorzata: ha a 3 a százasok helyén áll, akkor 3 · 100 = 300-at ér. A számot így helyiértékek szerint fel is bonthatjuk: 7 352 = 7 000 + 300 + 50 + 2.',
      'Valódi érték = alaki érték · helyi érték. Egyesek: 1, tízesek: 10, százasok: 100, ezresek: 1 000, tízezresek: 10 000.',
      'Mennyit ér a 3 a 7 352-ben?',
      ['A 3 jobbról a harmadik helyen áll: a százasok helyén.', 'Alaki értéke 3, helyi értéke 100.', 'Valódi értéke 3 · 100 = 300.'],
      ['A 0 is foglal helyet: a 4 056-ban a 0 jelzi, hogy nincs százas, ezért a 4 ezreseket ér.', 'Mindig jobbról, az egyesektől kezdve számold a helyeket.'],
      digitsTable(7352), 'A táblázatból leolvasható, melyik számjegy melyik helyiértéken áll.'));
  reg('a4-tizezer', 'tizezer', 1, function (r) {
    var n, s, kind = r.int(0, 2);
    do { n = r.int(1000, 9999); s = String(n); } while (new Set(s).size < 4);
    if (kind === 0) {
      var pos = r.int(0, 3), digit = +s[s.length - 1 - pos], ans = digit * Math.pow(10, pos);
      if (digit === 0) { pos = 3; digit = +s[0]; ans = digit * 1000; }
      return {
        data: { n: n, digit: digit, kind: 0 }, prompt: 'Mennyi ' + az(digit) + ' ' + digit + ' valódi értéke ' + az(n) + ' ' + num(n) + ' számban?', fig: digitsTable(n), vtype: 'int', kind: 'input', answer: ans,
        wrongs: uniqW([W(digit, 'helyiertek', 'Ez az alaki érték; a valódi értékhez szorozni kell a helyi értékkel.'), W(digit * Math.pow(10, pos + 1), 'helyiertek', 'Jobbról, az egyesektől kezdve számold a helyeket.'), W(pos > 0 ? digit * Math.pow(10, pos - 1) : digit * 10, 'helyiertek', 'Nézd meg újra, melyik helyiértéken áll a számjegy.')], ans),
        tips: ['Keresd meg, melyik helyen áll ' + az(digit) + ' ' + digit + '.', azw(PLACES[pos]).replace(/^a/, 'A') + ' ' + PLACES[pos] + ' helyén áll, ennek a helynek az értéke ' + num(Math.pow(10, pos)) + '.', digit + ' · ' + num(Math.pow(10, pos)) + ' = ' + num(ans)],
        solution: az(digit).replace(/^a/, 'A') + ' ' + digit + ' ' + azw(PLACES[pos]) + ' ' + PLACES[pos] + ' helyén áll, valódi értéke ' + num(ans) + '.'
      };
    }
    if (kind === 1) {
      var d = s.split('').map(Number), parts = [], k;
      for (k = 0; k < 4; k++) parts.push(d[k] + ' ' + PLACE1[3 - k]);
      return {
        data: { n: n, kind: 1 }, prompt: 'Melyik számot kapjuk, ha összeadjuk: ' + parts.join(' + ') + '?', vtype: 'int', kind: 'input', answer: n,
        wrongs: uniqW([W(d[0] + d[1] + d[2] + d[3], 'helyiertek', 'A számjegyeket nem összeadni kell, hanem a helyükre írni.'), W(+s.split('').reverse().join(''), 'forditva', 'Az ezresek kerülnek balra, az egyesek jobbra.'), W(n + 1000, 'eggyel-el', 'Számold meg újra az ezreseket.')], n),
        tips: ['Írd be a számjegyeket a helyiérték-táblázatba: ezresek, százasok, tízesek, egyesek.', d[0] + ' ezres = ' + num(d[0] * 1000) + ', ' + d[1] + ' százas = ' + d[1] * 100 + ', ' + d[2] + ' tízes = ' + d[2] * 10 + '.', 'Összesen ' + num(n)],
        solution: num(d[0] * 1000) + ' + ' + d[1] * 100 + ' + ' + d[2] * 10 + ' + ' + d[3] + ' = ' + num(n) + '.'
      };
    }
    var p2 = r.int(0, 3), dg = +s[s.length - 1 - p2], ansT = PLACES[p2];
    return {
      data: { n: n, digit: dg, kind: 2 }, prompt: 'Melyik helyiértéken áll ' + az(dg) + ' ' + dg + ' ' + az(n) + ' ' + num(n) + ' számban?', vtype: 'text', kind: 'choice', answer: ansT,
      wrongs: PLACES.slice(0, 4).filter(function (p) { return p !== ansT; }).map(function (p, i) { return W(p, 'helyiertek', 'Jobbról számolj: egyesek, tízesek, százasok, ezresek.'); }),
      tips: ['Jobbról kezdd: az utolsó számjegy az egyes.', az(dg).replace(/^a/, 'A') + ' ' + dg + ' jobbról ' + az(p2 + 1) + ' ' + (p2 + 1) + '. helyen áll.', azw(ansT).replace(/^a/, 'A') + ' ' + ansT + ' helyén.'],
      solution: az(dg).replace(/^a/, 'A') + ' ' + dg + ' jobbról ' + az(p2 + 1) + ' ' + (p2 + 1) + '. helyen, ' + azw(ansT) + ' ' + ansT + ' helyén áll.'
    };
  });

  /* ===================== FELSŐ TAGOZAT ===================== */
  topic('tortek', 'Tizedes törtek', 't6-tizedesoszt', 'Tizedes tört osztása tizedes törttel', ['t6-tizedesszorzas'],
    L('A boltban az egységár, a tankolásnál a liter ár és a receptek átszámítása is tizedes törtekkel való osztás.',
      'Tizedes törttel nehéz osztani, egész számmal könnyű. Ezért az osztót egész számmá alakítjuk: annyiszor tízzel szorozzuk, ahány tizedesjegye van. Hogy a hányados ne változzon, az osztandót is ugyanannyiszor szorozzuk (a tizedesvesszőt mindkettőben ugyanannyi hellyel jobbra visszük). Utána egész számmal osztunk, ahogy eddig.',
      'a : b = (a · 10ᵏ) : (b · 10ᵏ); a k-t úgy választjuk, hogy b · 10ᵏ egész legyen.',
      '7,2 : 0,03',
      ['Az osztónak 2 tizedesjegye van: mindkét számot 100-zal szorozzuk.', '720 : 3.', '= 240.'],
      ['A vesszőt mindkét számban ugyanannyival kell eltolni.', 'Ha az osztó 1-nél kisebb, a hányados nagyobb lesz az osztandónál.'],
      null, null));
  reg('t6-tizedesoszt', 'tizedesoszt', 2, function (r) {
    var bd = r.pick([1, 1, 2]), bi, qd = r.pick([0, 0, 1]), qi;
    do { bi = bd === 1 ? r.int(2, 99) : r.int(2, 99); } while (bi % 10 === 0);
    do { qi = qd === 0 ? r.int(2, 60) : r.int(11, 99); } while (qd === 1 && qi % 10 === 0);
    var ai = bi * qi, ad = bd + qd, a = dstr(ai, ad), b = dstr(bi, bd), ans = dstr(qi, qd);
    var wr = uniqW([W(dstr(qi * 10, qd), 'tizedesvesszo', 'Mindkét számban ugyanannyi hellyel tolj a vesszőn.'), W(dstr(qi, qd + 1), 'tizedesvesszo', 'Az osztandót is meg kell szorozni ugyanannyiszor, mint az osztót.'), W(dstr(qi * 100, qd), 'tizedesvesszo', 'Az osztónak ' + bd + ' tizedesjegye van: ' + (bd === 1 ? '10' : '100') + '-zal szorozz.')], ans);
    return {
      data: { ai: ai, ad: ad, bi: bi, bd: bd }, prompt: 'Mennyi a hányados?', math: a + ' : ' + b, vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Az osztó tizedesjegyeinek száma: ' + bd + '. Szorozz mindkét számot ' + (bd === 1 ? '10' : '100') + '-zal.', a + ' : ' + b + ' = ' + dstr(ai, ad - bd) + ' : ' + bi + '.', 'A hányados: ' + ans + '.'],
      solution: a + ' : ' + b + ' = ' + dstr(ai, ad - bd) + ' : ' + bi + ' = ' + ans + '.'
    };
  });

  topic('tortek', 'Algebra és egyenletek', 't7-tortesegyenlet', 'Törtes elsőfokú egyenlet', ['t8-egyenlet2'],
    L('A keverési, átlagolási és arányos osztásos feladatok egyenletében gyakran törtek szerepelnek.',
      'A törteket úgy tüntetjük el, hogy az egyenlet mindkét oldalát megszorozzuk a nevezők legkisebb közös többszörösével. Így minden tag egész lesz, és a megszokott lépésekkel (rendezés, összevonás, osztás) megoldjuk. A végén ellenőrizzük behelyettesítéssel.',
      'Szorozz a nevezők legkisebb közös többszörösével: minden törtből egész lesz, az egyenlet megoldása nem változik.',
      '[[x/2]] + [[x/3]] = 10',
      ['A közös nevező 6: mindkét oldalt 6-tal szorozzuk.', '3x + 2x = 60.', '5x = 60, tehát x = 12. Ellenőrzés: 6 + 4 = 10.'],
      ['A jobb oldalt is szorozni kell, nem csak a törteket.', 'A számlálót zárójelként kezeld: [[x + 3/4]] · 4 = x + 3, nem x + 12.'],
      null, null));
  reg('t7-tortesegyenlet', 'tortesegyenlet1', 2, function (r) {
    var type = r.int(0, 1), ans, math, wr, tips, data;
    if (type === 0) {
      var a = r.int(-9, 9), b = r.pick([2, 3, 4, 5, 6]), c = r.int(-6, 9); ans = b * c - a;
      math = '[[x ' + (a < 0 ? '− ' + (-a) : '+ ' + a) + '/' + b + ']] = ' + num(c); data = { type: 0, a: a, b: b, c: c };
      if (a === 0) math = '[[x/' + b + ']] = ' + num(c);
      wr = [W(c * b + a, 'elojel', 'Az állandó tagot át kell vinni a másik oldalra, ott az előjele megfordul.'), W(c - a, 'nem-osztott', 'Előbb szorozz ' + b + VEL[b] + ', hogy eltűnjön a tört.'), W(Math.round((c - a) * b), 'muveleti-sorrend', 'Szorozz előbb ' + b + VEL[b] + ': x ' + (a < 0 ? '− ' + (-a) : '+ ' + a) + ' = ' + num(b * c) + '.')];
      tips = ['Szorozd meg mindkét oldalt ' + b + VEL[b] + '.', 'x ' + (a < 0 ? '− ' + (-a) : '+ ' + a) + ' = ' + num(b * c) + '.', 'x = ' + num(ans)];
    } else {
      var P = r.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 6], [2, 6], [3, 6]]), p = P[0], q = P[1], l = p * q / gcd(p, q), k = r.int(1, 4) * (r.next() < 0.2 ? -1 : 1);
      ans = l * k; var sum = ans / p + ans / q; data = { type: 1, p: p, q: q, s: sum };
      math = '[[x/' + p + ']] + [[x/' + q + ']] = ' + num(sum);
      wr = [W(sum * (p + q), 'elmeleti-tevhit', 'A törtek összege nem [[x/' + (p + q) + ']]: hozd közös nevezőre.'), W(Math.round(sum * l / 2) || ans + l, 'reszleges-szamolas', 'Mindkét oldalt szorozd ' + l + '-vel, a jobb oldalt is.'), W(sum * p * q, 'nem-legkisebb', 'Szorozz a legkisebb közös többszörössel (' + l + '), és vond össze a tagokat.')];
      tips = ['A nevezők legkisebb közös többszöröse ' + l + '.', (l / p === 1 ? '' : l / p) + 'x + ' + (l / q === 1 ? '' : l / q) + 'x = ' + num(sum * l) + ', vagyis ' + (l / p + l / q) + 'x = ' + num(sum * l) + '.', 'x = ' + num(ans)];
    }
    return { data: data, prompt: 'Oldd meg az egyenletet!', math: math, vtype: 'int', kind: 'input', answer: ans, wrongs: uniqW(wr, ans), tips: tips, solution: tips[1] + ' Ebből x = ' + num(ans) + '.' };
  });

  topic('tortek', 'Geometria és mérés', 't8-henger', 'Henger felszíne és térfogata', ['t8-korkerulet', 't6-kocka'],
    L('A konzervdoboz, a cső és a víztorony mind henger: az anyagszükségletet a felszín, a befogadóképességet a térfogat adja.',
      'A henger két egybevágó körlapból és egy palástból áll. Ha a palástot kiterítjük, téglalapot kapunk: egyik oldala a kör kerülete (2πr), a másik a henger magassága (m). Így a felszín A = 2 · r²π + 2rπ · m. A térfogat, mint minden hasábszerű testnél, alapterület szorozva magassággal: V = r²π · m.',
      'Henger: V = r²π · m, A = 2r²π + 2rπm = 2rπ(r + m).',
      'r = 3 cm, m = 5 cm',
      ['V = 9π · 5 = 45π cm³.', 'Két alaplap: 2 · 9π = 18π; palást: 2 · 3π · 5 = 30π.', 'A = 48π cm².'],
      ['A felszínben két alaplap van, nem egy.', 'Átmérő megadásakor előbb felezd: r = d : 2.'],
      { type: 'solid', k: 'cyl', lr: 'r = 3', lh: 'm = 5', alt: 'Egyenes körhenger' }, 'Az alaplap sugara r, a henger magassága m.'));
  reg('t8-henger', 'hengerfelszin', 2, function (r) {
    var rr = r.int(1, 8), m = r.int(2, 12), askV = r.next() < 0.5, diam = r.next() < 0.25, ans = askV ? rr * rr * m : 2 * rr * (rr + m);
    var given = diam ? 'alapkörének átmérője ' + 2 * rr + ' cm' : 'alapkörének sugara ' + rr + ' cm';
    var wr = askV ? [W(2 * rr * m, 'felszin-terfogat', 'Ez a palást területe; a térfogathoz r²π · m kell.'), W(rr * m, 'negyzet-elmaradt', 'Az alapterület r²π: a sugarat négyzetre kell emelni.'), W(diam ? 4 * rr * rr * m : rr * rr * m * 2, diam ? 'felezes-elmaradt' : 'elmeleti-tevhit', diam ? 'Az átmérőt előbb felezni kell.' : 'A térfogat r²π · m, nincs benne 2-es szorzó.')]
      : [W(rr * rr + 2 * rr * m, 'reszleges-szamolas', 'Két alaplap van: 2r²π.'), W(2 * rr * m, 'reszleges-szamolas', 'Ez csak a palást; a két alaplap is kell.'), W(rr * rr * m, 'felszin-terfogat', 'Ez a térfogat, nem a felszín.')];
    return {
      data: { r: rr, m: m, askV: askV }, prompt: 'Egy egyenes körhenger ' + given + ', magassága ' + m + ' cm. ' + (askV ? 'Térfogata k · π cm³.' : 'Felszíne k · π cm².') + ' Mennyi a k?',
      fig: { type: 'solid', k: 'cyl', lr: diam ? 'd = ' + 2 * rr : 'r = ' + rr, lh: 'm = ' + m, alt: 'Egyenes körhenger' }, vtype: 'int', kind: 'input', answer: ans, wrongs: uniqW(wr, ans),
      tips: [(diam ? 'r = ' + 2 * rr + ' : 2 = ' + rr + ' cm. ' : '') + (askV ? 'V = r²π · m.' : 'A = 2r²π + 2rπ · m.'), askV ? 'V = ' + rr * rr + 'π · ' + m + '.' : '2 · ' + rr * rr + 'π + 2 · ' + rr + 'π · ' + m + ' = ' + 2 * rr * rr + 'π + ' + 2 * rr * m + 'π.', (askV ? 'V = ' : 'A = ') + ans + 'π'],
      solution: (askV ? 'V = ' : 'A = ') + ans + 'π ' + (askV ? 'cm³' : 'cm²') + ', tehát k = ' + ans + '.'
    };
  });

  var EXT = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36];
  function regPoly(n, alt) {
    var items = [], i, pts = [];
    for (i = 0; i < n; i++) { var a = Math.PI / 2 + 2 * Math.PI * i / n; pts.push([Math.round(300 * Math.cos(a)) / 100, Math.round(300 * Math.sin(a)) / 100]); }
    items.push({ k: 'poly', p: pts, cls: 'fill' });
    var A = pts[0], B = pts[1], dl = Math.hypot(B[0] - A[0], B[1] - A[1]), ext = [B[0] + (B[0] - A[0]) / dl * 1.8, B[1] + (B[1] - A[1]) / dl * 1.8];
    items.push({ k: 'seg', a: B, b: ext, cls: 'dash' }, { k: 'angle', at: B, from: ext, to: pts[2], r: 34, t: 'külső' });
    return { type: 'geo', alt: alt || 'Szabályos ' + n + '-szög egy külső szöggel', items: items };
  }
  topic('tortek', 'Geometria és mérés', 't8-kulsoszog', 'Sokszögek külső szögei', ['t8-sokszog'],
    L('A szabályos sokszögek (csempék, közlekedési táblák, csavarfejek) szögeit a külső szögekből lehet a legegyszerűbben kiszámolni.',
      'A külső szög egy belső szög mellékszöge: ha egy oldalt meghosszabbítasz, a meghosszabbítás és a következő oldal között keletkezik, és a belső szöggel együtt 180°. Ha körbesétálsz a sokszög mentén, minden csúcsnál a külső szögnyit fordulsz, és a végén pontosan egyszer fordultál körbe. Ezért bármely konvex sokszög külső szögeinek összege 360°. Szabályos n-szögben minden külső szög egyforma: 360° : n.',
      'Konvex sokszög külső szögeinek összege 360°. Szabályos n-szög: külső szög = [[360°/n]], belső szög = 180° − külső szög.',
      'Szabályos nyolcszög',
      ['Külső szög: 360° : 8 = 45°.', 'Belső szög: 180° − 45° = 135°.', 'Ellenőrzés: (8 − 2) · 180° : 8 = 135°.'],
      ['A külső szögek összege nem függ az oldalak számától: mindig 360°.', 'Belső szög + külső szög = 180° (mellékszögek).'],
      regPoly(8, 'Szabályos nyolcszög egy külső szöggel'), 'Az oldal meghosszabbítása és a következő oldal közötti szög a külső szög.'));
  reg('t8-kulsoszog', 'kulsoszog', 2, function (r) {
    var n = r.pick(EXT), e = 360 / n, kind = r.int(0, 2), ans, prompt, tips, wr;
    if (kind === 0) { ans = e; prompt = 'Mekkora a szabályos ' + n + '-szög egy külső szöge (fokban)?'; tips = ['A külső szögek összege 360°.', 'Szabályos sokszögben mind egyforma: 360° : ' + n + '.', 'A külső szög ' + ans + '°.']; wr = [W(180 - e, 'kerdes-felreertes', 'Ez a belső szög; a külső szög a mellékszöge.'), W((n - 2) * 180, 'elmeleti-tevhit', 'Ez a belső szögek összege.'), W(180 / n, 'elmeleti-tevhit', 'A külső szögek összege 360°, nem 180°.')]; }
    else if (kind === 1) { ans = n; prompt = 'Egy szabályos sokszög minden külső szöge ' + e + '°. Hány oldala van?'; tips = ['A külső szögek összege 360°.', 'n = 360° : ' + e + '°.', 'A sokszögnek ' + n + ' oldala van.']; wr = [W(Math.round(180 / e) || n + 1, 'elmeleti-tevhit', 'A külső szögek összege 360°, nem 180°.'), W(Math.round(360 / (180 - e)) || n + 2, 'kerdes-felreertes', 'A ' + e + '° a külső szög, nem a belső.'), W(n + 2, 'eggyel-el', 'Ellenőrizd: ' + n + ' · ' + e + '° = 360°.')]; }
    else { ans = 180 - e; prompt = 'Mekkora a szabályos ' + n + '-szög egy belső szöge (fokban)? Használd a külső szöget!'; tips = ['Külső szög: 360° : ' + n + ' = ' + e + '°.', 'A belső szög ennek mellékszöge: 180° − ' + e + '°.', 'A belső szög ' + ans + '°.']; wr = [W(e, 'kerdes-felreertes', 'Ez a külső szög.'), W(180 - 180 / n, 'elmeleti-tevhit', 'A külső szög 360° : n, nem 180° : n.'), W((n - 2) * 180, 'reszleges-szamolas', 'Ez a belső szögek összege; oszd el ' + n + '-nel.')]; }
    return { data: { n: n, kind: kind }, prompt: prompt, fig: kind === 1 || n > 12 ? null : regPoly(n), vtype: 'int', kind: 'input', answer: ans, wrongs: uniqW(wr.filter(function (w) { return w.v > 0 && w.v % 1 === 0; }), ans), tips: tips, solution: tips[1] + ' ' + tips[2] };
  });

  topic('tortek', 'Statisztika és valószínűség', 't6-modusz', 'Módusz és terjedelem', ['t6-atlag'],
    L('Egy dolgozat eredményeinél nemcsak az átlag érdekes: a leggyakoribb jegy (módusz) és az eredmények szóródása (terjedelem) is sokat elárul.',
      'A módusz az az adat, amelyik a leggyakrabban fordul elő; ehhez számold meg, melyik érték hányszor szerepel (érdemes sorba rendezni az adatokat). A terjedelem azt mutatja, mekkora sávban mozognak az adatok: a legnagyobb és a legkisebb adat különbsége.',
      'Módusz: a leggyakoribb adat. Terjedelem = legnagyobb adat − legkisebb adat.',
      '4, 7, 5, 4, 9, 4, 6',
      ['Sorba rendezve: 4, 4, 4, 5, 6, 7, 9.', 'A 4 háromszor szerepel, a többi egyszer: a módusz 4.', 'Terjedelem: 9 − 4 = 5.'],
      ['A módusz egy adat, nem az, hogy hányszor fordul elő.', 'A terjedelemhez a legnagyobb és a legkisebb adat kell, nem az első és az utolsó felírt szám.'],
      null, null));
  reg('t6-modusz', 'moduszterj', 1, function (r) {
    var n = r.int(7, 10), mode = r.int(1, 20), data, ask = r.next() < 0.5 ? 'modusz' : 'terjedelem';
    do { data = [mode, mode, mode]; while (data.length < n) data.push(r.int(Math.max(0, mode - 9), mode + 9)); }
    while (data.filter(function (v) { return v === mode; }).length < 3 || data.some(function (v) { return v !== mode && data.filter(function (u) { return u === v; }).length >= data.filter(function (u) { return u === mode; }).length; }));
    data = r.shuffle(data);
    var mx = Math.max.apply(null, data), mn = Math.min.apply(null, data), cnt = data.filter(function (v) { return v === mode; }).length, ans = ask === 'modusz' ? mode : mx - mn;
    var wr = ask === 'modusz' ? [W(cnt, 'kerdes-felreertes', 'Ez azt mutatja, hányszor fordul elő a módusz; maga a módusz az adat: ' + mode + '.'), W(mx - mn, 'kerdes-felreertes', 'Ez a terjedelem.'), W(data.slice().sort(function (a, b) { return a - b; })[Math.floor(n / 2)], 'atlag-median', 'Ez a középső adat (medián); a módusz a leggyakoribb.')]
      : [W(Math.abs(data[data.length - 1] - data[0]) || mx, 'rendezes-elmaradt', 'A legnagyobb és a legkisebb adat különbsége kell, nem az elsőé és az utolsóé.'), W(mx, 'reszleges-szamolas', 'Ez a legnagyobb adat; vond ki belőle a legkisebbet.'), W(mx + mn, 'elojel', 'Különbség kell, nem összeg.')];
    return {
      data: { list: data, ask: ask }, prompt: 'Mennyi az adatok ' + (ask === 'modusz' ? 'módusza' : 'terjedelme') + '?', math: data.join(', '), vtype: 'int', kind: 'input', answer: ans, wrongs: uniqW(wr, ans),
      tips: ['Rendezd sorba az adatokat.', 'Sorban: ' + data.slice().sort(function (a, b) { return a - b; }).join(', ') + '.', ask === 'modusz' ? az(mode).replace(/^a/, 'A') + ' ' + mode + ' fordul elő a legtöbbször (' + cnt + '-szor).' : mx + ' − ' + mn + ' = ' + ans],
      solution: ask === 'modusz' ? 'A módusz ' + mode + '.' : 'A terjedelem ' + mx + ' − ' + mn + ' = ' + ans + '.'
    };
  });

  /* ===================== ÉRETTSÉGI ===================== */
  function iv(l, a, b, rr) { return (l ? '[' : '(') + a + '; ' + b + (rr ? ']' : ')'); }
  function vtx(a, u, v) { return (a === 1 ? '' : a === -1 ? '−' : num(a)) + '(x ' + (u < 0 ? '+ ' + (-u) : '− ' + u) + ')^2' + (v === 0 ? '' : v < 0 ? ' − ' + (-v) : ' + ' + v); }
  topic('erettsegi', 'Függvények és sorozatok', 'e-ertekkeszlet', 'Másodfokú függvény értékkészlete', ['e-csucspont'],
    L('Az érettségin gyakori kérdés egy függvény értékkészlete vagy legnagyobb, legkisebb értéke egy intervallumon.',
      'Az értékkészlet a függvény által felvett értékek halmaza. A másodfokú függvényt írd teljes négyzetes (csúcsponti) alakba: f(x) = a(x − u)² + v. A (x − u)² sosem negatív, ezért ha a > 0, a függvény legkisebb értéke v (a csúcsban), és fölfelé minden értéket felvesz; ha a < 0, v a legnagyobb érték. Intervallumon nézd meg, benne van-e a csúcs, és számold ki a végpontokban is az értéket: ezek közül a legkisebb és a legnagyobb a szélsőérték.',
      'f(x) = a(x − u)² + v az ℝ-en: a > 0 esetén R_f = [v; ∞), a < 0 esetén R_f = (−∞; v].',
      'f(x) = 2(x − 1)^2 − 3',
      ['A csúcspont (1; −3), a = 2 > 0, tehát fölfelé nyitott parabola.', 'A legkisebb érték −3, ezt x = 1-nél veszi fel.', 'R_f = [−3; ∞).'],
      ['Az értékkészlet y-értékekből áll, nem x-ekből.', 'Intervallumon a csúcs csak akkor számít, ha az intervallumban van.'],
      { type: 'plot', xmin: -3, xmax: 5, ymin: -5, ymax: 9, fns: [{ k: 'quad', a: 2, b: -4, c: -1 }], pts: [{ x: 1, y: -3, label: '(1; −3)', pos: 'r' }], alt: 'Fölfelé nyitott parabola, csúcs (1; −3)' }, 'A parabola a csúcsnál a legalacsonyabb, onnan fölfelé minden értéket felvesz.'));
  reg('e-ertekkeszlet', 'ertekkeszlet', 2, function (r) {
    var a = r.pick([-2, -1, 1, 2, 3]), u = r.int(-4, 4), v = r.int(-6, 6), onR = r.next() < 0.55, f = vtx(a, u, v), ans, wr, tips, data;
    var fn = { k: 'quad', a: a, b: -2 * a * u, c: a * u * u + v };
    if (onR) {
      ans = a > 0 ? iv(true, num(v), '∞', false) : iv(false, '−∞', num(v), true); data = { a: a, u: u, v: v, onR: true };
      wr = [W(a > 0 ? iv(false, '−∞', num(v), true) : iv(true, num(v), '∞', false), 'ellenkezo-irany', 'a ' + (a > 0 ? '> 0: a parabola fölfelé nyitott' : '< 0: a parabola lefelé nyitott') + '.'), W(a > 0 ? iv(true, num(u), '∞', false) : iv(false, '−∞', num(u), true), 'kerdes-felreertes', 'Az értékkészlet y-értékekből áll: a csúcs második koordinátája kell (' + num(v) + ').'), W(a > 0 ? iv(false, num(v), '∞', false) : iv(false, '−∞', num(v), false), 'vegpont-hiba', 'A csúcsban felveszi a ' + num(v) + '-et, ezért a végpont zárt.')];
      tips = ['Olvasd le a csúcspontot: (' + num(u) + '; ' + num(v) + ').', a > 0 ? 'a > 0: ' + az(v) + ' ' + num(v) + ' a legkisebb érték.' : 'a < 0: ' + az(v) + ' ' + num(v) + ' a legnagyobb érték.', 'R_f = ' + ans];
    } else {
      var p, q; do { p = r.int(u - 4, u + 2); q = p + r.int(2, 6); } while (!(p <= u + 3 && q >= u - 3));
      var F = function (x) { return a * (x - u) * (x - u) + v; }, vals = [F(p), F(q)], inside = u >= p && u <= q;
      if (inside) vals.push(v);
      var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
      ans = iv(true, num(lo), num(hi), true); data = { a: a, u: u, v: v, onR: false, p: p, q: q };
      var endsOnly = iv(true, num(Math.min(F(p), F(q))), num(Math.max(F(p), F(q))), true), noIv = a > 0 ? iv(true, num(v), '∞', false) : iv(false, '−∞', num(v), true);
      wr = [W(endsOnly, 'reszleges-szamolas', 'A csúcs (x = ' + num(u) + ') az intervallumban van, ott is meg kell nézni az értéket.'), W(noIv, 'tartomany-hiba', 'Csak a [' + num(p) + '; ' + num(q) + '] intervallumon kell vizsgálni.'), W(iv(true, num(p), num(q), true), 'kerdes-felreertes', 'Ez az értelmezési tartomány; az értékkészlet a függvényértékekből áll.')];
      if (!inside) wr[0] = W(iv(true, num(Math.min(lo, v)), num(Math.max(hi, v)), true), 'tartomany-hiba', 'A csúcs (x = ' + num(u) + ') nincs az intervallumban, ezért ott nem számít.');
      tips = ['A csúcs x = ' + num(u) + (inside ? ', benne van az intervallumban: f(' + num(u) + ') = ' + num(v) + '.' : ', nincs az intervallumban.'), 'A végpontokban: f(' + num(p) + ') = ' + num(F(p)) + ', f(' + num(q) + ') = ' + num(F(q)) + '.', 'R_f = ' + ans];
    }
    return {
      data: data, prompt: onR ? 'Mi az f függvény értékkészlete, ha az értelmezési tartomány ℝ?' : 'Mi az f függvény értékkészlete a [' + num(data.p) + '; ' + num(data.q) + '] intervallumon?', math: 'f(x) = ' + f, vtype: 'text', kind: 'choice', answer: ans, wrongs: uniqW(wr, ans), tips: tips, solution: tips[0] + ' ' + tips[1] + ' Tehát ' + tips[2] + '.',
      solfig: { type: 'plot', xmin: (onR ? u : Math.min(u, data.p)) - 4, xmax: (onR ? u : Math.max(u, data.q)) + 4, ymin: Math.min(v, 0) - 6, ymax: Math.max(v, 0) + 6, fns: [fn], pts: [{ x: u, y: v, label: '(' + num(u) + '; ' + num(v) + ')', pos: a > 0 ? 'b' : 't' }], alt: 'A parabola és a csúcspontja' }
    };
  });

  function huf(v) { return grp(v) + ' Ft'; }
  topic('erettsegi', 'Függvények és sorozatok', 'e-torleszto', 'Hitel törlesztőrészlete', ['e-gyujtojaradek', 'e-kamat'],
    L('Lakáshitelnél, autóhitelnél azt kell tudni, mekkora egyenlő részletekben lehet visszafizetni a kölcsönt.',
      'A bank a kölcsönt (K) kamatos kamattal növeli: n év múlva K · qⁿ lenne a tartozás, ahol q = 1 + [[p/100]]. Közben évente egyenlő T részletet fizetünk; ezek is kamatoznak, és n év alatt összesen T · [[qⁿ − 1/q − 1]] értéket érnek (ez a gyűjtőjáradék). A hitel akkor fogy el, amikor a kettő egyenlő. Ebből T kifejezhető.',
      'Évi T részlet, K kölcsön, q = 1 + [[p/100]], n év: K · qⁿ = T · [[qⁿ − 1/q − 1]], vagyis T = [[K · qⁿ · (q − 1)/qⁿ − 1]].',
      'K = 1 000 000 Ft, p = 10%, n = 2 év',
      ['q = 1,1; qⁿ = 1,21.', 'T = 1 000 000 · 1,21 · 0,1 : 0,21.', 'T ≈ 576 190 Ft évente.'],
      ['A részlet több, mint K : n, mert a kamatot is meg kell fizetni.', 'A q nem a százalék: 8% esetén q = 1,08.'],
      null, null));
  reg('e-torleszto', 'torleszto', 3, function (r) {
    var K = r.pick([500000, 800000, 1000000, 1200000, 1500000, 2000000, 3000000]), p = r.pick([4, 5, 6, 8, 10, 12]), n = r.int(2, 6), q = 1 + p / 100, qn = Math.pow(q, n);
    var T = Math.round(K * qn * (q - 1) / (qn - 1));
    var wr = uniqW([W(huf(Math.round(K / n)), 'elmeleti-tevhit', 'Ez kamat nélkül lenne; a kamatot is vissza kell fizetni.'), W(huf(Math.round(K * qn / n)), 'elmeleti-tevhit', 'A befizetett részletek is kamatoznak, ezért kevesebb kell, mint K · qⁿ : n.'), W(huf(Math.round(K * (1 + p * n / 100) / n)), 'egyszeru-kamat', 'A bank kamatos kamattal számol, nem egyszerű kamattal.')], huf(T));
    return {
      data: { K: K, p: p, n: n }, prompt: 'Egy ' + huf(K) + '-os kölcsönt ' + n + ' év alatt, évente egyenlő részletekben kell visszafizetni (az első részlet egy év múlva esedékes). Az éves kamat ' + p + '%. Mekkora az éves törlesztőrészlet (forintra kerekítve)?',
      vtype: 'text', kind: 'choice', answer: huf(T), wrongs: wr,
      tips: ['q = ' + num(q) + '; T = [[K · qⁿ · (q − 1)/qⁿ − 1]].', 'qⁿ = ' + num(Math.round(qn * 10000) / 10000) + ' (kerekítve), K · qⁿ ≈ ' + huf(Math.round(K * qn)) + '.', 'T ≈ ' + huf(T)],
      solution: 'T = ' + grp(K) + ' · ' + num(q) + '^' + n + ' · ' + num(Math.round((q - 1) * 100) / 100) + ' : (' + num(q) + '^' + n + ' − 1) ≈ ' + huf(T) + '.'
    };
  });

  /* ===================== EMELT SZINT ===================== */
  var SUMS = [
    { term: '(2k − 1)', nx: '2k + 1', wn: ['2k − 1', '2k + 3'], name: '1 + 3 + 5 + … + (2n − 1)', ok: 'n^2', bad: ['2n − 1', '[[n(n + 1)/2]]', '(n + 1)^2'], f: function (k) { return 2 * k - 1; } },
    { term: 'k', nx: 'k + 1', wn: ['k', 'k + 2'], name: '1 + 2 + 3 + … + n', ok: '[[n(n + 1)/2]]', bad: ['[[n^2/2]]', '[[n(n − 1)/2]]', 'n(n + 1)'], f: function (k) { return k; } },
    { term: 'k(k + 1)', nx: '(k + 1)(k + 2)', wn: ['k(k + 1)', '(k + 2)(k + 3)'], name: '1 · 2 + 2 · 3 + … + n(n + 1)', ok: '[[n(n + 1)(n + 2)/3]]', bad: ['[[n(n + 1)/2]]', '[[n(n + 1)(2n + 1)/6]]', '[[n(n + 1)(n + 2)/6]]'], f: function (k) { return k * (k + 1); } },
    { term: 'k^2', nx: '(k + 1)^2', wn: ['k^2', 'k^2 + 1'], name: '1^2 + 2^2 + … + n^2', ok: '[[n(n + 1)(2n + 1)/6]]', bad: ['[[n^2(n + 1)/2]]', '[[n(n + 1)(n + 2)/6]]', '[[n^3/3]]'], f: function (k) { return k * k; } },
    { term: 'k^3', nx: '(k + 1)^3', wn: ['k^3', 'k^3 + 1'], name: '1^3 + 2^3 + … + n^3', ok: '[[n^2(n + 1)^2/4]]', bad: ['[[n(n + 1)(2n + 1)/6]]', '[[n^3(n + 1)/2]]', '[[n^4/4]]'], f: function (k) { return k * k * k; } },
    { term: '2^(k − 1)', nx: '2^k', wn: ['2^(k − 1)', '2^(k + 1)'], name: '1 + 2 + 4 + … + 2^(n − 1)', ok: '2^n − 1', bad: ['2^n', '2^(n − 1)', '2^(n + 1) − 1'], f: function (k) { return Math.pow(2, k - 1); } },
    { term: '[[1/k(k + 1)]]', nx: '[[1/(k + 1)(k + 2)]]', wn: ['[[1/k(k + 1)]]', '[[1/(k + 1)(k + 1)]]'], name: '[[1/1 · 2]] + [[1/2 · 3]] + … + [[1/n(n + 1)]]', ok: '[[n/n + 1]]', bad: ['[[1/n + 1]]', '[[n − 1/n]]', '[[n + 1/n + 2]]'], f: function (k) { return 1 / (k * (k + 1)); } }
  ];
  topic('emelt', 'Függvények és sorozatok', 'm-indukcio', 'Teljes indukció', ['m-osszegkeplet'],
    L('Az emelt érettségin és az egyetemen gyakran kell bebizonyítani, hogy egy képlet minden pozitív egész n-re igaz.',
      'A teljes indukció olyan, mint a dominósor. Két dolgot kell megmutatni. 1) Kezdő lépés: a képlet igaz n = 1-re (az első dominó eldől). 2) Indukciós lépés: ha igaz valamilyen n = k-ra, akkor igaz n = k + 1-re is (minden dominó feldönti a következőt). A második lépésben a k + 1 tagú összeget úgy írjuk fel, hogy az első k tag összege (amit feltételezünk) plusz az új, (k + 1)-edik tag, majd átalakítjuk a kívánt alakra. Egy képletjelöltet gyorsan ki lehet szűrni, ha n = 1, 2, 3 esetén kiszámolod az összeget és a képletet.',
      'Ha P(1) igaz, és P(k)-ból következik P(k + 1), akkor P(n) minden pozitív egész n-re igaz.',
      '1 + 3 + … + (2n − 1) = n^2',
      ['Kezdő lépés: n = 1-re 1 = 1², igaz.', 'Tegyük fel: 1 + 3 + … + (2k − 1) = k². Ekkor n = k + 1-re az összeg k² + (2k + 1).', 'k² + 2k + 1 = (k + 1)², tehát a képlet k + 1-re is igaz.'],
      ['Néhány n kipróbálása nem bizonyítás, csak ellenőrzés; a bizonyításhoz mindkét lépés kell.', 'Az indukciós lépésben az új tag a (k + 1)-edik tag: a képletbe k + 1-et írj, ne k-t.'],
      null, null));
  reg('m-indukcio', 'indukcio', 3, function (r) {
    var S = r.pick(SUMS), ask = r.next() < 0.65 ? 'keplet' : 'tag', ans, wr, tips;
    if (ask === 'keplet') {
      ans = S.ok; wr = S.bad.map(function (b) { return W(b, 'keplet-hiba', 'Próbáld ki n = 1, 2, 3-ra: ez a képlet nem adja meg az összeget.'); });
      var vals = [1, 2, 3].map(function (n) { var s = 0, k; for (k = 1; k <= n; k++) s += S.f(k); return s; });
      tips = ['Számold ki az összeget kis n-ekre, és hasonlítsd össze a képletekkel.', 'n = 1, 2, 3 esetén az összeg: ' + vals.map(function (v) { return Number.isInteger(v) ? num(v) : '[[' + Math.round(v * 12) / gcd(Math.round(v * 12), 12) + '/' + 12 / gcd(Math.round(v * 12), 12) + ']]'; }).join(', ') + '.', 'Mindháromszor csak ez egyezik: ' + S.ok + '; indukcióval be is bizonyítható.'];
    } else {
      ans = S.nx;
      wr = [W(S.wn[0], 'index-eltolas', 'Ez a k-adik tag; az indukciós lépésben a (k + 1)-edik tag jön hozzá.'), W(S.wn[1], 'index-eltolas', 'Írj k + 1-et a k helyére a tag képletében: ' + S.term + '.'), W(S.ok.replace(/n/g, 'k'), 'kerdes-felreertes', 'Ez az első k tag összege (az indukciós feltevés), nem az új tag.')];
      tips = ['Az n = k + 1 esetben az összeg: (az első k tag összege) + (a (k + 1)-edik tag).', 'A tag képlete: ' + S.term + '; írj k + 1-et a k helyére.', 'Az új tag: ' + ans + '.'];
    }
    return {
      data: { term: S.term, ask: ask }, prompt: ask === 'keplet' ? 'Melyik képlet adja meg minden pozitív egész n-re az összeget?' : 'Az indukciós lépésben az n = k-ra feltett összeghez melyik tagot kell hozzáadni, hogy az n = k + 1-hez tartozó összeget kapjuk?',
      math: ask === 'keplet' ? S.name : S.name.replace(/n/g, 'k'), vtype: 'text', kind: 'choice', answer: ans, wrongs: uniqW(wr, ans), tips: tips, solution: tips[2]
    };
  });

  topic('emelt', 'Algebra', 'm-harmadfoku', 'Harmadfokú egyenlet gyöktényezővel', ['m-maradektetel'],
    L('A magasabb fokú egyenletekre nincs olyan egyszerű megoldóképlet, mint a másodfokúra; de ha egy gyököt ismerünk, a feladat másodfokúra vezethető vissza.',
      'Ha x₁ gyöke a P(x) polinomnak, akkor P(x) osztható (x − x₁)-gyel: P(x) = (x − x₁) · Q(x), ahol Q másodfokú. Egész együtthatós, 1 főegyütthatós polinomnál az egész gyökök a konstans tag osztói közül kerülnek ki, ezért ezeket érdemes behelyettesítéssel kipróbálni. A hányadost polinomosztással (vagy Horner-elrendezéssel) kapjuk meg, és Q(x) = 0 már a megoldóképlettel megoldható.',
      'Ha P(x₁) = 0, akkor P(x) = (x − x₁) · Q(x); a többi gyök a Q(x) = 0 megoldása.',
      'x^3 − 2x^2 − 5x + 6 = 0',
      ['A 6 osztói közül x = 1 gyök: 1 − 2 − 5 + 6 = 0.', 'Osztás (x − 1)-gyel: x³ − 2x² − 5x + 6 = (x − 1)(x² − x − 6).', 'x² − x − 6 = 0 gyökei 3 és −2. A gyökök: −2, 1, 3.'],
      ['A gyöktényező (x − x₁): x₁ = −2 esetén (x + 2).', 'A hányados együtthatóit gondosan számold, az előjelekre figyelj.'],
      null, null));
  function rootsTxt(a) { return a.slice().sort(function (x, y) { return x - y; }).map(num).join('; '); }
  reg('m-harmadfoku', 'harmadfoku', 3, function (r) {
    var x1, x2, x3; do { x1 = r.int(-4, 4); x2 = r.int(-5, 5); x3 = r.int(-5, 5); } while (x1 === x2 || x2 === x3 || x1 === x3 || x1 === 0);
    var b = -(x1 + x2 + x3), c = x1 * x2 + x1 * x3 + x2 * x3, d = -x1 * x2 * x3, P = poly([1, b, c, d], 'x') + ' = 0', ans = rootsTxt([x1, x2, x3]);
    var qb = -(x2 + x3), qc = x2 * x3, Q = poly([1, qb, qc], 'x');
    var cand = [W(rootsTxt([-x1, -x2, -x3]), 'elojel', 'Az (x − a) tényező gyöke a, nem −a.'), W(rootsTxt([x1, -x2, -x3]), 'elojel', 'A másodfokú tényező gyökeinél figyelj az előjelre: a gyökök összege ' + num(-qb) + '.'), W(rootsTxt([x2, x3]), 'reszleges-szamolas', 'A kitalált gyök (' + num(x1) + ') is megoldás.'), W(rootsTxt([x1, x2 + 1, x3 + 1]), 'reszleges-szamolas', 'Ellenőrizd behelyettesítéssel a másodfokú tényező gyökeit.')];
    var wr = uniqW(cand.filter(function (w) { var a = w.v.split('; '); return new Set(a).size === a.length; }), ans).slice(0, 3);
    return {
      data: { b: b, c: c, d: d }, prompt: 'Oldd meg az egyenletet a valós számok halmazán! (Egy gyöke x = ' + num(x1) + '.)', math: P, vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Ellenőrizd: P(' + num(x1) + ') = 0, tehát (x ' + (x1 < 0 ? '+ ' + (-x1) : '− ' + x1) + ') gyöktényező.', 'Osztással: ' + poly([1, b, c, d], 'x') + ' = (x ' + (x1 < 0 ? '+ ' + (-x1) : '− ' + x1) + ')(' + Q + ').', Q + ' = 0 gyökei ' + num(x2) + ' és ' + num(x3) + '; a gyökök: ' + ans + '.'],
      solution: 'A gyökök: ' + ans + '.'
    };
  });

  var DIG = '0123456789';
  function toBase(n, b) { var s = ''; do { s = DIG[n % b] + s; n = Math.floor(n / b); } while (n > 0); return s; }
  topic('emelt', 'Számelmélet', 'm-nalapu', 'Átváltás tetszőleges alapú számrendszerbe', ['m-szamrendszer'],
    L('A számítógépek a kettes, a programozók gyakran a nyolcas vagy tizenhatos számrendszert használják; az átváltás elve minden alapnál ugyanaz.',
      'A b alapú számrendszerben a helyiértékek b hatványai: jobbról 1, b, b², b³, … Tízesből b alapúba úgy váltunk, hogy a számot ismételten b-vel osztjuk, és felírjuk a maradékokat; a maradékokat alulról fölfelé (fordított sorrendben) olvasva kapjuk a számot. Visszafelé: minden számjegyet megszorzunk a helyiértékével, és összeadjuk.',
      'Tízesből b alapúba: ismételt osztás b-vel, a maradékok fordított sorrendben. b alapúból tízesbe: Σ számjegy · b^(helyiérték).',
      '45 átváltása hármas számrendszerbe',
      ['45 : 3 = 15, maradék 0; 15 : 3 = 5, maradék 0; 5 : 3 = 1, maradék 2; 1 : 3 = 0, maradék 1.', 'A maradékok alulról: 1, 2, 0, 0.', '45 = 1200₃. Ellenőrzés: 27 + 2 · 9 = 45.'],
      ['A maradékokat fordított sorrendben kell felírni.', 'b alapú számban csak 0 és b − 1 közötti számjegy lehet.'],
      null, null));
  reg('m-nalapu', 'nalapu', 2, function (r) {
    var b = r.pick([3, 4, 5, 6, 7, 8, 9]), n = r.int(b + 1, Math.min(500, Math.pow(b, 4) - 1)), toB = r.next() < 0.5, s = toBase(n, b);
    if (toB) {
      var rev = s.split('').reverse().join(''), off = toBase(n + 1, b);
      return {
        data: { n: n, b: b, toB: true }, prompt: 'Írd fel ' + az(n) + ' ' + n + ' számot ' + b + SUF[b] + ' számrendszerben!', vtype: 'text', kind: 'choice', answer: s + '₍' + b + '₎',
        wrongs: uniqW([W(rev + '₍' + b + '₎', 'forditva', 'A maradékokat fordított sorrendben (alulról fölfelé) kell felírni.'), W(off + '₍' + b + '₎', 'eggyel-el', 'Ellenőrizd: váltsd vissza tízesbe.'), W(toBase(n, b === 9 ? 8 : b + 1) + '₍' + b + '₎', 'rossz-valtozo', 'Végig ' + b + VEL[b] + ' kell osztani.')], s + '₍' + b + '₎'),
        tips: ['Oszd a számot ismételten ' + b + VEL[b] + ', és írd fel a maradékokat.', 'A maradékok sorban (felülről): ' + s.split('').reverse().join(', ') + '.', 'Fordított sorrendben: ' + s + '₍' + b + '₎.'],
        solution: n + ' = ' + s + '₍' + b + '₎.'
      };
    }
    var parts = s.split('').map(function (d, i) { return d + ' · ' + b + (s.length - 1 - i === 0 ? '⁰' : '^' + (s.length - 1 - i)); });
    var naive = parseInt(s, 10), rv = parseInt(s.split('').reverse().join(''), b);
    return {
      data: { n: n, b: b, toB: false }, prompt: 'Mennyi tízes számrendszerben az alábbi, ' + b + SUF[b] + ' számrendszerben felírt szám: ' + s + '₍' + b + '₎?', vtype: 'int', kind: 'input', answer: n,
      wrongs: uniqW([W(naive, 'kerdes-felreertes', 'A számjegyek ' + b + '-es helyiértékeken állnak, nem tízeseken.'), W(rv, 'forditva', 'Jobbról kezdődnek a helyiértékek: a jobb szélső jegy az egyes.'), W(s.split('').reduce(function (a, d) { return a + +d; }, 0) * b, 'elmeleti-tevhit', 'Minden számjegyet a saját helyiértékével kell szorozni.')], n),
      tips: ['A helyiértékek jobbról: 1, ' + b + ', ' + b * b + (s.length > 3 ? ', ' + b * b * b : '') + '.', parts.join(' + ') + '.', 'Tízes számrendszerben: ' + n + '.'],
      solution: s + '₍' + b + '₎ = ' + parts.join(' + ') + ' = ' + n + '.'
    };
  });

  /* ===================== EGYETEM ===================== */
  topic('egyetem1', 'Függvények határértéke', 'u-egyhatvany', 'Az 1^∞ alakú határérték', ['u-ehatar', 'u-lhopital'],
    L('A folytonos kamatozás, a növekedési modellek és sok fizikai képlet az (1 + [[a/x]])^(bx) alakú határértékre vezet.',
      'Az 1^∞ határozatlan alak: az alap 1-hez, a kitevő végtelenhez tart, és az eredmény bármi lehet. Az alapötlet a nevezetes határérték: (1 + [[1/x]])^x → e. Ezt felhasználva (1 + [[a/x]])^(bx) = ((1 + [[a/x]])^([[x/a]]))^(ab) → e^(ab). Általánosan, ha f → 1 és g → ∞, akkor f^g = e^(g · ln f), és g · ln f határértékét L’Hôpital-szabállyal vagy a ln(1 + u) ≈ u közelítéssel számoljuk.',
      'lim (x → ∞) (1 + [[a/x]])^(bx) = e^(ab).  Általánosan: lim f^g = e^(lim g · (f − 1)), ha f → 1, g → ∞.',
      'lim (x → ∞) (1 + [[3/x]])^(2x)',
      ['Alak: 1^∞, a = 3, b = 2.', 'g · (f − 1) = 2x · [[3/x]] = 6.', 'A határérték e^6.'],
      ['Az 1^∞ nem 1: a kitevő végtelen nagy, ezért az alap kis eltérése is számít.', 'Ha az alap (1 − [[a/x]]), a kitevőben −a szerepel.'],
      null, null));
  reg('u-egyhatvany', 'egyhatvany', 3, function (r) {
    var a = r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]), b = r.pick([1, 2, 3, 4]), k = r.pick([1, 1, 2]), e, inner, math;
    if (k === 1) { inner = '(1 ' + (a < 0 ? '−' : '+') + ' [[' + Math.abs(a) + '/x]])'; math = 'lim (x → ∞) ' + inner + '^(' + (b === 1 ? '' : b) + 'x)'; }
    else { inner = '(1 ' + (a < 0 ? '−' : '+') + ' [[' + Math.abs(a) + '/2x]])'; math = 'lim (x → ∞) ' + inner + '^(' + (b === 1 ? '' : b) + 'x)'; }
    if (k === 2 && a % 2 === 0) a = a < 0 ? a + 1 : a - 1;
    if (a === 0) a = 1;
    e = a * b / k;
    var ex = function (v) { if (v === 0) return '1'; if (v === 1) return 'e'; return Number.isInteger(v) ? 'e^' + (v < 0 ? '(' + num(v) + ')' : v) : 'e^(' + (v < 0 ? '−' : '') + '[[' + Math.abs(v * 2) + '/2]])'; };
    var ans = ex(e);
    var wr = uniqW([W('1', 'hatarozatlan', 'Az 1^∞ határozatlan alak, nem 1.'), W(ex(a + b), 'elmeleti-tevhit', 'A kitevőben szorzat áll: g · (f − 1) = ' + (b === 1 ? '' : b) + 'x · [[' + num(a) + '/' + (k === 1 ? '' : k) + 'x]].'), W(ex(-e), 'elojel', 'Figyelj az alapban lévő előjelre.'), W('∞', 'hatarozatlan', 'Az alap 1-hez tart, a hatvány véges határértékhez tart.')], ans);
    return {
      data: { a: a, b: b, k: k }, prompt: 'Mennyi a határérték?', math: math, vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['1^∞ alak: használd a lim f^g = e^(lim g · (f − 1)) összefüggést.', 'g · (f − 1) = ' + (b === 1 ? '' : b) + 'x · ' + (a < 0 ? '(−[[' : '[[') + Math.abs(a) + '/' + (k === 1 ? '' : k) + 'x]]' + (a < 0 ? ')' : '') + ' = ' + (Number.isInteger(e) ? num(e) : (e < 0 ? '−' : '') + '[[' + Math.abs(e * 2) + '/2]]') + '.', 'A határérték ' + ans + '.'],
      solution: 'lim g · (f − 1) = ' + (Number.isInteger(e) ? num(e) : (e < 0 ? '−' : '') + '[[' + Math.abs(e * 2) + '/2]]') + ', ezért a határérték ' + ans + '.'
    };
  });

  var SPEC = ['szimmetrikus', 'ferdén szimmetrikus', 'ortogonális', 'idempotens', 'nilpotens'];
  function m2(M) { var f = function (v) { return num(Math.round(v * 100) / 100); }; return '[' + f(M[0][0]) + '  ' + f(M[0][1]) + '; ' + f(M[1][0]) + '  ' + f(M[1][1]) + ']'; }
  topic('egyetem2', 'Mátrixok és determináns', 'u-specmatrix', 'Speciális mátrixok', ['u-transzponalt', 'u-matszorzas'],
    L('A gyakorlatban előforduló mátrixok sokszor különleges szerkezetűek: a forgatás ortogonális, a vetítés idempotens, a kovarianciamátrix szimmetrikus. Ha felismered a típust, sok számolás megspórolható.',
      'Mindegyik típus egy egyszerű egyenlőséggel ellenőrizhető. Szimmetrikus: Aᵀ = A (a főátlóra tükrös). Ferdén szimmetrikus: Aᵀ = −A (a főátló csupa 0). Ortogonális: AᵀA = E, vagyis az oszlopok egységhosszúak és merőlegesek egymásra; ilyen a forgatás és a tükrözés. Idempotens: A² = A (a vetítés kétszer alkalmazva ugyanaz). Nilpotens: valamelyik hatványa a nullmátrix, 2 × 2-es esetben A² = 0.',
      'Szimmetrikus: Aᵀ = A; ferdén szimmetrikus: Aᵀ = −A; ortogonális: AᵀA = E; idempotens: A² = A; nilpotens: Aᵏ = 0 valamely k-ra.',
      'A sorai: (1; 1) és (0; 0)',
      ['A² első sora: (1 · 1 + 1 · 0; 1 · 1 + 1 · 0) = (1; 1), második sora (0; 0).', 'A² = A, tehát idempotens.', 'Nem szimmetrikus (a12 ≠ a21), nem ortogonális (a második oszlop nem egységhosszú).'],
      ['Az ortogonális mátrix determinánsa ±1, de nem minden ±1 determinánsú mátrix ortogonális.', 'Az idempotens és a nilpotens között: A² = A, illetve A² = 0.'],
      null, null));
  reg('u-specmatrix', 'specmatrix', 2, function (r) {
    var t = r.int(0, 4), a, b, c, M;
    if (t === 0) { do { a = r.int(-4, 4); b = r.int(1, 4) * r.pick([-1, 1]); c = r.int(-4, 4); } while (a === c || (a * a + b * b === 1)); M = [[a, b], [b, c]]; }
    else if (t === 1) { b = r.int(1, 5) * r.pick([-1, 1]); M = [[0, b], [-b, 0]]; if (Math.abs(b) === 1) M = [[0, 2 * b], [-2 * b, 0]]; }
    else if (t === 2) { M = r.pick([[[0.6, -0.8], [0.8, 0.6]], [[0.8, -0.6], [0.6, 0.8]], [[0.6, 0.8], [-0.8, 0.6]], [[-0.8, 0.6], [-0.6, -0.8]]]); }
    else if (t === 3) { var k = r.int(-3, 3); M = r.pick([[[1, k], [0, 0]], [[0, 0], [k, 1]], [[1, 0], [k, 0]], [[0, k], [0, 1]]]); if (k === 0) M = [[1, 2], [0, 0]]; }
    else { var p = r.int(1, 3) * r.pick([-1, 1]), q = r.int(1, 3); M = r.pick([[[0, p], [0, 0]], [[0, 0], [p, 0]], [[q, -q], [q, -q]], [[q, q], [-q, -q]]]); }
    var ans = SPEC[t];
    return {
      data: { M: M }, prompt: 'Milyen típusú az alábbi mátrix? (Pontosan egy tulajdonság igaz rá a felsoroltak közül.)', math: 'A = ' + m2(M), vtype: 'text', kind: 'choice', answer: ans,
      wrongs: SPEC.filter(function (s) { return s !== ans; }).map(function (s) { return W(s, 'elmeleti-tevhit', { 'szimmetrikus': 'Szimmetrikushoz Aᵀ = A kellene (a12 = a21).', 'ferdén szimmetrikus': 'Ferdén szimmetrikushoz Aᵀ = −A kellene (a főátló csupa 0).', 'ortogonális': 'Ortogonálishoz AᵀA = E kellene (egységhosszú, merőleges oszlopok).', 'idempotens': 'Idempotenshez A² = A kellene.', 'nilpotens': 'Nilpotenshez A² = 0 kellene.' }[s]); }),
      tips: ['Számold ki Aᵀ-t és A²-et.', 'Aᵀ = ' + m2([[M[0][0], M[1][0]], [M[0][1], M[1][1]]]) + ', A² = ' + m2([[M[0][0] * M[0][0] + M[0][1] * M[1][0], M[0][0] * M[0][1] + M[0][1] * M[1][1]], [M[1][0] * M[0][0] + M[1][1] * M[1][0], M[1][0] * M[0][1] + M[1][1] * M[1][1]]]) + '.', 'A mátrix ' + ans + '.'],
      solution: 'A mátrix ' + ans + '.'
    };
  });

  topic('egyetem2', 'Többszörös integrál', 'u-jacobi', 'Jacobi-determináns és változócsere', ['u-polar'],
    L('Változócserénél (polár-, henger-, gömbi koordináták vagy egy lineáris helyettesítés) a területelem is megváltozik; ezt a szorzót adja a Jacobi-determináns.',
      'Ha x = x(u; v), y = y(u; v), akkor egy kis du · dv téglalap képe egy kis paralelogramma, amelynek területe |J| · du · dv. A J a parciális deriváltakból álló mátrix determinánsa: J = [[∂x/∂u]] · [[∂y/∂v]] − [[∂x/∂v]] · [[∂y/∂u]]. Lineáris helyettesítésnél (x = au + bv, y = cu + dv) ez egyszerűen ad − bc, így egy tartomány területe |ad − bc|-szeresére változik. Polárkoordinátáknál J = r, gömbi koordinátáknál r² sin θ.',
      '∬ f dx dy = ∬ f(x(u; v), y(u; v)) · |J| du dv; lineáris helyettesítésnél |J| = |ad − bc|.',
      'x = 2u + v, y = u − 3v',
      ['A parciális deriváltak: [[∂x/∂u]] = 2, [[∂x/∂v]] = 1, [[∂y/∂u]] = 1, [[∂y/∂v]] = −3.', 'J = 2 · (−3) − 1 · 1 = −7.', 'dx dy = |J| du dv = 7 du dv.'],
      ['Az integrálban a Jacobi-determináns abszolút értéke szerepel.', 'Polárkoordinátáknál az r szorzó a Jacobi-determináns, nem szabad elhagyni.'],
      null, null));
  reg('u-jacobi', 'jacobi', 2, function (r) {
    var kind = r.next() < 0.75 ? 'lin' : 'nev';
    if (kind === 'lin') {
      var a, b, c, d, J; do { a = r.int(-4, 4); b = r.int(-4, 4); c = r.int(-4, 4); d = r.int(-4, 4); J = a * d - b * c; } while (J === 0 || a === 0 && b === 0 || c === 0 && d === 0);
      var lin = function (p, q) { var s = (p === 0 ? '' : (p === 1 ? '' : p === -1 ? '−' : num(p)) + 'u'); if (q !== 0) s += (s ? (q < 0 ? ' − ' : ' + ') : (q < 0 ? '−' : '')) + (Math.abs(q) === 1 ? '' : Math.abs(q)) + 'v'; return s; };
      var area = r.pick([1, 2, 3, 4]), ans = Math.abs(J) * area;
      return {
        data: { a: a, b: b, c: c, d: d, area: area }, prompt: 'Az (u; v) síkon egy ' + area + ' területű tartományt a megadott leképezés visz az (x; y) síkra. Mekkora a kép területe?', math: 'x = ' + lin(a, b) + ',   y = ' + lin(c, d), vtype: 'int', kind: 'input', answer: ans,
        wrongs: uniqW([W(Math.abs(a * d + b * c) * area, 'elojel', 'A determináns ad − bc: a két szorzatot ki kell vonni.'), W(Math.abs(a + d) * area || ans + 1, 'jacobi', 'A területváltozást a Jacobi-determináns adja, nem a nyom.'), W(Math.abs(J), 'reszleges-szamolas', 'Ez a nagyítás; szorozd meg az eredeti területtel (' + area + ').')], ans),
        tips: ['A Jacobi-determináns: J = [[∂x/∂u]] · [[∂y/∂v]] − [[∂x/∂v]] · [[∂y/∂u]].', 'J = ' + num(a) + ' · ' + KO.par(d) + ' − ' + KO.par(b) + ' · ' + KO.par(c) + ' = ' + num(J) + '.', 'A kép területe |J| · ' + area + ' = ' + ans + '.'],
        solution: 'J = ' + num(J) + ', a kép területe ' + Math.abs(J) + ' · ' + area + ' = ' + ans + '.'
      };
    }
    var which = r.pick(['polar', 'henger', 'gomb']), ans2 = { polar: 'r', henger: 'r', gomb: 'r^2 sin θ' }[which];
    return {
      data: { which: which }, prompt: 'Mi a Jacobi-determináns (abszolút értéke) az alábbi koordináta-transzformációnál?', math: { polar: 'x = r cos φ,   y = r sin φ', henger: 'x = r cos φ,   y = r sin φ,   z = z', gomb: 'x = r sin θ cos φ,   y = r sin θ sin φ,   z = r cos θ' }[which], vtype: 'text', kind: 'choice', answer: ans2,
      wrongs: uniqW([W('1', 'jacobi', 'A koordináták nem egyszerűen átnevezve vannak: a területelem változik.'), W('r^2', 'jacobi', which === 'gomb' ? 'A gömbi koordinátáknál a sin θ szorzó is szerepel.' : 'Síkbeli polárkoordinátáknál r, nem r².'), W('r^2 sin θ', 'jacobi', 'Ez a gömbi koordinátáké.'), W('r sin θ', 'jacobi', 'Számold ki a parciális deriváltakból álló determinánst.')], ans2),
      tips: ['Írd fel a parciális deriváltak mátrixát.', which === 'gomb' ? 'A 3 × 3-as determináns kifejtése r² sin θ-t ad.' : 'J = cos φ · r cos φ − (−r sin φ) · sin φ = r(cos²φ + sin²φ).', 'J = ' + ans2 + '.'],
      solution: 'A Jacobi-determináns ' + ans2 + '.'
    };
  });

  topic('egyetem3', 'Nevezetes eloszlások', 'u-orokifju', 'Az exponenciális eloszlás örökifjú tulajdonsága', ['u-exponencialis'],
    L('Az exponenciális eloszlás a „nem öregedő” élettartamok modellje: egy alkatrész, amelyik eddig kibírta, ugyanolyan eséllyel működik tovább, mint egy új.',
      'Ha X exponenciális eloszlású λ paraméterrel, akkor P(X > t) = e^(−λt). A feltételes valószínűség: P(X > s + t | X > s) = [[P(X > s + t)/P(X > s)]] = [[e^(−λ(s + t))/e^(−λs)]] = e^(−λt). Vagyis ha már s ideje működik, annak esélye, hogy még t ideig működik, ugyanannyi, mint egy újnál: az eddig eltelt idő „elfelejtődik”. A folytonos eloszlások közül csak az exponenciálisnak van ilyen tulajdonsága.',
      'P(X > s + t | X > s) = P(X > t) = e^(−λt).',
      'λ = 0,5 (évente), az alkatrész már 3 éve működik; P(még legalább 2 évig)?',
      ['Az örökifjú tulajdonság miatt a 3 év nem számít.', 'P(X > 2) = e^(−0,5 · 2).', '= e^(−1) ≈ 0,368.'],
      ['Nem P(X > 5)-öt kell kiszámolni: a feltétel miatt az már eltelt 3 év nem számít.', 'Az örökifjúság csak az exponenciális (és diszkrétben a geometriai) eloszlásra igaz.'],
      null, null));
  reg('u-orokifju', 'orokifju', 2, function (r) {
    var lam = r.pick([1, 2, 3, 4, 5]), s = r.int(1, 9), t = r.int(1, 6), U = r.pick([['év', 'évig'], ['hónap', 'hónapig'], ['óra', 'óráig']]), unit = U[0], lamTxt = '[[1/' + lam + ']]';
    var kTxt = function (n) { var g = gcd(n, lam), p = n / g, q = lam / g; return q === 1 ? String(p) : '[[' + p + '/' + q + ']]'; };
    var ans = 'e^(−' + kTxt(t) + ')';
    var wr = uniqW([W('e^(−' + kTxt(s + t) + ')', 'felteteles', 'Ez P(X > s + t); a feltétel miatt el kell osztani P(X > s)-sel, és csak e^(−λt) marad.'), W('1 − e^(−' + kTxt(t) + ')', 'komplementer', 'Ez annak a valószínűsége, hogy t időn belül tönkremegy.'), W('e^(−' + kTxt(s) + ')', 'rossz-valtozo', 'Az eddig eltelt idő (' + s + ') az örökifjú tulajdonság miatt nem számít.')], ans);
    return {
      data: { lam: lam, s: s, t: t }, prompt: 'Egy alkatrész élettartama exponenciális eloszlású, várható értéke ' + lam + ' ' + unit + ' (λ = ' + lamTxt + '). Már ' + s + ' ' + unit + ' óta működik. Mekkora a valószínűsége, hogy még legalább ' + t + ' ' + U[1] + ' működik?', vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Az exponenciális eloszlás örökifjú: P(X > s + t | X > s) = P(X > t).', 'P(X > ' + t + ') = e^(−λ · ' + t + '), λ = ' + lamTxt + '.', 'A valószínűség ' + ans + '.'],
      solution: 'P(X > ' + s + ' + ' + t + ' | X > ' + s + ') = P(X > ' + t + ') = ' + ans + '.'
    };
  });

  topic('egyetem3', 'Együttes eloszlás, egyenlőtlenségek', 'u-markovegy', 'Markov-egyenlőtlenség', ['u-varhato'],
    L('Ha csak a várható értéket ismerjük, akkor is tudunk felső becslést adni annak valószínűségére, hogy egy nemnegatív mennyiség nagyon nagy lesz (például a várakozási idő vagy egy kár nagysága).',
      'Ha X ≥ 0 és a > 0, akkor P(X ≥ a) ≤ [[E(X)/a]]. Az ok: ha X legalább a valószínűséggel p veszi fel az a-nál nagyobb értékeket, akkor már ezek miatt E(X) ≥ a · p, vagyis p ≤ [[E(X)/a]]. A becslés durva, de semmi mást nem igényel a várható értéken kívül. Ha a szórás is ismert, a Csebisev-egyenlőtlenség élesebb becslést ad.',
      'X ≥ 0, a > 0 esetén P(X ≥ a) ≤ [[E(X)/a]].',
      'E(X) = 20 perc várakozás; P(X ≥ 60)?',
      ['A várakozási idő nemnegatív.', 'P(X ≥ 60) ≤ [[20/60]].', '= [[1/3]]: legfeljebb 1/3 a valószínűség.'],
      ['Csak nemnegatív valószínűségi változóra használható.', 'Ez felső becslés, nem a pontos valószínűség.'],
      null, null));
  reg('u-markovegy', 'markovegy', 2, function (r) {
    var E = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), k = r.pick([2, 3, 4, 5, 6, 8, 10]), a = E * k / r.pick([1, 1, 2]), ans;
    if (!Number.isInteger(a) || a <= E) a = E * k;
    ans = frac(E, a);
    var wr = uniqW([W(frac(a, E), 'felcserelte', 'A várható érték kerül a számlálóba: [[E(X)/a]].'), W(frac(a - E, a), 'komplementer', 'Ez 1 − [[E(X)/a]]; a becslés maga [[E(X)/a]].'), W(frac(E, a * a), 'elmeleti-tevhit', 'Ez a Csebisev-alakra emlékeztet; a Markov-egyenlőtlenségben a, nem a² van.')], ans);
    return {
      data: { E: E, a: a }, prompt: 'Egy nemnegatív valószínűségi változó várható értéke ' + E + '. Mennyi a Markov-egyenlőtlenségből kapható legjobb felső becslés a P(X ≥ ' + a + ') valószínűségre?', vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['P(X ≥ a) ≤ [[E(X)/a]].', 'P(X ≥ ' + a + ') ≤ [[' + E + '/' + a + ']].', 'Egyszerűsítve: [[' + ans.n + '/' + ans.d + ']].'],
      solution: 'P(X ≥ ' + a + ') ≤ [[' + E + '/' + a + ']] = [[' + ans.n + '/' + ans.d + ']].'
    };
  });

  KO.regroup();
})(globalThis.KO = globalThis.KO || {});
