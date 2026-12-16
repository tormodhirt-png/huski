---
name: huski-dashboard
description: Erstellt und aktualisiert das HusKI-Dashboard eines Vermieters – ein Dashboard für alle Objekte, im Corporate Design von True Nordic, mit Auswahl nach Objekt und Mietvertrag, animiertem Fluss Quellen → Agenten → Ergebnisse und Aufriss je Ergebnis. Verwenden bei „Dashboard“, „Wie steht es?“, „Übersicht“ und am Ende jeder HusKI-Aufgabe.
---

# HusKI-Dashboard

Das Dashboard sieht bei jedem Vermieter **gleich aus** und zeigt **alle Objekte** in einer Ansicht. Inhalt und Darstellung sind getrennt:
- **Daten:** `HusKI/dashboard.json` (eine Datei für alle Objekte, im Wurzelordner der Ablage). Jede HusKI-Aufgabe aktualisiert sie, siehe Grundregeln, Abschnitt 5.
- **Darstellung:** die feste Vorlage `templates/dashboard.html` aus diesem Plugin. **Nur den JSON-Inhalt im Block `<script id="data">` ersetzen**, nichts an Aufbau, CSS oder Skript ändern. Ergebnis als `HusKI/dashboard.html` speichern und als Seite (Artefakt) anzeigen. Wenn der HusKI-Dienst verbunden ist, stattdessen dessen Dashboard-Ansicht.

## Datenmodell `dashboard.json`
Das Beispiel in `templates/dashboard.html` ist die verbindliche Referenz. Kurzform:
- `stand`, `vermieter` (Vorname für die Begrüßung)
- `objekte[]`: `id`, `kurzname`, `ort`, `nutzung` (Wohnen|Gewerbe|gemischt), `einheiten`,
  `mieter[]` (`id`, `name`, `einheit`, `miete`, `nk`, `beginn`, `ende`, `naechste_anpassung`),
  `zahlungen` (`monat`, `je_mieter[]`: `mieter`, `soll`, `ist`, `status` bezahlt|teilweise|offen),
  `aufgaben[]` (`titel`, `faellig`, `status` offen|wartet|erledigt, `prioritaet` hoch|normal, optional `mieter`, `agent`),
  `fristen[]` (`titel`, `datum`, optional `mieter`), `neue_belege`
- `quellen[]`: `name`, `art` (mail|ordner|bank|kalender), `status` **aktiv|ausstehend**, `info`
- `agenten[]`: `name`, `rolle`, `aufgaben[]` (2–3 Routinesätze), `rhythmus`, `status` aktiv|geplant|bereit, `letzter_lauf`, `ergebnis`, `quellen[]` (Namen), `liefert[]` (Ergebnis-Schlüssel)
- `ergebnisse{}` mit festen Schlüsseln `entwuerfe`, `belege`, `monat`, `instand`, `nk`, `anlagev`; je `name` (mit Zeitraum, z. B. „Belege Dezember“), `unter`, `eintraege[]` mit `objekt`, optional `mieter`, und den Feldern aus dem Beispiel (z. B. `betrag`/`kostenart` bei Belegen, `kosten`/`voraus` bei Nebenkosten, `einnahmen`/`posten` bei Anlage V)

Regeln: Jeder Eintrag trägt `objekt` (und `mieter`, wenn er einen Mietvertrag betrifft), damit die Auswahl filtern kann. Keine Konto-, Ausweis- oder Steuernummern. Beträge als Zahl in Euro.

## Was die Vorlage zeigt
1. **Kopf** im True-Nordic-Stil (Nordlicht-Himmel, Berge, Logo, HusKI): Begrüßung, Kurzlage, Auswahl **Alle Objekte → Objekt → Mietvertrag**, Mieteingang des Monats
2. **So arbeitet HusKI für dich:** animierter Fluss **Quellen** (aktiv grün / ausstehend mit roter Laterne) → **Agenten** (Name, Rolle, Routine, Status) → **Ergebnisse** (Name, Anzahl). Antippen hebt Verbindungen hervor und öffnet den Aufriss
3. **Aufriss:** feine Aufschlüsselung des angetippten Elements (z. B. Belege nach Kostenart, Nebenkosten je Mieter mit Nachzahlung/Guthaben, Anlage V je Objekt, Routineaufgaben eines Agenten)
4. **Auf einen Blick:** offene Punkte, Fristen 60 Tage, Rückstand, neue Belege – gefiltert nach Auswahl
5. **Deine Objekte** bzw. **Mietverträge** bzw. **Mietvertrag** (je nach Auswahlebene)
6. **Offene Punkte** und **Mieteingänge**

## Gestaltung
Corporate Design von True Nordic (wie truenordic.de): Schrift Schibsted Grotesk, Tinte `#0C1029`, Nordlicht-Mint `#04D9A6` / `#00876A`, Linien `#E2E7ED`, Flächen `#EEF4F7`, Himmelsverlauf mit Mint, Violett und Blau. Nicht abändern; Änderungen am Design nur im Plugin-Repository.
