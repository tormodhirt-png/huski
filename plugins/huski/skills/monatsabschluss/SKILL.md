---
name: monatsabschluss
description: Verwenden für den monatlichen Abgleich von Mieteingängen, offenen Posten, Darlehensstand und (bei USt-Option) die Vorbereitung der Umsatzsteuer-Voranmeldung, z. B. „Monatsabschluss Oktober“. Gilt für Wohn- und Gewerbeimmobilien.
---

# monatsabschluss

Es gelten die `huski-grundregeln`. Prüfe zuerst in der Objektakte die Nutzungsart der betroffenen Einheit.

**Eingaben:** Kontoauszüge des Monats, Sollmieten je Mieter aus der Objektakte (Netto-Miete, NK-Vorauszahlung, USt), Buchungsjournal, Darlehens-Kontoauszüge.

**Ablauf:**
1. **Soll-Ist-Abgleich Mieten:** je Mieter Soll (Miete + Vorauszahlung + USt) gegen Zahlungseingang, mit Datum. Abweichungen und Verspätungen markieren.
2. **Offene Posten:** Rückstände, Nachzahlungen aus der NK-Abrechnung, offene Eingangsrechnungen mit Fälligkeit.
3. **Rückstand** → Vorschlag für die Mahnstufe, Übergabe an **mieter-korrespondenz**.
4. **Darlehen:** Zins und Tilgung des Monats aus dem Darlehenskonto getrennt ins Journal übernehmen, Restschuld fortschreiben, mit dem Tilgungsplan abgleichen.
5. **USt-Voranmeldung vorbereiten** (nur bei Option, im Rhythmus laut Objektakte): Summe Ausgangs-USt (Mieten, NK) und Summe Vorsteuer (Eingangsrechnungen mit korrekten Pflichtangaben) → Zahllast/Erstattung. Abgabe und Zahlung bis zum 10. des Folgemonats (bei Dauerfristverlängerung einen Monat später) → in FRISTEN.md.
6. **Liquidität:** Kontostand, erwartete Ausgaben der nächsten 60 Tage (Grundsteuer-Quartale, Versicherung, Darlehensraten, geplante Instandhaltung).

**Regeln:** Ungeklärte Kontobewegungen nie stillschweigend einer Kostenart zuordnen, sondern als „ungeklärt“ auflisten.

**Ausgabe:** Monatsübersicht (Mieten Soll/Ist, offene Posten, Darlehensstand, USt-Zahllast, Liquiditätsvorschau), Mahnvorschläge, LOG-Eintrag.

## Unterschiede Wohnen / Gewerbe
- **Wohnen:** keine Umsatzsteuer. Kaution separat auf dem Kautionskonto führen (§ 551 BGB) und nicht mit Mieten verrechnen, solange das Mietverhältnis läuft.
- **Gewerbe:** wie oben beschrieben.
- **Kontodaten:** Kontoauszüge kommen als Datei (CSV, CAMT, PDF) oder über einen Bank-Konnektor, den der Vermieter selbst verbunden hat. HusKI löst keine Zahlungen aus.

## Abschluss
LOG-Eintrag, neue Fristen in `FRISTEN.md`, `dashboard.json` aktualisieren (Skill `huski-dashboard`).
