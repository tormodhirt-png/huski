# HusKI für Mac

Optionale Ergänzung zum HusKI-Plugin für alle, die **Apple Mail** (auch mit iCloud-, T-Online- oder anderen Konten) und **Apple Kalender** nutzen. Mit Gmail oder Outlook brauchst du sie nicht.

## Installieren
1. [HusKI-fuer-Mac.mcpb herunterladen](https://github.com/truenordic/huski/raw/main/mac/HusKI-fuer-Mac.mcpb)
2. Die Datei doppelklicken. Die Claude-App öffnet sich und zeigt „HusKI für Mac“. Auf **Installieren** klicken. Die Voreinstellungen passen; optional kannst du Accounts sperren, die HusKI nie öffnen soll (z. B. Familienpostfächer).
3. Beim ersten Zugriff fragt macOS, ob Claude „Mail“ und „Kalender“ steuern darf. Mit **OK** bestätigen. Das passiert nur einmal.

## Was HusKI für Mac kann
- Mails lesen und durchsuchen, Anhänge in einen Ablageordner speichern
- neue Mails und Antworten als **Entwurf** ablegen, auch mit Anhängen – ohne offenes Fenster, daher auch in geplanten Aufgaben
- Termine anzeigen und anlegen

**Nicht möglich:** senden, löschen, verschieben, als gelesen markieren. Daten verlassen den Mac nur über die Unterhaltung mit Claude.

## Wenn etwas nicht klappt
- „macOS hat den Zugriff blockiert“: Systemeinstellungen → Datenschutz & Sicherheit → Automation → bei „Claude“ die Schalter für „Mail“ und „Kalender“ einschalten.
- Fragen an hello@truenordic.de

## Für Entwickler
Quellcode und Manifest in `huski-mac/`. Neu packen mit `npx @anthropic-ai/mcpb pack huski-mac HusKI-fuer-Mac.mcpb`. Lizenz: MIT.
