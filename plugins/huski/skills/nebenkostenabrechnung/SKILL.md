---
name: nebenkostenabrechnung
description: Verwenden, wenn die jährliche Betriebs- bzw. Nebenkostenabrechnung für die Mieter erstellt, geprüft oder Vorauszahlungen angepasst werden sollen, oder wenn ein Mieter Einwände gegen eine Abrechnung erhebt. Gilt für Wohn- und Gewerbeimmobilien.
---

# nebenkostenabrechnung

Es gelten die `huski-grundregeln`. Prüfe zuerst in der Objektakte die Nutzungsart der betroffenen Einheit.

**Eingaben:** Abrechnungsjahr; `05_Nebenkosten/[Jahr]/Kostenbelege/`; Buchungsjournal; `Verteilerschlüssel.xlsx` (Flächen je Einheit, ggf. Zählerstände); geleistete Vorauszahlungen je Mieter; Umlageklauseln aus der Objektakte.

**Ablauf:**
1. **Vollständigkeit prüfen:** Für jede Kostenart, die im Vorjahr vorkam, muss ein Beleg vorliegen (Grundsteuerbescheid, Versicherungsrechnung, Versorger-Jahresabrechnungen usw.). Fehlliste ausgeben, bevor gerechnet wird.
2. **Nur umlegen, was vereinbart ist:** je Mieter die Umlageklausel prüfen. Bei Gewerbe sind auch Verwaltungs- oder Instandhaltungskosten nur dann umlegbar, wenn sie ausdrücklich und klar vereinbart sind. Die Umlage von Instandhaltung gemeinschaftlicher Flächen in Formularverträgen braucht in der Regel eine Kostenbegrenzung → bei unklarer Klausel markieren „→ Anwalt prüfen“.
3. **Abgrenzen:** Kosten auf den Abrechnungszeitraum zeitanteilig abgrenzen. Nicht umlagefähige Anteile herausrechnen (z. B. Reparaturanteil in Wartungsrechnungen, Leerstandsanteil, der beim Vermieter bleibt).
4. **Verteilen:** nach dem vertraglichen Schlüssel (meist Mietfläche m²), Verbrauchskosten nach Zählern, wenn vorhanden. Mieterwechsel im Jahr zeitanteilig.
5. **Umsatzsteuer:** Bei Option sind die Nebenkosten Teil der steuerpflichtigen Vermietungsleistung → 19 % USt auf den Abrechnungsbetrag. Netto, USt und brutto getrennt ausweisen. Vorauszahlungen entsprechend.
6. **Ergebnis je Mieter:** Gesamtkosten je Kostenart · Verteilerschlüssel · Anteil Mieter · abzüglich Vorauszahlungen · Nachzahlung/Guthaben.
7. **Plausibilität:** Vergleich mit dem Vorjahr je Kostenart. Abweichungen > 15 % kurz begründen.
8. **Neue Vorauszahlung** vorschlagen (Ergebnis ÷ 12, gerundet, plus Hinweis auf bekannte Preisänderungen), sofern der Vertrag eine Anpassung erlaubt.
9. Anschreiben je Mieter mit Zahlungsfrist (z. B. 30 Tage) und Hinweis auf das Recht zur Belegeinsicht.

**Regeln:**
- Abrechnung spätestens 12 Monate nach Ende des Abrechnungszeitraums fertigstellen. Bei Gewerbe ist das keine gesetzliche Ausschlussfrist, aber üblich und vertraglich oft so vereinbart. Frist in FRISTEN.md.
- Jede Zahl muss auf einen Beleg zurückführbar sein (Belegliste als Anlage).
- Einwände eines Mieters: Position für Position gegen Vertrag und Beleg prüfen, Antwort über **mieter-korrespondenz**.

**Ausgabe:** Abrechnung je Mieter (Tabelle + PDF-Entwurf), Belegliste, Anschreiben, Vorschlag neue Vorauszahlung, Einträge in FRISTEN.md (Zahlungseingang), LOG-Eintrag.

## Unterschiede Wohnen / Gewerbe
- **Wohnen:** nur Kostenarten nach § 2 BetrKV, die im Vertrag umgelegt sind. Abrechnung **spätestens 12 Monate** nach Ende des Abrechnungszeitraums zustellen, sonst sind Nachforderungen ausgeschlossen (§ 556 Abs. 3 BGB). Heizung und Warmwasser nach Heizkostenverordnung (meist liefert die Abrechnung der Messdienst). CO₂-Kosten nach dem Stufenmodell des CO₂-Kostenaufteilungsgesetzes aufteilen. Haushaltsnahe Dienstleistungen (§ 35a EStG) ausweisen. Keine Umsatzsteuer.
- **Gewerbe:** wie oben beschrieben.

## Abschluss
LOG-Eintrag, neue Fristen in `FRISTEN.md`, `dashboard.json` aktualisieren (Skill `huski-dashboard`).
