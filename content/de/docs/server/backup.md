---
title: Sichern und wiederherstellen
description: Erstelle, plane und kopiere Sicherungen und stelle sie auf einer passenden Installation wieder her.
order: 8
---

Öffne **Einstellungen** → **Sicherungen**. Eine Sicherung enthält die Datenbank, eigene Asterisk-Dateien bei eingeschaltetem Asterisk und hochgeladene Ansagen. Mit einer Passphrase kann sie auch das Servergeheimnis, Zertifikate und die Einstellungsdatei enthalten, wenn der Server diese Datei lesen kann.

![Sicherungsfunktionen in der Konsole](shot:server-backups)

## Sicherungen erstellen und planen {#make-and-schedule-backups}

Wähle **Jetzt sichern**. Vergib einen Namen und für eine Sicherung mit Schlüsseln eine Passphrase mit mindestens 12 Zeichen. Bewahre die Passphrase getrennt auf. Lege unter **Zeitplan** fest, wann NeoPBX sichert und wie viele geplante Sicherungen es behält oder wann sie ablaufen. Ist der Server aus, entfällt der geplante Lauf. Die Aufbewahrungsregeln geplanter Sicherungen lassen manuelle Sicherungen und Sicherheitskopien bestehen.

Unter **Ziele** fügst du einen beschreibbaren Serverordner, ein SFTP-Ziel oder S3-kompatiblen Speicher hinzu. Prüfe bei SFTP den angezeigten Hostschlüssel, bevor du ihm vertraust. Bewahre eine Kopie außerhalb des Servers auf, wenn du nach einem Verlust des Servers wiederherstellen willst.

## Eine Sicherung wiederherstellen {#restore-a-backup}

Wähle die Sicherung aus der Liste oder nutze **Sicherung hochladen…**. Wähle im Menü der Sicherung die Wiederherstellung und gib bei Bedarf die Passphrase ein. NeoPBX prüft die Datei und macht auf einem Server mit Konten zuerst eine Sicherheitskopie. Bei der Wiederherstellung aus der Konsole startet der Server neu. Danach melden sich alle mit den Konten und Passwörtern aus der Sicherung an.

Stelle SQLite in SQLite und PostgreSQL in PostgreSQL wieder her. Für eine unverschlüsselte Sicherung ohne Schlüssel auf einem anderen Rechner brauchst du das alte Servergeheimnis, um gespeicherte Anmeldedaten zu lesen. Eine gesicherte Einstellungsdatei wird zum Vergleich separat abgelegt. So behält der Zielrechner seine aktuellen Pfade und Netzwerkeinstellungen.

## Eine Docker-Installation mit Einstellungen sichern {#back-up-a-docker-installation-with-its-settings}

Das Docker-Verwaltungsskript kann die Umgebungsdatei des Hosts einbeziehen, wenn du eine Passphrase setzt. Ersetze `<passphrase-file>` durch den Pfad zur Datei mit deiner Sicherungspassphrase.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh backup --passphrase-file <passphrase-file>
```

Für Befehle über die API siehe die [Befehlsreferenz für Sicherungen](/docs/command-line/reference/backups). Lokale Befehle zur Wiederherstellung stehen in den [Sicherungsanweisungen des Servers](https://github.com/neo-stk/neopbx/blob/main/docs/backup.md#on-the-server).
