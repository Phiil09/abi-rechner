/* jsc realschule.js regeln.js laender.js schulen.js test/schulen-tests.js */
let ok = 0;
let fehler = 0;
const gleich = (ist, soll, text) => {
  if (JSON.stringify(ist) === JSON.stringify(soll)) ok += 1;
  else { fehler += 1; print(`FEHLER ${text}: ${JSON.stringify(ist)} statt ${JSON.stringify(soll)}`); }
};
const stand = (land, klasse) => ({
  abschluss: 'andere', land, schulart: 'gymnasium', klasse: String(klasse), rechner: {},
  einstellungen: { notensystem: Realschule.systemNormalisieren({ skala: 'punkte', gewichtung: 'gleich' }) },
  faecher: Array.from({ length: 12 }, (_, i) => {
    const f = Realschule.leeresFach(`Fach ${i}`, i, 11);
    f.jahrgaenge = { 11: true, 12: true, 13: true };
    f.noten = ['11_1', '11_2', '12_1', '12_2', '13_1', '13_2'].map((hj) => ({ id: hj, hj, art: 'sa', punkte: i < 2 ? 12 : 5 + (i % 3) }));
    return f;
  }),
});
const heute = new Date(2026, 11, 10);
const bb = stand('BB', 12);
const p = Schulen.profil(bb);
gleich(Schulen.abiJahrVorschlag(p, bb, heute), 2027, 'BB Klasse 12 im Dezember 2026');
gleich(Schulen.abiJahrVorschlag(Schulen.profil(stand('BB', 11)), stand('BB', 11), heute), 2028, 'BB Klasse 11');
bb.rechner.abiJahr = 2027;
gleich(Regeln.abiRegel(Schulen.abiDaten(p, bb)).blockI.kurseMin, 38, 'BB 2027: 38 Kurse');
bb.rechner.abiJahr = 2028;
gleich(Regeln.abiRegel(Schulen.abiDaten(p, bb)).blockI.kurseMin, 36, 'BB 2028: 36 Kurse');
const nw = stand('NW', 13);
const pn = Schulen.profil(nw);
nw.rechner.abiJahr = 2027;
gleich(Regeln.abiRegel(Schulen.abiDaten(pn, nw)).blockII.pruefungen, 4, 'NW alt');
nw.rechner.abiJahr = 2030;
gleich(Regeln.abiRegel(Schulen.abiDaten(pn, nw)).blockII.pruefungen, 5, 'NW neu');

// Übernahme und Auswahl der besten Kurse
const ctx = { esc: String, fmt: String, inKlasse: () => true, jahresnote: () => null };
nw.rechner = {};
let html = Schulen.karten(ctx, nw);
gleich(html.includes('Die besten 40 Kurse'), true, '48 Kurse sind zu viele');
gleich(nw.rechner.abiFaecher.length, 12, 'eine Zeile je Fach');
Schulen.karten(ctx, nw);
gleich(nw.rechner.abiFaecher.length, 12, 'keine doppelten Zeilen');
nw.rechner.abiFaecher[0].lk = true;
Schulen.abiBeste(nw);
const aus = nw.rechner.abiFaecher.reduce((s, z) => s + z.aus.filter(Boolean).length, 0);
gleich(aus, 8, '8 Kurse abgewählt');
gleich(nw.rechner.abiFaecher[0].aus.some(Boolean), false, 'LK bleibt');
html = Schulen.karten(ctx, nw);
gleich(html.includes('Eingebracht: <b>40</b>'), true, '40 eingebracht');
Schulen.abiAus(nw, 0, 0);
gleich(nw.rechner.abiFaecher[0].aus[0], true, 'abwählen');
// eigene Eingabe geht vor, leeren stellt die Note wieder her
nw.rechner.abiFaecher[1].hj[0] = 3;
gleich(Schulen.karten(ctx, nw).includes('value="3"'), true, 'eigene Eingabe');

// Eigene Zahlen einer Schulart
const bg = { ...stand('SN', 13), schulart: 'berufliches-gymnasium' };
const sn = stand('SN', 12);
gleich(Regeln.abiRegel(Schulen.abiDaten(Schulen.profil(bg), bg)).blockI.kurseMin, 36, 'SN berufliches Gymnasium: 36');
gleich(Regeln.abiRegel(Schulen.abiDaten(Schulen.profil(sn), sn)).blockI.kurseMin, 40, 'SN Gymnasium bleibt 40');

print(`${ok} bestanden, ${fehler} Fehler`);
