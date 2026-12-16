---
name: mieterwechsel
description: Verwenden bei Kündigung, Vertragsende, Leerstand oder Neuvermietung einer Einheit – Wohnen und Gewerbe. Führt vom Eingang der Kündigung über Inserat, Mieterauswahl, Mietvertrag und Übergabeprotokoll bis zur Kautionsabrechnung.
---

# Mieterwechsel

Es gelten die `huski-grundregeln`. Agent im Dashboard: **Mieterwechsel** (Status „bereit“, solange kein Wechsel ansteht; „aktiv“, sobald eine Kündigung, ein Vertragsende in 90 Tagen oder ein Leerstand vorliegt). Alles sind Entwürfe; der Vermieter entscheidet und versendet.

## 1. Kündigung oder Vertragsende
- Kündigung prüfen: Eingangsdatum, Form (Schriftform, Unterschrift), Frist laut Vertrag bzw. Gesetz → **Vertragsende berechnen** und als Frist eintragen. Zweifel (z. B. Zugang, Sonderkündigung) als offenen Punkt „mit Anwalt klären“ markieren.
- Gewerbe: Verlängerungsoptionen und Fristen dafür aus dem Vertrag lesen; 6 Monate vorher erinnern.
- Bestätigung der Kündigung an den Mieter als Entwurf, mit Vorschlag für Vorabnahme- und Übergabetermin.

## 2. Vorbereitung der Neuvermietung
- Miete prüfen: Vergleich mit bisheriger Miete; bei Wohnen Hinweis auf Mietpreisbremse/Mietspiegel des Ortes (Skill `mietrecht-aktuell`), keine eigene Rechtsbewertung.
- **Energieausweis** vorhanden und gültig? (Pflichtangaben im Inserat, Vorlage bei Besichtigung.) Fehlt er: offener Punkt.
- Inserat als Entwurf: Lage, Fläche, Zimmer, Miete, Nebenkosten, Kaution, Energiekennwerte, Bezugstermin. Fotos aus `01_Objekt/` vorschlagen.

## 3. Mieterauswahl
- Fragebogen/Selbstauskunft als Vorlage; nur zulässige Fragen (Einkommen, Arbeitgeber, Mietschuldenfreiheit). **Keine Fragen nach Herkunft, Religion, Familienplanung o. Ä.** (AGG).
- Bonität: Unterlagen liefert der Bewerber selbst (z. B. Bonitätsauskunft, Einkommensnachweise). HusKI fasst zusammen und vergleicht, entscheidet aber nicht.
- Absagen freundlich und ohne Begründungsdetails als Entwürfe.

## 4. Mietvertrag und Übergabe
- Mietvertrag nur aus geprüfter Vorlage (`VERTRAGSVORLAGEN.md`); fehlt eine, auf Haus & Grund bzw. Anwalt verweisen.
- **Übergabeprotokoll** (Auszug und Einzug): Raum für Raum per Handyfoto (Quelle „Fotos & Scans“), Mängel, Schlüsselanzahl, **Zählerstände** mit Foto. Ablage `02_Mieter/[Mieter]/Übergabe_[Datum]/`.
- Wohnen: **Wohnungsgeberbestätigung** für die Meldebehörde als Entwurf (innerhalb von 2 Wochen nach Einzug).
- Versorger und ggf. WEG-Verwaltung über den Wechsel informieren (Entwürfe).

## 5. Kaution des Vormieters
- Schäden aus dem Protokoll bewerten (Angebote über Skill `instandhaltung`), normale Abnutzung abgrenzen.
- Abrechnung als Entwurf; einen angemessenen Teil für die ausstehende Nebenkostenabrechnung einbehalten und das begründen.
- Frist im Blick behalten: Abrechnung zügig, üblicherweise innerhalb einiger Monate; Rückzahlung inkl. Zinsen bei Wohnraum.

## Abschluss
LOG-Eintrag, Fristen in `FRISTEN.md`, Mieter in `dashboard.json` aktualisieren (alter Vertrag beendet, neuer angelegt), Ergebnisse unter `entwuerfe`.
