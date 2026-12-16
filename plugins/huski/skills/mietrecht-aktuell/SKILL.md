---
name: mietrecht-aktuell
description: Prüft für HusKI, ob es Neuerungen im deutschen Miet- und Vermietungssteuerrecht gibt, die das Objekt des Vermieters betreffen (z. B. Mietpreisbremse, Heizkosten, CO2-Kosten, Grundsteuer, AfA), und trägt sie ins Dashboard ein. Verwenden bei „Gibt es was Neues im Mietrecht?“ und für die monatliche Prüfung.
---


> Zuständig im Dashboard: **Fristenwächter** (monatlich).

# Mietrecht aktuell

Es gelten die `huski-grundregeln`.

## Quellen (in dieser Reihenfolge)
1. Ist der HusKI-Dienst verbunden: dessen geprüfter Mietrechts-Feed. Er ist maßgeblich.
2. Sonst nur amtliche bzw. etablierte Quellen per Websuche: Bundesgesetzblatt, Bundesministerium der Justiz, Bundesfinanzministerium, Bundesgerichtshof (Pressemitteilungen), Haus & Grund, Deutscher Mieterbund
3. Keine Foren, keine Werbeseiten. Jede Meldung braucht Quelle und Datum.

## Ablauf
1. Seit dem letzten Lauf (Datum in `dashboard.json` → mietrecht) nach Änderungen suchen, die Vermieter betreffen
2. Je Fund prüfen: Betrifft er Wohnen, Gewerbe oder beides? Betrifft er dieses Objekt (Bundesland, Nutzungsart, Heizungsart, Vertragsart)?
3. Nur Relevantes eintragen: Thema in einem Satz, ab wann es gilt, was der Vermieter ggf. tun muss, Quelle
4. Betrifft es eine Frist oder Pflicht: Eintrag in `FRISTEN.md` und Aufgabe im Dashboard

## Regeln
- Keine Rechtsberatung: als Hinweis formulieren, bei Handlungsbedarf „→ Anwalt bzw. Steuerberater prüfen“
- Unsicher, ob eine Regel schon gilt (Entwurf oder beschlossenes Gesetz)? Ausdrücklich so kennzeichnen.
