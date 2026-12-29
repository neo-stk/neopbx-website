---
title: Native Installation unter Linux
description: Installiere Server und Asterisk als systemd-Dienste und verwalte Aktualisierungen ohne Docker.
order: 10
---

Verwende das native Installationsskript auf Debian oder Ubuntu mit amd64 oder arm64 und systemd. Das Skript lehnt eine vorhandene NeoPBX-Installation oder ein Asterisk aus der Distribution ab. Halte die benötigten [Ports](/docs/development/ports) frei.

::: release
## Eine Version installieren {#install-a-release}

Lade den Installer der Version herunter und starte ihn mit `--native`. Er prüft die Signatur der Version, lädt dann die Server-Binärdatei, den Asterisk-Build und die Soundpakete, die diese Version festlegt, und prüft jede Datei.

```bash
curl -fsSLO https://github.com/neo-stk/neopbx/releases/download/v{{VERSION}}/install.sh
sudo bash install.sh --native --release {{VERSION}}
```
:::

## Aus einem Checkout installieren {#install-from-a-checkout}

Führe diesen Befehl im Produkt-Checkout aus. Das Skript lädt das festgelegte Serverprogramm, das Asterisk-Archiv und die Soundpakete herunter und prüft ihre Prüfsummen.

```bash
sudo install/install.sh --native --download
```

Wenn du die passenden Dateien schon hast, lege Serverprogramm, Asterisk-Archiv und Prüfsummendateien in dasselbe Verzeichnis. Lege bei Bedarf die Soundpakete in dessen Unterordner sounds. Ersetze `<artifact-directory>` durch den Pfad zum Verzeichnis mit den Installationsdateien.

```bash
sudo install/install.sh --native --from <artifact-directory>
```

Das Skript startet Server und Asterisk als getrennte Dienste. Verwende die Passwortdatei unter `/var/lib/neopbx/first-owner-password` für die [erste Anmeldung](/docs/getting-started/first-sign-in). Eine neue native Installation stellt HTTPS auf Port 443 mit einem selbst signierten Zertifikat bereit, leitet Port 80 auf HTTPS weiter und bindet einfaches HTTP (Port 3376) an Loopback (`127.0.0.1`). Ältere Installationen behalten ihre bisherigen Einstellungen. Ein vertrauenswürdiges Zertifikat oder einen Reverse Proxy richtest du unter [Zertifikate und HTTPS](/docs/server/certificates) ein.

## Dienste verwalten und aktualisieren {#manage-and-update-the-services}

Die Servereinstellungen stehen in `/etc/neopbx/neopbx.env`. Die Serverdaten liegen unter `/var/lib/neopbx`, Ansagen und Musik unter `/var/lib/neopbx-media`. Asterisk nutzt außerdem `/etc/asterisk`, `/var/lib/asterisk` und `/var/spool/asterisk`. Verwende für den Umzug auf einen anderen Server eine [NeoPBX-Sicherung](/docs/server/backup). Starte den Server nach einer Änderung der Umgebungsdatei neu.

```bash
sudo systemctl restart neopbx-server
```

Das native Verwaltungsskript zeigt beide Dienste, ihren Zustand und laufende Anrufe in Asterisk.

```bash
sudo bash /opt/neopbx/neopbx.sh status
```

Das Skript kann die Dienste auch starten, stoppen, aktualisieren, ein Rollback durchführen und Protokolle anzeigen. Es tauscht Asterisk normalerweise nur aus, wenn keine Gespräche laufen. Bei SQLite behält es vor dem Update eine Kopie der Datenbank. [Sichere PostgreSQL nativ](/docs/server/backup#back-up-and-restore-a-native-installation) vor einer Aktualisierung. Wie du zur Version davor zurückkehrst, steht unter [Zurück bei einer nativen Installation](/docs/server/updates#go-back-on-a-native-install).
