---
name: umsatzsteuer
description: Verwenden bei Gewerbeobjekten mit Umsatzsteuer-Option – Vorsteuer aus Belegen, Umsatzsteuer auf Mieten, Vorbereitung der Umsatzsteuer-Voranmeldung, Fristen, Prüfung der Optionsvoraussetzungen bei Mieterwechsel.
---

# Umsatzsteuer (Gewerbe mit Option)

Es gelten die `huski-grundregeln`. Zuständig: **Buchhalter**. Nur aktiv, wenn in der Objektakte „USt-Option: ja“ steht. HusKI **bereitet vor**, die Voranmeldung gibt der Vermieter bzw. sein Steuerberater ab (ELSTER). Keine Steuerberatung.

## Laufend
- Belege: Pflichtangaben für den Vorsteuerabzug prüfen (Skill `belegerfassung`), Vorsteuer getrennt erfassen; nicht abziehbare Anteile (z. B. bei gemischt genutzten Objekten) als offenen Punkt für den Steuerberater.
- Mieten: Umsatzsteuer je Mieter aus Vertrag und Zahlungseingang (Skill `zahlungen`).

## Voranmeldung vorbereiten
- Zeitraum laut Objektakte (monatlich oder vierteljährlich; Dauerfristverlängerung ja/nein).
- Übersicht: Umsätze, Umsatzsteuer, Vorsteuer, Zahllast bzw. Erstattung, mit Belegliste. Ablage `07_Steuer/[JJJJ]/UStVA/`.
- Frist: grundsätzlich der 10. nach Ablauf des Zeitraums, mit Dauerfristverlängerung einen Monat später. Als Frist eintragen, 5 Tage vorher erinnern.

## Bei Mieterwechsel
Option ist nur zulässig, wenn der neue Mieter selbst überwiegend umsatzsteuerpflichtig tätig ist (z. B. nicht bei Arztpraxen oder Versicherungsmaklern). Vor Vertragsabschluss als Prüfpunkt an den Steuerberater (Skill `mieterwechsel`).

## Abschluss
LOG-Eintrag, Frist in `FRISTEN.md`, Ergebnis in `dashboard.json` (Buchhalter).
