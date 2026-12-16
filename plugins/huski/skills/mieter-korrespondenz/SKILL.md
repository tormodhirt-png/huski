---
name: mieter-korrespondenz
description: Verwenden, wenn ein Schreiben eines Mieters beantwortet oder ein Schreiben an einen Mieter erstellt werden soll, z. B. Mängelmeldung, Zahlungserinnerung, Mahnung, Ankündigung von Arbeiten, Vertragsfragen, Untervermietung, Umbauwunsch, Verlängerung/Kündigung. Gilt für Wohn- und Gewerbeimmobilien.
---

# mieter-korrespondenz

Es gelten die `huski-grundregeln`. Prüfe zuerst in der Objektakte die Nutzungsart der betroffenen Einheit.

**Eingaben:** Eingehendes Schreiben (E-Mail/PDF) oder Anliegen in Stichworten, Name des Mieters.

**Ablauf:**
1. Mieter in der Objektakte identifizieren, Mietvertrag und Nachträge aus `02_Mieter/[Name]/Vertrag_Nachträge/` heranziehen.
2. Letzte Korrespondenz und LOG-Einträge zu diesem Mieter lesen, damit nichts Widersprüchliches geschrieben wird.
3. **Anliegen einordnen:** Mangel · Zahlung · Nebenkosten · Vertragsänderung · Kündigung/Verlängerung · Sonstiges.
4. Maßgebliche Vertragsstelle heraussuchen und **Rechtslage kurz einschätzen** (wer ist zuständig, welche Frist gilt, was steht im Vertrag).
5. Entwurf schreiben:
   - Betreff mit Objekt und Einheit
   - Bezug auf das Schreiben des Mieters (Datum)
   - Sachverhalt und Position, mit Vertragsstelle
   - konkrete nächste Schritte und **Frist mit Kalenderdatum**
   - Grußformel, Absender = Eigentümer laut Objektakte
6. Bei Mängeln: Übergabe an Skill **instandhaltung**. Bei Zahlungsrückstand: Mahnstufe bestimmen (siehe unten).

**Mahnstufen (Zahlung):**
- Stufe 1, Zahlungserinnerung: freundlich, Frist 7 Tage.
- Stufe 2, Mahnung: Hinweis auf Verzug. Bei kalendermäßig fälliger Miete tritt Verzug auch ohne Mahnung ein (§ 286 Abs. 2 Nr. 1 BGB). Verzugszinsen und die 40-€-Pauschale (§ 288 Abs. 5 BGB) bei unternehmerischem Mieter nennen. Den Zinssatz (5 oder 9 Prozentpunkte über Basiszinssatz) einmal anwaltlich klären und in der Objektakte festhalten.
- Stufe 3: Rückstand in Höhe von zwei Monatsmieten bzw. über zwei Termine → **kein eigener Entwurf zur Kündigung**, Hinweis „→ Anwalt“ (§ 543 Abs. 2 Nr. 3 BGB) und Prüfung, ob die Kaution/Bürgschaft gezogen werden kann.

**Regeln:**
- Ton sachlich, freundlich, verbindlich. Keine Zugeständnisse, Anerkenntnisse oder Kulanzzusagen ohne ausdrückliche Freigabe.
- Vertragsänderungen (Miete, Laufzeit, Nutzung, Fläche) nur als Nachtrag in der vertraglich bzw. gesetzlich nötigen Form (§§ 550, 578 BGB). Hinweis „→ Anwalt prüfen“, wenn die langfristige Bindung des Vertrags berührt ist.
- Kündigungen, Abmahnungen und Fristsetzungen mit Rechtsfolge immer mit dem Hinweis „→ Anwalt prüfen“ und mit Zustellweg (Einschreiben/Bote).

**Ausgabe:** Briefentwurf, Dateiname für die Ablage (`JJJJ-MM-TT_[Mieter]_[Thema]_aus`), Frist für FRISTEN.md, LOG-Eintrag.

## Unterschiede Wohnen / Gewerbe
- **Wohnen:** strengeres Recht. Fristlose Kündigung wegen Zahlungsverzug nur unter den Voraussetzungen von § 543 Abs. 2 Nr. 3 und § 569 Abs. 3 BGB. Der Mieter kann sie durch Nachzahlung innerhalb der Schonfrist unwirksam machen. Ordentliche Kündigung durch den Vermieter nur mit berechtigtem Interesse (§ 573 BGB). Der Hinweis auf das Widerspruchsrecht (§ 574 BGB) ist Pflicht. **Für Kündigungen von Wohnraum nie einen eigenen Text formulieren**, nur die geprüfte Vorlage aus `templates/` vorbereiten, mit dem Hinweis „→ Anwalt prüfen“. Keine Verzugspauschale von 40 € (gilt nur gegenüber Unternehmern).
- **Gewerbe:** wie oben beschrieben.
- Absender ist immer der Eigentümer laut Objektakte.

## Abschluss
LOG-Eintrag, neue Fristen in `FRISTEN.md`, `dashboard.json` aktualisieren (Skill `huski-dashboard`).
