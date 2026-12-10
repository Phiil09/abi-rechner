# Notenrechner

Web-App (PWA) für Schülerinnen, Schüler und Eltern: von der Grundschule bis zum Abitur, für alle 16 Bundesländer. Noten eintragen, Zeugnisschnitt sehen, Abschluss und Abitur berechnen.

Beim Start wählst du Bundesland und Schulart. Was die App rechnet, hängt davon ab, welche Regeln für das Land geprüft sind:

- Noten und Zeugnisschnitt: überall.
- Abitur (Block I und II, Abiturnote): alle Länder. Sonderfälle wie besondere Lernleistung oder Belegpflichten prüft die App nicht.
- Abschlussnote aus Vornote und Prüfung: nur wo eine feste Gewichtung hinterlegt ist.
- Übertritt mit Notengrenze: Bayern. Sonst ein Erklärtext, soweit hinterlegt.
- Bayern: Fachabitur und Abitur an der FOS sowie Realschule mit eigener, ausführlicher Rechnung (siehe unten).

Alle Angaben ohne Gewähr. Verbindlich sind Gesetz und Schule.

## Starten

Die App braucht einen kleinen Webserver, damit der Offline-Modus und die Installation funktionieren:

```bash
python3 -m http.server 8765 --directory .
```

Dann im Browser `http://localhost:8765` öffnen.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `calc.js` | Rechenlogik FOS (Paragraphen im Kopfkommentar) |
| `presets.js` | Fächer je Ausbildungsrichtung nach Anlage 1 FOBOSO |
| `realschule.js` | Rechenlogik Realschule und Notensystem „andere Schule“, Fächer-Vorlagen Realschule |
| `app.js` | Oberfläche |
| `schulen.js` | Bundesland und Schulart: Auswahl und Karten |
| `regeln.js` | Rechenlogik Abitur, Abschluss, Übertritt |
| `laender.js` | Länderdaten, erzeugt von `tools/laender-bauen.py` |
| `index.html`, `style.css` | Seite und Design (hell/dunkel) |
| `sw.js`, `manifest.webmanifest`, `icon.svg` | PWA: Offline-Cache und Installation |
| `test/tests.js` | Tests der Rechenlogik FOS |
| `test/realschule-tests.js` | Tests der Realschul- und Notenlogik |

## Tests

Ohne Node, mit der JavaScript-Engine von macOS:

```bash
/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc calc.js presets.js test/tests.js
/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc realschule.js test/realschule-tests.js
/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc regeln.js test/regeln-tests.js
/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc realschule.js regeln.js laender.js schulen.js test/schulen-tests.js
```

## Rechenregeln FOS Bayern (Kurzfassung)

- Halbjahresergebnis (§ 21): Jede Schulaufgabe zählt so viel wie der gewichtete Schnitt aller kleinen Leistungsnachweise. Zwischenergebnisse werden nicht gerundet, das Ergebnis auf ganze Punkte (§ 19 Abs. 6).
- Prüfung (§ 35 Abs. 2): (2 × schriftlich + mündlich) / 3, unter 1 ergibt 0. Sie zählt dreifach. Schriftliche Prüfungen und die mündliche Prüfung in Englisch sind Pflicht.
- Fachpraktische Ausbildung: Halbjahresergebnis direkt eintragen oder aus (Anleitung + Vertiefung + 2 × Praktikum) / 4 berechnen (§ 13 Abs. 2). Die fpA-Gesamtnote zählt bei den Unterpunktungen mit.
- Einbringung (§ 35 Abs. 5): 4 Prüfungen, fpA (max. 30) und 25 Halbjahre aus 11/2, 12/1, 12/2. 11/1 zählt nur bei Fächern, die in der 11. Klasse enden. Höchstens ein Halbjahr pro Fach darf wegfallen (SWW: 2 + 2 × WPF, GTAG: 1 + 2 × WPF Streichungen).
- Streichen, Schalter „Streichen“ (Fachabi und Abitur getrennt):
  - Aus (Standard): Gestrichen wird erst am Ende der 12. bzw. 13. Klasse, deshalb streicht die App zunächst nichts. Alle einbringbaren Halbjahre zählen mit, auch 11/1 bei Fächern, die in der 11. enden. Damit E und Schnitt vergleichbar bleiben, wird der Halbjahresteil auf 25 Halbjahre (Abitur: 16) umgerechnet: Summe der Halbjahrespunkte × 25 / Anzahl der Halbjahre, ebenso die Höchstpunktzahl, ohne Zwischenrundung. Halbjahre ohne Note (k) zählen dabei nicht mit (auch nicht als 0). Das Ergebnis heißt „Vorläufig: bestanden“ bzw. „Vorläufig: nicht bestanden“, die Regeln (auch 195/234 Punkte) gelten mit dem umgerechneten E.
  - Ein: Die App schlägt vor, welche Halbjahre wegfallen (gestrichelt), wie das Streichvorschlag-Tool der FOS: je Fach das schwächste Halbjahr (bei Gleichstand das frühere). Reihenfolge: Halbjahre ohne Note (k), Rettung eines Gesamtergebnisses unter 4 Punkten (wenn fürs Bestehen nötig), dann die niedrigsten Punkte. Streichungen, die eine neue Unterpunktung erzeugen, nur wenn nötig. Vorschläge gibt es erst, wenn alle einbringbaren Halbjahre eingetragen sind (Wert oder k). Vorher streicht die App nur k-Halbjahre und deine eigene Wahl; sind das weniger als nötig, rechnet sie den Halbjahresteil wie bei „Aus“ über die nicht gestrichenen Halbjahre um (ohne eigene Wahl also genau wie „Aus“). „Gestrichen: X von N“ zählt alle Streichungen: deine, k-Halbjahre und Vorschläge der App. Du kannst Halbjahre antippen, um sie selbst zu streichen oder zurückzuholen (pro Fach höchstens eins, insgesamt so viele wie nötig). Ohne eigene Wahl gibt es zusätzlich einen Tipp, wenn ein Tausch ein Gesamtergebnis verbessert, ohne den Schnitt zu ändern. Deine Auswahl bleibt gespeichert, auch wenn du „Streichen“ wieder ausschaltest. Die Pflicht-Halbjahre der 2. Fremdsprache (Abitur) kannst du nicht streichen.
  - Alte Stände und Sicherungen: „automatisch“ wird zu Aus, „manuell“ zu Ein (mit deiner Auswahl).
