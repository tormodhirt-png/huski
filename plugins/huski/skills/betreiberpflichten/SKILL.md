---
name: betreiberpflichten
description: Verwenden für gesetzliche Pflichten des Vermieters rund um Sicherheit und Heizkosten – Rauchwarnmelder, Verkehrssicherung (Winterdienst, Bäume), Prüf- und Wartungstermine, Heizkostenabrechnung nach Verbrauch, CO₂-Kostenaufteilung, Energieausweis. Wohnen und Gewerbe.
---

# Betreiberpflichten

Es gelten die `huski-grundregeln`. Zuständig im Dashboard: **Fristenwächter**. Er prüft monatlich, welche Pflichten je Objekt fällig sind, und trägt sie als Fristen ein. Pflichten unterscheiden sich nach Bundesland und Gebäude; bei Unsicherheit als offenen Punkt „prüfen lassen“ markieren und Skill `mietrecht-aktuell` nutzen. Keine Rechtsberatung.

## Bei der Einrichtung je Objekt erfassen
Bundesland, Gebäudeart (Einfamilienhaus, Mehrfamilienhaus, Eigentumswohnung, Gewerbe), Heizungsart und Baujahr der Heizung, Warmwasser zentral/dezentral, Aufzug, Bäume/Grundstück, wer Winterdienst macht (Vermieter, Mieter per Vertrag, Dienstleister, WEG).

## Pflichten-Katalog (je nach Objekt)
- **Rauchwarnmelder:** in Wohnungen Pflicht (Landesrecht); Einbau und Wartung meist beim Eigentümer. Jährliche Funktionsprüfung als Frist; Nachweis ablegen.
- **Verkehrssicherung:** Winterdienst und Reinigung (wer ist zuständig, ist es vertraglich übertragen?), Baumkontrolle, Beleuchtung, lose Teile an Fassade/Dach.
- **Heizung und Abgas:** Schornsteinfeger-Termine, Heizungswartung, Hinweise zum Gebäudeenergiegesetz bei alten Heizungen (nur als Prüfpunkt).
- **Heizkostenabrechnung** (bei zentraler Heizung): Abrechnung nach Verbrauch über einen Messdienst; bei fernablesbaren Zählern monatliche Verbrauchsinformation an die Mieter. HusKI prüft, ob die Abrechnung des Messdienstes vollständig ist, und übernimmt sie in die Nebenkostenabrechnung.
- **CO₂-Kostenaufteilung** (bei Öl, Gas, Fernwärme aus fossilen Quellen): Wohnen nach Stufenmodell je CO₂-Ausstoß pro m², Gewerbe in der Regel hälftig. Werte aus der Brennstoffrechnung bzw. Heizkostenabrechnung übernehmen und in der Nebenkostenabrechnung ausweisen.
- **Energieausweis:** Gültigkeit (10 Jahre) prüfen; bei Neuvermietung Pflicht (Skill `mieterwechsel`).
- **Trinkwasser:** Legionellenprüfung nur in bestimmten Fällen (große zentrale Warmwasseranlage und gewerbliche Abgabe) – als Prüfpunkt, nicht pauschal.
- **Gewerbe zusätzlich:** Brandschutz (Feuerlöscher, Fluchtwege nach Vertrag/Behörde), Aufzug und Elektroprüfungen, soweit der Vermieter zuständig ist.
- **Eigentumswohnung:** Vieles erledigt die WEG-Verwaltung (Gemeinschaftseigentum). HusKI trennt sauber: Pflichten der Verwaltung → Skill `weg-verwaltung`, Pflichten in der Wohnung → hier.

## Abschluss
Fristen in `FRISTEN.md`, Nachweise in `01_Objekt/Pflichten/`, LOG-Eintrag, `dashboard.json` (Agent Fristenwächter, Aufgaben mit `zustaendig`).
