/*
 * Rechenmodul für alle Schularten außer Bayern FOS (calc.js) und Realschule Bayern (realschule.js).
 * Die Länderwerte (Gewichtungen, Grenzen, Mindestpunkte) kommen aus laender.js.
 * Abitur: KMK-Vereinbarung zur gymnasialen Oberstufe, Gesamtqualifikation
 *   Block I  E = P / S × 40 (LK doppelt in P und S), ab ,5 aufgerundet, höchstens 600
 *   Block II je Prüfung (2 × schriftlich + mündlich) / 3 × Faktor, höchstens 300
 *   Abiturnote N = 17/3 − E/180, nach der ersten Nachkommastelle abgeschnitten, 1,0 bis 4,0
 */
const Regeln = (function () {
  'use strict';

  const istZahl = (v) => typeof v === 'number' && Number.isFinite(v);
  const punkte = (v) => (istZahl(v) && v >= 0 && v <= 15 ? v : null);
  const note = (v) => (istZahl(v) && v >= 1 && v <= 6 ? v : null);

  /** Abiturnote aus der Gesamtpunktzahl (300 bis 900), ganzzahlig gerechnet. null unter 300. */
  function abiturNote(gesamt) {
    if (!istZahl(gesamt) || gesamt < 300 || gesamt > 900) return null;
    const zehntel = Math.floor((1020 - Math.round(gesamt)) / 18);
    return Math.max(10, Math.min(40, zehntel)) / 10;
  }

  const ABI_STANDARD = {
    blockI: { kurseMin: 36, lkDoppelt: true, mindestPunkte: 200, unter5MaxAnteil: 0.2, nullErlaubt: false },
    blockII: { pruefungen: 5, faktor: 4, mindestPunkte: 100 },
  };

  /** Länderwerte über den KMK-Standard legen; fehlende (null) Werte bleiben Standard. */
  function abiRegel(daten) {
    const mische = (std, neu) => {
      const r = { ...std };
      for (const [k, v] of Object.entries(neu || {})) if (v !== null && v !== undefined && typeof v !== 'string') r[k] = v;
      return r;
    };
    return { blockI: mische(ABI_STANDARD.blockI, daten && daten.blockI), blockII: mische(ABI_STANDARD.blockII, daten && daten.blockII) };
  }

  /** faecher: [{ name, lk, hj: [p|null, …] }] => Block I */
  function blockI(faecher, daten) {
    const r = abiRegel(daten).blockI;
    let p = 0;
    let s = 0;
    let anzahl = 0;
    let unter5 = 0;
    let nullen = 0;
    let unter5Lk = 0;
    let lkSumme = 0;
    let gkSumme = 0;
    for (const f of faecher || []) {
      for (let h = 0; h < (f.hj || []).length; h++) {
        const v = punkte(f.hj[h]);
        if (v === null) continue;
        // Bremen: im 4. Halbjahr zählt auch der Leistungskurs nur einfach
        const w = r.lkDoppelt && f.lk && !(r.lkViertesEinfach && h === 3) ? 2 : 1;
        if (f.lk) { lkSumme += v * w; if (v < 5) unter5Lk += 1; }
        else gkSumme += v;
        p += v * w;
        s += w;
        anzahl += 1;
        // Sachsen-Anhalt, Sachsen (berufl. Gymnasium): ein doppelt gewerteter Kurs zählt auch hier doppelt
        if (v < 5) unter5 += r.unter5LkDoppelt ? w : 1;
        if (v === 0) nullen += 1;
      }
    }
    const E = s ? Math.min(600, Math.floor((p * 40) / s + 0.5)) : null;
    // Manche Länder nennen eine feste Zahl statt eines Anteils
    let unter5Max = istZahl(r.unter5MaxAnzahl) ? r.unter5MaxAnzahl : Math.floor((r.unter5LkDoppelt ? s : anzahl) * r.unter5MaxAnteil + 1e-9);
    // [[bis Kursanzahl, erlaubt], …]
    const stufe = (r.unter5Staffel || []).find((s) => anzahl <= s[0]);
    if (stufe) unter5Max = stufe[1];
    const probleme = [];
    if (anzahl < r.kurseMin) probleme.push(`Noch ${r.kurseMin - anzahl} Halbjahresergebnisse bis ${r.kurseMin}.`);
    if (E !== null && E < r.mindestPunkte) probleme.push(`Unter ${r.mindestPunkte} Punkten in Block I.`);
    if (unter5 > unter5Max) probleme.push(`${unter5} Ergebnisse unter 5 Punkten, erlaubt sind ${unter5Max}.`);
    if (istZahl(r.kurseMax) && anzahl > r.kurseMax) probleme.push(`Höchstens ${r.kurseMax} Halbjahresergebnisse einbringen, du hast ${anzahl}.`);
    if (istZahl(r.unter5MaxLk) && unter5Lk > r.unter5MaxLk) probleme.push(`${unter5Lk} LK-Ergebnisse unter 5 Punkten, erlaubt sind ${r.unter5MaxLk}.`);
    if (istZahl(r.unter5MaxGk) && unter5 - unter5Lk > r.unter5MaxGk) probleme.push(`${unter5 - unter5Lk} Grundkurse unter 5 Punkten, erlaubt sind ${r.unter5MaxGk}.`);
    const fertig = anzahl >= r.kurseMin;
    if (fertig && istZahl(r.minLkPunkte) && lkSumme < r.minLkPunkte) probleme.push(`Die Leistungskurse brauchen zusammen ${r.minLkPunkte} Punkte (doppelt gezählt).`);
    if (fertig && istZahl(r.minGkPunkte) && gkSumme < r.minGkPunkte) probleme.push(`Die Grundkurse brauchen zusammen ${r.minGkPunkte} Punkte.`);
    if (!r.nullErlaubt && nullen > 0) probleme.push('Ein Ergebnis mit 0 Punkten kann nicht eingebracht werden.');
    return { E, anzahl, unter5, unter5Max, kurseMin: r.kurseMin, probleme, vollstaendig: anzahl >= r.kurseMin };
  }

  /** pruefungen: [{ name, lk, schriftlich, muendlich }] => Block II */
  function blockII(pruefungen, daten) {
    const r = abiRegel(daten).blockII;
    const liste = (pruefungen || []).slice(0, r.pruefungen).map((x) => {
      const s = punkte(x.schriftlich);
      const m = punkte(x.muendlich);
      let wert = null;
      // Thüringen schneidet die Nachkommastellen ab
      if (s !== null && m !== null) wert = Math.floor(((2 * s + m) * r.faktor) / 3 + (r.abschneiden ? 0 : 0.5));
      else if (s !== null) wert = s * r.faktor;
      else if (m !== null) wert = m * r.faktor;
      return { ...x, wert };
    });
    const da = liste.filter((x) => x.wert !== null);
    const E = da.length ? da.reduce((a, x) => a + x.wert, 0) : null;
    const vollstaendig = da.length === r.pruefungen;
    const probleme = [];
    if (!vollstaendig) probleme.push(`Noch ${r.pruefungen - da.length} Prüfungsergebnisse.`);
    else {
      if (E < r.mindestPunkte) probleme.push(`Unter ${r.mindestPunkte} Punkten in Block II.`);
      // Mindestens 5 Punkte (× Faktor) in drei von fünf bzw. zwei von vier Fächern, darunter ein LK (je nach Land anders).
      const noetig = istZahl(r.minFaecher) ? r.minFaecher : r.pruefungen >= 5 ? 3 : 2;
      if (istZahl(r.jedesMin) && liste.some((x) => (!r.jedesMinNurSchriftlich || punkte(x.schriftlich) !== null) && x.wert < r.jedesMin)) {
        probleme.push(`Jede ${r.jedesMinNurSchriftlich ? 'schriftliche ' : ''}Prüfung braucht mindestens ${r.jedesMin} ${r.jedesMin === 1 ? 'Punkt' : 'Punkte'} (gewertet).`);
      }
      const ok = liste.filter((x) => x.wert >= 5 * r.faktor);
      if (istZahl(r.minSchriftlich) && ok.filter((x) => punkte(x.schriftlich) !== null).length < r.minSchriftlich) {
        probleme.push(`Mindestens ${r.minSchriftlich} schriftliche Prüfungsfächer brauchen ${5 * r.faktor} Punkte.`);
      }
      if (ok.length < noetig) probleme.push(`Mindestens ${noetig} Prüfungsfächer brauchen ${5 * r.faktor} Punkte.`);
      else if (r.lkNoetig !== false && liste.some((x) => x.lk) && !ok.some((x) => x.lk)) probleme.push(`Mindestens ein Leistungsfach braucht ${5 * r.faktor} Punkte.`);
    }
    return { E, liste, vollstaendig, probleme, faktor: r.faktor, pruefungen: r.pruefungen };
  }

  function abitur(faecher, pruefungen, daten) {
    const a = blockI(faecher, daten);
    const b = blockII(pruefungen, daten);
    const vollstaendig = a.vollstaendig && b.vollstaendig;
    const gesamt = a.E !== null && b.E !== null ? a.E + b.E : null;
    const bestanden = vollstaendig ? !a.probleme.length && !b.probleme.length && gesamt >= 300 : null;
    return { blockI: a, blockII: b, gesamt, vollstaendig, bestanden, note: vollstaendig && bestanden ? abiturNote(gesamt) : null };
  }

  /**
   * Abschlussnote eines Faches aus Vornote und Prüfung.
   * rundung: 'kaufmaennisch' (ganze Note, ab ,50 schlechter), 'abschneiden1' (eine Dezimale), 'ganzzahlig', sonst zwei Dezimalen ohne ganze Note.
   */
  function abschlussFach(vornote, pruefung, gewV, gewP, rundung) {
    const v = note(vornote);
    const p = note(pruefung);
    const gv = istZahl(gewV) ? gewV : 1;
    const gp = istZahl(gewP) ? gewP : 1;
    if (v === null) return { schnitt: null, note: null };
    if (p === null) return { schnitt: v, note: v, nurVornote: true };
    const s = (v * gv + p * gp) / (gv + gp);
    const x = Math.round(s * 100 + 1e-6) / 100;
    if (rundung === 'abschneiden1') return { schnitt: x, note: Math.floor(s * 10 + 1e-6) / 10 };
    if (rundung === 'kaufmaennisch' || rundung === 'ganzzahlig') return { schnitt: x, note: Math.floor(x + 0.5 + 1e-9) };
    return { schnitt: x, note: null };
  }

  /** Übertritt: Schnitt der Fächer, dazu alle Ziele, deren Grenze erfüllt ist. */
  function uebertritt(noten, grenzen) {
    const w = (noten || []).map(note);
    if (!w.length || w.some((x) => x === null)) return { schnitt: null, ziele: [] };
    const s = w.reduce((a, b) => a + b, 0) / w.length;
    const x = Math.round(s * 100 + 1e-6) / 100;
    const ziele = (grenzen || []).filter((g) => istZahl(g.schnittMax) && x <= g.schnittMax + 1e-9).map((g) => g.ziel);
    return { schnitt: x, ziele };
  }

  return { abiturNote, abiRegel, blockI, blockII, abitur, abschlussFach, uebertritt, ABI_STANDARD };
})();

if (typeof module !== 'undefined') module.exports = Regeln;
