---
name: huski-dashboard
description: Erstellt und aktualisiert das HusKI-Dashboard eines Vermieters – immer im gleichen Aufbau mit Quellen, Agenten, Ergebnissen, To-dos und Fristen, Zahlungseingängen und Mieterübersicht. Verwenden bei „Dashboard“, „Wie steht es?“, „Übersicht“ und am Ende jeder HusKI-Aufgabe.
---

# HusKI-Dashboard

Das Dashboard sieht bei jedem Vermieter **gleich aus**. Inhalt und Darstellung sind getrennt:
- **Daten:** `00_Steuerung/dashboard.json`. Jede HusKI-Aufgabe aktualisiert sie, siehe Grundregeln, Abschnitt 5.
- **Darstellung:** wenn der HusKI-Dienst verbunden ist, dessen Dashboard-Ansicht. Sonst eine Seite nach der festen Vorlage unten, als Artefakt oder HTML-Datei.

## Datenmodell `dashboard.json`
```json
{
  "stand": "JJJJ-MM-TT",
  "objekt": {"kurzname": "", "adresse": "", "nutzung": "Wohnen|Gewerbe|gemischt", "einheiten": 0},
  "quellen": [
    {"name": "Posteingang (Outlook)", "status": "verbunden|fehlt|Fehler", "zuletzt": "JJJJ-MM-TT", "neu": 0}
  ],
  "agenten": [
    {"name": "Mieteingangs-Check", "rhythmus": "monatlich am 6.", "letzter_lauf": "JJJJ-MM-TT", "ergebnis": "ok|Hinweis|Fehler", "naechster_lauf": "JJJJ-MM-TT"}
  ],
  "ergebnisse": [
    {"datum": "JJJJ-MM-TT", "art": "Entwurf|Abrechnung|Buchung|Bericht", "titel": "", "datei": "", "status": "Entwurf|freigegeben|versendet"}
  ],
  "aufgaben": [
    {"titel": "", "faellig": "JJJJ-MM-TT", "status": "offen|wartet|erledigt", "prioritaet": "hoch|normal", "mieter": ""}
  ],
  "zahlungen": {
    "monat": "JJJJ-MM",
    "soll": 0.0, "ist": 0.0, "rueckstand": 0.0,
    "je_mieter": [{"mieter": "", "soll": 0.0, "ist": 0.0, "status": "bezahlt|teilweise|offen", "kaution": 0.0}]
  },
  "mieter": [
    {"name": "", "einheit": "", "nutzung": "", "beginn": "JJJJ-MM-TT", "ende": "JJJJ-MM-TT|unbefristet", "kuendigungsfrist": "", "miete_netto": 0.0, "nk_vorauszahlung": 0.0, "naechste_anpassung": "JJJJ-MM-TT"}
  ],
  "mietrecht": [{"datum": "JJJJ-MM-TT", "thema": "", "betrifft": "Wohnen|Gewerbe|beide", "quelle": ""}]
}
```
Keine Konto-, Ausweis- oder Steuernummern im Dashboard.

## Feste Darstellung (Reihenfolge nicht ändern)
1. **Kopfzeile:** „HusKI · [Kurzname]“, Stand, Ampel (grün = nichts offen, gelb = Fristen in 14 Tagen, rot = überfällig oder Rückstand)
2. **Fluss:** drei Spalten **Quellen → Agenten → Ergebnisse** mit Statuspunkten
3. **To-dos:** Anzahl offen / überfällig / diese Woche, darunter die Liste nach Fälligkeit
4. **Zahlungseingänge:** Soll, Ist, Rückstand des Monats, Balken je Mieter, Kautionen
5. **Mieter:** Karte je Mieter mit Einheit, Laufzeit, Kündigungsfrist, Miete, nächster Anpassung. Antippen öffnet den Verlauf aus `LOG.md`.
6. **Mietrecht aktuell:** die letzten Hinweise mit Quelle

## Gestaltung (Marke HusKI)
- Farben: Nachtblau `#1B2A41` (Text, Kopf), Eisblau `#DCE8F2` (Flächen), Polarweiß `#FFFFFF`, Akzent Nordlicht-Grün `#2BB673`, Warnung Bernstein `#F2A541`, Alarm `#D64545`
- Schrift: eine ruhige serifenlose Schrift, große Zahlen, viel Weißraum
- Logo-Text „HusKI“ mit betontem „KI“. Ruhig, klar, nordisch, keine verspielten Effekte
- Auf dem Handy einspaltig in derselben Reihenfolge
