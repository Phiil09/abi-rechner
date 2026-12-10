#!/usr/bin/env python3
"""Baut laender.js aus den JSON-Dateien je Bundesland.

Aufruf: python3 tools/laender-bauen.py <Ordner mit CODE.json>
Fehlende Länder bekommen nur Name und Standard-Schularten ohne Regeln.
Es werden nur die Felder übernommen, die die App anzeigt oder rechnet.
"""
import json
import re
import sys
from pathlib import Path

LAENDER = [
    ("BW", "Baden-Württemberg", ["werkrealschule", "realschule", "gemeinschaftsschule", "gymnasium", "berufliches-gymnasium"]),
    ("BY", "Bayern", ["mittelschule", "wirtschaftsschule", "gymnasium"]),
    ("BE", "Berlin", ["sekundarschule", "gemeinschaftsschule", "gymnasium"]),
    ("BB", "Brandenburg", ["oberschule", "gesamtschule", "gymnasium"]),
    ("HB", "Bremen", ["oberschule", "gymnasium"]),
    ("HH", "Hamburg", ["stadtteilschule", "gymnasium"]),
    ("HE", "Hessen", ["hauptschule", "realschule", "mittelstufenschule", "gesamtschule", "gymnasium"]),
    ("MV", "Mecklenburg-Vorpommern", ["regionale-schule", "gesamtschule", "gymnasium"]),
    ("NI", "Niedersachsen", ["hauptschule", "realschule", "oberschule", "gesamtschule", "gymnasium"]),
    ("NW", "Nordrhein-Westfalen", ["hauptschule", "realschule", "sekundarschule", "gesamtschule", "gymnasium"]),
    ("RP", "Rheinland-Pfalz", ["realschule-plus", "gesamtschule", "gymnasium"]),
    ("SL", "Saarland", ["gemeinschaftsschule", "gymnasium"]),
    ("SN", "Sachsen", ["oberschule", "gymnasium"]),
    ("ST", "Sachsen-Anhalt", ["sekundarschule", "gemeinschaftsschule", "gesamtschule", "gymnasium"]),
    ("SH", "Schleswig-Holstein", ["gemeinschaftsschule", "gymnasium"]),
    ("TH", "Thüringen", ["regelschule", "gemeinschaftsschule", "gesamtschule", "gymnasium"]),
]
NAMEN = {
    "hauptschule": "Hauptschule", "mittelschule": "Mittelschule", "realschule": "Realschule",
    "realschule-plus": "Realschule plus", "werkrealschule": "Werkrealschule", "oberschule": "Oberschule",
    "sekundarschule": "Sekundarschule", "regelschule": "Regelschule", "regionale-schule": "Regionale Schule",
    "stadtteilschule": "Stadtteilschule", "gemeinschaftsschule": "Gemeinschaftsschule",
    "gesamtschule": "Gesamtschule", "mittelstufenschule": "Mittelstufenschule", "gymnasium": "Gymnasium",
    "wirtschaftsschule": "Wirtschaftsschule", "berufliches-gymnasium": "Berufliches Gymnasium",
}
STUFEN = {"wortlaut", "amtlich", "sekundaer"}


# Sätze mit Recherchenotizen gehören nicht in die App
NOTIZ = re.compile(r"nicht (im \S+ )?(gelesen|gefunden|gepr(ü|ue)ft|abgerufen|ausgewertet|geladen|recherchiert|ermittelt|beschafft|abrufbar|lesbar)|ungeklärt|unklar|\boffen\b|Folgerung|Sekund(ä|ae)rquelle|Suchtreffer|Lexaris|WebFetch|Zusammenfassung|rekonstruiert|PDF-Abgleich|Widerspruch|Wortlaut nicht|nur teilweise|Quelle:", re.I)
UMLAUTE = ["aecher/ächer", "Pruef/Prüf", "pruef/prüf", "oechst/öchst", "uendlich/ündlich", "aetz/ätz", "uenf/ünf", "oenn/önn", "Zaehl/Zähl",
           "zaehl/zähl", "chueler/chüler", "Ueber/Über", "ueber/über", "uegen/ügen", "luess/lüss", "fueg/füg", "laess/läss", "fuehr/führ",
           "maessig/mäßig", "fuer/für", "waehl/wähl", "spaet/spät", "staendig/ständig", "aender/änder", "oenlich/önlich", "uebung/übung", "rhoeh/rhöh"]


def text(v, grenze=700):
    if not isinstance(v, str):
        return None
    for paar in UMLAUTE:
        alt, neu = paar.split("/")
        v = v.replace(alt, neu)
    saetze = re.split(r"(?<=[a-zäöüß\)]\.)\s+(?=[A-ZÄÖÜ])", v.strip())
    return " ".join(s for s in saetze if not NOTIZ.search(s))[:grenze] or None


def zahl(v):
    return v if isinstance(v, (int, float)) and not isinstance(v, bool) else None


def beleg(v):
    return v if v in STUFEN else "offen"


def block(v):
    if not isinstance(v, dict):
        return {}
    r = {k: x for k, x in v.items() if zahl(x) is not None or isinstance(x, bool)}
    if isinstance(v.get("unter5Staffel"), list):
        r["unter5Staffel"] = v["unter5Staffel"]
    if text(v.get("doppeltHinweis"), 200):
        r["doppeltHinweis"] = text(v["doppeltHinweis"], 200)
    return r


