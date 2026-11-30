/* Kisötös – tartalom, 38. csomag: a tanterv maradék egyetem 2–3-as témái.
   Egyetem 2: alterek, Laplace-kifejtés, Kronecker–Capelli-tétel, térgörbe sebessége és görbülete.
   Egyetem 3: σ-algebra, sűrűségfüggvény konstansa, konvolúció, rendezett minta és hisztogram,
   torzítatlan és hatásos becslés, próba terjedelme és ereje. */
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
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function sub(n) { return String(n).split('').map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'[+c]; }).join(''); }
  function binom(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function term(c, v, first) { if (c === 0) return ''; var ab = Math.abs(c), s = (ab === 1 ? '' : ab) + v; return first ? (c < 0 ? '−' : '') + s : (c < 0 ? ' − ' : ' + ') + s; }
  function linf(cs, vs) { var s = ''; cs.forEach(function (c, i) { s += term(c, vs[i], s === ''); }); return s || '0'; }

  /* ===================== EGYETEM 2 ===================== */
  function subsetText(it) {
    var v3 = it.dim === 3, P = v3 ? '(x; y; z)' : '(x; y)', vs = v3 ? ['x', 'y', 'z'] : ['x', 'y'];
    if (it.t === 'lin') return '{' + P + ' | ' + linf(it.c, vs) + ' = 0}';
    if (it.t === 'aff') return '{' + P + ' | ' + linf(it.c, vs) + ' = ' + num(it.d) + '}';
    if (it.t === 'half') return '{' + P + ' | ' + linf(it.c, vs) + ' ≥ 0}';
    if (it.t === 'axes') return '{(x; y) | x · y = 0}';
    if (it.t === 'par') return '{(x; y) | y = ' + (it.k === 1 ? '' : it.k) + 'x^2}';
    var cf = function (k) { return (k === 1 ? '' : k === -1 ? '−' : num(k)) + 't'; }; return '{(' + cf(it.k) + '; ' + cf(it.m) + (v3 ? '; ' + cf(it.p) : '') + ') | t ∈ ℝ}';
  }
  var WHY = { aff: 'Nem tartalmazza a nullvektort, ezért nem altér.', half: 'Nem zárt a (−1)-szeres szorzásra, ezért nem altér.', axes: 'Nem zárt az összeadásra: (1; 0) + (0; 1) = (1; 1) nincs benne.', par: 'Nem zárt az összeadásra és a skalárral szorzásra.' };
  topic('egyetem2', 'Vektorok', 'u-alter', 'Alterek felismerése', ['u-linfuggetlen'],
    L('A lineáris algebra fogalmai (bázis, dimenzió, megoldástér, sajátaltér) mind alterekről szólnak; először azt kell tudni eldönteni, hogy egy halmaz altér-e.',
      'Egy vektortér nem üres részhalmaza altér, ha zárt a műveletekre: két elemének összege és egy elemének bármely számszorosa is benne van. Gyors ellenőrzés: tartalmazza-e a nullvektort (ha nem, biztosan nem altér). Ha benne van, nézd meg, hogy egy elem (−1)-szerese és két elem összege is benne marad-e. Homogén lineáris egyenlettel megadott halmazok (… = 0) és egy vektor számszorosai mindig alterek; a jobb oldalon nem nulla konstans, az egyenlőtlenség vagy a négyzetes tag elrontja.',
      'U ⊆ V altér ⟺ 0 ∈ U, és u, w ∈ U, λ ∈ ℝ esetén u + w ∈ U és λu ∈ U.',
      '{(x; y) | x + 2y = 3} altér-e?',
      ['A nullvektor: 0 + 2 · 0 = 0 ≠ 3, tehát (0; 0) nincs benne.', 'Ezért nem altér (ez egy eltolt egyenes).', 'Ezzel szemben {(x; y) | x + 2y = 0} altér: origón átmenő egyenes.'],
      ['Az egyenlőtlenséggel megadott halmazok (félsíkok) nem alterek.', 'A nullvektor benne léte szükséges, de nem elégséges feltétel.'],
      null, null));
  reg('u-alter', 'alter', 2, function (r) {
    var neg = r.next() < 0.35, dim = r.pick([2, 3]), nz = function () { var v; do { v = r.int(-4, 4); } while (v === 0); return v; };
    var cs = function () { return dim === 3 ? [nz(), r.int(-4, 4), nz()] : [nz(), nz()]; };
    var good = [function () { return { t: 'lin', dim: dim, c: cs() }; }, function () { return { t: 'span', dim: dim, k: nz(), m: nz(), p: nz() }; }];
    var bad = [function () { return { t: 'aff', dim: dim, c: cs(), d: nz() }; }, function () { return { t: 'half', dim: dim, c: cs() }; }, function () { return { t: 'axes', dim: 2 }; }, function () { return { t: 'par', dim: 2, k: r.pick([1, 2, 3]) }; }];
    var items, ansIt;
    if (!neg) { ansIt = r.pick(good)(); items = r.shuffle(bad.slice()).slice(0, 3).map(function (f) { return f(); }); }
    else { ansIt = r.pick(bad)(); var g2 = good.map(function (f) { return f(); }); g2.push({ t: 'lin', dim: dim, c: cs() }); items = g2; }
    var ans = subsetText(ansIt), wr = uniqW(items.map(function (it) { return W(subsetText(it), 'elmeleti-tevhit', neg ? 'Ez altér: homogén lineáris feltétel, tartalmazza a nullvektort, és zárt a műveletekre.' : WHY[it.t]); }), ans);
    return {
      data: { neg: neg, ans: ansIt, items: items }, prompt: neg ? 'Melyik halmaz NEM altér?' : 'Melyik halmaz altér?', vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Először nézd meg, benne van-e a nullvektor.', 'Ha benne van, ellenőrizd a zártságot: összeg és (−1)-szeres.', neg ? 'Nem altér: ' + ans + '. ' + WHY[ansIt.t] : 'Altér: ' + ans + '.'],
      solution: neg ? ans + ': ' + WHY[ansIt.t] : ans + ' altér: homogén lineáris feltétel (vagy egy vektor számszorosai).'
    };
  });

  function det3(m) { return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); }
  topic('egyetem2', 'Mátrixok és determináns', 'u-laplace', 'Laplace-féle kifejtési tétel', ['u-det3'],
    L('Négyszer négyes vagy nagyobb determinánsra nincs Sarrus-szabály; a kifejtési tétellel kisebb determinánsokra vezetjük vissza, és ha sok a nulla, ez nagyon gyors.',
      'A determináns bármely sora (vagy oszlopa) szerint kifejthető: az elemeket megszorozzuk a hozzájuk tartozó előjeles aldeterminánssal, és összeadjuk. Az (i; j) elemhez tartozó aldeterminánst úgy kapjuk, hogy elhagyjuk az i. sort és a j. oszlopot; az előjel (−1)^(i + j), ami sakktáblaszerűen váltakozik (a bal felső sarokban +). Érdemes azt a sort vagy oszlopot választani, amelyben a legtöbb nulla van: ha csak egy elem nem nulla, a determináns egyetlen tagból áll.',
      'det A = Σⱼ (−1)^(i + j) · aᵢⱼ · det Aᵢⱼ  (az i. sor szerinti kifejtés).',
      '4 × 4-es mátrix, a 2. sor: 0, 0, 3, 0',
      ['A 2. sor szerint fejtünk ki: csak az a₂₃ = 3 nem nulla.', 'Az előjel (−1)^(2 + 3) = −1.', 'det A = −3 · det A₂₃, ahol A₂₃ a 2. sor és a 3. oszlop elhagyásával kapott 3 × 3-as mátrix.'],
      ['Ne felejtsd el a sakktábla-előjelet.', 'Az aldeterminánsnál a kiválasztott elem sorát és oszlopát is el kell hagyni.'],
      null, null));
  reg('u-laplace', 'laplacekifejtes', 3, function (r) {
    var i = r.int(0, 3), j = r.int(0, 3), a, M, dM;
    do { a = r.pick([-3, -2, -1, 1, 2, 3]); M = [0, 1, 2].map(function () { return [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)]; }); dM = det3(M); } while (dM === 0);
    var A = [], rr, cc, mi = 0;
    for (rr = 0; rr < 4; rr++) {
      var row = [];
      if (rr === i) { for (cc = 0; cc < 4; cc++) row.push(cc === j ? a : 0); }
      else { var mj = 0; for (cc = 0; cc < 4; cc++) row.push(cc === j ? r.int(-3, 3) : M[mi][mj++]); mi++; }
      A.push(row);
    }
    var sg = (i + j) % 2 === 0 ? 1 : -1, ans = sg * a * dM;
    var wr = uniqW([W(-ans, 'elojel', 'Az (' + (i + 1) + '; ' + (j + 1) + ') helyhez tartozó előjel (−1)^(' + (i + 1) + ' + ' + (j + 1) + ') = ' + num(sg) + '.'), W(sg * dM, 'reszleges-szamolas', 'Az aldeterminánst még meg kell szorozni a kiválasztott elemmel (' + num(a) + ').'), W(dM, 'reszleges-szamolas', 'Az elemmel és az előjellel is szorozni kell.')], ans);
    return {
      data: { A: A }, prompt: 'Mennyi a mátrix determinánsa? (Érdemes kifejteni a ' + (i + 1) + '. sor szerint.)', fig: { type: 'matrix', rows: A }, vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: ['A ' + (i + 1) + '. sorban csak az a' + sub(i + 1) + sub(j + 1) + ' = ' + num(a) + ' elem nem nulla.', 'Előjel: (−1)^(' + (i + 1) + ' + ' + (j + 1) + ') = ' + num(sg) + '; az aldetermináns (a ' + (i + 1) + '. sor és ' + (j + 1) + '. oszlop nélkül) ' + num(dM) + '.', 'det A = ' + num(sg) + ' · ' + KO.par(a) + ' · ' + KO.par(dM) + ' = ' + num(ans) + '.'],
      solution: 'det A = ' + num(sg) + ' · ' + KO.par(a) + ' · ' + KO.par(dM) + ' = ' + num(ans) + '.'
    };
  });

  var KC = ['nincs megoldás', 'egyetlen megoldás van', 'végtelen sok megoldás van, 1 szabad paraméterrel', 'végtelen sok megoldás van, 2 szabad paraméterrel'];
  topic('egyetem2', 'Lineáris egyenletrendszerek', 'u-kroneckercapelli', 'Kronecker–Capelli-tétel', ['u-rang', 'u-gausslepes'],
    L('Mielőtt egy egyenletrendszert megoldanánk, a rangokból azonnal látszik, hogy van-e megoldás, és ha van, hány szabad paraméteres a megoldáshalmaz.',
      'Az A együtthatómátrix és az (A | b) kibővített mátrix rangját hasonlítjuk össze. Ha rang(A) < rang(A | b), az egyenletrendszer ellentmondásos: nincs megoldás (lépcsős alakban ez egy 0 = c, c ≠ 0 sor). Ha a két rang egyenlő, van megoldás: ha a rang egyenlő az ismeretlenek számával (n), a megoldás egyértelmű, ha kisebb, végtelen sok megoldás van, és n − rang szabad paraméter marad.',
      'Megoldható ⟺ rang(A) = rang(A | b). Ekkor egyértelmű, ha rang = n; különben n − rang szabad paraméter.',
      'Lépcsős alak (3 ismeretlen): [1 2 −1 | 3], [0 1 4 | 2], [0 0 0 | 5]',
      ['rang(A) = 2, mert az utolsó sor együtthatói mind nullák.', 'rang(A | b) = 3, mert az utolsó sorban 5 áll.', 'rang(A) < rang(A | b): nincs megoldás (0 = 5 ellentmondás).'],
      ['A csupa nulla sor (0 = 0) nem ellentmondás, csak egy felesleges egyenlet.', 'A szabad paraméterek száma n − rang, nem az egyenletek száma.'],
      null, null));
  reg('u-kroneckercapelli', 'kroneckercapelli', 3, function (r) {
    var t = r.int(0, 3), n = t === 3 ? 4 : 3, rows = [], nz = function () { var v; do { v = r.int(-4, 4); } while (v === 0); return v; }, rnd = function () { return r.int(-4, 4); };
    var piv;
    if (t === 1) piv = [0, 1, 2]; else if (t === 2) piv = [0, r.pick([1, 2])]; else if (t === 3) piv = r.pick([[0, 1], [0, 2], [1, 3]]); else piv = r.pick([[0, 1], [0, 2]]);
    piv.forEach(function (p) { var row = []; for (var c = 0; c < n; c++) row.push(c < p ? 0 : c === p ? nz() : rnd()); row.push(rnd()); rows.push(row); });
    while (rows.length < 3) { var z = []; for (var c = 0; c < n; c++) z.push(0); z.push(t === 0 && rows.length === piv.length ? nz() : 0); rows.push(z); }
    var ans = KC[t];
    var rA = piv.length, rB = t === 0 ? rA + 1 : rA;
    return {
      data: { rows: rows, n: n }, prompt: 'Egy ' + n + ' ismeretlenes egyenletrendszer kibővített mátrixa Gauss-elimináció után ez (az utolsó oszlop a jobb oldal). Mit mond a Kronecker–Capelli-tétel a megoldásokról?', fig: { type: 'matrix', rows: rows }, vtype: 'text', kind: 'choice', answer: ans,
      wrongs: KC.filter(function (k) { return k !== ans; }).map(function (k) { return W(k, 'elmeleti-tevhit', 'Hasonlítsd össze rang(A)-t, rang(A | b)-t és az ismeretlenek számát (' + n + ').'); }),
      tips: ['rang(A) = a nem csupa nulla együtthatójú sorok száma = ' + rA + '.', 'rang(A | b) = ' + rB + (t === 0 ? ': van 0 = c (c ≠ 0) sor.' : '.') + ' Az ismeretlenek száma ' + n + '.', t === 0 ? 'rang(A) < rang(A | b): nincs megoldás.' : rA === n ? 'rang = n: egyetlen megoldás.' : 'rang < n: ' + (n - rA) + ' szabad paraméter, végtelen sok megoldás.'],
      solution: 'rang(A) = ' + rA + ', rang(A | b) = ' + rB + ', n = ' + n + ': ' + ans + '.'
    };
  });

  var QUAD = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [3, 4, 12, 13]];
  function poly(cs) { var s = '', p = ['', 't', 't^2']; for (var k = 2; k >= 0; k--) { var c = cs[k]; if (!c) continue; var ab = Math.abs(c), body = k === 0 ? String(ab) : (ab === 1 ? '' : ab) + p[k]; s += s === '' ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body; } return s || '0'; }
  topic('egyetem2', 'Vektoranalízis', 'u-gorbe', 'Térgörbe: sebesség és görbület', ['u-ivhossz', 'u-iranymenti'],
    L('Egy mozgó test pályája térgörbe: a sebességvektor az érintő irányába mutat, a görbület pedig azt méri, milyen élesen kanyarodik a pálya (például egy útkanyar tervezésénél).',
      'A görbét r(t) = (x(t); y(t); z(t)) paraméterezéssel adjuk meg. A sebességvektor a koordinátánkénti derivált: r′(t), ennek hossza a pályasebesség, iránya az érintő (T = r′/|r′|). A görbület: κ = [[|r′ × r″|/|r′|^3]]. Egy R sugarú kör görbülete [[1/R]], a csavarvonalé (R cos t; R sin t; ct) állandó: [[R/R^2 + c^2]].',
      'v(t) = |r′(t)| = √(x′² + y′² + z′²);  κ = [[|r′ × r″|/|r′|^3]].',
      'r(t) = (t²; 2t; [[2/3]]t³), t₀ = 1',
      ['r′(t) = (2t; 2; 2t²), tehát r′(1) = (2; 2; 2).', '|r′(1)| = √(4 + 4 + 4) = √12 = 2√3.', 'A pályasebesség t = 1-ben 2√3.'],
      ['A sebességhez az első deriváltat kell venni, nem a helyvektort.', 'A görbület képletében a nevezőben |r′|³ áll.'],
      null, null));
  reg('u-gorbe', 'gorbeseb', 3, function (r) {
    if (r.next() < 0.6) {
      var q = r.pick(QUAD), dv = r.shuffle([q[0], q[1], q[2]]).map(function (v) { return v * r.pick([-1, 1]); }), t0 = r.pick([1, 2, -1]), comps = [], i;
      for (i = 0; i < 3; i++) { var a2 = r.int(-2, 2), a1 = dv[i] - 2 * a2 * t0, a0 = r.int(-3, 3); comps.push([a0, a1, a2]); }
      var ans = q[3], s2 = q[3] * q[3];
      var wr = uniqW([W(s2, 'gyokvonas-elmaradt', 'A négyzetösszegből még gyököt kell vonni.'), W(Math.abs(dv[0]) + Math.abs(dv[1]) + Math.abs(dv[2]), 'elmeleti-tevhit', 'A vektor hossza a koordináták négyzetösszegének gyöke.'), W(Math.round(Math.sqrt(comps.reduce(function (s, c) { var v = c[0] + c[1] * t0 + c[2] * t0 * t0; return s + v * v; }, 0))) || ans + 1, 'nem-derivalt', 'A sebességhez az r′(t) deriváltvektor kell, nem az r(t) helyvektor.')], ans);
      return {
        data: { kind: 0, comps: comps, t0: t0 }, prompt: 'Mekkora a pályasebesség, |r′(t₀)|, a t₀ = ' + num(t0) + ' pontban?', math: 'r(t) = (' + comps.map(poly).join('; ') + ')', vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
        tips: ['Deriváld koordinátánként: r′(t) = (' + comps.map(function (c) { return poly([c[1], 2 * c[2], 0]); }).join('; ') + ').', 'r′(' + num(t0) + ') = (' + dv.map(num).join('; ') + ').', '|r′(' + num(t0) + ')| = √(' + dv.map(function (v) { return v * v; }).join(' + ') + ') = √' + s2 + ' = ' + ans + '.'],
        solution: '|r′(' + num(t0) + ')| = √' + s2 + ' = ' + ans + '.'
      };
    }
    var R = r.int(1, 5), c = r.pick([0, 0, 1, 2, 3, 4]), ansF = frac(R, R * R + c * c);
    var wr2 = uniqW([W(frac(1, R), 'elmeleti-tevhit', c ? 'Ez a sima kör görbülete; a csavarvonal emelkedése (c) csökkenti a görbületet.' : 'Ez helyes lenne, de ellenőrizd: a kör görbülete 1/R.'), W(frac(R, 1), 'reciprok', 'A görbület a sugár reciproka jellegű: minél nagyobb a kör, annál kisebb a görbülete.'), W(frac(R, R * R + c), 'negyzet-elmaradt', 'A nevezőben R² + c² áll.'), W(frac(R * R + c * c, R), 'reciprok', 'Ez a görbületi sugár, nem a görbület.')], ansF).slice(0, 3);
    return {
      data: { kind: 1, R: R, c: c }, prompt: 'Mekkora a görbe görbülete?', math: 'r(t) = (' + (R === 1 ? '' : R) + 'cos t; ' + (R === 1 ? '' : R) + 'sin t' + (c ? '; ' + (c === 1 ? '' : c) + 't' : '') + ')', vtype: 'frac', kind: 'choice', answer: ansF, wrongs: wr2,
      tips: ['κ = [[|r′ × r″|/|r′|^3]].', c ? 'Csavarvonal: |r′| = √(' + R * R + ' + ' + c * c + '), |r′ × r″| = ' + R + ' · √(' + R * R + ' + ' + c * c + ').' : 'Ez egy ' + R + ' sugarú kör.', 'κ = ' + ft(ansF) + '.'],
      solution: 'κ = [[' + R + '/' + R * R + (c ? ' + ' + c * c : '') + ']] = ' + ft(ansF) + '.'
    };
  });

  /* ===================== EGYETEM 3 ===================== */
  function setT(a) { return '{' + a.join('; ') + '}'; }
  topic('egyetem3', 'Valószínűségszámítás alapjai', 'u-sigma', 'Eseményalgebra és σ-algebra', ['u-hatvanyhalmaz'],
    L('A valószínűség Kolmogorov-féle axiómái σ-algebrán értelmezik a valószínűséget: ez mondja meg, mely eseményekről beszélhetünk egy kísérletben.',
      'Egy Ω eseménytér részhalmazainak rendszere σ-algebra, ha tartalmazza Ω-t, zárt a komplementerre és a (megszámlálható) unióra. Néhány esemény által generált σ-algebra a legkisebb σ-algebra, amely tartalmazza őket. Véges esetben ezt az „atomok” adják: azok a legkisebb nem üres halmazok, amelyekre az események szétvágják Ω-t (például két eseménynél A ∩ B, A ∩ B̄, Ā ∩ B, Ā ∩ B̄ közül a nem üresek). Ha k atom van, a generált σ-algebra 2ᵏ elemű, mert minden eleme néhány atom uniója.',
      'Kolmogorov: P(Ω) = 1, P(A) ≥ 0, diszjunkt eseményekre P(⋃Aᵢ) = ΣP(Aᵢ). Véges Ω-n k atom esetén |σ| = 2ᵏ.',
      'Ω = {1; 2; 3; 4; 5; 6}, A = {1; 2; 3}, B = {3; 4}',
      ['Atomok: A ∩ B = {3}, A ∩ B̄ = {1; 2}, Ā ∩ B = {4}, Ā ∩ B̄ = {5; 6}.', 'Mind a négy nem üres: k = 4.', 'A generált σ-algebra 2⁴ = 16 elemű.'],
      ['Az üres atomokat nem számoljuk.', 'Egyetlen A esemény (A ≠ ∅, Ω) σ-algebrája négyelemű: ∅, A, Ā, Ω.'],
      null, null));
  reg('u-sigma', 'sigmaalgebra', 3, function (r) {
    var n = r.int(5, 8), O = [], i; for (i = 1; i <= n; i++) O.push(i);
    var one = r.next() < 0.25, A, B;
    var pickSet = function () { var s; do { s = O.filter(function () { return r.next() < 0.45; }); } while (s.length === 0 || s.length === n); return s; };
    A = pickSet(); B = one ? null : pickSet();
    var inA = function (x) { return A.indexOf(x) >= 0; }, inB = function (x) { return B && B.indexOf(x) >= 0; };
    var atoms = {}; O.forEach(function (x) { atoms[(inA(x) ? 1 : 0) + '' + (inB(x) ? 1 : 0)] = 1; });
    var k = Object.keys(atoms).length, ans = Math.pow(2, k);
    var wr = uniqW([W(k, 'kerdes-felreertes', 'Ennyi atom van; a σ-algebra elemei az atomok uniói, ezekből 2ᵏ van.'), W(Math.pow(2, n), 'elmeleti-tevhit', 'Ez az egész hatványhalmaz; a generált σ-algebra általában kisebb.'), W(one ? 3 : 4 + (k === 4 ? 2 : 0), 'reszleges-szamolas', one ? 'Az üres halmaz is eleme: ∅, A, Ā, Ω.' : 'Nem elég az eseményeket és komplementereiket felsorolni: az uniók is benne vannak.'), W(Math.pow(2, k + 1), 'eggyel-el', 'Számold újra a nem üres atomokat.')], ans).slice(0, 3);
    return {
      data: { n: n, A: A, B: B }, prompt: 'Hány elemű az ' + (one ? 'A' : 'A és B') + ' által generált σ-algebra?', math: 'Ω = ' + setT(O) + ',   A = ' + setT(A) + (one ? '' : ',   B = ' + setT(B)), vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: [one ? 'Egy esemény két atomra vágja Ω-t: A és Ā.' : 'Írd fel az atomokat: A ∩ B, A ∩ B̄, Ā ∩ B, Ā ∩ B̄.', 'A nem üres atomok száma k = ' + k + '.', 'A generált σ-algebra 2^' + k + ' = ' + ans + ' elemű.'],
      solution: 'k = ' + k + ' nem üres atom, így 2^' + k + ' = ' + ans + ' elem.'
    };
  });

  topic('egyetem3', 'Valószínűségszámítás alapjai', 'u-suruskonst', 'Sűrűségfüggvény és eloszlásfüggvény', ['u-surusegter'],
    L('Egy folytonos valószínűségi változót a sűrűségfüggvénye ír le; a vizsgán tipikus feladat, hogy a benne szereplő konstanst kell meghatározni, majd valószínűséget számolni.',
      'Egy f függvény akkor sűrűségfüggvény, ha nemnegatív, és a teljes számegyenesen vett integrálja 1. Ha f(x) = c · g(x) egy [0; a] intervallumon (máshol 0), akkor c-t az ∫₀ᵃ c · g(x) dx = 1 egyenletből kapjuk. Az eloszlásfüggvény F(x) = P(X ≤ x) = ∫ f(t) dt −∞-től x-ig; valószínűséget ebből számolunk: P(X ≤ b) = F(b).',
      '∫ f(x) dx = 1;  F(x) = ∫₋∞ˣ f(t) dt;  f(x) = c · xᵐ a [0; a]-n: c = [[m + 1/a^(m + 1)]], F(b) = ([[b/a]])^(m + 1).',
      'f(x) = c · x a [0; 2] intervallumon',
      ['∫₀² c · x dx = c · [[x^2/2]] |₀² = 2c.', '2c = 1, tehát c = [[1/2]].', 'F(1) = ∫₀¹ [[x/2]] dx = [[1/4]], tehát P(X ≤ 1) = [[1/4]].'],
      ['Az integrált a teljes tartományra kell 1-gyel egyenlővé tenni.', 'A sűrűségfüggvény értéke lehet 1-nél nagyobb is; az integrálja 1.'],
      null, null));
  reg('u-suruskonst', 'suruskonst', 2, function (r) {
    var m = r.int(1, 3), a = r.int(1, 4), askC = r.next() < 0.55, A1 = Math.pow(a, m + 1);
    var g = function (x) { return m === 1 ? 'x' : 'x^' + m; };
    if (askC) {
      var c = frac(m + 1, A1);
      var wr = uniqW([W(frac(1, A1), 'integral-derivalt', 'Az xᵐ integrálja [[x^(m + 1)/m + 1]]: az (m + 1)-gyel is számolni kell.'), W(frac(m + 1, Math.pow(a, m)), 'kitevo-szabaly', 'Az integrálás után a kitevő eggyel nő: a^' + (m + 1) + '.'), W(frac(A1, m + 1), 'reciprok', 'c · [[a^(m + 1)/m + 1]] = 1-ből c a reciprok.'), W(frac(1, a), 'elmeleti-tevhit', 'Ez az egyenletes eloszlás konstansa lenne.')], c).slice(0, 3);
      return {
        data: { m: m, a: a, askC: true }, prompt: 'Mennyi a c értéke, ha f sűrűségfüggvény?', math: 'f(x) = c · ' + g() + ', ha 0 ≤ x ≤ ' + a + ' (máshol 0)', vtype: 'frac', kind: 'choice', answer: c, wrongs: wr,
        tips: ['A teljes integrál 1: ∫₀^' + a + ' c · ' + g() + ' dx = 1.', '∫₀^' + a + ' ' + g() + ' dx = ' + ft(frac(A1, m + 1)) + '.', 'c = ' + ft(c) + '.'],
        solution: 'c · ' + ft(frac(A1, m + 1)) + ' = 1, tehát c = ' + ft(c) + '.'
      };
    }
    var b = r.int(1, Math.max(1, a - 1)); if (b >= a) { a = b + 1; A1 = Math.pow(a, m + 1); }
    var P = frac(Math.pow(b, m + 1), A1), cc = frac(m + 1, A1);
    var wr2 = uniqW([W(frac(b, a), 'elmeleti-tevhit', 'Ez egyenletes eloszlásnál lenne így; itt a sűrűség nem állandó.'), W(frac(Math.pow(b, m), Math.pow(a, m)), 'kitevo-szabaly', 'Az integrálás után a kitevő ' + (m + 1) + '.'), W(frac(A1 - Math.pow(b, m + 1), A1), 'komplementer', 'Ez P(X > ' + b + ').')], P);
    return {
      data: { m: m, a: a, b: b, askC: false }, prompt: 'Mennyi P(X ≤ ' + b + ')?', math: 'f(x) = ' + ft(cc) + ' · ' + g() + ', ha 0 ≤ x ≤ ' + a + ' (máshol 0)', vtype: 'frac', kind: 'choice', answer: P, wrongs: wr2,
      tips: ['P(X ≤ ' + b + ') = F(' + b + ') = ∫₀^' + b + ' f(x) dx.', '∫₀^' + b + ' ' + ft(cc) + ' · ' + g() + ' dx = ' + ft(cc) + ' · [[' + Math.pow(b, m + 1) + '/' + (m + 1) + ']].', 'P(X ≤ ' + b + ') = ' + ft(P) + '.'],
      solution: 'F(' + b + ') = ([[' + b + '/' + a + ']])^' + (m + 1) + ' = ' + ft(P) + '.'
    };
  });

  topic('egyetem3', 'Együttes eloszlás, egyenlőtlenségek', 'u-konvolucio', 'Független változók összege: konvolúció', ['u-egyuttes'],
    L('Két független mennyiség összegének eloszlása (két dobás összege, két egymás utáni sorban állás teljes ideje) a konvolúcióval számolható.',
      'Ha X és Y független, akkor P(X + Y = s) = Σ P(X = k) · P(Y = s − k), ahol az összegzés minden olyan k-ra megy, amelyre mindkét valószínűség értelmes. Gyakorlatban: sorold fel az összes (k; s − k) párt, amelynek összege s, szorozd össze a valószínűségeket (a függetlenség miatt), és add össze a szorzatokat.',
      'P(X + Y = s) = Σₖ P(X = k) · P(Y = s − k)  (X, Y független).',
      'X: 0, 1, 2 valószínűséggel [[1/4]], [[1/2]], [[1/4]]; Y ugyanígy; P(X + Y = 2)?',
      ['A párok: (0; 2), (1; 1), (2; 0).', 'Szorzatok: [[1/16]] + [[1/4]] + [[1/16]].', 'P(X + Y = 2) = [[6/16]] = [[3/8]].'],
      ['Minden olyan párt össze kell gyűjteni, amelynek összege s.', 'A függetlenség miatt szorzunk, nem összeadunk.'],
      null, null));
  reg('u-konvolucio', 'konvolucio', 3, function (r) {
    var DS = [[1, 2, 1], [1, 1, 2], [2, 1, 1], [1, 3], [3, 1], [1, 1], [2, 1, 1, 0].slice(0, 3)];
    var px = r.pick(DS), py = r.pick(DS), Dx = px.reduce(function (a, b) { return a + b; }, 0), Dy = py.reduce(function (a, b) { return a + b; }, 0);
    var smax = px.length + py.length - 2, s = r.int(1, Math.max(1, smax - 1)), num1 = 0, pairs = [], k;
    for (k = 0; k < px.length; k++) { var l = s - k; if (l >= 0 && l < py.length) { num1 += px[k] * py[l]; pairs.push('(' + k + '; ' + l + ')'); } }
    var ans = frac(num1, Dx * Dy), first = (function () { var kk = +pairs[0].slice(1, pairs[0].indexOf(';')); return frac(px[kk] * py[s - kk], Dx * Dy); })();
    var add = frac(pairs.reduce(function (a, p) { var kk = +p.slice(1, p.indexOf(';')), ll = s - kk; return a + px[kk] * Dy + py[ll] * Dx; }, 0), 2 * Dx * Dy);
    var wr = uniqW([W(first, 'reszleges-szamolas', 'Az összes olyan párt össze kell gyűjteni, amelynek összege ' + s + ': ' + pairs.join(', ') + '.'), W(add.n < add.d ? add : frac(1, 2), 'szorzas-osszeadas', 'Független változóknál a valószínűségeket szorozni kell.'), W(frac(px[Math.min(s, px.length - 1)] * Dy, Dx * Dy), 'felteteles', 'Y értékét is figyelembe kell venni.')], ans).filter(function (w) { return w.v.n > 0; });
    var tab = function (p, D, nm) { return [nm].concat(p.map(function (v) { return v === 0 ? '0' : '[[' + v + '/' + D + ']]'; })); };
    var head = ['érték'].concat(px.length >= py.length ? px.map(function (_, i) { return String(i); }) : py.map(function (_, i) { return String(i); }));
    var pad = function (row) { while (row.length < head.length) row.push('–'); return row; };
    return {
      data: { px: px, py: py, s: s }, prompt: 'X és Y független valószínűségi változók, eloszlásuk a táblázatban látható. Mennyi P(X + Y = ' + s + ')?',
      fig: { type: 'table', head: true, rows: [head, pad(tab(px, Dx, 'P(X = k)')), pad(tab(py, Dy, 'P(Y = k)'))], alt: 'X és Y eloszlása' },
      vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Gyűjtsd össze a párokat, amelyek összege ' + s + ': ' + pairs.join(', ') + '.', 'Minden párra P(X = k) · P(Y = ' + s + ' − k), a függetlenség miatt.', 'Összegük: ' + ft(ans) + '.'],
      solution: 'P(X + Y = ' + s + ') = ' + ft(ans) + '.'
    };
  });

  topic('egyetem3', 'Statisztika', 'u-rendezett', 'Rendezett minta és hisztogram', ['u-empirikus', 't7-median5'],
    L('A statisztikai elemzés első lépése az adatok rendezése és csoportosítása: a rendezett mintából a kvantilisek, a hisztogramból az eloszlás alakja látszik.',
      'A rendezett minta x*₁ ≤ x*₂ ≤ … ≤ x*ₙ: az adatokat nagyság szerint sorba állítjuk, x*ₖ a k-adik legkisebb. A mintaterjedelem x*ₙ − x*₁. A hisztogramnál az adatokat osztályokba soroljuk (például [10; 20) azt jelenti: 10 ≤ x < 20), megszámoljuk, hány adat esik egy-egy osztályba (gyakoriság), és ezzel arányos magasságú oszlopot rajzolunk; egyenlő hosszúságú osztályoknál a gyakoriság maga az oszlopmagasság.',
      'x*ₖ: a k-adik legkisebb adat. Terjedelem: x*ₙ − x*₁. Osztály [a; b): a ≤ x < b.',
      '12, 7, 19, 7, 25, 14, 9; x*₃ = ?',
      ['Rendezve: 7, 7, 9, 12, 14, 19, 25.', 'A harmadik legkisebb elem a 9.', 'x*₃ = 9; a terjedelem 25 − 7 = 18.'],
      ['Az egyenlő adatokat is külön helyen számoljuk a rendezett mintában.', 'Az osztály bal végpontja beletartozik, a jobb nem.'],
      null, null));
  reg('u-rendezett', 'rendezettminta', 2, function (r) {
    var n = r.int(7, 10), xs = [], i; for (i = 0; i < n; i++) xs.push(r.int(5, 49));
    var srt = xs.slice().sort(function (a, b) { return a - b; }), kind = r.int(0, 2), ans, wr, tips, prompt;
    if (kind === 0) {
      var k = r.int(2, n - 1); ans = srt[k - 1]; prompt = 'Mennyi a rendezett minta ' + k + '. eleme, x*' + sub(k) + '?';
      wr = uniqW([W(xs[k - 1], 'rendezes-elmaradt', 'Előbb sorba kell rendezni az adatokat.'), W(srt[k], 'index-eltolas', 'Ez a ' + (k + 1) + '. elem.'), W(srt[k - 2], 'index-eltolas', 'Ez a ' + (k - 1) + '. elem.')], ans);
      tips = ['Rendezd nagyság szerint az adatokat.', 'Rendezve: ' + srt.join(', ') + '.', 'A ' + k + '. elem: ' + ans + '.'];
    } else if (kind === 1) {
      ans = srt[n - 1] - srt[0]; prompt = 'Mekkora a mintaterjedelem?';
      wr = uniqW([W(xs[n - 1] - xs[0], 'rendezes-elmaradt', 'A legnagyobb és a legkisebb adat különbsége kell, nem az utolsó és az első.'), W(srt[n - 1], 'reszleges-szamolas', 'A legkisebb adatot még ki kell vonni.'), W(srt[n - 2] - srt[1], 'index-eltolas', 'A legszélső adatokat kell venni.')], ans);
      tips = ['Terjedelem = legnagyobb − legkisebb.', 'Legkisebb: ' + srt[0] + ', legnagyobb: ' + srt[n - 1] + '.', srt[n - 1] + ' − ' + srt[0] + ' = ' + ans + '.'];
    } else {
      var lo = r.pick([10, 20, 30]), hi = lo + 10; if (!xs.some(function (x) { return x === hi; })) xs[r.int(0, n - 1)] = hi;
      srt = xs.slice().sort(function (a, b) { return a - b; });
      ans = xs.filter(function (x) { return x >= lo && x < hi; }).length; prompt = 'Hány adat esik a [' + lo + '; ' + hi + ') osztályba (a hisztogram oszlopának magassága)?';
      var closed = xs.filter(function (x) { return x >= lo && x <= hi; }).length;
      wr = uniqW([W(closed, 'vegpont-hiba', 'A ' + hi + ' már nem tartozik ebbe az osztályba: a jobb végpont nyitott.'), W(ans + 1, 'eggyel-el', 'Számold meg újra a rendezett mintából.'), W(Math.max(0, ans - 1), 'eggyel-el', 'A bal végpont (' + lo + ') beletartozik az osztályba.')], ans);
      tips = ['Az osztály: ' + lo + ' ≤ x < ' + hi + '.', 'Rendezve: ' + srt.join(', ') + '.', 'Ide esik ' + ans + ' adat.'];
    }
    return { data: { xs: xs, kind: kind, q: prompt, k: kind === 0 ? +prompt.match(/ (\d+)\. eleme/)[1] : null }, prompt: 'A minta: ' + xs.join(', ') + '. ' + prompt, vtype: 'int', kind: 'input', answer: ans, wrongs: wr, tips: tips, solution: tips[1] + ' ' + tips[2] };
  });

  function estT(c) { return c.map(function (f, i) { var s = f.d === 1 ? (f.n === 1 ? '' : f.n === -1 ? '−' : num(f.n)) : (f.n < 0 ? '−' : '') + '[[' + Math.abs(f.n) + '/' + f.d + ']]'; return { f: f, s: s + 'X' + '₁₂₃'[i] }; }).filter(function (o) { return o.f.n !== 0; }).map(function (o, j) { return j === 0 ? o.s : (o.f.n < 0 ? ' − ' + o.s.slice(1) : ' + ' + o.s); }).join(''); }
  var UNB = [[[1, 3], [1, 3], [1, 3]], [[1, 2], [1, 2], [0, 1]], [[1, 4], [1, 4], [1, 2]], [[1, 1], [0, 1], [0, 1]], [[2, 1], [-1, 1], [0, 1]], [[1, 2], [1, 4], [1, 4]], [[1, 6], [1, 3], [1, 2]], [[3, 2], [-1, 2], [0, 1]]];
  var BIAS = [[[1, 3], [1, 3], [0, 1]], [[1, 2], [1, 2], [1, 2]], [[1, 4], [1, 4], [1, 4]], [[1, 1], [1, 1], [0, 1]], [[2, 3], [2, 3], [0, 1]], [[1, 2], [1, 3], [1, 4]]];
  topic('egyetem3', 'Statisztika', 'u-torzitatlan', 'Becslések tulajdonságai: torzítatlanság, hatásosság', ['u-mlbecsles', 'u-standardhiba'],
    L('Ugyanarra a paraméterre sokféle becslés adható; a torzítatlanság és a hatásosság mondja meg, melyiket érdemes használni.',
      'Egy becslés torzítatlan, ha a várható értéke éppen a becsült paraméter. Ha X₁, X₂, X₃ független, μ várható értékű változók, akkor a c₁X₁ + c₂X₂ + c₃X₃ becslés várható értéke (c₁ + c₂ + c₃)μ, tehát pontosan akkor torzítatlan μ-re, ha az együtthatók összege 1. Két torzítatlan becslés közül az a hatásosabb, amelyiknek kisebb a szórásnégyzete: ez itt (c₁² + c₂² + c₃²)σ², vagyis az együtthatók négyzetösszegét kell összehasonlítani; a legkisebb az egyenlő súlyokkal, a mintaátlaggal adódik. Konzisztens a becslés, ha a mintaelemszám növelésével a paraméterhez tart.',
      'E(Σcᵢ Xᵢ) = (Σcᵢ) μ: torzítatlan ⟺ Σcᵢ = 1.  D²(Σcᵢ Xᵢ) = (Σcᵢ²) σ².',
      '[[1/2]]X₁ + [[1/4]]X₂ + [[1/4]]X₃',
      ['Az együtthatók összege [[1/2]] + [[1/4]] + [[1/4]] = 1: torzítatlan.', 'A szórásnégyzet ([[1/4]] + [[1/16]] + [[1/16]])σ² = [[3/8]]σ².', 'A mintaátlagé [[1/3]]σ², ami kisebb: az átlag hatásosabb.'],
      ['Torzítatlanságnál az együtthatók összegét nézd, nem a négyzetösszegüket.', 'Negatív együttható is lehet egy torzítatlan becslésben.'],
      null, null));
  reg('u-torzitatlan', 'torzitatlan', 3, function (r) {
    var F = function (c) { return c.map(function (p) { return frac(p[0], p[1]); }); }, eff = r.next() < 0.4, ans, wr, prompt, cAns;
    if (!eff) {
      cAns = F(r.pick(UNB)); ans = estT(cAns); prompt = 'X₁, X₂, X₃ független, μ várható értékű változók. Melyik becslés torzítatlan μ-re?';
      wr = uniqW(r.shuffle(BIAS.slice()).slice(0, 3).map(function (c) { var cc = F(c), s = cc.reduce(function (a, f) { return a + f.n / f.d; }, 0); return W(estT(cc), 'elmeleti-tevhit', 'Az együtthatók összege ' + num(Math.round(s * 1000) / 1000) + ', nem 1, ezért torzított.'); }), ans);
    } else {
      cAns = F(UNB[0]); ans = estT(cAns); prompt = 'X₁, X₂, X₃ független, μ várható értékű, σ szórású változók. Az alábbi torzítatlan becslések közül melyik a leghatásosabb (legkisebb szórásnégyzetű)?';
      wr = uniqW(r.shuffle(UNB.slice(1)).slice(0, 3).map(function (c) { var cc = F(c), q = cc.reduce(function (a, f) { return a + f.n * f.n / (f.d * f.d); }, 0); return W(estT(cc), 'elmeleti-tevhit', 'Torzítatlan, de a szórásnégyzete ' + ft(frac(Math.round(q * 144), 144)) + 'σ², nagyobb, mint a mintaátlagé ([[1/3]]σ²).'); }), ans);
    }
    var sum = cAns.reduce(function (a, f) { return a + f.n / f.d; }, 0);
    return {
      data: { eff: eff, c: cAns }, prompt: prompt, vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: [eff ? 'A szórásnégyzet (c₁² + c₂² + c₃²)σ²: a legkisebb négyzetösszeg kell.' : 'Torzítatlan, ha az együtthatók összege 1.', eff ? 'Az egyenlő súlyoknál [[1/9]] + [[1/9]] + [[1/9]] = [[1/3]] a legkisebb.' : 'Számold ki minden lehetőségnél az együtthatók összegét.', (eff ? 'A leghatásosabb: ' : 'Torzítatlan (az összeg ' + num(Math.round(sum)) + '): ') + ans + '.'],
      solution: ans + (eff ? ': a mintaátlag, szórásnégyzete [[1/3]]σ².' : ': az együtthatók összege 1, tehát torzítatlan.')
    };
  });

  var P1 = [[2, 3], [3, 4], [3, 5], [4, 5]];
  topic('egyetem3', 'Statisztika', 'u-erofuggveny', 'Próba terjedelme és ereje', ['u-dontes', 'u-binom'],
    L('Egy próba jóságát két szám jellemzi: mennyire ritkán utasítja el tévesen a nullhipotézist (terjedelem), és mennyire valószínűen veszi észre, ha az ellenhipotézis igaz (erő).',
      'A próba elutasítja a nullhipotézist, ha a próbastatisztika a kritikus tartományba esik. Az elsőfajú hiba valószínűsége (a próba terjedelme, α) a kritikus tartomány valószínűsége a nullhipotézis mellett. A próba ereje egy adott ellenhipotézisnél ugyanennek a tartománynak a valószínűsége az ellenhipotézis mellett; a másodfajú hiba valószínűsége β = 1 − erő. Az erőfüggvény a paraméter függvényében adja meg az elutasítás valószínűségét. Binomiális próbánál ezek a binomiális eloszlásból számolhatók.',
      'α = P(elutasítás | H₀),  erő = P(elutasítás | H₁),  β = 1 − erő.',
      'n = 4 dobás, H₀: p = [[1/2]]; elutasítás, ha mind a 4 fej',
      ['α = ([[1/2]])⁴ = [[1/16]].', 'p = [[3/4]] mellett az erő ([[3/4]])⁴ = [[81/256]].', 'β = 1 − [[81/256]] = [[175/256]].'],
      ['α-t a nullhipotézis, az erőt az ellenhipotézis mellett számoljuk.', 'Az erő és a másodfajú hiba összege 1.'],
      null, null));
  reg('u-erofuggveny', 'erofuggveny', 3, function (r) {
    var n = r.int(3, 5), c = r.pick([n, n - 1]), kind = r.int(0, 2), p1 = r.pick(P1);
    var tail = function (pn, pd) { var s = 0, k; for (k = c; k <= n; k++) s += binom(n, k) * Math.pow(pn, k) * Math.pow(pd - pn, n - k); return frac(s, Math.pow(pd, n)); };
    var al = tail(1, 2), pw = tail(p1[0], p1[1]), ans = kind === 0 ? al : kind === 1 ? pw : frac(pw.d - pw.n, pw.d);
    var nm = ['a próba terjedelme (az elsőfajú hiba valószínűsége)', 'a próba ereje p = [[' + p1[0] + '/' + p1[1] + ']] mellett', 'a másodfajú hiba valószínűsége p = [[' + p1[0] + '/' + p1[1] + ']] mellett'][kind];
    var only = frac(binom(n, c) * Math.pow(p1[0], c) * Math.pow(p1[1] - p1[0], n - c), Math.pow(p1[1], n));
    var wr = uniqW([W(kind === 0 ? pw : al, 'felcserelte', kind === 0 ? 'Ez az erő; a terjedelmet a nullhipotézis (p = [[1/2]]) mellett számoljuk.' : 'Ez a terjedelem; itt az ellenhipotézis szerinti p kell.'), W(kind === 2 ? pw : frac(al.d - al.n, al.d), kind === 2 ? 'komplementer' : 'komplementer', kind === 2 ? 'Ez az erő; a másodfajú hiba ennek komplementere.' : 'Ez a komplementer valószínűség.'), W(c === n ? frac(1, Math.pow(2, n - 1)) : (kind === 0 ? frac(binom(n, c), Math.pow(2, n)) : only), 'reszleges-szamolas', c === n ? 'Számold újra a valószínűséget.' : 'A kritikus tartomány ' + c + ' és ' + n + ' fej is: mindkettőt össze kell adni.'), W(frac(pw.d - pw.n, pw.d), 'komplementer', 'Ez a másodfajú hiba valószínűsége.')], ans).filter(function (w) { return w.v.n > 0 && w.v.n < w.v.d; }).slice(0, 3);
    return {
      data: { n: n, c: c, kind: kind, p1: p1 }, prompt: 'Egy érmét ' + n + '-szor feldobunk. H₀: a fej valószínűsége p = [[1/2]]; H₁: p > [[1/2]]. A nullhipotézist elutasítjuk, ha a fejek száma legalább ' + c + '. Mennyi ' + nm + '?', vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['A kritikus tartomány: X ≥ ' + c + ', ahol X ~ Bin(' + n + '; p).', kind === 0 ? 'p = [[1/2]] mellett számolj: P(X ≥ ' + c + ').' : 'p = [[' + p1[0] + '/' + p1[1] + ']] mellett: P(X ≥ ' + c + ') = ' + ft(pw) + '.', kind === 2 ? 'β = 1 − ' + ft(pw) + ' = ' + ft(ans) + '.' : 'Az eredmény: ' + ft(ans) + '.'],
      solution: (kind === 0 ? 'α = P(X ≥ ' + c + ' | p = [[1/2]]) = ' : kind === 1 ? 'Erő = P(X ≥ ' + c + ' | p = [[' + p1[0] + '/' + p1[1] + ']]) = ' : 'β = 1 − erő = ') + ft(ans) + '.'
    };
  });

  KO.regroup();
})(globalThis.KO = globalThis.KO || {});
