/* jsc regeln.js test/regeln-tests.js */
let ok = 0;
let fehler = 0;
const gleich = (ist, soll, text) => {
  if (JSON.stringify(ist) === JSON.stringify(soll)) ok += 1;
  else { fehler += 1; print(`FEHLER ${text}: ${JSON.stringify(ist)} statt ${JSON.stringify(soll)}`); }
};

// Abiturnote: Stützstellen der KMK-Tabelle (Anlage 4)
[[900, 1.0], [823, 1.0], [822, 1.1], [805, 1.1], [804, 1.2], [660, 2.0], [318, 3.9], [301, 3.9], [300, 4.0], [319, 3.8]]
  .forEach(([p, n]) => gleich(Regeln.abiturNote(p), n, `Note ${p}`));
gleich(Regeln.abiturNote(299), null, 'unter 300');
gleich(Regeln.abiturNote(901), null, 'über 900');
// Vergleich gegen die Gleitkommaformel (abschneiden) für jede Punktzahl
let abweichung = 0;
for (let p = 300; p <= 900; p++) {
  const soll = Math.max(1, Math.floor((17 / 3 - p / 180) * 10 + 1e-7) / 10);
  if (Math.abs(Regeln.abiturNote(p) - soll) > 1e-9) abweichung += 1;
}
gleich(abweichung, 0, 'Formel für alle Punkte');

// Block I: LK zählen doppelt in P und S
const lk = (name, p) => ({ name, lk: true, hj: [p, p, p, p] });
const gk = (name, p) => ({ name, lk: false, hj: [p, p, p, p] });
const voll = [lk('M', 10), lk('D', 10), gk('E', 10), gk('G', 10), gk('Bio', 10), gk('Ph', 10), gk('Sp', 10), gk('Ku', 10), gk('Ch', 10)];
const b1 = Regeln.blockI(voll, null);
gleich([b1.E, b1.anzahl, b1.vollstaendig, b1.probleme.length], [400, 36, true, 0], 'Block I alles 10');
gleich(Regeln.blockI([lk('M', 15), gk('E', 0)], null).E, 400, 'Gewichtung LK (120+0)/12*40');
gleich(Regeln.blockI([gk('A', 15)], null).E, 600, 'Maximum');
gleich(Regeln.blockI([], null).E, null, 'leer');
const schlecht = [lk('M', 4), lk('D', 4), gk('E', 8), gk('G', 8), gk('B', 8), gk('P', 8), gk('S', 8), gk('K', 8), gk('C', 8)];
gleich(Regeln.blockI(schlecht, null).probleme.some((t) => t.includes('unter 5')), true, 'zu viele Unterkurse');
gleich(Regeln.blockI([gk('A', 0)], null).probleme.some((t) => t.includes('0 Punkten')), true, '0 Punkte');

// Block II
const pr = (s, m, lkf = false) => ({ schriftlich: s, muendlich: m, lk: lkf });
const b2 = Regeln.blockII([pr(10, null, true), pr(10, null, true), pr(10, null), pr(null, 10), pr(null, 10)], null);
gleich([b2.E, b2.probleme.length], [200, 0], 'Block II je 10');
gleich(Regeln.blockII([pr(9, 12)], null).liste[0].wert, 40, '(2*9+12)/3*4 = 40');
gleich(Regeln.blockII([pr(8, 9)], null).liste[0].wert, 33, '(16+9)*4/3 = 33,33');
gleich(Regeln.blockII([pr(15, null, true), pr(2, null, true), pr(2, null), pr(2, null), pr(2, null)], null).probleme.length > 0, true, 'nur ein Fach mit 5 Punkten');

const a = Regeln.abitur(voll, [pr(10, null, true), pr(10, null, true), pr(10, null), pr(10, null), pr(10, null)], null);
gleich([a.gesamt, a.bestanden, a.note], [600, true, 2.3], 'Abitur gesamt 600');
gleich(Regeln.abitur(voll, [], null).bestanden, null, 'unvollständig');

// Länderwerte: null überschreibt nicht
const r = Regeln.abiRegel({ blockI: { kurseMin: 40, mindestPunkte: null }, blockII: { faktor: 5, pruefungen: 4 } });
gleich([r.blockI.kurseMin, r.blockI.mindestPunkte, r.blockII.faktor, r.blockII.pruefungen], [40, 200, 5, 4], 'Länderwerte');

