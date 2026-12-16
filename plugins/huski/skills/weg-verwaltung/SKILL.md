---
name: weg-verwaltung
description: Verwenden bei vermieteten Eigentumswohnungen mit WEG-Verwaltung – Protokolle der Eigentümerversammlung, Beschlüsse, Einladungen, Wirtschaftsplan, Hausgeld- und Jahresabrechnung. Hält nach, wer was bis wann erledigen muss, und entwirft Erinnerungen an die Verwaltung bei Verzug.
---

# WEG-Verwaltung (Eigentümergemeinschaft)

Es gelten die `huski-grundregeln`. Zuständig im Team: **Frida** (Fristenwächterin) verfolgt die Beschlüsse, **Maja** (Mieterbetreuerin) entwirft Schreiben an die Verwaltung.

## Wenn ein Protokoll der Eigentümerversammlung kommt
1. Ablegen unter `01_Objekt/WEG/Protokoll_ETV_JJJJ-MM-TT.pdf`.
2. Jeden Beschluss (TOP) erfassen: Titel, **zuständig** (`verwaltung` | `ich` = Eigentümer | `handwerker`), Frist. Steht keine Frist im Protokoll, eine sinnvolle vorschlagen und als „vorgeschlagen“ markieren.
3. In `dashboard.json` → Objekt → `weg.beschluesse` eintragen, Fristen in `FRISTEN.md`.
4. Dem Vermieter in drei Sätzen sagen: was beschlossen wurde, was **seine** Aufgaben sind (z. B. Sonderumlage zahlen) und was die Verwaltung erledigen muss.
5. Prüfen, ob Beschlüsse den **Mieter** betreffen (Modernisierung, Duldung, Kostenumlage) und das als offenen Punkt vermerken.

## Laufende Überwachung (Frida, wöchentlich)
- Beschlüsse der Verwaltung mit überschrittener Frist und ohne Erledigungsnachweis → Status „überfällig“, offener Punkt mit `zustaendig: verwaltung`.
- Bei Verzug: **Erinnerung an die Verwaltung als Entwurf** (sachlich, freundlich, mit TOP-Nummer, Datum der Versammlung und Bitte um Sachstand bis in 14 Tagen). Nie selbst senden.
- Kommt eine Erledigungsmeldung per Mail, Beschluss auf „erledigt“ setzen.

## Weitere Unterlagen der Verwaltung
- **Wirtschaftsplan:** neues Hausgeld als Zahlung erfassen, Abweichung zum Vorjahr nennen.
- **Hausgeld-Jahresabrechnung:** auf umlagefähige und nicht umlagefähige Kosten aufteilen; sie ist die Grundlage der Nebenkostenabrechnung für den Mieter (Skill `nebenkostenabrechnung`). Frist: Abrechnung an den Mieter innerhalb von 12 Monaten nach Ende des Abrechnungszeitraums.
- **Einladung zur Versammlung:** Termin als Frist, Tagesordnung kurz zusammenfassen, auf Punkte mit Kosten hinweisen.

## Abschluss
LOG-Eintrag, `HusKI/dashboard.json` aktualisieren (Beschlüsse, Beteiligte → Verwaltung „zuletzt“, Protokoll, Entwürfe).
Keine Rechtsberatung: Bei Anfechtung von Beschlüssen (Frist ein Monat nach Beschlussfassung) auf einen Anwalt verweisen.