def url(v):
    return v if isinstance(v, str) and v.startswith("https://") else None


def schulart(s):
    klassen = s.get("klassen") if isinstance(s.get("klassen"), list) and len(s.get("klassen")) == 2 else [5, 10]
    g = s.get("gewichtung") or {}
    v = s.get("versetzung") or {}
    return {
        "id": s["id"],
        "name": text(s.get("name"), 60) or NAMEN.get(s["id"], s["id"]),
        "klassen": [int(klassen[0]), int(klassen[1])],
        "skala": "punkte" if s.get("skala") == "punkte" else "noten",
        "punkteAbKlasse": zahl(s.get("punkteAbKlasse")),
        "gewichtung": {"schriftlich": zahl(g.get("schriftlichProzent")), "text": text(g.get("text")), "belegt": beleg(g.get("belegt"))},
        "versetzung": {"text": text(v.get("text")), "belegt": beleg(v.get("belegt"))},
        "abschluesse": [{
            "id": a.get("id") or f"a{i}",
            "name": text(a.get("name"), 80) or "Abschluss",
            "klasse": zahl(a.get("klasse")),
            "gv": zahl(a.get("gewichtVornote")),
            "gp": zahl(a.get("gewichtPruefung")),
            "rundung": a.get("rundung") if a.get("rundung") in ("kaufmaennisch", "abschneiden1", "ganzzahlig") else None,
            "bestehen": text(a.get("bestehen")),
            "belegt": beleg(a.get("belegt")),
        } for i, a in enumerate(s.get("abschluesse") or []) if isinstance(a, dict)],
        "abitur": bool(s.get("abitur")),
        **({"abiWerte": {"blockI": block(s["abiWerte"].get("blockI"))}} if s.get("abiWerte") else {}),
    }


def land(code, name, standard, daten):
    gs = daten.get("grundschule") or {}
    u = gs.get("uebertritt") or {}
    arten = [schulart(s) for s in daten.get("schularten") or [] if isinstance(s, dict) and s.get("id")]
    if not arten:
        arten = [schulart({"id": i, "klassen": [5, 13] if i == "gymnasium" else [11, 13] if i == "berufliches-gymnasium" else [5, 10],
                           "abitur": i in ("gymnasium", "berufliches-gymnasium"), "punkteAbKlasse": 11 if i in ("gymnasium", "berufliches-gymnasium") else None}) for i in standard]
    abi = daten.get("abitur") or {}
    return {
        "code": code,
        "name": name,
        "grundschule": {
            "jahre": int(zahl(gs.get("jahre")) or (6 if code in ("BE", "BB") else 4)),
            "notenAbKlasse": zahl(gs.get("notenAbKlasse")),
            "uebertritt": {
                "art": u.get("art"),
                "faecher": [text(f, 40) for f in u.get("faecher") or [] if text(f, 40)],
                "grenzen": [{"ziel": text(g.get("ziel"), 60), "schnittMax": g.get("schnittMax")} for g in u.get("grenzen") or [] if isinstance(g, dict) and zahl(g.get("schnittMax")) is not None],
                "text": text(u.get("text")),
                "belegt": beleg(u.get("belegt")),
            },
        },
        "schularten": [a for a in arten if a["id"] != "grundschule"],
        "abitur": {"varianten": [{"name": text(v.get("name"), 80), "ab": zahl(v.get("ab")), "bis": zahl(v.get("bis")), "blockI": block(v.get("blockI")), "blockII": block(v.get("blockII"))} for v in abi.get("varianten") or []],
                   "blockI": block(abi.get("blockI")), "blockII": block(abi.get("blockII")), "text": text(abi.get("text")), "belegt": beleg(abi.get("belegt"))},
        "quellen": [{"titel": text(q.get("titel"), 160), "url": url(q.get("url")), "stand": text(q.get("stand"), 60), "belegt": beleg(q.get("belegt"))} for q in daten.get("quellen") or [] if isinstance(q, dict) and text(q.get("titel"), 160) and not NOTIZ.search(f"{q.get('titel')} {q.get('stand')}")],
    }


def main():
    ordner = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    ergebnis = []
    for code, name, standard in LAENDER:
        daten = {}
        datei = ordner / f"{code}.json" if ordner else None
        if datei and datei.is_file():
            try:
                daten = json.loads(datei.read_text(encoding="utf-8"))
            except json.JSONDecodeError as e:
                print(f"{code}: ungültiges JSON ({e})")
        else:
            print(f"{code}: keine Datei, nur Name und Schularten")
        ergebnis.append(land(code, name, standard, daten))
    js = ("/* Erzeugt von tools/laender-bauen.py – nicht von Hand ändern. Angaben ohne Gewähr. */\n"
          "const LAENDER = " + json.dumps(ergebnis, ensure_ascii=False, indent=1) + ";\n"
          "if (typeof module !== 'undefined') module.exports = LAENDER;\n")
    (Path(__file__).resolve().parent.parent / "laender.js").write_text(js, encoding="utf-8")
    print(f"laender.js: {len(ergebnis)} Länder, {len(js)} Zeichen")


main()
