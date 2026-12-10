/*
 * Bundesland und Schulart: Auswahl, Voreinstellungen und die Karten für Versetzung, Abschluss,
 * Abitur, Übertritt und Quellen. Daten: laender.js, Rechnung: regeln.js.
 * Bayern Realschule und FOS laufen weiter über realschule.js und calc.js.
 */
/* global LAENDER, Regeln, Realschule */
const Schulen = (function () {
  'use strict';

  const BELEG = {
    wortlaut: ['gut', 'Gesetzestext'],
    amtlich: ['gut', 'amtliche Seite'],
    sekundaer: ['mittel', 'nur Sekundärquelle'],
    offen: ['schwach', 'nicht geprüft'],
  };
  const marke = (b) => { const [k, t] = BELEG[b] || BELEG.offen; return `<span class="beleg ${k}">${t}</span>`; };

  const land = (code) => LAENDER.find((l) => l.code === code) || null;
  // Bayern Realschule/FOS hat eigene, geprüfte Rechenwege
  const EIGEN = ['realschule', 'fos', 'bos'];
  const arten = (l) => (l ? l.schularten.filter((a) => !(l.code === 'BY' && EIGEN.includes(a.id))) : []);

  function grundschule(l) {
    return { id: 'grundschule', name: 'Grundschule', klassen: [1, l.grundschule.jahre], skala: 'noten', abschluesse: [], versetzung: {}, gewichtung: {}, abitur: false };
  }

  function art(code, id) {
    const l = land(code);
    if (!l) return null;
    return id === 'grundschule' ? grundschule(l) : arten(l).find((a) => a.id === id) || null;
  }

  /** Profil eines Stands: { land, art } oder null (eigene Einstellungen, Realschule/FOS Bayern). */
  function profil(state) {
    if (state.abschluss !== 'andere' || !state.land || !state.schulart) return null;
    const a = art(state.land, state.schulart);
    return a ? { land: land(state.land), art: a } : null;
  }

  /** Auswahl auf der Startseite: [Wert, Titel, Untertitel] */
  function wahlFuer(code) {
    const l = land(code);
    if (!l) return [];
    const liste = [['grundschule', 'Grundschule', `Klasse 1–${l.grundschule.jahre}, auch für Eltern`]];
    if (code === 'BY') {
      liste.push(['realschule', 'Realschule', 'Klasse 5–10, mit Abschlussprüfung']);
      liste.push(['fachabi', 'FOS: Fachabitur', '11. und 12. Klasse']);
      liste.push(['abitur', 'FOS: Abitur', '11. bis 13. Klasse']);
    }
    for (const a of arten(l)) liste.push([`s:${a.id}`, a.name, `Klasse ${a.klassen[0]}–${a.klassen[1]}`]);
    liste.push(['andere', 'Andere Schule', 'Eigenes Notensystem']);
    return liste;
  }

  const klassenVon = (a) => Array.from({ length: a.klassen[1] - a.klassen[0] + 1 }, (_, i) => String(a.klassen[0] + i));

  const punkteStufe = (a, klasse) => a.skala === 'punkte' || (!!a.punkteAbKlasse && Number(klasse) >= a.punkteAbKlasse);

  /** Notensystem-Voreinstellung für Schulart und Klasse. Gewichtung bleibt im Programm änderbar. */
  function notensystem(a, klasse, basis) {
    const punkte = punkteStufe(a, klasse);
    const anteil = a.gewichtung && typeof a.gewichtung.schriftlich === 'number' ? a.gewichtung.schriftlich : 50;
    return Realschule.systemNormalisieren({
      ...(basis || {}),
      skala: punkte ? 'punkte' : 'noten',
      gewichtung: a.id === 'grundschule' ? 'gleich' : 'prozent',
      saAnteil: anteil,
      rundung: undefined,
    });
  }

  const SEK1 = ['Deutsch', 'Mathematik', 'Englisch', 'Biologie', 'Chemie', 'Physik', 'Geschichte', 'Erdkunde', 'Politik', 'Religion/Ethik', 'Kunst', 'Musik', 'Sport'];
  function faecherNamen(artId, klasse) {
    const k = Number(klasse);
    if (artId === 'grundschule') return k <= 2 ? ['Deutsch', 'Mathematik', 'Sachunterricht', 'Kunst', 'Musik', 'Sport', 'Religion/Ethik'] : ['Deutsch', 'Mathematik', 'Sachunterricht', 'Englisch', 'Kunst', 'Musik', 'Sport', 'Religion/Ethik'];
    const zweite = artId === 'gymnasium' && k >= 6 ? ['Zweite Fremdsprache'] : [];
    return [...SEK1.slice(0, 3), ...zweite, ...SEK1.slice(3)];
  }
  const faecher = (artId, klasse) => faecherNamen(artId, klasse).map((n, i) => Realschule.leeresFach(n, i, klasse));

  // ---------- Karten ----------
  const rechner = (state) => {
    const r = state.rechner || (state.rechner = {});
    r.abschluss = r.abschluss || {};
    r.uebertritt = r.uebertritt || {};
    r.abiFaecher = r.abiFaecher || [];
    r.abiPruef = r.abiPruef || [];
    return r;
  };

  const jahresnote = (ctx, f) => ctx.jahresnote(f);

  function versetzungKarte(ctx, p) {
    const v = p.art.versetzung || {};
    if (p.art.id === 'grundschule') return '';
    return `<section class="card">
      <h3>Versetzung ${marke(v.text ? v.belegt : 'offen')}</h3>
      <p>${v.text ? ctx.esc(v.text) : 'Für diese Schulart ist noch keine geprüfte Regel hinterlegt.'}</p>
      <p class="hinweis">Die App prüft das nicht selbst. Verbindlich ist deine Schule.</p>
    </section>`;
  }

  function uebertrittKarte(ctx, p, state) {
    const u = p.land.grundschule.uebertritt;
    const r = rechner(state);
    if (p.art.id !== 'grundschule') return '';
    let rechnung = '';
    // Nur wenn das Land einen einfachen Schnitt als Grenze nennt (sonst z. B. gewichtete Fächer)
    if (u.art === 'schnitt' && u.faecher.length && u.grenzen.length) {
      const noten = u.faecher.map((name) => {
        const eigen = r.uebertritt[name];
        if (eigen !== undefined && eigen !== null) return eigen;
        const f = state.faecher.find((x) => x.name.toLowerCase().startsWith(name.toLowerCase().slice(0, 5)));
        return f ? jahresnote(ctx, f) : null;
      });
      const e = Regeln.uebertritt(noten, u.grenzen);
      rechnung = `${u.faecher.map((name, i) => `<label class="feld inline">${ctx.esc(name)}<input type="number" min="1" max="6" step="1" inputmode="numeric" data-bind="sch-uebertritt" data-name="${ctx.esc(name)}" value="${ctx.esc(noten[i] ?? '')}"></label>`).join('')}
      <p class="ergebnis">${e.schnitt === null ? 'Trag alle Noten ein.' : `Schnitt <b>${ctx.fmt(e.schnitt, 2)}</b>: ${e.ziele.length ? `Grenze erreicht für ${e.ziele.map(ctx.esc).join(', ')}` : 'keine Notengrenze erreicht'}`}</p>`;
    }
    return `<section class="card">
      <h3>Übertritt ${marke(u.text || u.grenzen.length ? u.belegt : 'offen')}</h3>
      ${u.text ? `<p>${ctx.esc(u.text)}</p>` : '<p>Für dieses Land ist noch keine geprüfte Regel hinterlegt.</p>'}
      ${rechnung}
      <p class="hinweis">Die Schule entscheidet. Ohne Gewähr.</p>
    </section>`;
  }

  function abschlussKarte(ctx, p, state) {
    const k = Number(state.klasse);
    const passend = p.art.abschluesse.filter((a) => a.klasse === null || Math.abs(a.klasse - k) <= 1);
    if (!passend.length) return '';
    const r = rechner(state);
    const faecherDa = state.faecher.filter(ctx.inKlasse);
    return passend.map((a) => {
      const rechenbar = a.gv !== null && a.gp !== null;
      const zeilen = rechenbar ? faecherDa.map((f) => {
        const key = `${a.id}:${f.id}`;
        const eing = r.abschluss[key] || {};
        const vor = eing.v ?? jahresnote(ctx, f);
        const e = Regeln.abschlussFach(vor, eing.p ?? null, a.gv, a.gp, a.rundung);
        const zeigen = e.note ?? e.schnitt;
        return `<div class="rechen-zeile"><span class="pruef-name">${ctx.esc(f.name)}</span>
          <label class="mini">Vornote<input type="number" min="1" max="6" inputmode="numeric" data-bind="sch-abschluss" data-key="${ctx.esc(key)}" data-teil="v" value="${ctx.esc(vor ?? '')}"></label>
          <label class="mini">Prüfung<input type="number" min="1" max="6" inputmode="numeric" data-bind="sch-abschluss" data-key="${ctx.esc(key)}" data-teil="p" value="${ctx.esc(eing.p ?? '')}"></label>
          <span class="rechen-wert">${zeigen === null ? '–' : ctx.fmt(zeigen, 2)}</span></div>`;
      }).join('') : '';
      return `<section class="card">
        <h3>${ctx.esc(a.name)} ${marke(a.belegt)}</h3>
        ${rechenbar ? `<p class="hinweis">Vornote × ${ctx.fmt(a.gv, 2)}, Prüfung × ${ctx.fmt(a.gp, 2)}. Prüfung nur bei Prüfungsfächern eintragen.${a.rundung ? '' : ' Wie gerundet wird, ist nicht geprüft, deshalb steht der Schnitt da.'}</p>${zeilen}` : '<p>Die Gewichtung von Vornote und Prüfung ist noch nicht geprüft, deshalb rechnet die App hier nicht.</p>'}
        ${a.bestehen ? `<p class="hinweis"><b>Bestehen:</b> ${ctx.esc(a.bestehen)} Das prüft die App nicht selbst.</p>` : ''}
      </section>`;
    }).join('');
  }

  const abiAktiv = (p, state) => p.art.abitur && Number(state.klasse) >= (p.art.punkteAbKlasse || 11);

  // ---------- Abitur: Jahrgang, Regelsatz und Übernahme der Halbjahresnoten ----------
  /** Jahr des Abiturs nach Klasse und Datum (Schuljahr ab August). */
  function abiJahrVorschlag(p, state, heute = new Date()) {
    const ende = heute.getFullYear() + (heute.getMonth() >= 7 ? 1 : 0);
    return ende + Math.max(0, p.art.klassen[1] - Number(state.klasse));
  }
  const abiJahr = (p, state) => rechner(state).abiJahr || abiJahrVorschlag(p, state);

  /** Länderregeln für den Jahrgang: Grundregel, ggf. von einer Variante überschrieben. */
  function abiDaten(p, state) {
    // Manche Schularten haben eigene Zahlen (z. B. berufliches Gymnasium Sachsen)
    const eigen = p.art.abiWerte || {};
    const basis = { ...p.land.abitur, blockI: { ...p.land.abitur.blockI, ...eigen.blockI } };
    const jahr = abiJahr(p, state);
    const v = (basis.varianten || []).find((x) => (x.bis === null || jahr <= x.bis) && (x.ab === null || jahr >= x.ab));
    return v ? { ...basis, blockI: { ...basis.blockI, ...v.blockI }, blockII: { ...basis.blockII, ...v.blockII }, variante: v.name } : basis;
  }

  /** Halbjahre Q1–Q4: die letzten beiden Klassen der Schulart. */
  const qHalbjahre = (p) => { const n = p.art.klassen[1]; return [`${n - 1}_1`, `${n - 1}_2`, `${n}_1`, `${n}_2`]; };

  /** Punkte eines Fachs im Halbjahr aus den eingetragenen Noten, sonst null. */
  function ausNoten(p, state, zeile, h) {
    const f = state.faecher.find((x) => x.id === zeile.fachId);
    const system = state.einstellungen.notensystem;
    if (!f || !system || system.skala !== 'punkte') return null;
    const w = Realschule.jahresnote(f, qHalbjahre(p)[h], system).wert;
    return typeof w === 'number' && w >= 0 && w <= 15 ? w : null;
  }

  /** Zeilen der Karte mit den Fächern abgleichen. */
  function abiZeilen(p, state) {
    const r = rechner(state);
    const klassen = [p.art.klassen[1] - 1, p.art.klassen[1]];
    for (const f of state.faecher) {
      if (!klassen.some((k) => f.jahrgaenge && f.jahrgaenge[k])) continue;
      const z = r.abiFaecher.find((x) => x.fachId === f.id) || r.abiFaecher.find((x) => !x.fachId && x.name === f.name);
      if (z) { z.fachId = f.id; z.name = f.name; } else r.abiFaecher.push({ fachId: f.id, name: f.name, lk: false, hj: [null, null, null, null] });
    }
    return r.abiFaecher;
  }

  /** Wert jeder Zelle: eigene Eingabe, sonst aus den Noten. */
  const zellen = (p, state, z) => [0, 1, 2, 3].map((h) => {
    const eigen = z.hj[h] ?? null;
    return { wert: eigen ?? ausNoten(p, state, z, h), auto: eigen === null, aus: !!(z.aus && z.aus[h]) };
  });
  const fuerRechnung = (p, state) => abiZeilen(p, state).map((z) => ({ name: z.name, lk: z.lk, hj: zellen(p, state, z).map((c) => (c.aus ? null : c.wert)) }));

  /** Kurs ein- oder ausschließen. */
  function abiAus(state, i, h) {
    const z = rechner(state).abiFaecher[i];
    if (!z) return;
    z.aus = z.aus || [false, false, false, false];
    z.aus[h] = !z.aus[h];
  }

  /** So viele Kurse behalten, wie höchstens zählen: Leistungskurse zuerst, dann die meisten Punkte. */
  function abiBeste(state) {
    const p = profil(state);
    if (!p) return;
    const regel = Regeln.abiRegel(abiDaten(p, state));
    const max = regel.blockI.kurseMax || 40;
    const alle = [];
    abiZeilen(p, state).forEach((z) => {
      z.aus = [false, false, false, false];
      zellen(p, state, z).forEach((c, h) => {
        if (c.wert === null) return;
        if (c.wert === 0) z.aus[h] = true;
        else alle.push({ z, h, wert: c.wert, lk: regel.blockI.lkDoppelt && z.lk });
      });
    });
    alle.sort((a, b) => (b.lk - a.lk) || (b.wert - a.wert));
    alle.slice(max).forEach((x) => { x.z.aus[x.h] = true; });
  }

  function abiturKarte(ctx, p, state) {
    if (!abiAktiv(p, state)) return '';
    const r = rechner(state);
    const daten = abiDaten(p, state);
    const regel = Regeln.abiRegel(daten);
    const zeilen = abiZeilen(p, state);
    while (r.abiPruef.length < regel.blockII.pruefungen) r.abiPruef.push({ name: '', lk: false, schriftlich: null, muendlich: null });
    const e = Regeln.abitur(fuerRechnung(p, state), r.abiPruef, daten);
    const jahr = abiJahr(p, state);
    const vorschlag = abiJahrVorschlag(p, state);
    const jahre = [...new Set([vorschlag, vorschlag + 1, vorschlag + 2, vorschlag + 3, jahr])].sort();
    const zuViele = e.blockI.anzahl > (regel.blockI.kurseMax || 40);
    const unsicher = !['wortlaut', 'amtlich'].includes(p.land.abitur.belegt)
      || p.land.abitur.blockI.mindestPunkte === undefined || p.land.abitur.blockII.faktor === undefined || p.land.abitur.blockI.kurseMin === undefined;
    const feld = (bind, i, teil, wert, label) => `<label class="mini">${label}<input type="number" min="0" max="15" inputmode="numeric" data-bind="${bind}" data-i="${i}" data-teil="${teil}" value="${ctx.esc(wert ?? '')}"></label>`;
    const doppelt = p.land.abitur.blockI.doppeltHinweis;
    const kurse = zeilen.map((f, i) => `<div class="rechen-zeile abi-zeile">
      <input class="abi-name" type="text" aria-label="Fach" data-bind="sch-abi" data-i="${i}" data-teil="name" value="${ctx.esc(f.name)}">
      ${regel.blockI.lkDoppelt ? `<label class="mini haken">${doppelt ? '×2' : 'LK'}<input type="checkbox" data-bind="sch-abi" data-i="${i}" data-teil="lk" ${f.lk ? 'checked' : ''}></label>` : ''}
      <div class="q-reihe">${zellen(p, state, f).map((c, h) => `<span class="mini q-zelle${c.aus ? ' aus' : ''}${c.auto && c.wert !== null ? ' auto' : ''}">
        <button type="button" class="q-knopf" data-action="abi-aus" data-i="${i}" data-h="${h}" aria-pressed="${c.aus}" title="${c.aus ? 'Kurs wieder einbringen' : 'Kurs nicht einbringen'}">Q${h + 1}</button>
        <input type="number" min="0" max="15" inputmode="numeric" aria-label="${ctx.esc(f.name)} Q${h + 1}" data-bind="sch-abi" data-i="${i}" data-teil="${h}" value="${ctx.esc(c.wert ?? '')}">
      </span>`).join('')}</div>
    </div>`).join('');
    const pruef = r.abiPruef.slice(0, regel.blockII.pruefungen).map((x, i) => `<div class="rechen-zeile">
      <input class="abi-name" type="text" aria-label="Prüfungsfach" placeholder="Prüfung ${i + 1}" data-bind="sch-pruef" data-i="${i}" data-teil="name" value="${ctx.esc(x.name)}">
      <label class="mini haken">LK<input type="checkbox" data-bind="sch-pruef" data-i="${i}" data-teil="lk" ${x.lk ? 'checked' : ''}></label>
      ${feld('sch-pruef', i, 'schriftlich', x.schriftlich, 'schriftl.')}
      ${feld('sch-pruef', i, 'muendlich', x.muendlich, 'mündl.')}
      <span class="rechen-wert">${e.blockII.liste[i] && e.blockII.liste[i].wert !== null ? e.blockII.liste[i].wert : '–'}</span>
    </div>`).join('');
    const probleme = [...e.blockI.probleme, ...e.blockII.probleme];
    return `<section class="card hero">
      <div class="kachel-label">Abitur</div>
      <div class="hero-wert text">${e.note !== null ? ctx.fmt(e.note, 1) : e.bestanden === false ? 'Nicht bestanden' : '–'}</div>
      <div class="hero-sub">Block I ${e.blockI.E ?? '–'} / 600 · Block II ${e.blockII.E ?? '–'} / 300 · gesamt ${e.gesamt ?? '–'} / 900</div>
    </section>
    <section class="card">
      <h3>Block I: Halbjahre ${marke(p.land.abitur.belegt)}</h3>
      ${unsicher ? `<p class="fehler">Für ${ctx.esc(p.land.name)} sind die Abiturwerte nicht vollständig am Gesetzestext geprüft. Fehlende Werte ersetzt die App durch die allgemeinen KMK-Werte. Das Ergebnis ist nur eine grobe Orientierung.</p>` : ''}
      ${(p.land.abitur.varianten || []).length ? `<label class="feld inline">Abiturjahr
        <select data-bind="sch-abijahr">${jahre.map((j) => `<option value="${j}" ${j === jahr ? 'selected' : ''}>${j}</option>`).join('')}</select>
      </label>${daten.variante ? `<p class="hinweis">Es gilt: ${ctx.esc(daten.variante)}.</p>` : ''}` : ''}
      ${p.art.id === 'berufliches-gymnasium' && !p.art.abiWerte ? '<p class="fehler">Diese Zahlen sind die des allgemeinen Gymnasiums. Für das berufliche Gymnasium in deinem Land sind sie nicht geprüft.</p>' : ''}
      <p class="hinweis">Deine Halbjahresnoten werden übernommen (farbig). Du kannst sie überschreiben; leeres Feld = wieder aus den Noten. Tippe auf Q1–Q4, um einen Kurs nicht einzubringen.</p>
      <p class="hinweis">Eingebracht: <b>${e.blockI.anzahl}</b> Kurse (mindestens ${regel.blockI.kurseMin}).${regel.blockI.lkDoppelt ? (doppelt ? ` Hake bei „×2“ an: ${ctx.esc(doppelt)}.` : ' Leistungskurse (LK) zählen doppelt.') : ''} Ergebnis = Punkte × 40 / Anzahl.</p>
      ${kurse}
      ${zuViele ? `<button class="btn primaer breit" data-action="abi-beste">Die besten ${regel.blockI.kurseMax || 40} Kurse auswählen</button>
      <p class="hinweis">Das ist nur ein Vorschlag nach Punkten. Welche Kurse Pflicht sind, prüfst du selbst.</p>` : ''}
      <button class="btn sekundaer breit" data-action="abi-fach-neu">+ Zeile</button>
    </section>
    <section class="card">
      <h3>Block II: Prüfungen</h3>
      <p class="hinweis">Je Prüfung (2 × schriftlich + mündlich) / 3 × ${regel.blockII.faktor}. Ohne mündliche zählt nur die schriftliche.</p>
      ${pruef}
      ${probleme.length ? `<ul class="hinweis-liste">${probleme.map((t) => `<li>${ctx.esc(t)}</li>`).join('')}</ul>` : ''}
      ${p.land.abitur.text ? `<p class="hinweis">${ctx.esc(p.land.abitur.text)}</p>` : ''}
      <p class="hinweis">Gerechnet nach der KMK-Vereinbarung mit den Werten dieses Landes. Belegungs- und Einbringungsvorschriften deiner Schule prüft die App nicht. Ohne Gewähr.</p>
    </section>`;
  }

  function quellenKarte(ctx, p) {
    const l = p.land;
    const q = l.quellen.slice(0, 12).map((x) => `<li>${x.url ? `<a href="${ctx.esc(x.url)}" target="_blank" rel="noopener">${ctx.esc(x.titel)}</a>` : ctx.esc(x.titel)}${x.stand ? ` (${ctx.esc(x.stand)})` : ''} ${marke(x.belegt)}</li>`).join('');
    const g = p.art.gewichtung || {};
    return `<section class="card info">
      <h3>Regeln und Quellen: ${ctx.esc(l.name)}</h3>
      ${g.text ? `<p><b>Gewichtung:</b> ${ctx.esc(g.text)} ${marke(g.belegt)}</p>` : '<p><b>Gewichtung:</b> Voreingestellt sind 50 % Klassenarbeiten und 50 % andere Noten. Das ist keine Vorschrift, stell es unter Einstellungen auf die Werte deiner Schule ein.</p>'}
      ${q ? `<ul>${q}</ul>` : '<p>Für dieses Land sind noch keine Quellen hinterlegt.</p>'}
      <p class="hinweis">Ohne Gewähr. Verbindlich sind Gesetz und Schule.</p>
    </section>`;
  }

  function karten(ctx, state) {
    const p = profil(state);
    if (!p) return '';
    const verbal = p.art.id === 'grundschule' && p.land.grundschule.notenAbKlasse && Number(state.klasse) < p.land.grundschule.notenAbKlasse
      ? `<section class="card"><p class="hinweis">In ${ctx.esc(p.land.name)} gibt es Ziffernnoten erst ab Klasse ${p.land.grundschule.notenAbKlasse}. Davor schreibt die Schule Berichte. Du kannst Noten trotzdem zur Orientierung eintragen.</p></section>` : '';
    return verbal + abiturKarte(ctx, p, state) + abschlussKarte(ctx, p, state) + uebertrittKarte(ctx, p, state) + versetzungKarte(ctx, p) + quellenKarte(ctx, p);
  }

  // ---------- Eingaben ----------
  const note = (v, min, max) => {
    if (v === '' || v === null || v === undefined) return null;
    const n = Math.round(Number(String(v).replace(',', '.')));
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : null;
  };

  /** Eingabe in eine Karte übernehmen. true, wenn bind zu diesem Modul gehört. */
  function eingabe(state, bind, el) {
    const r = rechner(state);
    const d = el.dataset;
    if (bind === 'sch-abijahr') { r.abiJahr = Number(el.value) || null; return true; }
    if (bind === 'sch-uebertritt') { r.uebertritt[d.name] = note(el.value, 1, 6); return true; }
    if (bind === 'sch-abschluss') {
      const x = r.abschluss[d.key] || (r.abschluss[d.key] = {});
      x[d.teil] = note(el.value, 1, 6);
      return true;
    }
    if (bind === 'sch-abi' || bind === 'sch-pruef') {
      const liste = bind === 'sch-abi' ? r.abiFaecher : r.abiPruef;
      const x = liste[Number(d.i)];
      if (!x) return true;
      if (d.teil === 'name') x.name = String(el.value).slice(0, 40);
      else if (d.teil === 'lk') x.lk = !!el.checked;
      else if (bind === 'sch-abi') x.hj[Number(d.teil)] = note(el.value, 0, 15);
      else x[d.teil] = note(el.value, 0, 15);
      return true;
    }
    return false;
  }

  function abiFachNeu(state) { rechner(state).abiFaecher.push({ name: '', lk: false, hj: [null, null, null, null] }); }

  return { abiAus, abiBeste, abiDaten, abiJahrVorschlag, land, art, arten, profil, wahlFuer, klassenVon, punkteStufe, notensystem, faecher, faecherNamen, karten, eingabe, abiFachNeu, abiAktiv };
})();

if (typeof module !== 'undefined') module.exports = Schulen;
