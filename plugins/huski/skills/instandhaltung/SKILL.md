---
name: instandhaltung
description: Verwenden bei Schadensmeldungen, Reparaturen, Wartungen, Prüfterminen, Handwerkerangeboten oder wenn der Instandhaltungsplan aktualisiert werden soll. Gilt für Wohn- und Gewerbeimmobilien.
---

# instandhaltung

Es gelten die `huski-grundregeln`. Prüfe zuerst in der Objektakte die Nutzungsart der betroffenen Einheit.

**Eingaben:** Meldung (Text/Fotos), Ort im Gebäude, ggf. Angebote/Kostenvoranschläge, `06_Instandhaltung/Instandhaltungsplan.xlsx`.

**Ablauf:**
1. **Erfassen:** Was, wo (Einheit/Gemeinschaftsfläche), seit wann, gemeldet von, Fotos.
2. **Dringlichkeit einstufen:**
   - A, sofort (< 24 h): Gefahr für Personen, Wasser-/Gasaustritt, Heizungsausfall im Winter, Sicherheitsmängel (Brandschutz, Fluchtwege, Elektro), Einbruchschäden
   - B, kurzfristig (< 2 Wochen): Betriebseinschränkung beim Mieter
   - C, planbar: Verschleiß, Optik
3. **Zuständigkeit klären:** laut Mietvertrag Vermieter (Dach und Fach, Gemeinschaftsflächen, Haustechnik) oder Mieter (Instandhaltung innerhalb der Mietfläche, Kleinreparaturen, Schönheitsreparaturen, falls wirksam übertragen). Vertragsstelle zitieren. Unklarheit → markieren.
4. **Versicherung prüfen:** Gebäude-/Leitungswasser-/Sturm-/Glas-/Haftpflichtversicherung laut Objektakte. Wenn möglich, Meldefrist der Versicherung nennen. Hinweis: Schaden dokumentieren, vor Reparatur Fotos.
5. **Mietminderungsrisiko** einschätzen, wenn die Nutzbarkeit eingeschränkt ist.
6. **Angebote:** ab 1.000 € netto mindestens zwei Angebote. Vergleichstabelle mit Leistungsumfang, Preis netto, Ausführungstermin, Gewährleistung.
7. **Steuerlich** vorab einordnen: Erhaltungsaufwand oder Herstellungskosten (Erweiterung, wesentliche Verbesserung über den ursprünglichen Zustand hinaus).
8. Instandhaltungsplan aktualisieren, Vorgangsordner anlegen `06_Instandhaltung/Schadensfälle/[JJJJ-MM_Thema]/`, ggf. Mieterschreiben über Skill **mieter-korrespondenz** (Ankündigung, Zugang).

**Wartungs- und Prüfkalender** (in den Instandhaltungsplan aufnehmen, was im Objekt vorhanden ist): Heizung/Feuerstätte (Wartung, Schornsteinfeger) · Feuerlöscher · Brandmelde-/Rauchabzugsanlagen · Sicherheitsbeleuchtung · Aufzug · Rolltore/kraftbetätigte Tore · Elektroprüfung · Trinkwasser (ggf. Legionellenprüfung) · Rückstauklappen/Hebeanlagen · Dachinspektion/Dachrinnen · Blitzschutz.

**Regeln:** Bei Stufe A zuerst die Sofortmaßnahme nennen (absperren, Notdienst), dann alles Weitere. Aufträge nur nach Freigabe.

**Ausgabe:** Vorgangsblatt (Meldung, Stufe, Zuständigkeit, Versicherung, Maßnahme, Kosten, Termin), ggf. Mieterschreiben, Einträge in Instandhaltungsplan und FRISTEN.md, LOG-Eintrag.

**Spalten Instandhaltungsplan:** Bauteil/Anlage · Ort · Maßnahme · Intervall · letzte Durchführung · nächste Fälligkeit · Dienstleister · Kosten zuletzt · umlagefähig ja/nein · Status.

## Unterschiede Wohnen / Gewerbe
- **Wohnen:** Kleinreparaturklauseln nur wirksam mit Betragsgrenzen. Schönheitsreparaturen nur bei wirksamer Klausel. Bei erheblichen Mängeln Mietminderung kraft Gesetzes (§ 536 BGB) beachten. Modernisierungen (statt Erhaltung) brauchen eine Ankündigung nach § 555c BGB, das ist ein eigenes Thema, „→ Anwalt prüfen“. Rauchwarnmelder-Wartung nach Landesbauordnung.
- **Gewerbe:** wie oben beschrieben.

## Abschluss
LOG-Eintrag, neue Fristen in `FRISTEN.md`, `dashboard.json` aktualisieren (Skill `huski-dashboard`).
