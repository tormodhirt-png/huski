---
name: belegerfassung
description: Verwenden, wenn eine Rechnung, Quittung, ein Bescheid oder ein Kontoauszug zur vermieteten Immobilie erfasst, zugeordnet oder abgelegt werden soll, z. B. „Beleg erfassen“, „buch das“, „neue Rechnungen im Eingang“. Gilt für Wohn- und Gewerbeimmobilien.
---

# belegerfassung

Es gelten die `huski-grundregeln`. Prüfe zuerst in der Objektakte die Nutzungsart der betroffenen Einheit.

**Eingaben:** Beleg(e) als PDF/Foto oder Dateien im Ordner `_Eingang`. Buchungsjournal `04_Buchhaltung/[JJJJ]/Buchungsjournal_[JJJJ].xlsx`.

**Ablauf:**
1. Beleg vollständig lesen: Datum, Rechnungsnummer, Aussteller, Leistungszeitraum, netto, USt-Satz, USt-Betrag, brutto, Zahlungsziel.
2. **Pflichtangaben prüfen** (bei USt-Option wichtig für den Vorsteuerabzug, § 14 UStG): Name/Anschrift beider Parteien, Steuernummer/USt-IdNr., Rechnungsnummer, Leistungsbeschreibung, Leistungszeitraum, Steuersatz. Bei Lücken → Kennzeichen „Rechnung unvollständig“.
3. **Kostenart zuordnen** (feste Liste): Grundsteuer · Gebäudeversicherung · Wasser/Abwasser · Müll · Straßenreinigung · Allgemeinstrom · Heizung/Warmwasser · Hausmeister · Reinigung · Winterdienst · Gartenpflege · Wartung (Art angeben) · Instandhaltung/Reparatur · Verwaltung · Schuldzinsen · Bankgebühren · Rechts-/Steuerberatung · Sonstiges.
4. **Umlagefähig?** Gegen die Umlageklausel des jeweiligen Mietvertrags in der Objektakte prüfen → `ja / nein / anteilig (%)`.
5. **Steuerliche Einordnung:**
   - Erhaltungsaufwand (sofort abziehbar) oder Herstellungs-/Anschaffungskosten (über AfA).
   - Warnung, wenn die Ausgabe in den ersten 3 Jahren nach Anschaffung liegt und die kumulierten Instandsetzungskosten 15 % der Gebäude-Anschaffungskosten (netto) überschreiten könnten (anschaffungsnahe Herstellungskosten, § 6 Abs. 1 Nr. 1a EStG). Kumulierte Summe aus dem Journal mitführen.
   - Schuldzinsen = Werbungskosten, **Tilgung = keine Werbungskosten** (getrennt buchen).
   - Hinweis: Die Verteilung großer Erhaltungsaufwendungen auf 2–5 Jahre (§ 82b EStDV) gilt nur für Wohngebäude, nicht für Gewerbeobjekte.
6. **Abgleich Zahlung:** Bei Kontoauszügen jede Position einem Beleg oder einer Sollmiete zuordnen. Ohne Gegenstück → „ungeklärt“.
7. Zeile ins Buchungsjournal schreiben, Datei umbenennen und ablegen unter `04_Buchhaltung/[JJJJ]/Eingangsrechnungen/`. Umlagefähige Kosten zusätzlich als Verweis in `05_Nebenkosten/[Jahr]/Kostenbelege/` ablegen.

**Regeln:**
- **Zur Klärung zurückstellen statt buchen**, wenn: Lieferant neu · Betrag > 1.000 € netto · Erhaltung/Herstellung unklar · Umlagefähigkeit unklar · Rechnung unvollständig · Beleg doppelt (gleiche Nummer/gleicher Betrag/gleicher Aussteller). Datei dann nach `_Klärung` verschieben.
- Keine Schätzungen bei Beträgen. Ein unleserlicher Wert wird als unleserlich markiert.

**Ausgabe:** Kurzliste „gebucht / zur Klärung / ungeklärte Zahlungen“, offene Zahlungsziele mit Datum, LOG-Eintrag.

**Journal-Spalten:** Lfd. Nr. · Belegdatum · Zahlungsdatum · Aussteller · Rechnungsnr. · Leistungszeitraum · Kostenart · Einheit/Mieter · netto · USt-Satz · USt · brutto · umlagefähig (ja/nein/%) · steuerlich (Erhaltung/Herstellung/Zinsen/Tilgung/Sonstige WK) · Dateiname · Status · Bemerkung.

## Unterschiede Wohnen / Gewerbe
- **Wohnen:** Umlagefähig sind nur Kostenarten nach § 2 BetrKV und nur, wenn der Mietvertrag sie umlegt. Verwaltungs- und Instandhaltungskosten sind bei Wohnraum nie umlagefähig. Große Erhaltungsaufwendungen dürfen bei Wohngebäuden auf 2–5 Jahre verteilt werden (§ 82b EStDV), als Option für den Steuerberater markieren. Haushaltsnahe Dienstleistungen (§ 35a EStG) in der Abrechnung für Mieter getrennt ausweisen.
- **Gewerbe:** wie oben beschrieben.

## Abschluss
LOG-Eintrag, neue Fristen in `FRISTEN.md`, `dashboard.json` aktualisieren (Skill `huski-dashboard`).
