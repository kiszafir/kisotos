/* Kisötös – tartalom, 36. csomag: a tanterv további hiányzó témái, főleg egyetemi szinten.
   Érettségi: két egyenes metszéspontja (ábrával). Emelt: két egyenes hajlásszöge, térbeli pontok távolsága.
   Egyetem 1: tautológiák és ekvivalens formulák, injektív–szürjektív–bijektív leképezés, Euler-alak, szakadások osztályozása, ferde aszimptota.
   Egyetem 3: együttes eloszlás táblázatból, feltételes várható érték, centrális határeloszlás-tétel, nagy számok törvénye,
   momentumok módszere, Vogel-módszer. */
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
  function azw(w) { return /^[aáeéiíoóöőuúüű]/i.test(w) ? 'az' : 'a'; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function ft(f) { return f.d === 1 ? num(f.n) : (f.n < 0 ? '−' : '') + '[[' + Math.abs(f.n) + '/' + f.d + ']]'; }
  function lin(m, b) { var s = m === 0 ? '' : (m === 1 ? '' : m === -1 ? '−' : num(m)) + 'x'; if (b !== 0) s += s ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : num(b); return s || '0'; }

  /* ===================== ÉRETTSÉGI ===================== */
  function geq(a, b, c) { var s = (a === 0 ? '' : (a === 1 ? '' : a === -1 ? '−' : num(a)) + 'x'); if (b !== 0) s += s ? (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'y' : (b === 1 ? '' : b === -1 ? '−' : num(b)) + 'y'; return s + ' = ' + num(c); }
  topic('erettsegi', 'Koordinátageometria és vektorok', 'e-metszespont', 'Két egyenes metszéspontja', ['e-egyenes', 'e-egyenletrendszer'],
    L('Két útvonal kereszteződése, két költségfüggvény „töréspontja” vagy egy háromszög csúcsa mind két egyenes metszéspontja.',
      'A metszéspont mindkét egyenesen rajta van, ezért a koordinátái mindkét egyenes egyenletét kielégítik. Írd fel a két egyenletet egyenletrendszerként, és oldd meg (behelyettesítéssel vagy egyenlő együtthatók módszerével). A kapott (x; y) pár a metszéspont. Ha az egyenesek párhuzamosak (a normálvektoruk arányos), nincs metszéspont.',
      'A metszéspont koordinátái a két egyenes egyenletéből álló egyenletrendszer megoldása.',
      '2x + y = 7 és x − y = 2',
      ['A két egyenletet összeadva: 3x = 9, tehát x = 3.', 'Visszahelyettesítve: 3 − y = 2, tehát y = 1.', 'A metszéspont M(3; 1). Ellenőrzés: 6 + 1 = 7, 3 − 1 = 2.'],
      ['A végén mindkét egyenletbe helyettesíts vissza.', 'Az eredmény egy pont: (x; y) sorrendben írd.'],
      { type: 'plot', xmin: -1, xmax: 6, ymin: -3, ymax: 7, fns: [{ k: 'lin', m: -2, b: 7 }, { k: 'lin', m: 1, b: -2 }], pts: [{ x: 3, y: 1, label: 'M(3; 1)', pos: 'r' }], alt: 'Két egyenes, metszéspont (3; 1)' }, 'A két egyenes egyetlen közös pontja M(3; 1).'));
  reg('e-metszespont', 'metszespont', 2, function (r) {
    var x, y, a1, b1, a2, b2;
    do { x = r.int(-5, 5); y = r.int(-5, 5); a1 = r.int(-4, 4); b1 = r.int(-4, 4); a2 = r.int(-4, 4); b2 = r.int(-4, 4); } while (a1 * b2 - a2 * b1 === 0 || b1 === 0 || b2 === 0 || (a1 === 0 && a2 === 0));
    var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, pt = function (u, v) { return '(' + num(u) + '; ' + num(v) + ')'; }, ans = pt(x, y);
    var fns = [{ k: 'lin', m: -a1 / b1, b: c1 / b1 }, { k: 'lin', m: -a2 / b2, b: c2 / b2 }];
    var wr = uniqW([W(pt(y, x), 'felcserelte', 'Az első koordináta az x, a második az y.'), W(pt(-x, y), 'elojel', 'Ellenőrizd behelyettesítéssel mindkét egyenletbe.'), W(pt(x, -y), 'elojel', 'Ellenőrizd behelyettesítéssel mindkét egyenletbe.'), W(pt(x, (c1 - a1 * x) + 1), 'reszleges-szamolas', 'Az y-t az x visszahelyettesítésével kapod.')], ans).slice(0, 3);
    return {
      data: { a1: a1, b1: b1, c1: c1, a2: a2, b2: b2, c2: c2 }, prompt: 'Hol metszi egymást a két egyenes?', math: 'e: ' + geq(a1, b1, c1) + ',   f: ' + geq(a2, b2, c2), vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Oldd meg a két egyenletből álló egyenletrendszert.', 'Egyenlő együtthatók módszerével vagy behelyettesítéssel x = ' + num(x) + '.', 'Visszahelyettesítve y = ' + num(y) + '; a metszéspont ' + ans + '.'],
      solution: 'A metszéspont ' + ans + '.',
      solfig: { type: 'plot', xmin: x - 5, xmax: x + 5, ymin: y - 5, ymax: y + 5, fns: fns, pts: [{ x: x, y: y, label: ans, pos: 'r' }], alt: 'A két egyenes és a metszéspontjuk' }
    };
  });

  /* ===================== EMELT ===================== */
  topic('emelt', 'Trigonometria és geometria', 'm-egyeneshajlas', 'Két egyenes hajlásszöge', ['m-skalarszog', 'e-meroleges'],
    L('Útkereszteződések, tetőszerkezetek és pályák tervezésénél tudni kell, mekkora szögben metszik egymást az egyenesek.',
      'Két egyenes hajlásszöge a metszéspontjukban keletkező szögek közül a nem tompaszög (0° és 90° között). Ha a meredekségek m₁ és m₂, akkor az irányszögekre tg α₁ = m₁ és tg α₂ = m₂, és a különbségük tangense a tangens addíciós tételéből adódik. Az abszolút érték azért kell, hogy a hegyesszöget kapjuk. Ha 1 + m₁m₂ = 0, az egyenesek merőlegesek (90°).',
      'tg φ = |[[m₂ − m₁/1 + m₁ · m₂]]|; ha m₁ · m₂ = −1, akkor φ = 90°.',
      'y = 2x + 1 és y = −3x + 4',
      ['m₁ = 2, m₂ = −3.', 'tg φ = |[[−3 − 2/1 + 2 · (−3)]]| = |[[−5/−5]]| = 1.', 'φ = 45°.'],
      ['A tört nevezője 1 + m₁m₂, nem 1 − m₁m₂.', 'A hajlásszög sosem tompaszög: vedd az abszolút értéket.'],
      null, null));
  reg('m-egyeneshajlas', 'egyeneshajlas', 3, function (r) {
    var m1, m2, b1 = r.int(-5, 5), b2 = r.int(-5, 5), D;
    do { m1 = r.int(-4, 4); m2 = r.int(-4, 4); D = 1 + m1 * m2; } while (m1 === m2 || D === 0);
    var t = frac(Math.abs(m2 - m1), Math.abs(D)), deg45 = t.n === t.d, ans = deg45 ? '45°' : 'tg φ = ' + ft(t);
    var wr = uniqW([W(deg45 ? '135°' : 'tg φ = ' + ft(frac(Math.abs(m2 - m1), Math.abs(1 - m1 * m2) || 1)), deg45 ? 'elmeleti-tevhit' : 'keplet-hiba', deg45 ? 'A hajlásszög nem lehet tompaszög.' : 'A nevező 1 + m₁ · m₂.'), W(deg45 ? '60°' : 'tg φ = ' + ft(frac(Math.abs(D), Math.abs(m2 - m1))), 'felcserelte', deg45 ? 'tg φ = 1, ez 45°.' : 'A számlálóban a meredekségek különbsége áll.'), W(deg45 ? '90°' : 'tg φ = ' + ft(frac(Math.abs(m2 - m1), 1)), deg45 ? 'kerdes-felreertes' : 'reszleges-szamolas', deg45 ? 'Merőlegesek csak akkor, ha m₁ · m₂ = −1.' : 'Oszd el 1 + m₁ · m₂-vel is.')], ans);
    return {
      data: { m1: m1, m2: m2 }, prompt: deg45 ? 'Mekkora a két egyenes hajlásszöge?' : 'Mennyi a két egyenes φ hajlásszögének tangense?', math: 'y = ' + lin(m1, b1) + ',   y = ' + lin(m2, b2), vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['A meredekségek: m₁ = ' + num(m1) + ', m₂ = ' + num(m2) + '.', 'tg φ = |[[' + num(m2) + ' − ' + KO.par(m1) + '/1 + ' + KO.par(m1) + ' · ' + KO.par(m2) + ']]| = |' + ft({ n: D < 0 ? m1 - m2 : m2 - m1, d: Math.abs(D) }) + '|.', deg45 ? 'tg φ = 1, tehát φ = 45°.' : 'tg φ = ' + ft(t) + '.'],
      solution: deg45 ? 'tg φ = 1, a hajlásszög 45°.' : 'tg φ = ' + ft(t) + '.'
    };
  });

  var QUAD = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [1, 2, 2, 3], [2, 3, 6, 7]];
  topic('emelt', 'Trigonometria és geometria', 'm-tervektor', 'Térbeli pontok távolsága és vektor hossza', ['e-vektorhossz', 'e-testatlo'],
    L('A térgeometriai feladatokat sokszor koordinátákkal a legkönnyebb megoldani: egy térbeli pont három koordinátával adható meg.',
      'A térben a pontoknak három koordinátája van: (x; y; z). Az AB vektor koordinátái a végpont és a kezdőpont koordinátáinak különbségei. A hossza – ugyanúgy, mint a téglatest testátlója – a háromdimenziós Pitagorasz-tételből jön: a három koordinátakülönbség négyzetösszegének gyöke.',
      'v = (v₁; v₂; v₃): |v| = √(v₁² + v₂² + v₃²).  A(a₁; a₂; a₃), B(b₁; b₂; b₃): AB = √((b₁ − a₁)² + (b₂ − a₂)² + (b₃ − a₃)²).',
      'A(1; −2; 3), B(3; 1; 9)',
      ['AB vektor: (3 − 1; 1 − (−2); 9 − 3) = (2; 3; 6).', 'Négyzetösszeg: 4 + 9 + 36 = 49.', 'AB = √49 = 7.'],
      ['A negatív koordináta kivonásánál figyelj: 1 − (−2) = 3.', 'A különbségeket emeld négyzetre, ne a koordinátákat.'],
      { type: 'solid', k: 'box', a: 2, b: 3, c: 6, la: '2', lb: '3', lc: '6', diag: true, ld: '7', alt: 'Téglatest 2, 3 és 6 élekkel, testátlóval' }, 'A két pont távolsága egy 2 × 3 × 6-os téglatest testátlója.'));
  reg('m-tervektor', 'tervektor', 2, function (r) {
    var q = r.pick(QUAD), d = r.shuffle([q[0], q[1], q[2]]).map(function (v) { return v * r.pick([-1, 1]); }), A = [r.int(-5, 5), r.int(-5, 5), r.int(-5, 5)], B = [A[0] + d[0], A[1] + d[1], A[2] + d[2]], ans = q[3];
    var vec = r.next() < 0.3, P = function (p) { return '(' + p.map(num).join('; ') + ')'; };
    var s2 = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
    var wr = uniqW([W(s2, 'gyokvonas-elmaradt', 'A négyzetösszegből még gyököt kell vonni.'), W(Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]), 'elmeleti-tevhit', 'A távolság nem a különbségek összege: Pitagorasz-tétel kell.'), W(vec ? ans + 1 : Math.round(Math.sqrt(B[0] * B[0] + B[1] * B[1] + B[2] * B[2])) || ans + 2, vec ? 'reszleges-szamolas' : 'kerdes-felreertes', vec ? 'Számold újra a négyzetösszeget.' : 'A két pont különbségét kell venni, nem a B helyvektorát.')], ans);
    return {
      data: { d: d }, prompt: vec ? 'Milyen hosszú a v vektor?' : 'Mekkora az A és B pont távolsága?', math: vec ? 'v = ' + P(d) : 'A' + P(A) + ',   B' + P(B), vtype: 'int', kind: 'input', answer: ans, wrongs: wr,
      tips: [vec ? '|v| = √(v₁² + v₂² + v₃²).' : 'Az AB vektor koordinátái: B − A = ' + P(d) + '.', 'Négyzetösszeg: ' + d.map(function (v) { return v * v; }).join(' + ') + ' = ' + s2 + '.', '√' + s2 + ' = ' + ans],
      solution: '√(' + d.map(function (v) { return v * v; }).join(' + ') + ') = √' + s2 + ' = ' + ans + '.'
    };
  });

  /* ===================== EGYETEM 1 ===================== */
  var TAUT = ['p ∨ ¬p', '(p → q) ↔ (¬q → ¬p)', '¬(p ∧ q) ↔ (¬p ∨ ¬q)', '¬(p ∨ q) ↔ (¬p ∧ ¬q)', '(p ∧ (p → q)) → q', '(p → q) ↔ (¬p ∨ q)', 'p → (q → p)', '((p → q) ∧ (q → r)) → (p → r)', '(p ∧ q) → p', 'p → (p ∨ q)'];
  var NOTT = [['(p → q) ↔ (q → p)', 'Ez az állítás és a megfordítása; nem ekvivalensek (p hamis, q igaz esetén).'], ['(p → q) ↔ (¬p → ¬q)', 'Ez a megfordítás tagadása, nem a kontrapozíció.'], ['¬(p ∧ q) ↔ (¬p ∧ ¬q)', 'A De Morgan-azonosságban a tagadás megfordítja a műveletet: ¬p ∨ ¬q.'], ['(q ∧ (p → q)) → p', 'A következményből nem következik a feltétel.'], ['p → (p ∧ q)', 'p igaz, q hamis esetén hamis.'], ['(p ∨ q) → p', 'p hamis, q igaz esetén hamis.'], ['(p → q) ↔ (p ∨ ¬q)', 'A p → q ekvivalens alakja ¬p ∨ q.'], ['p ∧ ¬p', 'Ez kontradikció: mindig hamis.'], ['(p → q) → (q → p)', 'p hamis, q igaz esetén hamis.']];
  var EQV = [['¬(p → q)', 'p ∧ ¬q', ['¬p → ¬q', '¬p ∧ q', '¬p ∨ q']], ['p → q', '¬p ∨ q', ['p ∨ ¬q', 'q → p', '¬p → ¬q']], ['¬(p ∧ q)', '¬p ∨ ¬q', ['¬p ∧ ¬q', '¬p ∧ q', 'p ∨ ¬q']], ['¬(p ∨ q)', '¬p ∧ ¬q', ['¬p ∨ ¬q', 'p ∧ ¬q', '¬p ∨ q']], ['p ↔ q', '(p → q) ∧ (q → p)', ['(p → q) ∨ (q → p)', '(p ∧ q) ∨ ¬p', 'p ∧ q']], ['¬(p ↔ q)', '(p ∧ ¬q) ∨ (¬p ∧ q)', ['¬p ↔ ¬q', '(p ∧ q) ∨ (¬p ∧ ¬q)', 'p ∧ ¬q']], ['p ∨ (q ∧ r)', '(p ∨ q) ∧ (p ∨ r)', ['(p ∨ q) ∧ r', 'p ∧ (q ∨ r)', '(p ∧ q) ∨ (p ∧ r)']]];
  topic('egyetem1', 'Halmazok, relációk, logika', 'u-tautologia', 'Ítéletkalkulus: tautológiák és ekvivalens formulák', ['e-logika', 'u-kvantor'],
    L('A matematikai bizonyítások lépései (kontrapozíció, indirekt bizonyítás, láncszabály) mind logikai azonosságokon alapulnak; a programozásban a feltételek egyszerűsítése is ezt használja.',
      'Egy formula tautológia, ha a változók minden lehetséges igazságértékére igaz. Két formula ekvivalens, ha minden behelyettesítésre ugyanazt az értéket adják. Ellenőrizni igazságtáblázattal lehet: két változónál 4, háromnál 8 sor van. Gyorsabb, ha egyetlen ellenpéldát keresel: ha találsz olyan behelyettesítést, ahol a formula hamis, akkor nem tautológia. Fontos azonosságok: p → q ≡ ¬p ∨ q (az implikáció csak akkor hamis, ha p igaz és q hamis); a kontrapozíció (¬q → ¬p) ekvivalens vele, a megfordítás (q → p) nem; De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q.',
      'p → q ≡ ¬p ∨ q ≡ ¬q → ¬p;  ¬(p ∧ q) ≡ ¬p ∨ ¬q;  ¬(p ∨ q) ≡ ¬p ∧ ¬q;  ¬(p → q) ≡ p ∧ ¬q.',
      '(p → q) ↔ (q → p) tautológia-e?',
      ['Keressünk ellenpéldát: p hamis, q igaz.', 'p → q igaz (hamis feltételből bármi következik), q → p hamis.', 'Az ekvivalencia hamis, tehát nem tautológia: az állítás és a megfordítása nem ekvivalens.'],
      ['Az implikáció hamis feltétel esetén mindig igaz.', 'A tagadás a De Morgan-azonosságban megfordítja a műveletet.'],
      { type: 'table', head: true, rows: [['p', 'q', 'p → q', '¬p ∨ q'], ['i', 'i', 'i', 'i'], ['i', 'h', 'h', 'h'], ['h', 'i', 'i', 'i'], ['h', 'h', 'i', 'i']], alt: 'Igazságtáblázat: p → q és ¬p ∨ q' }, 'A két utolsó oszlop minden sorban egyezik: p → q ≡ ¬p ∨ q.'));
  reg('u-tautologia', 'tautologia', 3, function (r) {
    if (r.next() < 0.5) {
      var ans = r.pick(TAUT), nt = r.shuffle(NOTT.slice()).slice(0, 3);
      return {
        data: { kind: 'taut' }, prompt: 'Melyik formula tautológia (mindig igaz)?', vtype: 'text', kind: 'choice', answer: ans, wrongs: nt.map(function (x) { return W(x[0], 'logikai-muvelet', x[1]); }),
        tips: ['Egy formula akkor nem tautológia, ha van olyan behelyettesítés, amelyre hamis.', 'Keress ellenpéldát mindegyikhez (például p igaz, q hamis, vagy p hamis, q igaz).', 'Csak ez igaz minden behelyettesítésre: ' + ans + '.'],
        solution: 'A tautológia: ' + ans + '. A többihez van ellenpélda.'
      };
    }
    var e = r.pick(EQV);
    return {
      data: { kind: 'eqv', given: e[0] }, prompt: 'Melyik formula ekvivalens az adottal?', math: e[0], vtype: 'text', kind: 'choice', answer: e[1], wrongs: e[2].map(function (w) { return W(w, 'logikai-muvelet', 'Van olyan behelyettesítés, amelyre a két formula értéke különbözik; nézd meg igazságtáblázattal.'); }),
      tips: ['Használd az azonosságokat: p → q ≡ ¬p ∨ q, De Morgan-azonosságok.', 'Ellenőrizd igazságtáblázattal a 4 (vagy 8) esetet.', 'Az ekvivalens formula: ' + e[1] + '.'],
      solution: e[0] + ' ≡ ' + e[1] + '.'
    };
  });

  var KINDS = ['injektív, de nem szürjektív', 'szürjektív, de nem injektív', 'bijektív', 'se nem injektív, se nem szürjektív'];
  topic('egyetem1', 'Halmazok, relációk, logika', 'u-injszur', 'Injektív, szürjektív és bijektív leképezés', ['u-fuggvenyszam'],
    L('Az inverz függvény létezése, a halmazok számossága és sok kombinatorikai feladat azon múlik, hogy egy leképezés injektív, szürjektív vagy bijektív.',
      'Egy f: A → B leképezés injektív, ha különböző elemekhez különböző képet rendel (a képek között nincs ismétlődés). Szürjektív, ha B minden eleme előáll képként (nincs „kimaradó” elem a képhalmazban). Bijektív, ha mindkettő; ekkor van inverze, és véges halmazoknál |A| = |B|. Táblázatból úgy döntesz, hogy megnézed: ismétlődik-e valamelyik kép (akkor nem injektív), és szerepel-e B minden eleme (ha nem, nem szürjektív).',
      'Injektív: x₁ ≠ x₂ ⇒ f(x₁) ≠ f(x₂). Szürjektív: minden b ∈ B-hez van x, hogy f(x) = b. Bijektív = injektív és szürjektív.',
      'A = {1; 2; 3}, B = {a; b}, f(1) = a, f(2) = b, f(3) = a',
      ['Az a kétszer szerepel képként: nem injektív.', 'B minden eleme (a, b) előáll: szürjektív.', 'f szürjektív, de nem injektív.'],
      ['Ha |A| > |B|, nem lehet injektív; ha |A| < |B|, nem lehet szürjektív.', 'A bijekcióhoz mindkét tulajdonság kell.'],
      null, null));
  reg('u-injszur', 'injszur', 2, function (r) {
    var t = r.int(0, 3), nA, nB, map, letters = 'abcde';
    if (t === 0) { nA = r.int(2, 4); nB = nA + 1; map = r.shuffle([0, 1, 2, 3, 4].slice(0, nB)).slice(0, nA); }
    else if (t === 1) { nB = r.int(2, 4); nA = nB + 1; do { map = []; for (var i = 0; i < nA; i++) map.push(r.int(0, nB - 1)); } while (new Set(map).size !== nB); }
    else if (t === 2) { nA = nB = r.int(3, 4); map = r.shuffle([0, 1, 2, 3].slice(0, nA)); }
    else { nA = nB = r.int(3, 4); do { map = []; for (var j = 0; j < nA; j++) map.push(r.int(0, nB - 1)); } while (new Set(map).size === nB || new Set(map).size === nA); }
    var ans = KINDS[t], B = letters.slice(0, nB).split('');
    return {
      data: { map: map, nB: nB }, prompt: 'Az f: A → B leképezést a táblázat adja meg, ahol A = {' + Array.apply(null, Array(nA)).map(function (_, i) { return i + 1; }).join('; ') + '} és B = {' + B.join('; ') + '}. Milyen tulajdonságú f?',
      fig: { type: 'table', head: true, rows: [['x'].concat(map.map(function (_, i) { return String(i + 1); })), ['f(x)'].concat(map.map(function (k) { return B[k]; }))], alt: 'A leképezés értéktáblázata' },
      vtype: 'text', kind: 'choice', answer: ans, wrongs: KINDS.filter(function (k) { return k !== ans; }).map(function (k) { return W(k, 'elmeleti-tevhit', 'Nézd meg: ismétlődik-e valamelyik kép (injektivitás), és előáll-e B minden eleme (szürjektivitás).'); }),
      tips: ['Ismétlődik-e valamelyik kép? Ha igen, nem injektív.', 'A képek halmaza: {' + Array.from(new Set(map)).sort().map(function (k) { return B[k]; }).join('; ') + '}; B = {' + B.join('; ') + '}.', 'f ' + ans + '.'],
      solution: 'f ' + ans + '.'
    };
  });

  /* Komplex szám algebrai alakja: a valós és a képzetes rész c · √s alakban (s = 1 vagy 3). */
  function cpart(c, s, im, first) {
    if (c === 0) return '';
    var ab = Math.abs(c), body = (s === 3 ? (ab === 1 ? '' : ab) + '√(3)' : (im && ab === 1 ? '' : String(ab))) + (im ? 'i' : '');
    return first ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
  }
  function calg(re, im) { var s = cpart(re[0], re[1], false, true); s += cpart(im[0], im[1], true, s === ''); return s || '0'; }
  var ANG = [
    [0, '0', [1, 1], [0, 1]], [90, '[[π/2]]', [0, 1], [1, 1]], [180, 'π', [-1, 1], [0, 1]], [270, '[[3π/2]]', [0, 1], [-1, 1]],
    [60, '[[π/3]]', [1, 1], [1, 3]], [120, '[[2π/3]]', [-1, 1], [1, 3]], [240, '[[4π/3]]', [-1, 1], [-1, 3]], [300, '[[5π/3]]', [1, 1], [-1, 3]],
    [30, '[[π/6]]', [1, 3], [1, 1]], [150, '[[5π/6]]', [-1, 3], [1, 1]], [210, '[[7π/6]]', [-1, 3], [-1, 1]], [330, '[[11π/6]]', [1, 3], [-1, 1]]
  ];
  topic('egyetem1', 'Komplex számok', 'u-euler', 'Exponenciális alak és Euler-formula', ['u-trigalak'],
    L('Az exponenciális alak a komplex számok legtömörebb írásmódja: a váltakozó áramok, a rezgések és a jelfeldolgozás ezzel számol.',
      'Az Euler-formula: e^(iφ) = cos φ + i sin φ. Ezért egy r abszolút értékű, φ szögű komplex szám így is írható: z = r · e^(iφ) = r(cos φ + i sin φ). Algebrai alakra úgy váltunk, hogy kiszámoljuk a valós részt (r cos φ) és a képzetes részt (r sin φ). A nevezetes szögek szögfüggvényeit érdemes fejből tudni: cos [[π/3]] = [[1/2]], sin [[π/3]] = [[√(3)/2]] stb. Szorzásnál az abszolút értékek összeszorzódnak, a szögek összeadódnak – ez az exponenciális alak legnagyobb előnye.',
      'z = r · e^(iφ) = r cos φ + i · r sin φ;  r₁e^(iφ₁) · r₂e^(iφ₂) = r₁r₂ · e^(i(φ₁ + φ₂)).',
      'z = 4e^(i[[2π/3]])',
      ['r = 4, φ = [[2π/3]] = 120°.', 'cos 120° = −[[1/2]], sin 120° = [[√(3)/2]].', 'z = 4 · (−[[1/2]]) + 4 · [[√(3)/2]]i = −2 + 2√(3)i.'],
      ['A szöget radiánban adják meg: [[2π/3]] = 120°.', 'A koszinusz adja a valós, a szinusz a képzetes részt.'],
      null, null));
  reg('u-euler', 'eulerforma', 2, function (r) {
    var A = r.pick(ANG), k = r.int(1, 4), rr = A[2][1] === 3 || A[3][1] === 3 ? 2 * k : k;
    var f = rr / (A[2][1] === 3 || A[3][1] === 3 ? 2 : 1), re = [A[2][0] * f, A[2][1]], im = [A[3][0] * f, A[3][1]];
    var ans = calg(re, im);
    var wr = uniqW([W(calg([im[0], im[1]], [re[0], re[1]]), 'szogfv-csere', 'A valós rész r cos φ, a képzetes rész r sin φ.'), W(calg([-re[0], re[1]], im), 'elojel', 'Nézd meg, melyik síknegyedbe esik a ' + A[0] + '°-os szög.'), W(calg(re, [-im[0], im[1]]), 'elojel', 'Nézd meg a szinusz előjelét ' + A[0] + '°-nál.'), W(calg([re[0] * 2, re[1]], [im[0] * 2, im[1]]), 'felezes-elmaradt', 'Számold újra: r · cos φ és r · sin φ.')], ans).slice(0, 3);
    return {
      data: { r: rr, deg: A[0] }, prompt: 'Írd fel algebrai alakban!', math: 'z = ' + (rr === 1 ? '' : rr) + 'e^(i' + A[1] + ')', vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Euler-formula: r · e^(iφ) = r cos φ + i · r sin φ.', 'φ = ' + A[1] + ' = ' + A[0] + '°; r = ' + rr + '.', 'z = ' + ans + '.'],
      solution: 'z = ' + rr + '(cos ' + A[0] + '° + i sin ' + A[0] + '°) = ' + ans + '.'
    };
  });

  var DISC = ['megszüntethető szakadás', 'ugrás (elsőfajú, nem megszüntethető)', 'másodfajú szakadás (végtelen határérték)', 'folytonos az adott pontban'];
  topic('egyetem1', 'Függvények határértéke', 'u-szakadasfajta', 'Szakadási helyek osztályozása', ['u-megszuntetheto', 'u-balhatar'],
    L('A függvényvizsgálatnál meg kell mondani, hol nem folytonos a függvény, és milyen jellegű a szakadás: ebből derül ki, lehet-e „befoltozni”, vagy aszimptota van ott.',
      'Számold ki a bal és a jobb oldali határértéket az adott pontban. Ha mindkettő véges és egyenlő, de a függvény ott nincs értelmezve vagy más az értéke, a szakadás megszüntethető (egy pont „kilyukadt”). Ha mindkettő véges, de különböző, ugrás van (elsőfajú szakadás). Ha valamelyik oldali határérték nem létezik vagy végtelen, másodfajú szakadásról beszélünk; ilyenkor gyakran függőleges aszimptota van. Ha a határérték egyenlő a függvényértékkel, a függvény ott folytonos.',
      'Megszüntethető: lim (bal) = lim (jobb) véges, de ≠ f(x₀) vagy f(x₀) nem létezik. Ugrás: mindkét oldali határérték véges, de különbözők. Másodfajú: valamelyik oldali határérték végtelen vagy nem létezik.',
      'f(x) = [[|x − 2|/x − 2]] az x = 2 helyen',
      ['x > 2 esetén f(x) = 1, x < 2 esetén f(x) = −1.', 'A jobb oldali határérték 1, a bal oldali −1: végesek, de különbözők.', 'Ez ugrás (elsőfajú, nem megszüntethető szakadás).'],
      ['A megszüntethető szakadásnál a két oldali határérték megegyezik.', 'A [[c/0]] alak (c ≠ 0) végtelen határértéket, tehát másodfajú szakadást jelez.'],
      null, null));
  reg('u-szakadasfajta', 'szakadasfajta', 3, function (r) {
    var t = r.int(0, 3), a = r.int(-4, 4), b, c, math, tips, data;
    var xm = function (s) { return 'x ' + (s < 0 ? '+ ' + (-s) : '− ' + s); };
    var xa = a === 0 ? 'x' : xm(a);
    if (t === 0) {
      do { b = r.int(-5, 5); } while (b === a);
      math = 'f(x) = [[(' + xa + ')(' + (b === 0 ? 'x' : xm(b)) + ')/' + xa + ']]'; data = { kind: 'rem', a: a, b: b };
      tips = ['Az x = ' + num(a) + ' helyen a nevező 0, f nincs értelmezve.', 'Egyszerűsítés után x ≠ ' + num(a) + ' esetén f(x) = ' + (b === 0 ? 'x' : xm(b)) + ', ennek határértéke ' + num(a - b) + ' mindkét oldalról.', 'A két oldali határérték egyenlő és véges: megszüntethető szakadás.'];
    } else if (t === 1) {
      var k = r.pick([1, 2, 3]);
      math = 'f(x) = [[' + (k === 1 ? '' : k) + '|' + xa + '|/' + xa + ']]'; data = { kind: 'jump', a: a, k: k };
      tips = ['x > ' + num(a) + ' esetén f(x) = ' + k + ', x < ' + num(a) + ' esetén f(x) = ' + num(-k) + '.', 'Jobb oldali határérték ' + k + ', bal oldali ' + num(-k) + '.', 'Végesek, de különbözők: ugrás.'];
    } else if (t === 2) {
      c = r.pick([1, 2, 3, 4]); var sq = r.next() < 0.5;
      math = 'f(x) = [[' + c + '/' + (sq ? '(' + xa + ')^2' : xa) + ']]'; data = { kind: 'pole', a: a, c: c, sq: sq };
      tips = ['Az x = ' + num(a) + ' helyen a számláló ' + c + ', a nevező 0: [[' + c + '/0]] alak.', sq ? 'Mindkét oldalról +∞ a határérték.' : 'Jobbról +∞, balról −∞ a határérték.', 'Végtelen határérték: másodfajú szakadás.'];
    } else {
      var m = r.int(-3, 3), q = r.int(-4, 4), m2 = r.int(-3, 3); if (m2 === m) m2 = m + 1;
      var q2 = m * a + q - m2 * a;
      math = 'f(x) = ' + lin(m, q) + ', ha x < ' + num(a) + ';   f(x) = ' + lin(m2, q2) + ', ha x ≥ ' + num(a); data = { kind: 'cont', a: a, m: m, q: q, m2: m2, q2: q2 };
      tips = ['Bal oldali határérték: ' + num(m) + ' · ' + KO.par(a) + ' + ' + KO.par(q) + ' = ' + num(m * a + q) + '.', 'Jobb oldali határérték és függvényérték: ' + num(m2) + ' · ' + KO.par(a) + ' + ' + KO.par(q2) + ' = ' + num(m2 * a + q2) + '.', 'A kettő egyenlő: f folytonos az x = ' + num(a) + ' helyen.'];
    }
    var ans = DISC[t];
    return {
      data: data, prompt: 'Milyen az f függvény viselkedése az x = ' + num(a) + ' helyen?', math: math, vtype: 'text', kind: 'choice', answer: ans,
      wrongs: DISC.filter(function (d) { return d !== ans; }).map(function (d) { return W(d, 'hatarozatlan', 'Számold ki külön a bal és a jobb oldali határértéket, és hasonlítsd össze őket (és a függvényértéket).'); }),
      tips: tips, solution: tips[1] + ' ' + tips[2]
    };
  });

  function branch(a, b) { var P = [], i, x; for (i = 0; i <= 40; i++) { x = a + (b - a) * i / 40; P.push([x, x + 4 + 5 / (x - 1)]); } return P; }
  topic('egyetem1', 'Differenciálszámítás', 'u-ferdeaszimp', 'Ferde aszimptota', ['u-hatarertek', 'u-szelsoertek'],
    L('A teljes függvényvizsgálat része az aszimptoták meghatározása: ezek mutatják meg, hogyan viselkedik a grafikon a végtelenben.',
      'Az y = mx + b egyenes ferde aszimptota a +∞-ben, ha f(x) − (mx + b) → 0. Kiszámítása: m = lim [[f(x)/x]], b = lim (f(x) − mx). Törtfüggvénynél, ha a számláló foka eggyel nagyobb a nevezőénél, egyszerűbb a polinomosztás: f(x) = (egész rész) + (maradék tört), és a maradék tört 0-hoz tart, így az egész rész (egy lineáris kifejezés) az aszimptota.',
      'y = mx + b, ahol m = lim (x → ±∞) [[f(x)/x]], b = lim (x → ±∞) (f(x) − mx).',
      'f(x) = [[x^2 + 3x + 1/x − 1]]',
      ['Polinomosztás: x² + 3x + 1 = (x − 1)(x + 4) + 5.', 'f(x) = x + 4 + [[5/x − 1]], és [[5/x − 1]] → 0.', 'A ferde aszimptota: y = x + 4.'],
      ['Az osztás maradéka nem kerül az aszimptotába.', 'Ha a számláló foka nem pontosan eggyel nagyobb, nincs ferde aszimptota.'],
      { type: 'plot', xmin: -6, xmax: 8, ymin: -10, ymax: 16, fns: [{ k: 'pw', pts: branch(-6, 0.62) }, { k: 'pw', pts: branch(1.38, 8) }], segs: [{ x1: -6, y1: -2, x2: 8, y2: 12, cls: 'dash' }], alt: 'Törtfüggvény és ferde aszimptotája' }, 'A grafikon a végtelenben egyre jobban simul az y = x + 4 egyeneshez (szaggatott).'));
  reg('u-ferdeaszimp', 'ferdeaszimp', 3, function (r) {
    var a = r.pick([1, 1, 2, 3, -1]), b = r.int(-6, 6), c, d = r.int(-4, 4), m = a, bb;
    do { c = r.int(-8, 8); } while (a * d * d + b * d + c === 0);
    bb = b + a * d;
    var den = d === 0 ? 'x' : 'x ' + (d < 0 ? '+ ' + (-d) : '− ' + d), numr = (a === 1 ? '' : a === -1 ? '−' : a) + 'x^2' + (b === 0 ? '' : (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x') + (c === 0 ? '' : (c < 0 ? ' − ' : ' + ') + Math.abs(c));
    var ans = 'y = ' + lin(m, bb), rem = c + d * bb;
    var wr = uniqW([W('y = ' + lin(m, b), 'reszleges-szamolas', 'A polinomosztásnál a második lépésben ' + (a === 1 ? '' : a) + 'x · ' + KO.par(-d) + ' is hozzájön: b = ' + num(b) + ' + ' + KO.par(a * d) + '.'), W('y = ' + lin(m, b - a * d), 'elojel', 'Az (x ' + (d < 0 ? '+ ' + (-d) : '− ' + d) + ') osztónál figyelj az előjelre.'), W('y = ' + lin(m, bb + rem), 'elmeleti-tevhit', 'A maradék tört 0-hoz tart, nem kerül az aszimptotába.'), W('x = ' + num(d), 'kerdes-felreertes', 'Ez a függőleges aszimptota.')], ans).slice(0, 3);
    return {
      data: { a: a, b: b, c: c, d: d }, prompt: 'Mi az f függvény ferde aszimptotája (x → ±∞)?', math: 'f(x) = [[' + numr + '/' + den + ']]', vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['A számláló foka eggyel nagyobb: polinomosztás.', numr + ' = (' + den + ')(' + lin(m, bb) + ')' + (rem === 0 ? '' : (rem < 0 ? ' − ' : ' + ') + Math.abs(rem)) + '.', 'A maradék tört 0-hoz tart, az aszimptota ' + ans + '.'],
      solution: 'f(x) = ' + lin(m, bb) + ' + [[' + num(rem) + '/' + den + ']], tehát ' + ans + '.'
    };
  });

  /* ===================== EGYETEM 3 ===================== */
  function jointTable(P, xs, ys, D) {
    var rows = [['X \\ Y'].concat(ys.map(num))];
    xs.forEach(function (x, i) { rows.push([num(x)].concat(P[i].map(function (k) { return k === 0 ? '0' : '[[' + k + '/' + D + ']]'; }))); });
    return { type: 'table', head: true, rows: rows, alt: 'Együttes eloszlás táblázata' };
  }
  function randJoint(r, indep) {
    var D = 20, P, xs = [0, 1], ys = r.pick([[0, 1, 2], [1, 2, 3], [-1, 0, 1]]);
    if (indep) { var px = r.pick([[1, 3], [2, 2], [3, 1], [1, 4], [2, 3]]), py = r.pick([[1, 1, 2], [1, 2, 1], [2, 1, 1], [1, 2, 2], [2, 2, 1]]), sx = px[0] + px[1], sy = py[0] + py[1] + py[2]; D = sx * sy; P = px.map(function (a) { return py.map(function (b) { return a * b; }); }); }
    else { do { P = [[0, 0, 0], [0, 0, 0]]; var left = 20, cells = r.shuffle([0, 1, 2, 3, 4, 5]); cells.forEach(function (c, i) { var v = i === 5 ? left : r.int(1, Math.max(1, left - (5 - i))); if (v > left) v = left; P[Math.floor(c / 3)][c % 3] = v; left -= v; }); } while (P.some(function (row) { return row.every(function (v) { return v === 0; }); }) || [0, 1, 2].some(function (j) { return P[0][j] + P[1][j] === 0; }) || isIndep(P)); }
    return { P: P, xs: xs, ys: ys, D: D };
  }
  function isIndep(P) { var T = 0, i, j; P.forEach(function (row) { row.forEach(function (v) { T += v; }); }); for (i = 0; i < P.length; i++) for (j = 0; j < P[0].length; j++) { var rs = P[i].reduce(function (a, b) { return a + b; }, 0), cs = P.reduce(function (a, row) { return a + row[j]; }, 0); if (P[i][j] * T !== rs * cs) return false; } return true; }
  topic('egyetem3', 'Együttes eloszlás, egyenlőtlenségek', 'u-egyuttes', 'Együttes eloszlás, peremeloszlás, függetlenség', ['u-fuggetlenteszt', 'u-kovariancia'],
    L('Ha két mennyiséget (például egy termék két hibatípusát vagy a vásárlók életkorát és a vásárlás összegét) egyszerre vizsgálunk, az együttes eloszlás táblázata mindent elárul róluk.',
      'Az együttes eloszlás táblázatának minden cellája P(X = x és Y = y). Egy változó saját (perem)eloszlását úgy kapod, hogy a táblázat megfelelő sorát vagy oszlopát összeadod: P(X = x) = a sor összege, P(Y = y) = az oszlop összege. X és Y akkor független, ha minden cellában P(X = x, Y = y) = P(X = x) · P(Y = y); már egyetlen eltérő cella is mutatja, hogy nem függetlenek.',
      'Perem: P(X = x) = Σ_y P(X = x, Y = y). Függetlenség: P(X = x, Y = y) = P(X = x) · P(Y = y) minden cellára.',
      'Egy 2 × 3-as táblázat',
      ['A sorösszegekből P(X = 0) és P(X = 1), az oszlopösszegekből P(Y = y).', 'Egy cellát összevetünk a peremek szorzatával.', 'Ha akár egy cellában is eltér, nem függetlenek.'],
      ['A peremeloszlás összege mindig 1.', 'A függetlenséghez minden cellának stimmelnie kell, nem elég egynek.'],
      null, null));
  reg('u-egyuttes', 'egyuttestabla', 2, function (r) {
    var askInd = r.next() < 0.4, J = randJoint(r, askInd && r.next() < 0.5), P = J.P, D = J.D, ans, wr, tips, prompt;
    if (askInd) {
      var ind = isIndep(P); ans = ind ? 'igen, függetlenek' : 'nem függetlenek';
      wr = [W(ind ? 'nem függetlenek' : 'igen, függetlenek', 'felteteles', 'Vesd össze a cellákat a peremvalószínűségek szorzatával.'), W('nem dönthető el a táblázatból', 'kerdes-felreertes', 'Az együttes eloszlásból a függetlenség mindig eldönthető.')];
      var rs = P[0].reduce(function (a, b) { return a + b; }, 0), cs = P[0][0] + P[1][0];
      prompt = 'Független-e X és Y?';
      tips = ['Számold ki a peremeloszlásokat (sor- és oszlopösszegek).', 'Például P(X = 0) = [[' + rs + '/' + D + ']], P(Y = ' + num(J.ys[0]) + ') = [[' + cs + '/' + D + ']], a szorzatuk ' + ft(frac(rs * cs, D * D)) + ', a cella ' + ft(frac(P[0][0], D)) + '.', ind ? 'Minden cellában egyezik: függetlenek.' : 'Van eltérő cella: nem függetlenek.'];
    } else {
      var byY = r.next() < 0.6, idx = byY ? r.int(0, 2) : r.int(0, 1), s = byY ? P[0][idx] + P[1][idx] : P[idx].reduce(function (a, b) { return a + b; }, 0);
      ans = frac(s, D);
      prompt = 'Mennyi P(' + (byY ? 'Y = ' + num(J.ys[idx]) : 'X = ' + num(J.xs[idx])) + ')?';
      wr = uniqW([W(frac(byY ? P[0][idx] : P[idx][0], D), 'reszleges-szamolas', 'A peremvalószínűséghez a teljes ' + (byY ? 'oszlopot' : 'sort') + ' össze kell adni.'), W(frac(D - s || 1, D), 'komplementer', 'Ez a komplementer esemény valószínűsége.'), W(frac(byY ? P[0].reduce(function (a, b) { return a + b; }, 0) : P[0][0] + P[1][0], D), 'rossz-valtozo', 'Sor helyett oszlopot (vagy fordítva) adtál össze.')], ans);
      tips = ['A peremvalószínűség a megfelelő ' + (byY ? 'oszlop' : 'sor') + ' összege.', (byY ? 'Az oszlop: ' + P[0][idx] + ' + ' + P[1][idx] : 'A sor: ' + P[idx].join(' + ')) + ' (huszadokban: ' + D + '-ad).', 'P = [[' + s + '/' + D + ']]' + (ans.d !== D ? ' = ' + ft(ans) : '') + '.'];
    }
    return { data: { P: P, D: D, xs: J.xs, ys: J.ys, askInd: askInd, q: askInd ? null : prompt }, prompt: 'Az X és Y valószínűségi változók együttes eloszlását a táblázat adja meg. ' + prompt, fig: jointTable(P, J.xs, J.ys, D), vtype: askInd ? 'text' : 'frac', kind: 'choice', answer: ans, wrongs: wr, tips: tips.map(function (t) { return t.replace(' (huszadokban: ' + D + '-ad)', ''); }), solution: tips[2] };
  });

  topic('egyetem3', 'Együttes eloszlás, egyenlőtlenségek', 'u-feltvarhato', 'Feltételes várható érték', ['u-egyuttes', 'u-varhato'],
    L('A regresszió alapötlete: ha tudjuk X értékét, mennyi Y várható értéke? Ez a feltételes várható érték, például „mennyi az átlagos kiadás, ha a vásárló törzsvevő?”.',
      'Rögzítsük X = x-et: a táblázatnak csak ez a sora számít. A sor elemeit elosztva a sor összegével (P(X = x)-szel) megkapjuk Y feltételes eloszlását: P(Y = y | X = x) = [[P(X = x, Y = y)/P(X = x)]]. Ebből a várható érték a szokásos módon: E(Y | X = x) = Σ y · P(Y = y | X = x). Gyakorlatban: szorozd a sor elemeit a hozzájuk tartozó y-okkal, add össze, és oszd el a sor összegével.',
      'E(Y | X = x) = [[Σ_y y · P(X = x, Y = y)/P(X = x)]].',
      'X = 1 sora: [[2/20]], [[3/20]], [[5/20]] az y = 0, 1, 2 értékeknél',
      ['A sor összege [[10/20]].', 'Σ y · p = 0 · 2 + 1 · 3 + 2 · 5 = 13 (huszadokban).', 'E(Y | X = 1) = 13 : 10 = [[13/10]].'],
      ['A feltételes eloszlást normálni kell a sor összegével.', 'Csak a feltételnek megfelelő sor számít.'],
      null, null));
  reg('u-feltvarhato', 'feltvarhato', 3, function (r) {
    var J = randJoint(r, false), P = J.P, D = J.D, i = r.int(0, 1), row = P[i], rs = row.reduce(function (a, b) { return a + b; }, 0), num1 = row.reduce(function (a, v, j) { return a + v * J.ys[j]; }, 0), ans = frac(num1, rs);
    var all = P[0].map(function (_, j) { return P[0][j] + P[1][j]; }), EY = frac(all.reduce(function (a, v, j) { return a + v * J.ys[j]; }, 0), D);
    var wr = uniqW([W(frac(num1, D), 'felteteles', 'El kell osztani a sor összegével (P(X = ' + num(J.xs[i]) + ') = [[' + rs + '/' + D + ']]).'), W(EY, 'felteteles', 'Ez a feltétel nélküli E(Y); csak az X = ' + num(J.xs[i]) + ' sor számít.'), W(frac(row.reduce(function (a, b) { return a + b; }, 0) === 0 ? 1 : J.ys.reduce(function (a, b) { return a + b; }, 0), 3), 'sulyozas-elmaradt', 'Súlyozni kell a valószínűségekkel, nem egyszerű átlag.')], ans);
    return {
      data: { P: P, D: D, ys: J.ys, i: i }, prompt: 'Az X és Y együttes eloszlását a táblázat adja meg. Mennyi E(Y | X = ' + num(J.xs[i]) + ')?', fig: jointTable(P, J.xs, J.ys, D), vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Csak az X = ' + num(J.xs[i]) + ' sor számít; a sor összege [[' + rs + '/' + D + ']].', 'Σ y · p = ' + row.map(function (v, j) { return KO.par(J.ys[j]) + ' · ' + v; }).join(' + ') + ' = ' + num(num1) + ' (huszadokban).', 'E(Y | X = ' + num(J.xs[i]) + ') = ' + num(num1) + ' : ' + rs + ' = ' + ft(ans) + '.'],
      solution: 'E(Y | X = ' + num(J.xs[i]) + ') = ' + ft(ans) + '.'
    };
  });

  var ZS = [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2];
  topic('egyetem3', 'Együttes eloszlás, egyenlőtlenségek', 'u-chte', 'Centrális határeloszlás-tétel', ['u-standard', 'u-osszegszoras'],
    L('Sok kicsi, független hatás összege (mérési hibák, napi forgalmak összege, egy biztosító összes kára) közelítőleg normális eloszlású – ezért olyan gyakori a haranggörbe.',
      'Ha X₁, …, Xₙ független, azonos eloszlású, μ várható értékű és σ szórású, akkor az S = X₁ + … + Xₙ összeg várható értéke nμ, szórása σ√n, és nagy n-re S közelítőleg normális eloszlású. Ezért a valószínűségeket standardizálással számoljuk: z = [[s − nμ/σ√n]], és P(S ≤ s) ≈ Φ(z). Az átlag (S/n) szórása σ/√n: minél több adatot átlagolunk, annál kisebb a szóródás.',
      'S = X₁ + … + Xₙ ≈ N(nμ; σ√n);  z = [[s − nμ/σ · √n]];  P(S ≤ s) ≈ Φ(z).',
      'n = 100, μ = 5, σ = 2; P(S ≤ 530)?',
      ['E(S) = 500, D(S) = 2 · √100 = 20.', 'z = (530 − 500) : 20 = 1,5.', 'P(S ≤ 530) ≈ Φ(1,5) ≈ 0,933.'],
      ['Az összeg szórása σ√n, nem nσ.', 'Az átlag szórása σ/√n.'],
      { type: 'plot', xmin: -3.5, xmax: 3.5, ymin: 0, ymax: 0.45, fns: [{ k: 'norm', mu: 0, s: 1, a: 0.3989 }], segs: [{ x1: 1.5, y1: 0, x2: 1.5, y2: 0.13, cls: 'dash' }], pts: [{ x: 1.5, y: 0.13, label: 'z = 1,5', pos: 'r' }], alt: 'Standard normális sűrűségfüggvény, z = 1,5' }, 'A standardizált összeg közelítőleg standard normális; a z = 1,5-től balra eső terület Φ(1,5).'));
  reg('u-chte', 'chte', 3, function (r) {
    var n = r.pick([16, 25, 36, 49, 64, 100]), sq = Math.sqrt(n), mu = r.int(2, 20), sig = r.int(1, 6), kind = r.int(0, 2), s0 = null, ans, wr, tips, prompt, vt = 'text';
    if (kind === 0) {
      var z = r.pick(ZS), s = n * mu + z * sig * sq; if (!Number.isInteger(s)) { z = Math.round(z); if (z === 0) z = 1; s = n * mu + z * sig * sq; }
      s0 = s; ans = num(z); prompt = 'n = ' + n + ' független, azonos eloszlású változó várható értéke ' + mu + ', szórása ' + sig + '. Az S összegre P(S ≤ ' + num(s) + ') ≈ Φ(z). Mennyi z?';
      wr = uniqW([W(num(Math.round((s - n * mu) / (sig * n) * 1000) / 1000), 'gyokvonas-elmaradt', 'Az összeg szórása σ√n, nem nσ.'), W(num(Math.round((s - n * mu) / sig * 100) / 100), 'reszleges-szamolas', 'Az összeg szórása σ√n = ' + sig * sq + '.'), W(num(-z), 'elojel', 'z = (s − nμ) : (σ√n): előbb a várható értéket vond ki.')], ans);
      tips = ['E(S) = nμ = ' + n * mu + ', D(S) = σ√n = ' + sig + ' · ' + sq + ' = ' + sig * sq + '.', 'z = (' + num(s) + ' − ' + n * mu + ') : ' + sig * sq + '.', 'z = ' + ans];
    } else if (kind === 1) {
      ans = sig * sq; vt = 'int'; prompt = 'n = ' + n + ' független, azonos eloszlású változó szórása egyenként ' + sig + '. Mekkora az összegük szórása?';
      wr = uniqW([W(sig * n, 'gyokvonas-elmaradt', 'A szórásnégyzetek adódnak össze: D(S) = σ√n.'), W(sig * sig * n, 'kerdes-felreertes', 'Ez a szórásnégyzet; a szórás ennek gyöke.'), W(sig, 'elmeleti-tevhit', 'Az összeg szórása nagyobb, mint egy tagé.')], ans);
      tips = ['Független tagoknál a szórásnégyzetek összeadódnak: D²(S) = nσ² = ' + n * sig * sig + '.', 'D(S) = √' + n * sig * sig + '.', 'D(S) = ' + ans];
    } else {
      var g = gcd(sig, sq); ans = frac(sig, sq); vt = 'frac'; prompt = 'n = ' + n + ' független, azonos eloszlású változó szórása egyenként ' + sig + '. Mekkora az átlaguk szórása?';
      wr = uniqW([W(frac(sig, n), 'gyokvonas-elmaradt', 'Az átlag szórása σ/√n, nem σ/n.'), W(frac(sig * sq, 1), 'kerdes-felreertes', 'Ez az összeg szórása; az átlaghoz még n-nel osztani kell.'), W(frac(sig * sig, n), 'kerdes-felreertes', 'Ez az átlag szórásnégyzete.')], ans);
      tips = ['Az átlag szórása σ/√n.', sig + ' : √' + n + ' = ' + sig + ' : ' + sq + '.', 'D = ' + ft(ans)];
    }
    return { data: { n: n, mu: mu, sig: sig, kind: kind, s: s0 }, prompt: prompt, vtype: vt, kind: 'choice', answer: ans, wrongs: wr, tips: tips, solution: tips[1] + ' ' + tips[2] + '.' };
  });

  topic('egyetem3', 'Együttes eloszlás, egyenlőtlenségek', 'u-nagyszam', 'A nagy számok törvénye (Bernoulli)', ['u-csebisev'],
    L('A közvélemény-kutatásoknál és a minőségellenőrzésnél előre meg kell tervezni, hány megfigyelés kell ahhoz, hogy a relatív gyakoriság nagy biztonsággal közel legyen a valószínűséghez.',
      'n független kísérletben egy p valószínűségű esemény relatív gyakorisága k/n. A Csebisev-egyenlőtlenségből: P(|k/n − p| ≥ ε) ≤ [[p(1 − p)/nε^2]]. Ha azt akarjuk, hogy ez legfeljebb δ legyen, akkor n ≥ [[p(1 − p)/ε^2 · δ]]. Ha p ismeretlen, a legrosszabb esettel számolunk: p(1 − p) ≤ [[1/4]], így n ≥ [[1/4ε^2δ]]. Ebből látszik a nagy számok törvénye is: n növelésével a relatív gyakoriság egyre biztosabban p közelébe kerül.',
      'P(|k/n − p| ≥ ε) ≤ [[p(1 − p)/nε^2]] ≤ [[1/4nε^2]];  elég n ≥ [[p(1 − p)/ε^2δ]].',
      'ε = 0,1, δ = 0,05, p ismeretlen',
      ['p(1 − p) ≤ [[1/4]].', 'n ≥ [[1/4 · 0,01 · 0,05]] = [[1/0,002]].', 'n ≥ 500.'],
      ['Az ε négyzetre emelve szerepel.', 'Ez elégséges (felső becslésből jövő) mintaszám; a valóságban gyakran kevesebb is elég.'],
      null, null));
  reg('u-nagyszam', 'nagyszamok', 3, function (r) {
    var EPS = [[1, 10], [1, 20], [1, 50], [1, 25]], DEL = [[1, 20], [1, 10], [1, 5], [1, 4]], e = r.pick(EPS), dl = r.pick(DEL), known = r.next() < 0.5, p = known ? r.pick([[1, 2], [1, 5], [1, 10], [1, 4], [3, 10]]) : null;
    var pq = known ? frac(p[0] * (p[1] - p[0]), p[1] * p[1]) : frac(1, 4), nNum = pq.n * e[1] * e[1] * dl[1], nDen = pq.d * e[0] * e[0] * dl[0], ans = Math.ceil(nNum / nDen);
    var d = function (f) { return num(f[0] / f[1]); };
    var wr = uniqW([W(Math.ceil(pq.n * e[1] * dl[1] / pq.d), 'negyzet-elmaradt', 'Az ε-t négyzetre kell emelni.'), W(Math.ceil(nNum / nDen * dl[0] / dl[1]) || ans + 1, 'reszleges-szamolas', 'A δ-val is osztani kell.'), W(Math.ceil(e[1] * e[1] * dl[1]), 'elmeleti-tevhit', 'A p(1 − p) szorzó (legfeljebb [[1/4]]) kimaradt.')], ans);
    return {
      data: { e: e, dl: dl, p: p }, prompt: 'Egy esemény valószínűsége ' + (known ? 'p = ' + d(p) : 'ismeretlen') + '. Legalább hány kísérlet kell ahhoz, hogy a Csebisev-egyenlőtlenség alapján a relatív gyakoriság legalább ' + num(1 - dl[0] / dl[1]) + ' valószínűséggel ' + d(e) + '-nél kevesebbel térjen el a valószínűségtől?', vtype: 'int', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['n ≥ [[p(1 − p)/ε^2 · δ]], ahol ε = ' + d(e) + ', δ = ' + d(dl) + (known ? '.' : '; ismeretlen p esetén p(1 − p) ≤ [[1/4]].'), 'p(1 − p) = ' + ft(pq) + ', ε² = [[1/' + e[1] * e[1] + ']], δ = [[1/' + dl[1] + ']].', 'n ≥ ' + ft(pq) + ' · ' + e[1] * e[1] + ' · ' + dl[1] + ' = ' + num(Math.round(nNum / nDen * 100) / 100) + ', tehát legalább ' + ans + ' kísérlet.'],
      solution: 'Legalább ' + ans + ' kísérlet kell.'
    };
  });

  var MODELS = [
    { name: 'exponenciális eloszlás λ paraméterét', est: function (m) { return frac(m.d, m.n); }, f: '[[1/x̄]]', why: 'E(X) = [[1/λ]], ezért λ̂ = [[1/x̄]].', wrong: 'Az exponenciális eloszlás várható értéke [[1/λ]], tehát λ̂ = [[1/x̄]], nem x̄.' },
    { name: 'Poisson-eloszlás λ paraméterét', est: function (m) { return m; }, f: 'x̄', why: 'E(X) = λ, ezért λ̂ = x̄.', wrong: 'A Poisson-eloszlás várható értéke maga λ.' },
    { name: 'egyenletes eloszlás θ paraméterét a [0; θ] intervallumon', est: function (m) { return frac(2 * m.n, m.d); }, f: '2x̄', why: 'E(X) = [[θ/2]], ezért θ̂ = 2x̄.', wrong: 'A [0; θ]-n egyenletes eloszlás várható értéke [[θ/2]], tehát θ̂ = 2x̄.' },
    { name: 'geometriai eloszlás p paraméterét (az első sikerig szükséges kísérletek száma)', est: function (m) { return frac(m.d, m.n); }, f: '[[1/x̄]]', why: 'E(X) = [[1/p]], ezért p̂ = [[1/x̄]].', wrong: 'A geometriai eloszlás várható értéke [[1/p]].' }
  ];
  topic('egyetem3', 'Statisztika', 'u-momentum', 'Momentumok módszere', ['u-mlbecsles'],
    L('A momentumok módszere a legegyszerűbb paraméterbecslés: gyorsan ad egy jó kezdőértéket, amit szükség esetén finomítani lehet.',
      'Az ötlet: a minta átlaga (x̄) jól közelíti az elméleti várható értéket. Írd fel a várható értéket a paraméter függvényeként (például exponenciális eloszlásnál E(X) = [[1/λ]]), tedd egyenlővé a mintaátlaggal, és fejezd ki a paramétert. Két paraméternél a második momentumot (a szórásnégyzetet) is felhasználjuk.',
      'E(X) = x̄ egyenletből kifejezett paraméter. Exponenciális: λ̂ = [[1/x̄]]; Poisson: λ̂ = x̄; egyenletes [0; θ]: θ̂ = 2x̄; geometriai: p̂ = [[1/x̄]].',
      'Exponenciális minta: 2, 5, 3, 6',
      ['x̄ = 16 : 4 = 4.', 'E(X) = [[1/λ]] = 4.', 'λ̂ = [[1/4]].'],
      ['Előbb az elméleti várható értéket írd fel a paraméterrel.', 'A becslés a mintától függ: másik mintánál más értéket kapsz.'],
      null, null));
  reg('u-momentum', 'momentummod', 2, function (r) {
    var M = r.pick(MODELS), n = r.int(4, 6), xs = [], i;
    for (i = 0; i < n; i++) xs.push(M === MODELS[1] ? r.int(0, 8) : M === MODELS[3] ? r.int(1, 8) : r.int(1, 12));
    var sum = xs.reduce(function (a, b) { return a + b; }, 0); if (sum === 0) { xs[0] = 1; sum = 1; }
    var mean = frac(sum, n), ans = M.est(mean);
    var others = [frac(mean.n, mean.d), frac(mean.d, mean.n), frac(2 * mean.n, mean.d), frac(mean.n, 2 * mean.d)];
    var wr = uniqW(others.map(function (o) { return W(o, 'elmeleti-tevhit', M.wrong); }), ans).slice(0, 3);
    return {
      data: { xs: xs, m: MODELS.indexOf(M) }, prompt: 'Becsüld meg a momentumok módszerével ' + azw(M.name) + ' ' + M.name + ' a mintából!', math: xs.join(', '), vtype: 'frac', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['A mintaátlag: x̄ = ' + sum + ' : ' + n + ' = ' + ft(mean) + '.', M.why, 'A becslés: ' + M.f + ' = ' + ft(ans) + '.'],
      solution: 'x̄ = ' + ft(mean) + ', a becslés ' + ft(ans) + '.'
    };
  });

  topic('egyetem3', 'Lineáris programozás', 'u-vogel', 'Vogel-féle közelítő módszer', ['u-eszaknyugat'],
    L('A szállítási feladat kezdő megoldását az északnyugati sarok módszere gyorsan adja, de gyakran drága. A Vogel-módszer a költségeket is figyelembe veszi, így általában sokkal jobb kiindulópontot ad.',
      'Minden sorra és oszlopra kiszámítjuk a „büntetést”: a két legkisebb költség különbségét. Ez megmutatja, mennyit veszítünk, ha abban a sorban (oszlopban) nem a legolcsóbb cellát használjuk. A legnagyobb büntetésű sorban vagy oszlopban a legolcsóbb cellába annyit szállítunk, amennyit lehet (a készlet és az igény minimumát). A kimerült sort vagy oszlopot elhagyjuk, újraszámoljuk a büntetéseket, és folytatjuk.',
      'Büntetés = a sor (oszlop) két legkisebb költségének különbsége. A legnagyobb büntetésű sor/oszlop legolcsóbb cellájába szállítunk először.',
      'Költségek: 1. sor 4, 6, 9; 2. sor 5, 3, 8; 3. sor 7, 2, 6',
      ['Sorbüntetések: 6 − 4 = 2; 5 − 3 = 2; 6 − 2 = 4.', 'Oszlopbüntetések: 5 − 4 = 1; 3 − 2 = 1; 8 − 6 = 2.', 'A legnagyobb a 3. sor büntetése (4): ott a legolcsóbb cella a (3; 2), ide szállítunk először.'],
      ['A büntetés a két legkisebb költség különbsége, nem a legnagyobb és a legkisebb különbsége.', 'A sorok és oszlopok büntetéseit együtt kell összehasonlítani.'],
      null, null));
  function penalties(C) {
    var two = function (a) { var s = a.slice().sort(function (x, y) { return x - y; }); return s[1] - s[0]; };
    var rows = C.map(two), cols = C[0].map(function (_, j) { return two(C.map(function (row) { return row[j]; })); });
    return { rows: rows, cols: cols };
  }
  reg('u-vogel', 'vogel', 3, function (r) {
    var C, P, all, mx;
    do { C = [0, 1, 2].map(function () { return [r.int(1, 9), r.int(1, 9), r.int(1, 9)]; }); P = penalties(C); all = P.rows.concat(P.cols); mx = Math.max.apply(null, all); } while (all.filter(function (v) { return v === mx; }).length !== 1 || mx === 0);
    var k = all.indexOf(mx), ans = k < 3 ? (k + 1) + '. sor' : (k - 2) + '. oszlop';
    var maxMin = function (a) { return Math.max.apply(null, a) - Math.min.apply(null, a); }, rowsMM = C.map(maxMin), colsMM = C[0].map(function (_, j) { return maxMin(C.map(function (row) { return row[j]; })); }), allMM = rowsMM.concat(colsMM), kMM = allMM.indexOf(Math.max.apply(null, allMM));
    var opts = ['1. sor', '2. sor', '3. sor', '1. oszlop', '2. oszlop', '3. oszlop'];
    var wr = uniqW([W(opts[kMM], 'elmeleti-tevhit', 'A büntetés a két legkisebb költség különbsége, nem a legnagyobb és a legkisebb különbsége.')].concat(opts.filter(function (o) { return o !== ans; }).slice(0, 3).map(function (o) { return W(o, 'reszleges-szamolas', 'Számold ki mind a hat büntetést, és válaszd a legnagyobbat.'); })), ans).slice(0, 3);
    return {
      data: { C: C }, prompt: 'Egy 3 × 3-as szállítási feladat egységköltségei a táblázatban vannak. A Vogel-módszer első lépésében melyik sorban vagy oszlopban a legnagyobb a büntetés?',
      fig: { type: 'table', head: true, rows: [['', '1. bolt', '2. bolt', '3. bolt']].concat(C.map(function (row, i) { return [(i + 1) + '. raktár'].concat(row.map(String)); })), alt: 'Szállítási költségek táblázata' },
      vtype: 'text', kind: 'choice', answer: ans, wrongs: wr,
      tips: ['Büntetés: a két legkisebb költség különbsége soronként és oszloponként.', 'Sorok: ' + P.rows.join(', ') + '; oszlopok: ' + P.cols.join(', ') + '.', 'A legnagyobb (' + mx + '): ' + ans + '.'],
      solution: 'Sorbüntetések: ' + P.rows.join(', ') + '; oszlopbüntetések: ' + P.cols.join(', ') + '. A legnagyobb a(z) ' + ans + ' büntetése.'
    };
  });

  KO.regroup();
})(globalThis.KO = globalThis.KO || {});