// Länderregeln
const nur = (blockI, blockII) => ({ blockI, blockII });
gleich(Regeln.blockI([lk('M', 10)], nur({ lkViertesEinfach: true })).E, 400, 'HB Schnitt bleibt');
gleich(Regeln.blockI([{ lk: true, hj: [null, null, null, 15] }, { lk: false, hj: [5] }], nur({ lkViertesEinfach: true })).E, 400, 'HB 4. Halbjahr einfach');
gleich(Regeln.blockI([lk('M', 4), gk('E', 10)], nur({ unter5MaxLk: 3 })).probleme.some((x) => x.includes('LK-Ergebnisse')), true, 'LK-Defizite');
gleich(Regeln.blockI(Array.from({ length: 10 }, (_, i) => gk(`F${i}`, 10)), nur({ unter5Staffel: [[37, 7], [40, 8]] })).unter5Max, 8, 'NW Staffel 40');
gleich(Regeln.blockI([lk('M', 5), lk('D', 4)], nur({ kurseMin: 8, minLkPunkte: 80 })).probleme.some((x) => x.includes('zusammen 80')), true, 'BE LK-Summe');
gleich(Regeln.blockII([pr(1, 0)], nur(null, { abschneiden: true })).liste[0].wert, 2, 'TH abschneiden');
gleich(Regeln.blockII([pr(1, 0)], null).liste[0].wert, 3, 'sonst runden');
const vier = nur(null, { pruefungen: 4, faktor: 5, minFaecher: 3, lkNoetig: false });
gleich(Regeln.blockII([pr(5, null, true), pr(5, null, true), pr(4, null), pr(15, null)], vier).probleme.length, 0, 'BB 3 Fächer');
gleich(Regeln.blockII([pr(1, null, true), pr(1, null, true), pr(15, null), pr(15, null)], vier).probleme.length, 1, 'BB nur 2 Fächer');
gleich(Regeln.blockII([pr(15, null), pr(15, null), pr(15, null), pr(15, null), pr(0, null)], nur(null, { jedesMin: 1 })).probleme.some((x) => x.includes('Jede')), true, 'jede Prüfung');

const bw = nur(null, { minFaecher: 3, lkNoetig: false, minSchriftlich: 2 });
gleich(Regeln.blockII([pr(10, null), pr(null, 10), pr(null, 10), pr(2, null), pr(2, null)], bw).probleme.some((x) => x.includes('schriftliche')), true, 'BW zwei schriftliche');
gleich(Regeln.blockII([pr(10, null), pr(10, null), pr(null, 10), pr(2, null), pr(2, null)], bw).probleme.length, 0, 'BW erfüllt');

// Doppelt gewertete Kurse unter 5 zählen doppelt (ST, SN berufliches Gymnasium)
gleich(Regeln.blockI([lk('M', 4), gk('E', 10)], nur({ unter5LkDoppelt: true })).unter5, 8, 'LK unter 5 zählt doppelt');
gleich(Regeln.blockI([lk('M', 4), gk('E', 10)], null).unter5, 4, 'sonst einfach');
gleich(Regeln.blockI([lk('M', 10), lk('D', 10)], nur({ unter5LkDoppelt: true })).unter5Max, 3, 'Anteil von der gewichteten Zahl');

// Abschluss
gleich(Regeln.abschlussFach(2, 3, 1, 1, 'kaufmaennisch'), { schnitt: 2.5, note: 3 }, 'halbe Note');
gleich(Regeln.abschlussFach(2, 3, 2, 1, 'kaufmaennisch'), { schnitt: 2.33, note: 2 }, '2:1');
gleich(Regeln.abschlussFach(2, null, 1, 1, null).nurVornote, true, 'ohne Prüfung');
gleich(Regeln.abschlussFach(1, 2, 1, 1, null).note, null, 'ohne Rundungsregel keine ganze Note');
gleich(Regeln.abschlussFach(null, 2, 1, 1, null).schnitt, null, 'ohne Vornote');

// Übertritt
const gr = [{ ziel: 'Gymnasium', schnittMax: 2.33 }, { ziel: 'Realschule', schnittMax: 2.66 }];
gleich(Regeln.uebertritt([2, 2, 3], gr), { schnitt: 2.33, ziele: ['Gymnasium', 'Realschule'] }, '2,33');
gleich(Regeln.uebertritt([2, 3, 3], gr), { schnitt: 2.67, ziele: [] }, '2,67 knapp daneben');
gleich(Regeln.uebertritt([2, null], gr).schnitt, null, 'unvollständig');

print(`${ok} bestanden, ${fehler} Fehler`);
