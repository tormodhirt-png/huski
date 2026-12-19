# HusKI Mail

Optionale Ergänzung zum HusKI-Plugin für Postfächer bei **WEB.DE, GMX, T-Online, iCloud, Posteo, mail.de, freenet** oder einer **eigenen Domain** (IONOS, Strato …). Läuft auf Mac und Windows, egal welches Mailprogramm du nutzt. Mit Gmail oder Outlook.com brauchst du sie nicht, dafür gibt es fertige Konnektoren in Claude.

## Vorbereiten (einmalig, 2 Minuten)
- **WEB.DE / GMX:** im Browser anmelden → Einstellungen → POP3/IMAP Abruf → „POP3 und IMAP Zugriff erlauben“ anhaken.
- **T-Online:** E-Mail-Center → Einstellungen → Passwörter → E-Mail-Passwort anlegen. Dieses Passwort verwenden, nicht das Login-Passwort.
- **iCloud:** account.apple.com → Anmeldung und Sicherheit → App-spezifische Passwörter → neues Passwort erzeugen.
- **Eigene Domain:** IMAP-Server aus der Hilfe des Anbieters notieren, z. B. imap.ionos.de oder imap.strato.de.

## Installieren
1. [HusKI-Mail.mcpb herunterladen](https://github.com/truenordic/huski/raw/main/mail/HusKI-Mail.mcpb)
2. Datei doppelklicken, in der Claude-App **Installieren** wählen.
3. Mailadresse und Passwort eintragen (bei eigener Domain auch den IMAP-Server). Fertig.

## Was HusKI Mail kann
Ordner und Nachrichten lesen und durchsuchen, Anhänge speichern, neue Mails und Antworten als **Entwurf** im Entwürfe-Ordner deines Postfachs ablegen – auch mit Anhängen, Schrift standardmäßig Arial. Den Entwurf siehst du danach im Browser, auf dem Handy und im Mailprogramm.

**Nicht möglich:** senden, löschen, verschieben, markieren. Lesen ändert den Gelesen-Status nicht. Das Passwort bleibt verschlüsselt auf deinem Computer und geht nur an den Mailserver deines Anbieters.

## Für Entwickler
Quellcode in `huski-mail/src`. Bauen und packen: `cd huski-mail && npm install && npm run pack`. Lizenz: MIT.
