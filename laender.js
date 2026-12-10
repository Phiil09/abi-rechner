/* Erzeugt von tools/laender-bauen.py – nicht von Hand ändern. Angaben ohne Gewähr. */
const LAENDER = [
 {
  "code": "BW",
  "name": "Baden-Württemberg",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": null,
   "uebertritt": {
    "art": "empfehlung",
    "faecher": [],
    "grenzen": [],
    "text": null,
    "belegt": "sekundaer"
   }
  },
  "schularten": [
   {
    "id": "hauptschule",
    "name": "Hauptschule",
    "klassen": [
     5,
     9
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Fachlehrkraft gibt zu Beginn des Unterrichts die Gewichtung schriftlich/mündlich/praktisch bekannt; Gesamtwertung ist pädagogisch-fachlich (NVO § 7 Abs. 1-2).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss",
      "klasse": 9,
      "gv": 1,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Schnitt der Gesamtleistungen besser als 4,5; höchstens ein Prüfungsfach unter ausreichend, bei zwei nur mit Ausgleich (HSAPO § 13).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "werkrealschule",
    "name": "Werkrealschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "wie Hauptschule (NVO § 7).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss",
      "klasse": 9,
      "gv": 1,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Schnitt der Gesamtleistungen besser als 4,5; höchstens ein Prüfungsfach unter ausreichend, bei zwei nur mit Ausgleich (HSAPO § 13).",
      "belegt": "wortlaut"
     },
     {
      "id": "werkrealschulabschluss",
      "name": "Werkrealschulabschluss",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Schnitt der maßgebenden Fächer und der schriftlichen Prüfungsfächer je 4,0 oder besser; keine 6 in einem schriftlichen Fach; höchstens ein Fach unter 4, bis zu drei mit Ausgleich (WRSAPO § 13 Abs. 5).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "realschule",
    "name": "Realschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Fachlehrkraft legt Gewichtung fest (NVO § 7).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Schnitt der maßgebenden Fächer und der schriftlichen Prüfungsfächer je 4,0 oder besser; keine 6 in einem schriftlichen Fach; höchstens ein Fach unter 4, bis zu drei mit Ausgleich (RSAPO § 13 Abs. 5).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gemeinschaftsschule",
    "name": "Gemeinschaftsschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "wie NVO § 7.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss",
      "klasse": 9,
      "gv": 1,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Schnitt der Gesamtleistungen besser als 4,5; höchstens ein Prüfungsfach unter ausreichend, bei zwei nur mit Ausgleich (HSAPO § 13).",
      "belegt": "wortlaut"
     },
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Schnitt der maßgebenden Fächer und der schriftlichen Prüfungsfächer je 4,0 oder besser; keine 6 in einem schriftlichen Fach; höchstens ein Fach unter 4, bis zu drei mit Ausgleich (RSAPO § 13 Abs. 5).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "wie NVO § 7; GFS können Klassenarbeiten ersetzen (§ 9 Abs. 5). Projekt (§ 9a) nur Klasse 8/9 an den genannten Schularten.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": true
   },
   {
    "id": "berufliches-gymnasium",
    "name": "Berufliches Gymnasium",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 40,
    "kurseMax": 40,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 8,
    "nullErlaubt": false,
    "unter5MaxLk": 3,
    "doppeltHinweis": "zwei deiner drei Leistungsfächer"
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "lkNoetig": false,
    "minSchriftlich": 2,
    "jedesMin": 4
   },
   "text": "Bestehen: Block I mind. 200, Block II mind. 100 (AGVO § 28 Abs. 1).",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Notenbildungsverordnung (NVO), Gesamtausgabe, zuletzt geändert 08.04.2026",
    "url": "https://www.landesrecht-bw.de/bsbw/document/jlr-NNLBW00007BBD",
    "stand": "GBl. 2026 Nr. 48",
    "belegt": "wortlaut"
   },
   {
    "titel": "AGVO Abiturverordnung Gymnasien",
    "url": "https://www.landesrecht-bw.de/bsbw/document/jlr-NNLBW00007F3B",
    "stand": "zuletzt geändert 04.02.2025",
    "belegt": "wortlaut"
   },
   {
    "titel": "RSAPO",
    "url": "https://www.landesrecht-bw.de/bsbw/document/jlr-NNLBW00007D1E",
    "stand": "zuletzt geändert 10.02.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "WRSAPO",
    "url": "https://www.landesrecht-bw.de/bsbw/document/jlr-NNLBW00007D18",
    "stand": "zuletzt geändert 10.02.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "HSAPO",
    "url": "https://www.landesrecht-bw.de/bsbw/document/jlr-NNLBW00007BBB",
    "stand": "zuletzt geändert 08.04.2026",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "BY",
  "name": "Bayern",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": 3,
   "uebertritt": {
    "art": "schnitt",
    "faecher": [
     "Deutsch",
     "Mathematik",
     "Heimat- und Sachunterricht"
    ],
    "grenzen": [
     {
      "ziel": "Gymnasium",
      "schnittMax": 2.33
     },
     {
      "ziel": "Realschule",
      "schnittMax": 2.66
     }
    ],
    "text": "Übertrittszeugnis Jgst. 4 (Jahresfortgang D, M, HSU). Eignung Gymnasium bei Gesamtdurchschnitt von mindestens 2,33 (d. h. Schnitt nicht schlechter als 2,33), Realschule bei 2,66. Darunter Probeunterricht. Nichtdeutsche Muttersprache: Eignung bis 3,33 möglich (GrSO § 6 Abs. 6).",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "mittelschule",
    "name": "Mittelschule",
    "klassen": [
     5,
     9
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Prüfungsnote MSA: Deutsch schriftlich zu mündlich 3:1, Englisch 2:1, Projektprüfung doppelt (MSO § 31 Abs. 3).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Regelklassen 5-8: Vorrücken, außer bei erheblichem Zurückbleiben (in der Regel Gesamtdurchschnitt aller Vorrückungsfächer schlechter als 4,00 oder in mehr als drei Fächern schlechter als 4; Note 6 zählt wie zweimal 5). Mittlere-Reife-Klassen 7-9 mit Notenausgleich (MSO § 15 Abs. 4). Übertritt aus Jgst. 5 an Gymnasium bei Deutsch/Mathematik 2,0, an Realschule 2,5 (MSO § 6 Abs. 1).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "qualifizierender-abschluss",
      "name": "Qualifizierender Abschluss der Mittelschule",
      "klasse": 9,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Fach-Gesamtnote: Jahresfortgang und Leistungsfeststellung gleich gewichtet (MSO § 26 Abs. 1). Bestanden mit Gesamtbewertung bis 3,0: gewichtete Notensumme (u. a. Deutsch, Mathematik, Projektprüfung doppelt) durch 18, zweite Nachkommastelle entfällt (§ 25 Abs. 5-6).",
      "belegt": "wortlaut"
     },
     {
      "id": "regelabschluss-jgst9",
      "name": "Regelabschluss Jgst. 9",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Gesamtdurchschnitt aller Vorrückungsfächer mindestens 4,00, in höchstens drei Fächern schlechter als 4; Note 6 zählt wie 5 + 5 (MSO § 19 Abs. 1).",
      "belegt": "wortlaut"
     },
     {
      "id": "mittlerer-schulabschluss",
      "name": "Mittlerer Schulabschluss (Mittelschule, Jgst. 10)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Gesamtnote aus Jahresfortgangsnote und Prüfungsnote; in der Regel gibt die Prüfungsnote den Ausschlag (MSO § 31 Abs. 7). Nicht bestanden bei Gesamtnote 6 in einem Abschlussfach oder 5 in zwei Abschlussfächern ohne Notenausgleich (MSO § 31 Abs. 8-9). Keine feste Gewichtung.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "realschule",
    "name": "Realschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Prüfungsnote = (2 x schriftlich + mündlich) / 3 (RSO § 39 Abs. 2). Im Gesamtergebnis gibt die Prüfungsnote den Ausschlag (RSO § 39 Abs. 3). Schulaufgaben in der Jahresfortgangsnote doppelt (RSO § 23 Abs. 2).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Vorrücken außer bei Note 6 in einem oder 5 in zwei Vorrückungsfächern (RSO § 24). Vorrücken auf Probe (Jgst. 5-9, RSO § 26) und Nachprüfung (Jgst. 7-9, RSO § 27) möglich.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Keine feste Gewichtung: im Allgemeinen gibt die Prüfungsnote den Ausschlag (RSO § 39 Abs. 3). Nicht bestanden bei Gesamtnote 6 in einem Vorrückungsfach oder 5 in zwei (jeweils ohne Notenausgleich) oder 6 in Deutsch (RSO § 39 Abs. 4). Notenausgleich nach RSO § 40: Gesamtnote 1 in einem Vorrückungsfach, 2 in zwei oder 3 in vier Vorrückungsfächern; nicht bei 6 in Deutsch.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium (G9)",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 12,
    "gewichtung": {
     "schriftlich": null,
     "text": "Jahresfortgangsnote Jgst. 5-11: Schulaufgaben zu kleinen Leistungsnachweisen 1:1 bei zwei Schulaufgaben, 2:1 bei mehr als zwei (GSO § 28 Abs. 1). Oberstufe: Halbjahresleistung = Mittel aus Schulaufgabe und kleinen Leistungsnachweisen, gerundet (GSO § 29).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Ausschluss vom Vorrücken bei Note 6 in einem Vorrückungsfach oder 5 in zwei (GSO § 30 Abs. 1). Nachprüfung Jgst. 6-9 (GSO § 33). Notenausgleich Jgst. 10-11 (GSO § 32).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "abitur",
      "name": "Allgemeine Hochschulreife (Abitur)",
      "klasse": 13,
      "gv": null,
      "gp": null,
      "rundung": "ganzzahlig",
      "bestehen": "Siehe Feld abitur (GSO § 54).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "wirtschaftsschule",
    "name": "Wirtschaftsschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Prüfungsnote: Mathematik schriftlich zweifach, mündlich einfach (WSO § 33 Abs. 2); Deutsch schriftlich/mündlich 4:1; Englisch 3:1.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "sekundaer"
    },
    "abschluesse": [
     {
      "id": "wirtschaftsschulabschluss",
      "name": "Abschluss Wirtschaftsschule",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Jahresfortgang und Prüfung gleichwertig; bei n,5 gibt in der Regel die Prüfungsnote den Ausschlag (WSO § 33 Abs. 3). Nicht bestanden bei 6 in einem oder 5 in zwei Vorrückungsfächern ohne Notenausgleich oder 6 in Deutsch (§ 33 Abs. 4, § 34).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "fos",
    "name": "Fachoberschule (FOS)",
    "klassen": [
     11,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Zulassung zur Jgst. 13 mit Fachhochschulreife-Durchschnitt 3,0 oder besser (FOBOSO § 5 Abs. 4).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "fachhochschulreife",
      "name": "Fachhochschulreife (FOS)",
      "klasse": 12,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": null,
      "belegt": "offen"
     }
    ],
    "abitur": false
   },
   {
    "id": "bos",
    "name": "Berufsoberschule (BOS)",
    "klassen": [
     12,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Vorrücken in Jgst. 13 bei mindestens 4 Punkten in allen Pflicht- und Wahlpflichtfächern (FOBOSO § 22 Abs. 2).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "hochschulreife-bos",
      "name": "Fachgebundene Hochschulreife/Abschluss BOS",
      "klasse": 13,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": null,
      "belegt": "offen"
     }
    ],
    "abitur": false
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 40,
    "kurseMax": 40,
    "lkDoppelt": false,
    "mindestPunkte": 200,
    "nullErlaubt": false,
    "unter5MaxAnzahl": 8
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "jedesMin": 4
   },
   "text": "Gesamtpunkte = Block 1 + Block 2 (max. 900). Umrechnung in Note ohne Rundung nach Anlage 13 (GSO § 54 Abs. 2). Weitere Regeln für Deutsch, Mathematik, Fremdsprache und Aufgabenfelder prüft die App nicht.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Bayerisches Gesetz über das Erziehungs- und Unterrichtswesen (BayEUG)",
    "url": "https://www.gesetze-bayern.de/Content/Document/BayEUG",
    "stand": "Bekanntmachung 31.05.2000, Änderungsstand nicht ausgelesen",
    "belegt": "wortlaut"
   },
   {
    "titel": "Grundschulordnung (GrSO)",
    "url": "https://www.gesetze-bayern.de/Content/Document/BayVSO",
    "stand": "11.09.2008",
    "belegt": "wortlaut"
   },
   {
    "titel": "Mittelschulordnung (MSO)",
    "url": "https://www.gesetze-bayern.de/Content/Document/BayMSO",
    "stand": "zuletzt geändert 01.07.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Realschulordnung (RSO)",
    "url": "https://www.gesetze-bayern.de/Content/Document/BayRSO",
    "stand": "zuletzt geändert 01.07.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Gymnasialschulordnung (GSO)",
    "url": "https://www.gesetze-bayern.de/Content/Document/BayGSO",
    "stand": "zuletzt geändert 01.07.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Wirtschaftsschulordnung (WSO)",
    "url": "https://www.gesetze-bayern.de/Content/Document/BayWSO",
    "stand": "zuletzt geändert 01.07.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Fachober- und Berufsoberschulordnung (FOBOSO)",
    "url": "https://www.gesetze-bayern.de/Content/Document/BayFOBOSO",
    "stand": "28.08.2017",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "BE",
  "name": "Berlin",
  "grundschule": {
   "jahre": 6,
   "notenAbKlasse": 3,
   "uebertritt": {
    "art": "summe",
    "faecher": [
     "Deutsch",
     "Mathematik",
     "1. Fremdsprache"
    ],
    "grenzen": [
     {
      "ziel": "Gymnasium",
      "schnittMax": 2.33
     }
    ],
    "text": "Gymnasium: Notensumme aus Deutsch, Mathematik, 1. Fremdsprache (Zeugnis Ende Klasse 5 und 1. Halbjahr Klasse 6, sechs Noten) höchstens 14 (= ungewichteter Schnitt bis 2,33; GsVO § 24 Abs. 2). Eingabe je Fach: Mittel beider Zeugnisse. Über 14 nur nach bestandenem Probeunterricht (Sek I-VO § 5 Abs. 1, § 29a). Die Durchschnittsnote (D, M, FS, GW, NW doppelt) dient nur der Auswahl bei Übernachfrage.",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "integrierte-sekundarschule",
    "name": "Integrierte Sekundarschule (ISS)",
    "klassen": [
     7,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": 50,
     "text": "In Fächern mit Klassenarbeiten gehen sämtliche schriftlichen Leistungen etwa zur Hälfte in die Zeugnisnote ein (Sek I-VO § 20 Abs. 4).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Abschlüsse siehe abschlüsse.",
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "bbr-9",
      "name": "Berufsbildungsreife nach Klasse 9",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Sek I-VO § 32 Abs. 1: in zwei der drei Fächer D, M, WAT oder 1. FS mind. 4; Schnitt aller Noten 4,0 oder besser; vergleichende Arbeiten D und M mind. 4 (5 durch 3 ausgleichbar).",
      "belegt": "wortlaut"
     },
     {
      "id": "bbr-10",
      "name": "Berufsbildungsreife nach Klasse 10",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Sek I-VO § 32 Abs. 2 (Niveau 10): D oder M mind. 4, das andere nicht 6; Schnitt aller Noten 4,2 oder besser; vergleichende Arbeiten wie in Klasse 9.",
      "belegt": "wortlaut"
     },
     {
      "id": "ebbr-10",
      "name": "Erweiterte Berufsbildungsreife",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Wie MSA, Jahrgangsnoten auf GR-Niveau umgerechnet (Sek I-VO § 44 Abs. 4).",
      "belegt": "wortlaut"
     },
     {
      "id": "msa-10",
      "name": "Mittlerer Schulabschluss",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "MSA (Sek I-VO § 44 Abs. 2-3): vier Prüfungen (D, M, 1. FS schriftlich, Präsentationsprüfung) mind. 4, höchstens eine 5 mit Ausgleich durch mind. 3; dazu Jahrgangsnoten (mind. zwei Fächer ER-Niveau, höchstens eine 5 ohne Ausgleich). Keine Verrechnung von Vornote und Prüfung; schriftlich:zusätzlich mündlich 2:1 (§ 35).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gemeinschaftsschule",
    "name": "Gemeinschaftsschule",
    "klassen": [
     1,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": 50,
     "text": "In Fächern mit Klassenarbeiten gehen sämtliche schriftlichen Leistungen etwa zur Hälfte in die Zeugnisnote ein (Sek I-VO § 20 Abs. 4).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Abschlüsse wie ISS (siehe abschlüsse).",
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "bbr-9",
      "name": "Berufsbildungsreife nach Klasse 9",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Sek I-VO § 32 Abs. 1: in zwei der drei Fächer D, M, WAT oder 1. FS mind. 4; Schnitt aller Noten 4,0 oder besser; vergleichende Arbeiten D und M mind. 4 (5 durch 3 ausgleichbar).",
      "belegt": "wortlaut"
     },
     {
      "id": "msa-10",
      "name": "Mittlerer Schulabschluss",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "MSA (Sek I-VO § 44 Abs. 2-3): vier Prüfungen (D, M, 1. FS schriftlich, Präsentationsprüfung) mind. 4, höchstens eine 5 mit Ausgleich durch mind. 3; dazu Jahrgangsnoten (mind. zwei Fächer ER-Niveau, höchstens eine 5 ohne Ausgleich). Keine Verrechnung von Vornote und Prüfung; schriftlich:zusätzlich mündlich 2:1 (§ 35).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": 50,
     "text": "In Fächern mit Klassenarbeiten gehen sämtliche schriftlichen Leistungen etwa zur Hälfte in die Zeugnisnote ein (Sek I-VO § 20 Abs. 4).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Sek I-VO § 31: versetzt mit höchstens einer 5; zwei 5 nur mit zwei mind. 3, eine 6 nur mit zwei mind. 2. Bei Kernfächern (D, M, 1./2. FS) Ausgleich aus Kernfach; mehr als eine Kernfach-5 oder Kernfach-6 nicht ausgleichbar.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "bbr-9",
      "name": "Berufsbildungsreife (über Versetzung in Klasse 10)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Sek I-VO § 32 Abs. 3: mit der Versetzung in Klasse 10.",
      "belegt": "wortlaut"
     },
     {
      "id": "msa-10",
      "name": "Mittlerer Schulabschluss",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Ohne Prüfung (Sek I-VO § 44 Abs. 8): höchstens zwei 5; oder mit Ausgleich höchstens drei 5 / eine 6 / eine 6 und eine 5.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "berufliches-gymnasium",
    "name": "Berufliches Gymnasium (OSZ)",
    "klassen": [
     11,
     13
    ],
    "skala": "punkte",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Gewichtung wie Oberstufe: Kurse 0 bis 15 Punkte, Einführungsphase Leistungsausfall ab 3 Punkten.",
     "belegt": "amtlich"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": true
   },
   {
    "id": "fos",
    "name": "Fachoberschule (OSZ)",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": false
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 32,
    "kurseMax": 32,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 6,
    "nullErlaubt": false,
    "unter5MaxLk": 2,
    "unter5MaxGk": 4,
    "minLkPunkte": 80,
    "minGkPunkte": 120
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 2
   },
   "text": "VO-GO § 26, § 45: 8 LK doppelt + 24 GK = 32 Kurse, Block I = Punktsumme (max. 600). 20 von 24 GK mind. 5 Punkte und GK zusammen mind. 120; LK höchstens 2 unter 5 Punkten (unter 10 doppelt) und zusammen mind. 80 (doppelt); keine 0; Block I mind. 200. Block II: 4 Prüfungen + 5. Prüfungskomponente je vierfach, mind. 100, in zwei Prüfungsfächern (darunter ein LK) je mind. 20. Schriftlich:mündlich 2:1. Note nach Anlage 3.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "VO-GO: §§ 26, 44, 45, Anlage 3",
    "url": "https://gesetze.berlin.de/bsbe/document/jlr-NNLBE0000483E",
    "stand": "zuletzt geändert 31.07.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Sek I-VO: §§ 5, 20, 31-35, 44",
    "url": "https://gesetze.berlin.de/bsbe/document/jlr-NNLBE00004806",
    "stand": "zuletzt geändert 31.07.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Grundschulverordnung (GsVO): § 24",
    "url": "https://gesetze.berlin.de/bsbe/document/jlr-NNLBE00004902",
    "stand": "zuletzt geändert 22.09.2025",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "BB",
  "name": "Brandenburg",
  "grundschule": {
   "jahre": 6,
   "notenAbKlasse": 3,
   "uebertritt": {
    "art": "elternwille",
    "faecher": [
     "Deutsch",
     "Mathematik",
     "1. Fremdsprache",
     "Gesellschaftswissenschaften",
     "Naturwissenschaften"
    ],
    "grenzen": [],
    "text": "Elternwunsch (Erst- und Zweitwunsch) und Eignung (BbgSchulG § 53 Abs. 1). Gymnasium ab Klasse 7: ohne Probeunterricht geeignet, wenn der GEWICHTETE Schnitt im Halbjahreszeugnis 6 höchstens 2,3 ist (Deutsch und Mathematik dreifach, 1. Fremdsprache zweifach, Gesellschafts- und Naturwissenschaften einfach); sonst Eignungsprüfung (Probeunterricht). Oberschule bei Übernachfrage: Härtefälle, dann Wohnungsnähe.",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "oberschule",
    "name": "Oberschule",
    "klassen": [
     7,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Feste Gewichtung schriftlich zu sonstigen Leistungen nicht geregelt (Auszug). Jahresnote: zweites Halbjahr zählt besonders (Sek I-V § 13 Abs. 6, neue Fassung).",
     "belegt": "sekundaer"
    },
    "versetzung": {
     "text": "Klasse 7 und 8 (Jahrgangsstufen 7 bis 10): Versetzung auf Grundlage der Jahresnoten Pflicht- und Wahlpflichtfächer; in Klasse 7 und 8 kann die Klassenkonferenz in begründeten Fällen auch ohne Erfüllung versetzen. EBR-Klassen Klasse 8 und 9 (Fassung 2007): alle Fächer ausreichend oder höchstens drei mangelhafte Noten, Deutsch oder Mathematik ausreichend. Nachprüfung über § 16 Sek I-V.",
     "belegt": "sekundaer"
    },
    "abschluesse": [
     {
      "id": "bbr-10",
      "name": "Berufsbildungsreife (EBR-Klasse 10)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Fassung 2007 § 54 Abs. 2: alle Fächer ausreichend oder höchstens eine mangelhafte Leistung, ausgeglichen durch mindestens befriedigend. Mit Versetzung in Klasse 10 (§ 54 Abs. 2 Fassung 2007).",
      "belegt": "sekundaer"
     },
     {
      "id": "for-10",
      "name": "Fachoberschulreife (Realschulabschluss, FOR-Klasse)",
      "klasse": 10,
      "gv": 3,
      "gp": 2,
      "rundung": "kaufmaennisch",
      "bestehen": "FOR-Klasse, Sek I-V 2007 § 54 Abs. 5: alle Fächer mind. 4 oder höchstens eine 5 mit Ausgleich (mind. 3). Jahresnote:Prüfung 3:2 (§ 26 Abs. 1), bei x,5 zugunsten des Schülers.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gesamtschule",
    "name": "Gesamtschule",
    "klassen": [
     7,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Wie Oberschule, keine feste Gewichtung im Auszug.",
     "belegt": "sekundaer"
    },
    "versetzung": {
     "text": "§ 36 Abs. 2 (Fassung 2007): alle Fächer ausreichend, oder höchstens drei mangelhafte Noten, davon Deutsch oder Mathematik ausreichend.",
     "belegt": "sekundaer"
    },
    "abschluesse": [
     {
      "id": "bbr-10",
      "name": "Berufsbildungsreife",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Mit Versetzung in Klasse 10 (§ 37 Abs. 2 Fassung 2007). Eintritt Klasse 10 nach § 36 Abs. 3: mind. 60 Punkte insgesamt, davon 30 in Fächergruppe II, in D oder M mind. 5 Punkte, höchstens zwei mangelhafte Fächer, keine ungenügende Note.",
      "belegt": "sekundaer"
     },
     {
      "id": "for-10",
      "name": "Fachoberschulreife",
      "klasse": 10,
      "gv": 3,
      "gp": 2,
      "rundung": "kaufmaennisch",
      "bestehen": "Sek I-V 2007 § 57 Abs. 4 (bildungsgangübergreifend): mind. zwei B-Kurse mind. 4, A-Kurse mind. 3, zwei weitere Fächer mind. 3, übrige Durchschnitt mind. 4,0 (Ausgleichsregeln dort). Jahresnote:Prüfung 3:2 (§ 26 Abs. 1), bei x,5 zugunsten des Schülers; Gesamtschule über Abschlusspunktzahl (Anlage 2).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium (G8)",
    "klassen": [
     7,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Nicht geregelt im Auszug.",
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Abschlussjahrgänge 9/10 bis 2027/28 (Sek I-V 2007, § 45 Abs. 3): versetzt in 8 bis 10 mit allen Fächern mind. 4, oder höchstens einer 5, oder höchstens zwei 5 in Fächergruppe II mit je einem Ausgleich (mind. 3). Neue Sek I-V 2026 gilt für die übrigen Jahrgänge.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "bbr-10",
      "name": "Berufsbildungsreife (Versetzung in Klasse 10)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Sek I-V 2007 § 46 Abs. 5: mit der Versetzung in Klasse 10 erworben.",
      "belegt": "wortlaut"
     },
     {
      "id": "for-10",
      "name": "Fachoberschulreife (Realschulabschluss)",
      "klasse": 10,
      "gv": 3,
      "gp": 2,
      "rundung": "kaufmaennisch",
      "bestehen": "Sek I-V 2007 § 46 Abs. 3: sonst mind. 4, höchstens zwei 5, jeweils durch mind. eine 3 ausgeglichen. Versetzung in die Qualifikationsphase (Abs. 2) strenger: höchstens eine 5 mit Ausgleich. Prüfungsfächer: Jahresnote:Prüfung 3:2 (§ 26 Abs. 1), bei x,5 zugunsten des Schülers; Englisch mit zwei Prüfungen 3:1:1.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "oberstufenzentrum",
    "name": "Oberstufenzentrum (OSZ) / Zweiter Bildungsweg",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "sekundaer"
    },
    "abschluesse": [],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [
    {
     "name": "Abitur 2027 (38 Kurse)",
     "ab": null,
     "bis": 2027,
     "blockI": {
      "kurseMin": 38,
      "kurseMax": 38
     },
     "blockII": {}
    }
   ],
   "blockI": {
    "kurseMin": 36,
    "kurseMax": 36,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 7,
    "nullErlaubt": false,
    "unter5MaxLk": 3,
    "unter5MaxGk": 4
   },
   "blockII": {
    "pruefungen": 4,
    "faktor": 5,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "lkNoetig": false,
    "jedesMin": 1
   },
   "text": "Ab Abitur 2028: 8 LK-Halbjahre doppelt und 28 GK (36 Kurse). Abitur 2027: 30 GK (38 Kurse). Unter 5 Punkten höchstens 3 LK und 4 GK, keine 0, mindestens 200. 4 Prüfungen je fünffach, in mindestens 3 mindestens 5 Punkte, zusammen mindestens 100. Mit Besonderer Lernleistung gilt vierfach bei 5 Prüfungen, das rechnet die App nicht.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "GOSTV vom 21.08.2009, zuletzt geändert 16.06.2025: §§ 9, 10, 25, 30, 37, Anlagen 1-2",
    "url": "https://bravors.brandenburg.de/verordnungen/gostv",
    "stand": "2025-06-16",
    "belegt": "wortlaut"
   },
   {
    "titel": "GOSTV, Fassung 2021 (Übergang Abitur 2027): § 30, Anlage 1",
    "url": "https://bravors.brandenburg.de/verordnungen/gostv/9",
    "stand": "2021-04-29",
    "belegt": "wortlaut"
   },
   {
    "titel": "Sek I-V vom 02.08.2007 (Archiv, Abschlussjahrgänge bis 2027/28): §§ 26, 45, 46, 54, 57",
    "url": "https://bravors.brandenburg.de/verordnungen/sek_i_v_2007",
    "stand": "zuletzt geändert 12.02.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Sek I-V vom 06.08.2026: §§ 15, 26, 36, 37, 41-43",
    "url": "https://bravors.brandenburg.de/verordnungen/sek_i_v",
    "stand": "2026-08-06",
    "belegt": "wortlaut"
   },
   {
    "titel": "BbgSchulG § 53",
    "url": "https://bravors.brandenburg.de/gesetze/bbgschulg",
    "stand": "abgerufen 2026-12-10",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "HB",
  "name": "Bremen",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": null,
   "uebertritt": {
    "art": "elternwille",
    "faecher": [],
    "grenzen": [],
    "text": "Nach Beratung durch die Grundschule wählen die Erziehungsberechtigten den Bildungsgang (BremSchulG § 37a). Wer an der Beratung nicht teilnimmt, kann das Gymnasium nur wählen, wenn die Leistungen in Deutsch und Mathematik über dem Regelstandard liegen. Keine Notenschwellen.",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "oberschule",
    "name": "Oberschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Gesamtnote je Fach der Abschlussprüfung: zwei Drittel Note Jahrgang 10 (unterrichtlich), ein Drittel Prüfungsleistung (VO-S I Oberschule § 14 Abs. 3). Gewichtung der Jahresnote Klasse 5 bis 9 nicht belegt.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Klassen 5 bis 9 nicht belegt.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "einfache-berufsbildungsreife",
      "name": "Einfache Berufsbildungsreife",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "§ 13 Abs. 1: in allen Fächern bis auf ein Fach mindestens ausreichend im Bereich grundlegender Anforderungen; Zweite und dritte Fremdsprache zählen nicht; Prüfungsnoten zählen nicht. Abs. 2: Projektarbeit (mind. befriedigend) darf mangelhaft in einem nicht prüfungsrelevanten Fach ausgleichen.",
      "belegt": "wortlaut"
     },
     {
      "id": "erweiterte-berufsbildungsreife",
      "name": "Erweiterte Berufsbildungsreife",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "§ 15 Abs. 1: in allen Fächern bis auf eines mindestens ausreichend (grundlegend), nicht mehr als eine Prüfungsnote mangelhaft, keine ungenügend. Abs. 2: mangelhaft in einem Fach mit erweiterten Anforderungen gilt als ausreichend. Gesamtnote je Fach: 2:1 (Jg. 10 : Prüfung), eine Stelle hinter dem Komma, 1. Dezimale 0 bis 4 ab-, 5 bis 9 aufrunden.",
      "belegt": "wortlaut"
     },
     {
      "id": "mittlerer-schulabschluss",
      "name": "Mittlerer Schulabschluss",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "§ 16 Abs. 1: (1) Teilnahme in zwei Fächern mit erweiterten Anforderungen, darunter eines von Deutsch, erster Fremdsprache oder Mathematik; (2) mindestens ausreichend in den erweiterten Fächern; (3) mindestens befriedigend in den grundlegenden Fächern; (4) mindestens befriedigend in zwei Fächern ohne Fachleistungsdifferenzierung; (5) mindestens ausreichend in den uebrigen Fächern, höchstens eine Prüfungsnote mangelhaft, keine ungenügend. Eine Anforderung aus 2 bis 4 darf um eine Stufe unterschritten sein. Projektarbeit darf ein Fach ausgleichen (§ 16 Abs. 2).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Keine Gewichtung in der GymVO.",
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Am Ende Jg. 9 Zuweisung in die Einführungsphase. Nichtversetzung nur bei bestimmten Notenbildern, z. B. 6 in einem Kernfach (D, M, E), 5 in zwei Kernfächern, 5 in drei oder mehr Fächern oder 5/6 ohne Ausgleich (GymVO § 10 Abs. 3 und 4).",
     "belegt": "wortlaut"
    },
    "abschluesse": [],
    "abitur": true
   },
   {
    "id": "berufliches-gymnasium",
    "name": "Berufliche Gymnasien / FOS / BOS",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": false
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 32,
    "kurseMax": 32,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 6,
    "nullErlaubt": false,
    "unter5MaxLk": 2,
    "lkViertesEinfach": true
   },
   "blockII": {
    "pruefungen": 4,
    "faktor": 5,
    "mindestPunkte": 100,
    "minFaecher": 2
   },
   "text": "AP-V § 8: 24 Grundkurse, 8 Leistungskurse und die Projektarbeit (zählt doppelt). Doppelt zählen nur die LK der ersten drei Halbjahre, im 4. Halbjahr einfach. Höchstens 6 Kurse unter 5 Punkten, davon 2 LK; keine 0; höchstens 4 Kurse je Fach. Block II: 4 Prüfungen x5 (mit besonderer Lernleistung 5 x4), in 2 Fächern (1 LK) je 25 (bzw. 20), zusammen 100. Die Projektarbeit rechnet die App nicht von selbst.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Verordnung über die Sekundarstufe I der Oberschule (223-a-18)",
    "url": "https://www.bildung.bremen.de/sixcms/media.php/13/11094-Anlage%20169-2025_ANL%20verordnung-ueber-die-sekundarstufe-i-der-oberschule2025.pdf",
    "stand": "Inkrafttreten 06.06.2025, zuletzt geändert 28.05.2025",
    "belegt": "wortlaut"
   },
   {
    "titel": "AP-V, GyO-VO, GymVO, PrüfVO, BremSchulG (im Handbuch des bremischen Schulrechts)",
    "url": "https://www.bildung.bremen.de/sixcms/media.php/13/260610%20Handbuch%20des%20bremischen%20Schulrechts%20April26_online_.pdf",
    "stand": "Stand April 2026; AP-V vom 19.04.2023",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "HH",
  "name": "Hamburg",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": 4,
   "uebertritt": {
    "art": "elternwille",
    "faecher": [],
    "grenzen": [],
    "text": "Die Sorgeberechtigten entscheiden über den Übergang im Rahmen der nach den Leistungen eröffneten Möglichkeiten (HmbSG § 42 Abs. 3); die Zeugniskonferenz gibt im Halbjahr Klasse 4 eine Einschätzung (Abs. 4). Keine Notenschwellen in diesen Absätzen.",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "stadtteilschule",
    "name": "Stadtteilschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Prüfungsfächer: Abschlussnote zu 80 % aus dem Unterricht des laufenden Schuljahres und zu 20 % aus der Prüfung (APO-GrundStGy § 24 Abs. 3). Keine Rundungsregel in diesem Absatz.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Wiederholung Jg. 7-10 nur auf Antrag unter den Bedingungen des § 12. Versetzung in die Vorstufe: MSA und überall mindestens E4, sonst Ausgleich (§ 31).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "esa",
      "name": "Erster allgemeinbildender Schulabschluss (ESA)",
      "klasse": 9,
      "gv": 4,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 29: Abschlussprüfung; nach Umrechnung in ESA-Noten überall mindestens 4 oder Gesamtschnitt 4,0; Ausgleich ausgeschlossen u. a. bei 5 in Deutsch und Mathematik, 6 in D/M/E, 5/6 in mehr als zwei Fächern (Abs. 3). Ohne Prüfung: Anforderungen auf MSA-Niveau (Abs. 2).",
      "belegt": "wortlaut"
     },
     {
      "id": "eesa",
      "name": "Erweiterter erster allgemeinbildender Schulabschluss (eESA)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "§ 29a: Voraussetzungen des § 29 am Ende Jg. 10 erfüllt; wer ESA schon in Jg. 9 erworben hat, muss Jg. 10 erfolgreich beenden.",
      "belegt": "wortlaut"
     },
     {
      "id": "msa",
      "name": "Mittlerer Schulabschluss (MSA)",
      "klasse": 10,
      "gv": 4,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 30: Abschlussprüfung Ende Jg. 10; überall mindestens 4 (MSA-Niveau) oder Ausgleich: eine 5 durch eine 2 oder zwei 3, eine 6 durch eine 1 oder zwei 2; kein Ausgleich u. a. bei 5 in zwei von D/M/E, 6 in D/M/E, mehr als zwei Fächern mit 5/6.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Prüfungsfächer: Abschlussnote zu 80 % aus dem Unterricht des laufenden Schuljahres und zu 20 % aus der Prüfung (APO-GrundStGy § 24 Abs. 3). Keine Rundungsregel in diesem Absatz.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Übergang Jg. 6 zu 7: Deutsch, Mathematik, Englisch mindestens 4 und die übrigen Fächer im Durchschnitt mindestens 4, höchstens zwei schlechter (§ 13 Abs. 1); sonst Wechsel in Jg. 7 der Stadtteilschule.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "esa",
      "name": "Erster allgemeinbildender Schulabschluss (ESA)",
      "klasse": 9,
      "gv": 4,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 29: Abschlussprüfung; nach Umrechnung in ESA-Noten überall mindestens 4 oder Gesamtschnitt 4,0; Ausgleich ausgeschlossen u. a. bei 5 in Deutsch und Mathematik, 6 in D/M/E, 5/6 in mehr als zwei Fächern (Abs. 3). Ohne Prüfung: Anforderungen auf MSA-Niveau (Abs. 2).",
      "belegt": "wortlaut"
     },
     {
      "id": "msa",
      "name": "Mittlerer Schulabschluss (MSA)",
      "klasse": 10,
      "gv": 4,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 30: Abschlussprüfung Ende Jg. 10; überall mindestens 4 (MSA-Niveau) oder Ausgleich: eine 5 durch eine 2 oder zwei 3, eine 6 durch eine 1 oder zwei 2; kein Ausgleich u. a. bei 5 in zwei von D/M/E, 6 in D/M/E, mehr als zwei Fächern mit 5/6. Am Gymnasium auch ohne Prüfung, bezogen auf den Übergang in die Oberstufe (§ 30 Abs. 2).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 32,
    "kurseMax": 40,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnteil": 0.2,
    "nullErlaubt": false,
    "doppeltHinweis": "das profilgebende Fach und ein Kernfach auf erhöhtem Niveau (Prüfungsfach)"
   },
   "blockII": {
    "pruefungen": 4,
    "faktor": 5,
    "mindestPunkte": 100,
    "minFaecher": 2
   },
   "text": "APO-AH § 32: 32-40 Semesterergebnisse; doppelt zählen nur das profilgebende Fach und ein Kernfach auf erhöhtem Niveau, das Prüfungsfach ist. Höchstens ein Fünftel unter 5 Punkten, keine 0, mindestens 200. Block II: 4 Prüfungen x5 (mit besonderer Lernleistung 5 x4), in 2 Fächern (1 erhöht) je 5 Punkte, zusammen 100. Studienstufe: Gymnasium Jg. 11-12, Stadtteilschule 12-13.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "APO-GrundStGy vom 22.07.2011",
    "url": "https://www.landesrecht-hamburg.de/bsha/document/jlr-NNLHH00006651",
    "stand": "geändert 01.07.2025 (HmbGVBl. S. 471), abgerufen 10.12.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "APO-AH vom 25.03.2008",
    "url": "https://www.landesrecht-hamburg.de/bsha/document/jlr-NNLHH000066DF",
    "stand": "geändert 17.10.2024 (HmbGVBl. S. 519), abgerufen 10.12.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Hamburgisches Schulgesetz § 42",
    "url": "https://www.landesrecht-hamburg.de/bsha/document/jlr-NNLHH00006714",
    "stand": "abgerufen 10.12.2026",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "HE",
  "name": "Hessen",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": null,
   "uebertritt": {
    "art": "elternwille",
    "faecher": [],
    "grenzen": [],
    "text": "Eltern wählen den Bildungsgang; Eignung nach Lernentwicklung, Leistungsstand und Arbeitshaltung; Klassenkonferenz gibt schriftlich Empfehlung, die nicht bindend ist (HSchG § 77 Abs. 1-3).",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "hauptschule",
    "name": "Hauptschule",
    "klassen": [
     5,
     9
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Versetzung, wenn alle Leistungen mind. ausreichend oder erfolgreiche Teilnahme zu erwarten (HSchG § 75 Abs. 1). Bis zu zehn Klassen möglich (§ 23 Abs. 2).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss (einfach/qualifizierend)",
      "klasse": 9,
      "gv": 2,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Alle Fächer mind. ausreichend oder ausgeglichen (§ 55); Gesamtleistung 4,4 oder besser, qualifizierend 3,0 oder besser. Prüfungsfächer und Projektprüfung zählen doppelt (VOBGM §§ 54, 56).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "realschule",
    "name": "Realschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Gesetzliche Grundregel wie HSchG § 75; bei zweimaliger Nichtversetzung in Klasse(n) der Realschule muss die Schulform verlassen werden (§ 75 Abs. 2). Anzahl Fünfen/Sechsen und Ausgleich nicht belegt.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss (einfach/qualifizierend)",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Voraussetzungen nach § 60 und Gesamtleistung 4,4 oder besser (Prüfungsfächer doppelt); qualifizierend: D, M, 1. Fremdsprache sowie übrige Fächer je Schnitt 3,0 oder besser (VOBGM §§ 59-61).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "mittelstufenschule",
    "name": "Mittelstufenschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Wie Sek-I-Grundregel (HSchG § 75). Deutsch, Mathematik, erste Fremdsprache ab Klasse 6 auf zwei Anspruchsebenen (HSchG § 23c Abs. 3).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss (einfach/qualifizierend)",
      "klasse": 9,
      "gv": 2,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Alle Fächer mind. ausreichend oder ausgeglichen (§ 55); Gesamtleistung 4,4 oder besser, qualifizierend 3,0 oder besser. Prüfungsfächer und Projektprüfung zählen doppelt (VOBGM §§ 54, 56).",
      "belegt": "wortlaut"
     },
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss (einfach/qualifizierend)",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Voraussetzungen nach § 60 und Gesamtleistung 4,4 oder besser (Prüfungsfächer doppelt); qualifizierend: D, M, 1. Fremdsprache sowie übrige Fächer je Schnitt 3,0 oder besser (VOBGM §§ 59-61).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gesamtschule",
    "name": "Gesamtschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Wie Sek-I-Grundregel (HSchG § 75).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss (einfach/qualifizierend)",
      "klasse": 9,
      "gv": 2,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Alle Fächer mind. ausreichend oder ausgeglichen (§ 55); Gesamtleistung 4,4 oder besser, qualifizierend 3,0 oder besser. Prüfungsfächer und Projektprüfung zählen doppelt (VOBGM §§ 54, 56).",
      "belegt": "wortlaut"
     },
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss (einfach/qualifizierend)",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": "kaufmaennisch",
      "bestehen": "Voraussetzungen nach § 60 und Gesamtleistung 4,4 oder besser (Prüfungsfächer doppelt); qualifizierend: D, M, 1. Fremdsprache sowie übrige Fächer je Schnitt 3,0 oder besser (VOBGM §§ 59-61).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Wie Sek-I-Grundregel; Ausgleich nicht belegt (HSchG § 75).",
     "belegt": "wortlaut"
    },
    "abschluesse": [],
    "abitur": true
   },
   {
    "id": "berufliches-gymnasium",
    "name": "Berufliches Gymnasium",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": true
   },
   {
    "id": "fos",
    "name": "Fachoberschule (FOS)",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "fhr-fos",
      "name": "Fachhochschulreife (FOS)",
      "klasse": null,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": null,
      "belegt": "offen"
     }
    ],
    "abitur": false
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 32,
    "kurseMax": 32,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 6,
    "nullErlaubt": false,
    "unter5MaxLk": 2,
    "minLkPunkte": 80,
    "minGkPunkte": 120
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "jedesMin": 1
   },
   "text": "Mindestens 300 Punkte gesamt. Gilt auch für berufliches Gymnasium (Abendgymnasium/Hessenkolleg abweichend).",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Hessisches Schulgesetz (HSchG), nichtamtliche Lesefassung",
    "url": "https://kultus.hessen.de/sites/kultus.hessen.de/files/2026-08/nichtamtliche_lesefassung_schulgesetz_stand_20260801_.pdf",
    "stand": "01.08.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "OAVO",
    "url": "https://www.rv.hessenrecht.hessen.de/bshe/document/hevr-OSt_AbiVHErahmen",
    "stand": "gültig ab 01.08.2026, zuletzt geändert 22.06.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "VOBGM",
    "url": "https://www.rv.hessenrecht.hessen.de/bshe/document/hevr-Pr_SekIBiGPrVHErahmen",
    "stand": "Fassung 01.08.2026 bis 31.07.2027",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "MV",
  "name": "Mecklenburg-Vorpommern",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": null,
   "uebertritt": {
    "art": null,
    "faecher": [],
    "grenzen": [],
    "text": null,
    "belegt": "offen"
   }
  },
  "schularten": [
   {
    "id": "regionale-schule",
    "name": "Regionale Schule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "esa",
      "name": "Erster allgemeinbildender Schulabschluss (ESA)",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": null,
      "belegt": "offen"
     },
     {
      "id": "msa",
      "name": "Mittlerer Schulabschluss (MSA)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": null,
      "belegt": "offen"
     }
    ],
    "abitur": false
   },
   {
    "id": "gesamtschule",
    "name": "Gesamtschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     12
    ],
    "skala": "punkte",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Zugang zur gymnasialen Oberstufe laut Prüfungsseite Regierung M-V: Gesamtdurchschnitt befriedigend (2,5 bis 3,4).",
     "belegt": "amtlich"
    },
    "abschluesse": [],
    "abitur": true
   },
   {
    "id": "berufliches-gymnasium",
    "name": "Berufliche Schulen mit Hochschulzugang",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": false
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 36,
    "kurseMax": 36,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 7,
    "nullErlaubt": false
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3
   },
   "text": "APVO M-V § 43, Anlagen 4, 5, 7: 8 LK-Halbjahre doppelt + 28 GK = 36, E I = Summe/44 x 40, ab n,5 auf; mind. 200, 29-mal mind. 5 Punkte; 0-Punkte-Ergebnisse nicht anrechenbar. Block II: 5 Prüfungen je vierfach, mind. 100, in drei Fächern (darunter 1. oder 2. Prüfungsfach) mind. 5 Punkte; schriftlich:mündlich 2:1. Facharbeit kann mit bis zu 30 Punkten zwei Halbjahresleistungen ersetzen.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "APVO M-V vom 19.02.2019: §§ 43-48, Anlagen 4, 5, 7",
    "url": "https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV00007109",
    "stand": "zuletzt geändert 08.07.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Schulgesetz M-V (SchulG M-V)",
    "url": null,
    "stand": "unbekannt",
    "belegt": "offen"
   },
   {
    "titel": "Hinweise zur Korrektur und Bewertung der Abiturprüfung 2028 (ABI-AB)",
    "url": null,
    "stand": "29.07.2026",
    "belegt": "amtlich"
   },
   {
    "titel": "Sek.-I-Verordnungen (Versetzung, Abschlüsse)",
    "url": null,
    "stand": "unbekannt",
    "belegt": "offen"
   }
  ]
 },
 {
  "code": "NI",
  "name": "Niedersachsen",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": null,
   "uebertritt": {
    "art": "elternwille",
    "faecher": [],
    "grenzen": [],
    "text": "Die Erziehungsberechtigten entscheiden die Schulform in eigener Verantwortung (§ 59 Abs. 1 NSchG). Die Grundschule bietet im 4. Schuljahrgang mindestens zwei Beratungsgespraeche an und gibt auf Wunsch eine Schullaufbahnempfehlung. Keine Notenschwellen.",
    "belegt": "amtlich"
   }
  },
  "schularten": [
   {
    "id": "hauptschule",
    "name": "Hauptschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Abschlussprüfung: Prüfungsergebnis soll die Jahresnote des Prüfungsfachs zu einem Drittel bestimmen (AVO-Sek I § 29 Abs. 2). Jahresnote Klasse 5 bis 9 nicht belegt.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss-9",
      "name": "Hauptschulabschluss (nach Klasse 9)",
      "klasse": 9,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 5 AVO-Sek I: Mindestanforderungen in allen Pflichtfächern und Wahlpflichtkursen; nach § 1 Abs. 3 höchstens ein Fach der Abschlussprüfung schlechter als ausreichend. Prüfung (§ 27 Abs. 2): Deutsch, Mathematik, ein mündliches Fach; Prüfung zählt ein Drittel (§ 29 Abs. 2).",
      "belegt": "wortlaut"
     },
     {
      "id": "sekundarabschluss-1-hauptschulabschluss",
      "name": "Sekundarabschluss I - Hauptschulabschluss",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 2 AVO-Sek I: Mindestanforderungen in allen Pflichtfächern einschliesslich Englisch und Wahlpflichtkursen. Ausgleich nach § 23 Abs. 3 bis 6 (Unterschreitung in einem Fach um eine Stufe unschaedlich; zwei Fächer um eine Stufe mit Ausgleich; ein Fach um zwei Stufen mit Ausgleich). Abschlussprüfung: Prüfungsfach 1/3 Prüfungsnote, 2/3 Jahresnote. Durchschnittswerte nicht gerundet, zwei Dezimalstellen (§ 22 Abs. 4).",
      "belegt": "wortlaut"
     },
     {
      "id": "sekundarabschluss-1-realschulabschluss",
      "name": "Sekundarabschluss I - Realschulabschluss",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 3 AVO-Sek I: Voraussetzungen für Hauptschulabschluss nach § 2 plus ausreichende Leistung in einem E-Kurs und im Durchschnitt befriedigend (Durchschnittswert 3,00 oder weniger) in allen Pflichtfächern und Wahlpflichtkursen. Ein E-Kurs-Fach zählt eine Stufe besser (§ 22 Abs. 3).",
      "belegt": "wortlaut"
     },
     {
      "id": "erweiterter-sekundarabschluss-1",
      "name": "Erweiterter Sekundarabschluss I",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 4 AVO-Sek I: Voraussetzungen Realschulabschluss plus gute Leistungen in einem E-Kurs-Fach und befriedigende in dem anderen E-Kurs, im Durchschnitt gut (2,00 oder weniger) in allen Pflichtfächern und Wahlpflichtkursen.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "realschule",
    "name": "Realschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Prüfungsergebnis soll Jahresnote zu einem Drittel bestimmen (§ 29 Abs. 2 AVO-Sek I). Jahresnote Klasse 5 bis 9 nicht belegt.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "sekundarabschluss-1-realschulabschluss",
      "name": "Sekundarabschluss I - Realschulabschluss",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 6 AVO-Sek I: Mindestanforderungen in allen Pflichtfächern und Wahlpflichtkursen erfuellt. Ausgleich nach § 23. Durchschnittswerte nicht gerundet (§ 22 Abs. 4).",
      "belegt": "wortlaut"
     },
     {
      "id": "erweiterter-sekundarabschluss-1",
      "name": "Erweiterter Sekundarabschluss I",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 7 AVO-Sek I: entsprechend § 4 (gute Leistungen im Durchschnitt, zwei E-Kurse).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "oberschule",
    "name": "Oberschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Prüfungsergebnis soll Jahresnote des Prüfungsfachs zu einem Drittel bestimmen (§ 29 Abs. 2). Zweige: Hauptschulzweig (§§ 2 bis 5 entsprechend, § 12 Abs. 2), Realschulzweig (§§ 6 bis 8, § 12 Abs. 3), Gymnasialzweig (§§ 9 bis 11). Nach Jahrgaengen gegliederte Oberschule: §§ 13 bis 16 entsprechend (§ 12 Abs. 5).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Nicht im AVO-Sek I. Versetzung in Oberstufe: nur Gymnasialzweig (§ 12 Abs. 4).",
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "sekundarabschluss-1-hauptschulabschluss",
      "name": "Sekundarabschluss I - Hauptschulabschluss (Hauptschulzweig)",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 12 Abs. 2 i. V. m. §§ 2 bis 5: wie Hauptschule.",
      "belegt": "wortlaut"
     },
     {
      "id": "sekundarabschluss-1-realschulabschluss",
      "name": "Sekundarabschluss I - Realschulabschluss (Realschulzweig)",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 12 Abs. 3 i. V. m. §§ 6 bis 8: wie Realschule.",
      "belegt": "wortlaut"
     },
     {
      "id": "erweiterter-sekundarabschluss-1",
      "name": "Erweiterter Sekundarabschluss I",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 12 Abs. 4: Mindestanforderungen am Gymnasialzweig berechtigt zur gymnasialen Oberstufe; ohne Wechsel Erweiterter Sekundarabschluss I mit Gleichstellungsvermerk.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "kooperative-gesamtschule",
    "name": "Kooperative Gesamtschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Wie Oberschule (§ 29 Abs. 2). Gymnasialzweig wie Gymnasium (§ 12 Abs. 1, §§ 9 bis 11).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "sekundarabschluss-1-hauptschulabschluss",
      "name": "Sekundarabschluss I - Hauptschulabschluss",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 12 Abs. 1 i. V. m. §§ 2 bis 11 entsprechend.",
      "belegt": "wortlaut"
     },
     {
      "id": "sekundarabschluss-1-realschulabschluss",
      "name": "Sekundarabschluss I - Realschulabschluss",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 12 Abs. 1 i. V. m. §§ 2 bis 11 entsprechend.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "integrierte-gesamtschule",
    "name": "Integrierte Gesamtschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "sekundarabschluss-1-hauptschulabschluss",
      "name": "Sekundarabschluss I - Hauptschulabschluss",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": null,
      "belegt": "wortlaut"
     },
     {
      "id": "sekundarabschluss-1-realschulabschluss",
      "name": "Sekundarabschluss I - Realschulabschluss",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": null,
      "belegt": "wortlaut"
     },
     {
      "id": "erweiterter-sekundarabschluss-1",
      "name": "Erweiterter Sekundarabschluss I",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": null,
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Keine Abschlussprüfung am Gymnasium (§ 12 Abs. 6 und § 1 Abs. 6 AVO-Sek I): Abschlüsse werden per Gleichstellungsvermerk im Zeugnis nach Klasse 10 bescheinigt.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Am Ende Klasse 10 Versetzung in die Einführungsphase der gymnasialen Oberstufe (§ 9 AVO-Sek I). Der Erweiterte Sekundarabschluss I wird bei Versetzung mit Gleichstellungsvermerk vergeben.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "sekundarabschluss-1-realschulabschluss",
      "name": "Sekundarabschluss I - Realschulabschluss (Gymnasium)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "§ 10 AVO-Sek I: Mindestanforderungen in allen Pflicht- und Wahlpflichtfächern bei Beruecksichtigung nur einer Pflichtfremdsprache, Gleichstellungsvermerk im Zeugnis.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 32,
    "kurseMax": 36,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnteil": 0.2,
    "nullErlaubt": false,
    "doppeltHinweis": "die 8 Ergebnisse im 1. und 2. Prüfungsfach"
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "lkNoetig": false
   },
   "text": "AVO-GOBAK § 15 Abs. 3 (Gymnasium/Gesamtschule): 32-36 Halbjahresergebnisse; doppelt zählen NUR die 8 Ergebnisse im 1. und 2. Prüfungsfach (nicht im 3.). Mit mindestens 5 Punkten: 26/27/28/28/29 von 32/33/34/35/36, davon 9 aus Prüfungsfach 1-3. Höchstens 4 Ergebnisse je Fach, keines mit 0. Block II: 5 Prüfungen x4, in 3 Fächern je 20, zusammen 100. Berufl. Gymnasium: 36 Ergebnisse.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Verordnung über die Abschlüsse im Sekundarbereich I (AVO-Sek I), Lesefassung",
    "url": "https://www.mk.niedersachsen.de/download/107546/AVO-Sek_I_Lesefassung_Stand_13.09.2023.pdf",
    "stand": "Lesefassung 13.09.2023 (Nds. GVBl. S. 234)",
    "belegt": "wortlaut"
   },
   {
    "titel": "Nds. Kultusministerium: Abschlüsse im Sekundarbereich I",
    "url": "https://www.mk.niedersachsen.de/startseite/schule/schulerinnen_und_schuler_eltern/zeugnisse_abschlusse_und_versetzungen/abschlusse_und_schulwechsel_allgemeinbildende_schulen/abschluesse-im-sekundarbereich-i-6432.html",
    "stand": "Seite abgerufen 10.12.2026",
    "belegt": "amtlich"
   },
   {
    "titel": "Nds. Kultusministerium: Übergang von der Grundschule auf eine weiterführende Schule",
    "url": "https://www.mk.niedersachsen.de/startseite/schule/unsere_schulen/allgemein_bildende_schulen/grundschule/ubergang_von_der_grundschule_auf_eine_weiterfuhrende_schule/uebergang-grundschule-weiterfuehrende-schule-5842.html",
    "stand": "Seite abgerufen 10.12.2026",
    "belegt": "amtlich"
   },
   {
    "titel": "AVO-GOBAK mit Ergänzenden Bestimmungen (Lesefassung Kultusministerium)",
    "url": "https://www.mk.niedersachsen.de/download/110382/AVO-GOBAK_und_EB-AVO-GOBAK_Maerz_2025.pdf",
    "stand": "Fassung ab 05.03.2025",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "NW",
  "name": "Nordrhein-Westfalen",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": 3,
   "uebertritt": {
    "art": "elternwille",
    "faecher": [],
    "grenzen": [],
    "text": "Die Grundschule gibt mit dem Halbjahreszeugnis Klasse 4 eine begruendete Empfehlung (auch mit Einschraenkung). Die Eltern entscheiden; die Empfehlung ist nicht bindend. Keine Notenschnitt-Grenze.",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "hauptschule",
    "name": "Hauptschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Gesetzlich keine feste Gewichtung; 'angemessen' beruecksichtigt (SchulG § 48 Abs. 2). Festlegung durch Fachkonferenzen.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Versetzung in Klasse 7 bis 9 und Klasse 10 Typ A, wenn in höchstens einem der Fächer Deutsch/Mathematik/Englisch mangelhaft ist, oder in einem dieser drei mangelhaft und in einem uebrigen Fach nicht ausreichend, oder in höchstens zwei uebrigen Fächern nicht ausreichend, darunter eines mangelhaft (APO-S I § 25).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "erster-schulabschluss",
      "name": "Erster Schulabschluss",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Kein Abschlussverfahren; mit Versetzung in Klasse 10 erworben (APO-S I § 40 Abs. 2).",
      "belegt": "wortlaut"
     },
     {
      "id": "erweiterter-erster-schulabschluss",
      "name": "Erweiterter Erster Schulabschluss (Typ A)",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Hauptschul-Versetzungsanforderungen (§ 22 Abs. 1, § 25 Abs. 1/2) auf die Klasse-10-Noten angewandt (§ 41).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "realschule",
    "name": "Realschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Keine feste Gewichtung; 'angemessen' (SchulG § 48 Abs. 2).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Versetzung, wenn in höchstens einem Fach der Gruppe Deutsch/Mathematik/Englisch/Wahlpflicht mangelhaft ist, ausgeglichen durch mindestens befriedigend in einem anderen Fach dieser Gruppe; oder wenn in höchstens einem uebrigen Fach nicht ausreichend; oder in zwei uebrigen Fächern nicht ausreichend, darunter eines mangelhaft, ausgeglichen durch mindestens befriedigend (APO-S I § 26).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "mittlerer-schulabschluss",
      "name": "Mittlerer Schulabschluss (Fachoberschulreife)",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Versetzungsanforderungen § 26 APO-S I im Zeugnis Klasse 10 (§ 42).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "sekundarschule",
    "name": "Sekundarschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Keine feste Gewichtung. Integriert/teilintegriert: Grund- und Erweiterungsebene (E-Note zählt wie eine Stufe besser als G-Note, VV 40.3). Kooperativ: getrennte Bildungsgaenge Haupt-/Real-/Gymnasium.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Integriert/teilintegriert: Klasse 5 bis 9 ohne Versetzung (Übergang), Versetzung in Klasse 10 bei Erfuellung der Bedingungen für den Ersten Schulabschluss (§ 28, § 29). Kooperativ: ab Klasse 7 Regeln der jeweiligen Schulform (§ 29 Abs. 2 und 3).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "mittlerer-schulabschluss",
      "name": "Mittlerer Schulabschluss (Fachoberschulreife)",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 42 Abs. 3 APO-S I: Teilnahme auf Erweiterungsebene in mindestens zwei Fächern und Notenbedingungen; Ausnahmen um eine Stufe mit Ausgleich.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gesamtschule",
    "name": "Gesamtschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Keine feste Gewichtung; Grund- und Erweiterungsebene (§ 19 Abs. 4). Zuweisung zur Erweiterungsebene mindestens befriedigend (VV 19.4.1).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Klasse 5 bis 9 ohne Versetzung; Versetzung in Klasse 10 bei Erfuellung der Bedingungen für den Ersten Schulabschluss (§ 28). Oberstufe: siehe Feld abitur.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "mittlerer-schulabschluss",
      "name": "Mittlerer Schulabschluss (Fachoberschulreife)",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "§ 42 Abs. 3 APO-S I (wie Sekundarschule integriert).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Keine feste Gewichtung ('angemessen', SchulG § 48 Abs. 2); Fachkonferenz legt fest.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Klasse 5 und 6 Erprobungsstufe. Versetzung in Klasse 7 bis Ende Sek I nach § 27 APO-S I: in Deutsch, Mathematik, 1. und 2. Fremdsprache höchstens ein mangelhaft, ausgeglichen durch mindestens befriedigend in einem anderen dieser vier Fächer; in den uebrigen Fächern höchstens ein nicht ausreichend, oder zwei nicht ausreichend (eines mangelhaft) mit Ausgleich durch befriedigend. Ausschluss bei mangelhaft in Kernfach und nicht ausreichend im uebrigen Fach.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "mittlerer-schulabschluss",
      "name": "Mittlerer Schulabschluss (Fachoberschulreife)",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Versetzung nach § 26 APO-S I in Klasse 10 (§ 42 Abs. 1); Berechtigung zur Oberstufe mit Versetzung (§ 43 Abs. 3).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "berufskolleg-fos",
    "name": "Fachoberschule (FOS) im Berufskolleg",
    "klassen": [
     11,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Vornote, schriftliche Note und ggf. mündliche Note je einfach, Abweichung vom Rechenergebnis moeglich (APO-BK § 18 Abs. 2). Im Berufskolleg VV: schriftliche Leistungsnoten höchstens die Haelfte der Leistungsnoten.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "APO-BK § 10 Abs. 2: Versetzung, wenn alle Fächer mindestens ausreichend oder nur in einem Fach mangelhaft.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "fachhochschulreife",
      "name": "Fachhochschulreife (Fachhochschulreifeprüfung)",
      "klasse": 12,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Bestanden, wenn in allen Fächern mindestens ausreichend oder nur in einem Fach mangelhaft, ausgeglichen durch mindestens befriedigend in einem anderen Fach; ungenügend nicht ausgleichbar (§ 18 Abs. 4). Volle FHR nur mit Berufsabschlussprüfung, sonst schulischer Teil (§ 18 Abs. 6).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "berufliches-gymnasium",
    "name": "Berufliches Gymnasium",
    "klassen": [
     11,
     13
    ],
    "skala": "punkte",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Gleiche Logik wie gymnasiale Oberstufe (Kursnoten, Punkte 0 bis 15); Details in Anlage D APO-BK nur grob gelesen.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Versetzung nach APO-BK § 10 Abs. 2 (Anl. D § 5), Grundlage Jg. 11.2.",
     "belegt": "wortlaut"
    },
    "abschluesse": [],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [
    {
     "name": "Neue APO-GOSt (36 Kurse, 5 Prüfungen)",
     "ab": 2030,
     "bis": null,
     "blockI": {
      "kurseMin": 36,
      "kurseMax": 36,
      "lkDoppelt": true,
      "mindestPunkte": 200,
      "unter5MaxAnzahl": 7,
      "nullErlaubt": false,
      "unter5Staffel": []
     },
     "blockII": {
      "pruefungen": 5,
      "faktor": 4,
      "mindestPunkte": 100,
      "minFaecher": 3
     }
    }
   ],
   "blockI": {
    "kurseMin": 35,
    "kurseMax": 40,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnteil": 0.2,
    "nullErlaubt": false,
    "unter5MaxLk": 3,
    "unter5Staffel": [
     [
      37,
      7
     ],
     [
      40,
      8
     ]
    ]
   },
   "blockII": {
    "pruefungen": 4,
    "faktor": 5,
    "mindestPunkte": 100,
    "minFaecher": 2
   },
   "text": "Zwei Regelsätze. Eingetragen ist die alte APO-GOSt (Abitur bis 2029): 35-40 Kurse, 4 Prüfungsfächer x5, in 2 Fächern (1 LK) je 25. Höchstens 7 (35-37 Kurse) bzw. 8 (38-40) Kurse mit 4 oder weniger Punkten, davon 3 LK. Neu (APO-GOSt 2027, Einführungsphase ab 2027/28, Abitur ab 2030): 36 Kurse, 5 Prüfungsfächer x4, in 3 Fächern (1 LK) je 20, höchstens 7 Kurse mit 4 oder weniger Punkten, davon 3 LK.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "SchulG NRW (BASS 1-1)",
    "url": "https://bass.schule.nrw/6043.htm",
    "stand": "GV. NRW. 21.07.2026 letzte Aenderung",
    "belegt": "wortlaut"
   },
   {
    "titel": "APO-S I (BASS 13-21 Nr. 1.1)",
    "url": "https://bass.schule.nrw/12691.htm",
    "stand": "zuletzt geändert 29.01.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "AO-GS (BASS 13-11 Nr. 1.1)",
    "url": "https://bass.schule.nrw/6181.htm",
    "stand": "zuletzt geändert 24.03.2025",
    "belegt": "wortlaut"
   },
   {
    "titel": "APO-GOSt alt (BASS 13-32 Nr. 3.1)",
    "url": "https://bass.schule.nrw/9607.htm",
    "stand": "zuletzt geändert 02.04.2025",
    "belegt": "wortlaut"
   },
   {
    "titel": "APO-GOSt 2027 (BASS 13-32 Nr. 3.1 (2027))",
    "url": "https://bass.schule.nrw/20319.htm",
    "stand": "vom 16.07.2026, in Kraft 01.08.2027",
    "belegt": "wortlaut"
   },
   {
    "titel": "APO-BK (BASS 13-33 Nr. 1.1)",
    "url": "https://bass.schule.nrw/3129.htm",
    "stand": "zuletzt geändert 20.10.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Schulministerium: Wie kommt eine Zeugnisnote zustande",
    "url": "https://www.schulministerium.nrw/wie-kommt-eine-zeugnisnote-zustande",
    "stand": "o. A.",
    "belegt": "amtlich"
   }
  ]
 },
 {
  "code": "RP",
  "name": "Rheinland-Pfalz",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": 3,
   "uebertritt": {
    "art": "elternwille",
    "faecher": [],
    "grenzen": [],
    "text": "Die Eltern entscheiden und melden an; die Grundschule gibt mit dem Halbjahreszeugnis Klasse 4 eine Empfehlung (Gymnasium: Deutsch, Mathematik, Sachunterricht in der Regel mind. befriedigend, kein Rechenschnitt) (GSchO § 16).",
    "belegt": "amtlich"
   }
  },
  "schularten": [
   {
    "id": "realschule-plus",
    "name": "Realschule plus",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Gesamtnote aus Klassenarbeiten und anderen Leistungsnachweisen je zu einer Gesamtnote; Zeugnisnote = Durchschnitt beider, Rundung unter Berücksichtigung der Tendenz und des Gesamteindrucks (ÜSchO § 61 Abs. 2). Keine feste Rundungsschwelle.",
     "belegt": "amtlich"
    },
    "versetzung": {
     "text": "Versetzung in die nächste Klasse, sofern keine abschlussbezogenen Klassen gebildet werden (ÜSchO § 65 Abs. 1). Abschlussbezogene Klasse Berufsreife (§ 65 Abs. 2): Unterschreitungen in bis zu drei Fächern, Ausgleich nach Nr. 3.",
     "belegt": "amtlich"
    },
    "abschluesse": [
     {
      "id": "berufsreife",
      "name": "Berufsreife (Klasse 9)",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Keine Abschlussprüfung: Vergabe nach den Zeugnisnoten Klasse 9 (Leistungsebene G; E/E1 eine, E2 zwei Stufen besser). Bis zu drei Fächer unter ausreichend; bei drei muss eines ausgeglichen werden, bei Deutsch und Mathematik eines davon (ÜSchO § 74).",
      "belegt": "wortlaut"
     },
     {
      "id": "qualifizierender-sekundarabschluss-i",
      "name": "Qualifizierender Sekundarabschluss I (Klasse 10)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Keine Abschlussprüfung: Vergabe nach den Zeugnisnoten Klasse 10 (Leistungsebene E/E1). Bis zu drei Fächer unter ausreichend; eine einfache Unterschreitung ohne Ausgleich, sonst alle ausgleichen; D, M, 1. Fremdsprache nur untereinander oder durch Wahlpflichtfach (ÜSchO § 75).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "integrierte-gesamtschule",
    "name": "Integrierte Gesamtschule (IGS)",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "wie Realschule plus (ÜSchO § 61).",
     "belegt": "amtlich"
    },
    "versetzung": {
     "text": null,
     "belegt": "sekundaer"
    },
    "abschluesse": [
     {
      "id": "berufsreife-igs",
      "name": "Berufsreife (IGS)",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Keine Abschlussprüfung: Vergabe nach den Zeugnisnoten Klasse 9 (Leistungsebene G; E/E1 eine, E2 zwei Stufen besser). Bis zu drei Fächer unter ausreichend; bei drei muss eines ausgeglichen werden, bei Deutsch und Mathematik eines davon (ÜSchO § 74).",
      "belegt": "wortlaut"
     },
     {
      "id": "qualifizierender-sekundarabschluss-i-igs",
      "name": "Qualifizierender Sekundarabschluss I (IGS)",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Keine Abschlussprüfung: Vergabe nach den Zeugnisnoten Klasse 10 (Leistungsebene E/E1). Bis zu drei Fächer unter ausreichend; eine einfache Unterschreitung ohne Ausgleich, sonst alle ausgleichen; D, M, 1. Fremdsprache nur untereinander oder durch Wahlpflichtfach (ÜSchO § 75).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium (G9, G8 in Ausnahmen)",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Gesamtnote nach ÜSchO § 61.",
     "belegt": "amtlich"
    },
    "versetzung": {
     "text": "Ausgleichsregeln: nicht in keinem Fach unter ausreichend, oder ein mangelhaft mit Ausgleich (ÜSchO § 66 Abs. 1-2). Ab Klasse 6 Deutsch, erste und zweite Pflichtfremdsprache, Mathematik nur untereinander ausgleichbar.",
     "belegt": "amtlich"
    },
    "abschluesse": [],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 36,
    "kurseMax": 36,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "nullErlaubt": false,
    "unter5MaxAnzahl": 7,
    "doppeltHinweis": "zwei deiner drei Leistungsfächer"
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "lkNoetig": false
   },
   "text": "In jedem Block mind. ein Drittel der Höchstpunktzahl, kein Ausgleich (AbiPrO § 9 Abs. 3). Gilt für Gymnasium, IGS, berufliches Gymnasium; Abendgymnasium abweichend (22 Kurse). Bei nur vier Prüfungsfächern gilt Faktor 5, das rechnet die App nicht.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Abiturprüfungsordnung",
    "url": "https://www.landesrecht.rlp.de/bsrp/document/jlr-NNLRP00005C81",
    "stand": "geändert 31.01.2024",
    "belegt": "wortlaut"
   },
   {
    "titel": "Übergreifende Schulordnung",
    "url": "https://www.landesrecht.rlp.de/bsrp/document/jlr-NNLRP00005B7F",
    "stand": "Fassung ab 01.08.2025, geändert 01.07.2025",
    "belegt": "wortlaut"
   },
   {
    "titel": "Schulordnung für die öffentlichen Grundschulen (PDF Bildungsserver)",
    "url": "https://bildung.rlp.de/fileadmin/user_upload/grundschule.bildung.rlp.de/Rechtsgrundlagen/Schulordnung_fuer_die_oeffentlichen_Grundschulen-2024.pdf",
    "stand": "06.06.2024",
    "belegt": "amtlich"
   }
  ]
 },
 {
  "code": "SL",
  "name": "Saarland",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": null,
   "uebertritt": {
    "art": null,
    "faecher": [],
    "grenzen": [],
    "text": null,
    "belegt": "offen"
   }
  },
  "schularten": [
   {
    "id": "gemeinschaftsschule",
    "name": "Gemeinschaftsschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 5,
    "gewichtung": {
     "schriftlich": null,
     "text": "Zeugnisnote ist eine fachlich-pädagogische Gesamtbewertung, nicht rein schematisch (GemSVO § 14 Abs. 1); Noten mit 15-Punkte-Schlüssel (§ 13).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Bis Klasse 8 Versetzung ohne Entscheidung (GemSVO § 19 vermutet); ab Klasse 9 Mindestnoten (Suchausschnitt: mindestens 4 in allen Fächern mit Ausgleich). Nicht verifiziert.",
     "belegt": "sekundaer"
    },
    "abschluesse": [
     {
      "id": "erster-schulabschluss",
      "name": "Erster Schulabschluss (Hauptschulabschluss)",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Alle Fächer und die Gesamtprüfungsleistung mind. 04 Punkte, Ausgleich nach Fächergruppen (GemSVO § 21). Gesamtprüfungsleistung: Vergleichsarbeiten Deutsch und Mathematik je 25 %, übrige drei Prüfungsteile zusammen 50 %. Jahres- und Prüfungsnoten werden nicht je Fach verrechnet.",
      "belegt": "wortlaut"
     },
     {
      "id": "mittlerer-schulabschluss",
      "name": "Mittlerer Schulabschluss",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Alle Fächer und die Gesamtprüfungsleistung mind. 04 Punkte; in mind. zwei Fächern und der Gesamtprüfungsleistung der Fächergruppe IV mind. 07; Ausgleich über Durchschnitt 05 (GemSVO § 24).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium (G9)",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "sekundaer"
    },
    "versetzung": {
     "text": "Erste Versetzungsentscheidung Ende Klasse 6 (Suchausschnitt, nicht verifiziert).",
     "belegt": "sekundaer"
    },
    "abschluesse": [],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 40,
    "kurseMax": 40,
    "lkDoppelt": false,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 8,
    "nullErlaubt": false
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3
   },
   "text": "Kurs- und Abiturbereich getrennt zu erfüllen, kein Ausgleich (§ 52). Note N = 17/3 - E/180, ohne Rundung (Anlage 8). Gilt für die G8-Verordnung von 2007. Zusätzliche Kernfach-Regeln prüft die App nicht.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "GOS-VO",
    "url": "https://recht.saarland.de/bssl/document/jlr-NNLSL0000A114",
    "stand": "zuletzt geändert 08.12.2021",
    "belegt": "wortlaut"
   },
   {
    "titel": "GemSVO",
    "url": "https://recht.saarland.de/bssl/document/jlr-NNLSL00009D47",
    "stand": "Fassung ab 01.08.2025",
    "belegt": "wortlaut"
   },
   {
    "titel": "Prüfungsordnung Hauptschulabschluss",
    "url": "https://recht.saarland.de/bssl/document/jlr-NNLSL00009D5C",
    "stand": "01.07.2025",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "SN",
  "name": "Sachsen",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": 2,
   "uebertritt": {
    "art": "empfehlung",
    "faecher": [
     "Deutsch",
     "Mathematik",
     "Sachunterricht"
    ],
    "grenzen": [],
    "text": "Bildungsempfehlung in Klasse 4 (SaechsSchulG § 34 Abs. 1).",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "oberschule",
    "name": "Oberschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Endnote aus schriftlichen, mündlichen und praktischen Leistungen (SOOSA § 27 Abs. 2). Prozentsätze nicht im Normtext.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Versetzung bei mindestens ausreichend in allen Fächern oder Ausgleich (SOOSA § 28 Abs. 1-3). Ausgleich in Stufe 1 (Deutsch, Mathematik, Englisch, Physik, Chemie, WTH/Soziales): ungenügend nicht ausgleichbar, mangelhaft höchstens einmal durch befriedigend oder besser. Stufe 2: ungenügend nicht, mangelhaft durch befriedigend oder besser. Höchstens drei Fächer ausgleichbar.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss",
      "klasse": 9,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Alle Endnoten mindestens ausreichend oder Ausgleich nach § 28 Abs. 2 und 3 (SOOSA § 51 Abs. 1). Endnote je Prüfungsfach = (Jahresnote + Prüfungsnote)/2 (§ 50 Abs. 2).",
      "belegt": "wortlaut"
     },
     {
      "id": "qualifizierender-hauptschulabschluss",
      "name": "Qualifizierender Hauptschulabschluss",
      "klasse": 9,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Bestehen nach Abs. 1 und Durchschnitt aller Endnoten nicht schlechter als 3,0, keine Endnote schlechter als ausreichend, alle Prüfungsnoten mindestens ausreichend (SOOSA § 51 Abs. 2).",
      "belegt": "wortlaut"
     },
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss (Mittlerer Schulabschluss)",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Alle Endnoten mindestens ausreichend; oder eine mangelhaft durch befriedigend oder besser ausgeglichen; oder zwei mangelhaft (nicht in Deutsch, Mathematik, Englisch, gewählter Naturwissenschaft) durch gut und befriedigend ausgeglichen (SOOSA § 40 Abs. 1). Endnote = Jahresnote und Prüfungsnote zu gleichen Teilen (§ 39 Abs. 2), mit zusätzlicher mündlicher Prüfung je ein Drittel (§ 42 Abs. 2).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Fachkonferenz legt zum Schuljahresbeginn die Gewichtung von Klassenarbeiten/Klausuren/Komplexe Leistungen und sonstigen Leistungen fest (SOGYA § 24 Abs. 6). Prozentsätze nicht im Normtext.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Versetzung bei mindestens ausreichend in allen Fächern oder Ausgleich; höchstens zwei Fächer ausgleichbar (SOGYA § 33 Abs. 1-3). Zusatzfächer nach § 4 Abs. 2 Nr. 2 unberuecksichtigt (§ 33 Abs. 4).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "realschulabschluss",
      "name": "Mittlerer Schulabschluss (Versetzung in Jahrgangsstufe 11)",
      "klasse": 11,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Versetzung in Jahrgangsstufe 11 gilt als dem Realschulabschluss gleichgestellter mittlerer Abschluss; besondere Leistungsfeststellung geht ein (SaechsSchulG § 7 Abs. 7 Satz 2).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "berufliches-gymnasium",
    "name": "Berufliches Gymnasium",
    "klassen": [
     11,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Kurshalbjahresergebnisse in Klasse 12 und 13 (BGySO § 28 Abs. 1). LK-Ergebnisse doppelt (§ 41 Abs. 4).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "abitur",
      "name": "Allgemeine Hochschulreife",
      "klasse": 13,
      "gv": null,
      "gp": null,
      "rundung": "ganzzahlig",
      "bestehen": "Block I: 36 Ergebnisse, LK doppelt, Punkte x 40 / Anzahl, mindestens 200 (§ 41 Abs. 3-5), höchstens 8 unter 5 Punkten, LK doppelt gezählt (§ 44 Abs. 2). Block II: fünf Fächer vierfach, mindestens 100, in drei Fächern (darunter ein LK) je mindestens 5 Punkte einfach (§ 52). Keine Prüfung mit 0 (§ 56 Abs. 2). Note nach Anlage 1.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true,
    "abiWerte": {
     "blockI": {
      "kurseMin": 36,
      "kurseMax": 36,
      "unter5MaxAnzahl": 8,
      "unter5MaxLk": 8,
      "unter5LkDoppelt": true
     }
    }
   },
   {
    "id": "fos",
    "name": "Fachoberschule",
    "klassen": [
     11,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [
     {
      "id": "fachhochschulreife",
      "name": "Fachhochschulreife",
      "klasse": 12,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Nach bestandener Abschlussprüfung, zwei Schuljahre, Aufbau auf mittlerem Schulabschluss (SaechsSchulG § 11 Abs. 2).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 40,
    "kurseMax": 40,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "nullErlaubt": false,
    "unter5MaxAnzahl": 8,
    "unter5MaxLk": 4
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "jedesMin": 1
   },
   "text": "Allgemeinbildendes Gymnasium: 40 Kurshalbjahresergebnisse, LK doppelt in Summe und Anzahl, mindestens 200 Punkte, kein Ergebnis mit 0, höchstens 8 unter 5 Punkten, davon höchstens 4 aus LK (SOGYA § 48 Abs. 2, 3). Block II: fünf Fächer vierfach, mindestens 100 Punkte, in drei Fächern (darunter ein LK) je mindestens 20, keine Prüfung mit 0 (§ 48 Abs. 4). Zusätzliche mündliche Prüfung 2:1 (Anlage 2). Note nach Anlage 3. Berufliches Gymnasium abweichend: 36 Ergebnisse (BGySO § 41 Abs. 3), höchstens 8 unter 5 Punkten, LK dabei doppelt gezählt (§ 44 Abs. 2). Am Beruflichen Gymnasium sind es 36 Ergebnisse, die App rechnet auch dort mit 40.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Schulordnung Gymnasien Abiturprüfung (SOGYA), REVOSax 12517 / 20003",
    "url": "https://www.revosax.sachsen.de/vorschrift/12517",
    "stand": "Rechtsbereinigt 01.08.2026 (Abruf 10.12.2026)",
    "belegt": "wortlaut"
   },
   {
    "titel": "Schulordnung Ober- und Abendoberschulen (SOOSA), REVOSax 12053",
    "url": "https://www.revosax.sachsen.de/vorschrift/12053",
    "stand": "01.08.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Schulordnung Berufliche Gymnasien (BGySO), REVOSax 21010",
    "url": "https://www.revosax.sachsen.de/vorschrift/21010",
    "stand": "07.05.2025",
    "belegt": "wortlaut"
   },
   {
    "titel": "Saechsisches Schulgesetz, REVOSax 4192",
    "url": "https://www.revosax.sachsen.de/vorschrift/4192",
    "stand": "17.08.2024 (Aktualitaet prüfen)",
    "belegt": "wortlaut"
   },
   {
    "titel": "Schulordnung Grundschulen (SOGS), REVOSax 3886",
    "url": "https://www.revosax.sachsen.de/vorschrift/3886",
    "stand": "01.02.2026",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "ST",
  "name": "Sachsen-Anhalt",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": null,
   "uebertritt": {
    "art": null,
    "faecher": [],
    "grenzen": [],
    "text": "Bildungsempfehlung bzw.",
    "belegt": "offen"
   }
  },
  "schularten": [
   {
    "id": "sekundarschule",
    "name": "Sekundarschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Versetzung bei mindestens ausreichend in allen versetzungsrelevanten Fächern oder nur einem mangelhaft in einem sonstigen Fach. Sonst höchstens zwei mangelhaft (davon höchstens eines im Kernfach), alle ausgeglichen durch befriedigend oder besser, Kernfach nur durch Kernfach (VersetzVO § 4 Abs. 1, 2).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Am Ende Klasse 9: nur eine mangelhafte Leistung ohne weitere nicht ausreichende; oder daneben eine zweite mangelhaft durch befriedigend bzw. eine ungenügend (sonstiges Fach) durch gut ausgeglichen (Abschluss-VO Sek I §§ 3, 3a, Fassung ab 15.08.2024).",
      "belegt": "wortlaut"
     },
     {
      "id": "qualifizierter-hauptschulabschluss",
      "name": "Qualifizierter Hauptschulabschluss",
      "klasse": 9,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Teilnahme an der Leistungsfeststellung. Kernfächer: Durchschnitt mindestens 3,0, je mindestens ausreichend. Sonstige Fächer: Durchschnitt mindestens 3,0, höchstens eine mangelhaft (§ 4 Abs. 2). Gesamtnote je Fach = Durchschnitt aus Jahres- und Prüfungsnote in ganzen Noten, bei n,5 Ermessen (§ 21).",
      "belegt": "wortlaut"
     },
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Teilnahme an der Abschlussprüfung und Versetzungsfaehigkeit (§ 5). Gesamtnote je Fach = Durchschnitt aus Jahres- und Prüfungsnote in ganzen Noten, bei n,5 Ermessen (§ 21 Abs. 2). Mit Zusatzprüfung: (2 x Jahresnote + schriftlich + mündlich)/4 (§ 21 Abs. 3). Notendurchschnitte werden nach der ersten Dezimale abgebrochen (§ 27).",
      "belegt": "wortlaut"
     },
     {
      "id": "erweiterter-realschulabschluss",
      "name": "Erweiterter Realschulabschluss",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Wie Realschulabschluss, zusätzlich Kernfächer Durchschnitt mindestens 2,3 (je mindestens ausreichend) und sonstige Fächer mindestens 2,7 bei höchstens zwei mangelhaft (Abschluss-VO Sek I § 6 Abs. 1).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gesamtschule",
    "name": "Gesamtschule (Integrierte und Kooperative)",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Integrierte Gesamtschule: G- und E-Kurse ab Klasse 7 (VersetzVO § 9).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Versetzung nach VersetzVO § 4 bzw. § 8/§ 9 (Sekundarschulzweig und Gymnasialzweig der Kooperativen Gesamtschule).",
     "belegt": "wortlaut"
    },
    "abschluesse": [],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium",
    "klassen": [
     5,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Qualifikationsphase: Punkte 0 bis 15 je nach Notentendenz (OberStV § 7 Abs. 3). Gewichtung Klausur/sonstige Leistung nicht in der OberStV.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Versetzung nach VersetzVO § 4 bzw. § 7 (Sek I). Versetzung in die Qualifikationsphase nach OberStV § 11 Abs. 2: ausreichend in allen Fächern, Ausgleich nur durch befriedigend, Kernfach-Ausgleich nur durch Kernfach.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "abitur",
      "name": "Allgemeine Hochschulreife (Abitur)",
      "klasse": 12,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Block I mindestens 200 von 600, Block II mindestens 100 von 300 (OberStV §§ 38, 39). Durchschnittsnote nach Anlage 4.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 36,
    "kurseMax": 40,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnteil": 0.2,
    "nullErlaubt": false,
    "unter5LkDoppelt": true,
    "doppeltHinweis": "höchstens zwei Prüfungsfächer auf erhöhtem Niveau, freiwillig"
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "jedesMin": 4,
    "jedesMinNurSchriftlich": true
   },
   "text": "Block I: 36 bis 40 Ergebnisse in einfacher Wertung; die zwei Prüfungsfächer auf erhöhtem Niveau können wahlweise doppelt zählen (dann auch in der Anzahl). (P/A) x 40, ab n,5 auf. Höchstens 20 % unter 5 Punkten, keines 0 (§ 38). Block II: fünf Elemente vierfach; mit Zusatzprüfung (2s+m)/3 x 4. In jedem der vier schriftlichen Elemente gewichtet mindestens 4 Punkte, in drei Elementen (darunter erhöhtes Niveau) mindestens 20, insgesamt mindestens 100 (§ 39). Note nach Anlage 4.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Oberstufenverordnung (OberStV) ST",
    "url": "https://www.landesrecht.sachsen-anhalt.de/bsst/document/jlr-NNLST000042BE",
    "stand": "letzte Aenderung 12.07.2023, Abruf 10.12.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Abschluss-VO Sek I ST",
    "url": "https://www.landesrecht.sachsen-anhalt.de/bsst/document/jlr-NNLST00004205",
    "stand": "letzte Aenderung 31.07.2024, Abruf 10.12.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "Versetzungsverordnung (VersetzVO) ST",
    "url": "https://www.landesrecht.sachsen-anhalt.de/bsst/document/jlr-NNLST0000429F",
    "stand": "letzte Aenderung 21.07.2021, Abruf 10.12.2026",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "SH",
  "name": "Schleswig-Holstein",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": null,
   "uebertritt": {
    "art": "empfehlung",
    "faecher": [],
    "grenzen": [],
    "text": "Anmeldung an der weiterführenden Schule mit Schulübergangsempfehlung der Grundschule und Halbjahreszeugnis 4 (GemVO § 2 Abs. 2).",
    "belegt": "sekundaer"
   }
  },
  "schularten": [
   {
    "id": "gemeinschaftsschule",
    "name": "Gemeinschaftsschule",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": "GemVO § 7: Aufsteigen ohne Versetzung (bis Klasse 9, ggf. mit Rücktrittsvorbehalt). Versetzung in 10: Niveau MSA, höchstens ein Fach schlechter als 4, keine 6; in D/M/1. FS muss eine 5 ausgeglichen werden (Schnitt mind. 4,0).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "esa",
      "name": "Erster allgemeinbildender Schulabschluss (ESA)",
      "klasse": 9,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "Prüfung: D, 1. FS, M schriftlich, mündlich auf Antrag/Anordnung in bis zu zwei Fächern, Projektarbeit. Endnote Vornote:Prüfung 2:1 (GemVO § 18 Abs. 2, 4). Bestanden, wenn höchstens eine Endnote schlechter als 4 und keine 6 (Projektnote zählt wie ein Fach, § 18 Abs. 7).",
      "belegt": "wortlaut"
     },
     {
      "id": "msa",
      "name": "Mittlerer Schulabschluss (MSA)",
      "klasse": 10,
      "gv": 2,
      "gp": 1,
      "rundung": null,
      "bestehen": "Prüfung: D, 1. FS, M schriftlich, mündlich auf Antrag/Anordnung in bis zu zwei Fächern, Projektarbeit. Endnote Vornote:Prüfung 2:1 (GemVO § 18 Abs. 2, 4). Bestanden, wenn höchstens eine Endnote schlechter als 4 und keine 6 (Projektnote zählt wie ein Fach, § 18 Abs. 7).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium (G9)",
    "klassen": [
     5,
     13
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Zentrale Prüfungen ESA/MSA laut Landesseite.",
     "belegt": "offen"
    },
    "versetzung": {
     "text": "Versetzung in Klasse 10 führt zum ESA, in Klasse 11 zum MSA (Elternbroschüre 2024/25). Versetzung in Klasse 11 setzt MSA voraus.",
     "belegt": "sekundaer"
    },
    "abschluesse": [
     {
      "id": "esa",
      "name": "Erster allgemeinbildender Schulabschluss",
      "klasse": 10,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Mit Versetzung in Klasse 10 (Elternbroschüre).",
      "belegt": "sekundaer"
     },
     {
      "id": "msa",
      "name": "Mittlerer Schulabschluss",
      "klasse": 11,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Mit Versetzung in Klasse 11 (Elternbroschüre).",
      "belegt": "sekundaer"
     }
    ],
    "abitur": true
   },
   {
    "id": "berufliches-gymnasium",
    "name": "Berufliches Gymnasium / Fachoberschule (berufsbildende Schul",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": null,
     "belegt": "offen"
    },
    "versetzung": {
     "text": null,
     "belegt": "offen"
    },
    "abschluesse": [],
    "abitur": false
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 36,
    "kurseMax": 36,
    "lkDoppelt": true,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 7,
    "nullErlaubt": false
   },
   "blockII": {
    "pruefungen": 4,
    "faktor": 5,
    "mindestPunkte": 100,
    "minFaecher": 2,
    "lkNoetig": false
   },
   "text": "OAPVO §§ 13, 32, 33, Anlage 4: 36 Halbjahresergebnisse, die 8 aus den beiden Fächern auf erhöhtem Niveau doppelt, E I = P/S x 40 (S = 44), ab ,5 auf. Mind. 200 Punkte, 29 von 36 mind. 5, keine 0. Bei zwingend mehr als 36 Ergebnissen gilt die Formel mit höherer Zahl. Block II: 4 Prüfungen je fünffach (2 mit mind. 5 Punkten) oder freiwillig 5 Prüfungen je vierfach (3 mit mind. 5), mind. 100. Schriftlich:mündlich 2:1.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "OAPVO §§ 11-13, 31-33, 36, 40",
    "url": "https://www.gesetze-rechtsprechung.sh.juris.de/bssh/document/jlr-NNLSH00002A8C",
    "stand": "zuletzt geändert 29.05.2026",
    "belegt": "wortlaut"
   },
   {
    "titel": "OAPVO Anlage 4 (Formeln)",
    "url": "https://www.gesetze-rechtsprechung.sh.juris.de/bssh/document/jlr-NNLSH00002A8CNN00000000089",
    "stand": "gültig ab 01.08.2025",
    "belegt": "wortlaut"
   },
   {
    "titel": "OAPVO Anlage 2 (Abiturnote)",
    "url": "https://www.gesetze-rechtsprechung.sh.juris.de/bssh/document/jlr-NNLSH00002A8CNN00000000084",
    "stand": "gültig ab 01.08.2021",
    "belegt": "wortlaut"
   },
   {
    "titel": "GemVO vom 21.09.2024: §§ 2, 3, 7, 8, 10-18",
    "url": "https://www.gesetze-rechtsprechung.sh.juris.de/bssh/document/jlr-NNLSH00002D22",
    "stand": "gültig ab 01.10.2024",
    "belegt": "wortlaut"
   }
  ]
 },
 {
  "code": "TH",
  "name": "Thüringen",
  "grundschule": {
   "jahre": 4,
   "notenAbKlasse": 3,
   "uebertritt": {
    "art": "empfehlung",
    "faecher": [
     "Deutsch",
     "Mathematik",
     "Heimat- und Sachkunde"
    ],
    "grenzen": [],
    "text": "Übertritt ans Gymnasium: im Halbjahreszeugnis Klasse 4 in Deutsch, Mathematik und Heimat- und Sachkunde je mindestens gut, oder Empfehlung (in der Regel höchstens ein Fach befriedigend), sonst Aufnahmeprüfung (ThuerSchulO § 125). Versetzung 4 nach 5: Deutsch und Mathematik ausreichend, höchstens eines mangelhaft, keines ungenügend (§ 50 Abs. 2).",
    "belegt": "wortlaut"
   }
  },
  "schularten": [
   {
    "id": "regelschule",
    "name": "Regelschule",
    "klassen": [
     5,
     10
    ],
    "skala": "noten",
    "punkteAbKlasse": null,
    "gewichtung": {
     "schriftlich": null,
     "text": "Art, Zahl und Gewichtung der Leistungsnachweise richten sich nach Lehrplaenen (ThuerSchulO § 58). Konkrete Faktoren nicht im Normtext.",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Aufruecken ohne Entscheidung aus Klasse 5. Versetzung aus Klasse 6 bis 10: ausreichend in allen Fächern; oder nur eine mangelhaft; oder eine ungenügend bzw. zwei mangelhaft mit Ausgleich (§ 51 Abs. 1; zweite Fremdsprache in Klasse 6 ausgenommen). Ausgleich: mangelhaft durch zwei befriedigend oder eine gut; ungenügend durch zwei gut oder eine sehr gut. Deutsch, Mathematik, erste Fremdsprache nur durch diese Fächer oder Wahlpflichtfach (§ 51 Abs. 2).",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "hauptschulabschluss",
      "name": "Hauptschulabschluss",
      "klasse": 9,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Am Ende Klasse 9 bei Erfuellung der Versetzungsbedingungen nach § 51 Abs. 1 bis 3 (§ 62).",
      "belegt": "wortlaut"
     },
     {
      "id": "qualifizierender-hauptschulabschluss",
      "name": "Qualifizierender Hauptschulabschluss",
      "klasse": 9,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Freiwillige Prüfung Klasse 9 (schriftlich Deutsch und Mathematik, praktisch und mündlich je ein Fach). Bestanden bei Prüfungsdurchschnitt 3,50 oder besser und keinem Fach schlechter als ausreichend (§ 63 Abs. 4). Jahresnote und Prüfung gleich, bei Bruchwert im Allgemeinen Prüfungsnote (§ 63 Abs. 5, § 67 Abs. 4).",
      "belegt": "wortlaut"
     },
     {
      "id": "realschulabschluss",
      "name": "Realschulabschluss",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Abschlussprüfung und Versetzungsbedingungen nach § 51 Abs. 1 und 2 (§ 67 Abs. 1). Jahresnote und Prüfung gleich, bei Bruchwert im Allgemeinen die Prüfungsnote (Abs. 4). Freiwillige mündliche Zusatzprüfung: schriftlich 2/3, mündlich 1/3 (Abs. 3). Englisch: schriftlich 75 %, Kommunikationsprüfung 25 % (Abs. 6a).",
      "belegt": "wortlaut"
     }
    ],
    "abitur": false
   },
   {
    "id": "gymnasium",
    "name": "Gymnasium (Thueringer Oberstufe)",
    "klassen": [
     5,
     12
    ],
    "skala": "noten",
    "punkteAbKlasse": 11,
    "gewichtung": {
     "schriftlich": null,
     "text": "Qualifikationsphase: Klausur zählt ein Drittel, sonstige Leistungen zwei Drittel der Kurshalbjahresnote, kaufmaennisch gerundet (ThuerSchulO § 74 Abs. 11).",
     "belegt": "wortlaut"
    },
    "versetzung": {
     "text": "Versetzung nach § 51 Abs. 1 und 2; in die Qualifikationsphase zusätzlich mit erfolgreicher besonderer Leistungsfeststellung (§ 81 Abs. 1). In der Qualifikationsphase keine Versetzung.",
     "belegt": "wortlaut"
    },
    "abschluesse": [
     {
      "id": "realschulabschluss",
      "name": "Gleichwertiger Realschulabschluss (besondere Leistungsfeststellung)",
      "klasse": 10,
      "gv": 1,
      "gp": 1,
      "rundung": null,
      "bestehen": "Besondere Leistungsfeststellung und Versetzung nach § 51 Abs. 1 und 2 (§ 68). Jahresnote und Leistungsfeststellung gleich, bei Bruchwert im Allgemeinen die Note der Leistungsfeststellung (§ 68 Abs. 4).",
      "belegt": "wortlaut"
     },
     {
      "id": "abitur",
      "name": "Allgemeine Hochschulreife (Abitur)",
      "klasse": 12,
      "gv": null,
      "gp": null,
      "rundung": null,
      "bestehen": "Block I: 36 Ergebnisse, mindestens 200 Punkte, höchstens sieben unter 5, keines 0 (§§ 89, 90). Block II: mindestens 100 Punkte, in drei von fünf Prüfungsfächern mindestens 5 Punkte (§ 91). Note nach Anlage 15.",
      "belegt": "wortlaut"
     }
    ],
    "abitur": true
   }
  ],
  "abitur": {
   "varianten": [],
   "blockI": {
    "kurseMin": 36,
    "kurseMax": 36,
    "lkDoppelt": false,
    "mindestPunkte": 200,
    "unter5MaxAnzahl": 7,
    "nullErlaubt": false
   },
   "blockII": {
    "pruefungen": 5,
    "faktor": 4,
    "mindestPunkte": 100,
    "minFaecher": 3,
    "lkNoetig": false,
    "abschneiden": true
   },
   "text": "Block I: 36 Halbjahresergebnisse, alle einfach (Anlage 15: P x 40 / 36, ab ,5 auf), mindestens 200 Punkte, höchstens sieben unter 5, ein Kurs mit 0 gilt als nicht belegt (§§ 89, 90). Block II: drei schriftliche (erhöhtes Niveau) und zwei mündliche Prüfungen, je vierfach, mindestens 100 Punkte, in drei Fächern mindestens 5 Punkte (§§ 91, 92). Zusätzliche mündliche Prüfung 2:1 nach Anlage 14 A (Tabelle schneidet Nachkommastellen ab). Note nach Anlage 15.",
   "belegt": "wortlaut"
  },
  "quellen": [
   {
    "titel": "Thueringer Schulordnung (ThuerSchulO) vom 20.01.1994",
    "url": "https://landesrecht.thueringen.de/bsth/document/jlr-NNLTH0000384E",
    "stand": "zuletzt geändert 06.06.2025, Abruf 10.12.2026",
    "belegt": "wortlaut"
   }
  ]
 }
];
if (typeof module !== 'undefined') module.exports = LAENDER;
