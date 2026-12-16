---
name: mietanpassung
description: Verwenden, wenn eine Index- oder Staffelmiete fällig ist, geprüft werden soll, ob eine Anpassung möglich ist, oder ein Anpassungsschreiben erstellt werden soll. Gilt für Wohn- und Gewerbeimmobilien.
---

# mietanpassung

Es gelten die `huski-grundregeln`. Prüfe zuerst in der Objektakte die Nutzungsart der betroffenen Einheit.

**Eingaben:** Wertsicherungs- oder Staffelklausel aus dem Mietvertrag, aktuelle Miete, Datum der letzten Anpassung, Verbraucherpreisindex (VPI) Deutschland des Statistischen Bundesamts (Basis laut Vertrag bzw. aktuelle Basis 2020 = 100).

**Ablauf:**
1. **Klausel exakt auslesen:** Bezugsindex, Basisjahr, Ausgangswert (Monat/Wert), Schwelle (z. B. Änderung um 5 % oder 5 Punkte), automatische Anpassung oder Anpassung nur auf Verlangen, Wirksamkeitszeitpunkt, Weitergabequote (z. B. 100 % oder 60 %), gilt die Klausel in beide Richtungen?
2. **Indexwerte** für Ausgangs- und aktuellen Monat ermitteln (Quelle: Destatis, Tabelle 61111). Bei einem Basiswechsel des Index nach den Regeln von Destatis umbasieren.
3. **Rechnen:**
   - Veränderung in % = (Index neu ÷ Index alt − 1) × 100
   - bei Punkte-Klausel: Index neu − Index alt
   - Schwelle erreicht? → neue Miete = alte Miete × (Index neu ÷ Index alt), ggf. mit Weitergabequote
4. **Wirksamkeit** und ersten Monat der neuen Miete bestimmen. Bei Anpassung nur auf Verlangen: ab Zugang der Erklärung bzw. laut Klausel.
5. **Schreiben** über **mieter-korrespondenz**: Klausel zitieren, Indexwerte mit Quelle, Rechenweg, neue Miete netto/USt/brutto, Datum der Wirksamkeit, Hinweis auf die Anpassung des Dauerauftrags.
6. Objektakte (neue Sollmiete, Ausgangswert für die nächste Anpassung) und FRISTEN.md (nächster Prüftermin) aktualisieren.

**Regeln:** Die gesetzlichen Vorgaben für Indexmieten bei Wohnraum (§ 557b BGB) gelten hier nicht, maßgeblich ist der Vertrag. Bei Zweifeln an der Wirksamkeit der Klausel (Preisklauselgesetz) → „Anwalt prüfen“. Staffelmiete: nur Termin und Betrag laut Staffel prüfen und den Mieter rechtzeitig daran erinnern.

**Ausgabe:** Berechnungsblatt, Anpassungsschreiben (Entwurf), aktualisierte Sollmiete, nächster Prüftermin, LOG-Eintrag.

## Unterschiede Wohnen / Gewerbe
- **Wohnen:** Indexmiete nur nach § 557b BGB (Verbraucherpreisindex, frühestens 12 Monate nach der letzten Erhöhung, Erklärung in Textform). Ohne Index- oder Staffelvereinbarung Mieterhöhung bis zur ortsüblichen Vergleichsmiete (§ 558 BGB) mit Begründung (Mietspiegel), Kappungsgrenze (20 %, in angespannten Märkten 15 % in 3 Jahren) und Zustimmung des Mieters. Mietpreisbremse bei Neuvermietung beachten. Immer „→ Anwalt prüfen“, wenn es nicht um eine reine Index- oder Staffelanpassung geht.
- **Gewerbe:** wie oben beschrieben (§ 557b BGB gilt hier nicht).

## Abschluss
LOG-Eintrag, neue Fristen in `FRISTEN.md`, `dashboard.json` aktualisieren (Skill `huski-dashboard`).
