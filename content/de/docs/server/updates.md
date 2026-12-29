---
title: Updates
description: Aktualisiere NeoPBX mit Docker, der nativen Installation oder dem VM-Image auf eine neue Version und prüfe ihre Dateien mit dem Release-Schlüssel.
order: 16
---

::: no-release
NeoPBX ist noch nicht veröffentlicht. Ein Entwicklungsstand wird aus einem neueren Checkout aktualisiert: siehe [Einstellungen und Updates anwenden](/docs/server/docker-maintenance#apply-settings-and-updates) für Docker und [Dienste verwalten und aktualisieren](/docs/server/native-install#manage-and-update-the-services) für die native Installation.
:::

::: release
Die neueste Version ist {{VERSION}}. Der Server sucht selbst nach neuen Versionen und zeigt sie unter Einstellungen > Sicherung und Updates, auf der Seite System im Reiter Updates.

## Docker {#docker}

### Im Browser {#in-the-browser}

Auf einem Linux-Host mit systemd richtet `neopbx-docker.sh` bei der Installation und beim Update die Host-Units `neopbx-docker-update.path` und `neopbx-docker-update.service` ein und aktiviert sie (und entfernt sie bei der Deinstallation). Ist die Host-Unit aktiv, zeigt die Updates-Seite **&lt;Version&gt; installieren** statt eines Shell-Befehls, verfolgt den Fortschritt live über den Neustart des Containers hinweg und bietet nach einem Update **Zurück zu &lt;Version&gt;** an.

Der Container bindet niemals `/var/run/docker.sock` ein. Stattdessen schreibt der Server die Anforderung in `request.json` im Ordner `updates/` unter dem bestehenden Bind-Mount `/var/lib/neopbx` (auf dem Host `<data-root>/neopbx/updates/request.json`, wobei `<data-root>` standardmäßig `/opt/neopbx/data` ist). Das löst `neopbx-docker-update.path` aus und startet `neopbx-docker-update.service`, der auf dem Host `neopbx-docker.sh run-update-request` ausführt.

Der Host-Dienst prüft die Anforderung streng und ruft das Verwaltungsskript auf:

- **&lt;Version&gt; installieren:** führt `neopbx-docker.sh update --release <version> --yes` aus. Das Skript prüft `SHA256SUMS.sig` mit dem Release-Schlüssel des Hosts sowie die Image-Digests, sichert die Daten vor dem Austausch des Server-Containers, meldet den Fortschritt live über den Neustart hinweg und kehrt automatisch zurück, wenn der neue Server seine Zustandsprüfung nicht besteht. Asterisk wird nur neu erstellt, wenn kein Gespräch läuft, damit laufende Gespräche bestehen bleiben.
- **Zurück zu &lt;Version&gt;:** führt `neopbx-docker.sh rollback --yes` aus. Das Skript stellt das vorige Server-Image und die Datenbanksicherung von vor dem letzten Update wieder her. Alles, was seit diesem Update geändert wurde, geht verloren, und laufende Gespräche enden.

### Auf dem Host und bei eigenem Compose {#from-the-host-and-custom-compose}

Ohne systemd auf dem Host überspringt der Installer die Host-Units sauber. Auf einem Host ohne systemd, bei einem eigenen Docker-Compose-Setup ohne `neopbx-docker.sh` oder bei einer älteren Installation vor dem ersten Update auf eine Version mit Update-Dienst zeigt die Updates-Seite stattdessen den Befehl an. Für {{VERSION}} führst du auf dem Host aus:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh update --release {{VERSION}}
```

Das Verwaltungsskript prüft die Dateien der Version mit dem Release-Schlüssel, den es hat, sichert die Daten und holt die neuen Images. Auf einem Host mit systemd richtet ein einmaliges Update mit diesem Befehl auch `neopbx-docker-update.path` und `neopbx-docker-update.service` für künftige Updates im Browser ein. Asterisk ersetzt es nur, wenn kein Anruf läuft. Zurück zur Version davor auf dem Host:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh rollback
```

## Die native Installation und das VM-Image {#the-native-install-and-the-vm-image}

Wähle auf der Updates-Seite **&lt;Version&gt; installieren**. Der Server übergibt das Update an einen Systemdienst, der die Version herunterlädt, prüft, den Server austauscht und zur Version davor zurückkehrt, wenn die neue nicht startet. Das VM-Image aktualisiert dabei auch seine Systempakete und sichert vorher die Daten.

Ein Update aus der Konsole lässt das laufende Asterisk einer nativen Installation in Ruhe. Der neueste Asterisk-Build kam mit 1.3.0, und 1.4.0 nutzt ihn auch. Ist deiner älter, meldet die Admin-Startseite **Dieses Asterisk ist nicht der Build, den dieser Server erwartet**. Spiele den neuen in einem ruhigen Moment ein, denn Gespräche enden, wenn Asterisk ersetzt wird:

```bash
sudo bash /opt/neopbx/neopbx.sh update --download
```

### Zurück bei einer nativen Installation {#go-back-on-a-native-install}

Mit SQLite behält ein Update die Datenbank von davor 14 Tage lang. So kehrst du mit dieser Datenbank zur Version davor zurück:

```bash
sudo bash /opt/neopbx/neopbx.sh rollback --with-database
```

Alles seit dem Update geht verloren: Einstellungen, Konten, die Anrufliste und die Einträge neuer Aufnahmen, Voicemails und Faxe. Der Befehl sagt das und fragt vorher nach. Startet die Version davor nicht, läuft die neuere mit all ihren Daten weiter.

Ohne `--with-database` bleibt die jetzige Datenbank. Das geht nur, wenn die Version davor sie öffnen kann. Kann sie das nicht, ändert sich nichts, und der Befehl sagt, was stattdessen hilft.

Bricht ein Rollback ab, zum Beispiel durch einen Stromausfall, holst du die neueste Datenbank so zurück:

```bash
sudo bash /opt/neopbx/neopbx.sh rollback --undo
```

Steht auf der Startseite der Verwaltung danach **Dieses Asterisk ist nicht der Build, den dieser Server erwartet**, installierst du den richtigen so:

```bash
sudo bash /opt/neopbx/neopbx.sh update --download
```

Von einer PostgreSQL-Datenbank behält ein Update keine Kopie. [Sichere sie](/docs/server/backup), bevor du aktualisierst.

## Kubernetes {#kubernetes}

Eine [Kubernetes-Installation](/docs/server/kubernetes) aktualisiert sich nicht über die Konsole. Aktualisiere sie auf dem Host mit Helm und deiner Values-Datei. Updates, die den Pod ersetzen, unterbrechen laufende Gespräche.

## Gespräche während eines Updates {#calls-during-an-update}

Ein Update startet den Server neu, nicht Asterisk, daher gehen laufende Gespräche weiter: Gespräche an Tischtelefonen bleiben bestehen, und Gespräche im Web-Telefon und in den Apps gehen über den SIP-Keeper weiter. Asterisk wird nur ersetzt, wenn kein Gespräch läuft. Laufen Gespräche, behält das VM-Image seinen Asterisk-Build bis zum nächsten Update, und das Docker-Verwaltungsskript erstellt Asterisk nur neu, wenn es sicher ist, dass kein Gespräch läuft. Die Bestätigung auf der Updates-Seite sagt dasselbe.

## Eine Version prüfen {#check-a-release}

Jede Version enthält `SHA256SUMS`, die SHA-256 jeder Datei, und `SHA256SUMS.sig`, deren Signatur mit dem Release-Schlüssel von NeoPBX. Der Installer und der Server prüfen beides, bevor sie eine Datei verwenden. Um einen Download selbst zu prüfen, speichere den Schlüssel als `release-key.pub`:

```text
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAQFt6U8jEDRTL3/8aPE20bzftW8H5i4O0rSdeSU2tsaY=
-----END PUBLIC KEY-----
```

Prüfe dann die Signatur und die heruntergeladenen Dateien daneben:

```bash
openssl pkeyutl -verify -pubin -inkey release-key.pub -rawin -in SHA256SUMS -sigfile SHA256SUMS.sig
sha256sum -c SHA256SUMS --ignore-missing
```

Die Version der Desktop-App enthält `manifest.json` mit der SHA-256 jedes Pakets und `manifest.json.sig`, signiert mit demselben Schlüssel. Die App prüft beides, bevor sie ein Update installiert.
:::