- Gesamtergebnis je Fach: erst auf zwei Nachkommastellen, dann auf ganze Punkte gerundet (wie im Tool).
- Bestehen (§ 35 Abs. 9): höchstens 2 Prüfungs- und 2 Gesamtergebnisse unter 4 Punkten (0 zählt doppelt); bei einer Unterpunktung mindestens 195, bei zweien 234 Punkte. Ein k-Halbjahr, das nicht gestrichen werden kann, heißt nicht bestanden.
- Schnitt (§ 27 Abs. 3): 17/3 − 5 × E / 585, auf eine Nachkommastelle abgeschnitten (nicht gerundet).
- Abitur (13. Klasse, § 35 Abs. 7): 4 Prüfungen × 2, Seminar × 2 und 16 Halbjahre aus 13/1 und 13/2 = 390 Punkte (mit 2. Fremdsprache 420).

## Realschule Bayern und andere Schule (Kurzfassung, vorläufig, ohne Gewähr)

Rechtsgrundlage RSO (Fassung ab 01.08.2026), nur aus Zusammenfassungen gelesen. Die Fächerlisten sind ein Startpunkt und nicht geprüft.

- Einstellung „Notensystem der Schule“: Notenskala (Realschule fest Noten 1–6), Gewichtung (Standard: Schulaufgaben doppelt; alle gleich; Prozent Schulaufgaben/kleine; eigene Gewichte je Notenart), Tendenzen (aus, ±0,25 Standard, ±0,33), Rundung (Standard: bis ,49 die bessere, ab ,50 die schlechtere Note; oder ab ,50 die bessere). Einzelne Fächer (Prozent-Aufteilung) und Noten (eigenes Gewicht) können abweichen.
- Jahresfortgangsnote (§ 23 Abs. 2): Σ(Gewicht × Note) / Σ Gewicht, Schulaufgaben und Kurzarbeit/Test statt Schulaufgabe ×2, kleine ×1. Zwischenzeugnis = Noten des 1. Halbjahrs, Jahreszeugnis = alle Noten des Jahres. Schnitt mit 2 Nachkommastellen, gerundet nach Einstellung. Ein Zeugniswert ersetzt die Rechnung.
- Vorrücken (Klasse 5–9, § 24–27): gefährdet bei einer 6 oder zwei 5 in Vorrückungsfächern (Kunst, Musik, Sport, Werken, Textiles Gestalten nicht, außer als Wahlpflichtfach der Gruppe III). Hinweise auf Vorrücken auf Probe und Nachprüfung.
- Realschulabschluss (Klasse 10, § 35–40): Prüfungsnote P = W, (2W + O) / 3, (W + Pr) / 2 bzw. (2 × (W + Pr) / 2 + O) / 3. Gesamtnote im Prüfungsfach = P gerundet, sonst die Jahresfortgangsnote. Bestehen: nicht bei einer 6 in Deutsch; sonst nicht bei einer 6 oder zwei 5 in Vorrückungsfächern, außer Notenausgleich (eine 1, zwei 2 oder vier 3 in anderen Vorrückungsfächern, bessere Noten zählen mit; nicht bei einer weiteren 5 oder 6). FOS-Info: Schnitt Deutsch/Englisch/Mathematik, 3,5 oder besser.
- Andere Schule: dieselben Notenansichten ohne Abschluss- und Vorrückungsrechnung.
- Alte Stände ohne Abschluss: Klasse 13 wird „Abitur“, sonst „Fachabitur“.

## Funktionen

- Alle Ausbildungsrichtungen (Technik, ABU, Wirtschaft, IW, Sozial, Gesundheit, Gestaltung), Klasse 11 bis 13
- Fächer frei hinzufügen, umbenennen, umsortieren, Farbe wählen, als Wahlpflichtfach markieren
- Gewichtung für jede Note einzeln einstellbar (auch Schulaufgaben), Standardgewichte je Notenart
- Farbverlauf von Rot (0 Punkte) über Orange (um 7 Punkte) bis Grün (15 Punkte)
- Stil wählbar unter Einstellungen → Anzeige (8 Stile), dazu hell, dunkel oder wie das System
- Abitur: Halbjahresnoten werden übernommen, Kurse einzeln abwählbar, Abiturjahr wählbar, wo sich die Regeln ändern
- Hinweis „Neu laden“ bei neuer Version, „Fehler melden“ in den Einstellungen
- Statistik: Anzahl Noten, Einser, Zweier usw., Verteilung nach Punkten, Fächer nach Schnitt
- Sicherung als JSON-Datei herunterladen und wieder laden
