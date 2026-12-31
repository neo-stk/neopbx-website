---
title: Updates
description: Aktualisiere NeoPBX mit Docker, der nativen Installation oder dem VM-Image auf eine neue Version und prüfe ihre Dateien mit dem Release-Schlüssel.
order: 16
---

::: no-release
NeoPBX ist noch nicht veröffentlicht. Ein Entwicklungsstand wird aus einem neueren Checkout aktualisiert: siehe [Einstellungen und Updates anwenden](/docs/server/docker-maintenance#apply-settings-and-updates) für Docker und [Dienste verwalten und aktualisieren](/docs/server/native-install#manage-and-update-the-services) für die native Installation.
:::

::: release
Die neueste Version ist {{VERSION}}. Der Server sucht selbst nach neuen Versionen und zeigt sie unter **Admin** → **Einstellungen** → **Sicherung und Updates** im Abschnitt **Updates** auf derselben Seite.

## Docker {#docker}

### Im Browser {#in-the-browser}

Auf einem Linux-Host mit systemd richtet `neopbx-docker.sh` bei der Installation und beim Update die Host-Units `neopbx-docker-update.path` und `neopbx-docker-update.service` ein und aktiviert sie (und entfernt sie bei der Deinstallation). Ist die Host-Unit aktiv, zeigt die Updates-Seite **&lt;Version&gt; installieren** statt eines Shell-Befehls, verfolgt den Fortschritt live über den Neustart des Containers hinweg und bietet nach einem Update **Zurück zu &lt;Version&gt;** an.

Der Container bindet niemals `/var/run/docker.sock` ein. Stattdessen schreibt der Server die Anforderung in `request.json` im Ordner `updates/` unter dem bestehenden Bind-Mount `/var/lib/neopbx` (auf dem Host `<data-root>/neopbx/updates/request.json`, wobei `<data-root>` standardmäßig `/opt/neopbx/data` ist). Das löst `neopbx-docker-update.path` aus und startet `neopbx-docker-update.service`, der auf dem Host `neopbx-docker.sh run-update-request` ausführt.

Der Host-Dienst prüft die Anforderung streng und ruft das Verwaltungsskript auf:

- **&lt;Version&gt; installieren:** führt `neopbx-docker.sh update --release <version> --yes` aus. Das Skript prüft `SHA256SUMS.sig` mit dem Release-Schlüssel des Hosts sowie die Image-Digests, sichert die Daten vor dem Austausch des Server-Containers, meldet den Fortschritt live über den Neustart hinweg und kehrt automatisch zurück, wenn der neue Server seine Zustandsprüfung nicht besteht. Asterisk wird nur neu erstellt, wenn kein Gespräch läuft, damit normale verbundene Gespräche weiterlaufen (wann Gespräche enden können, steht unter [Gespräche während eines Updates](#calls-during-an-update)).
- **Zurück zu &lt;Version&gt;:** führt `neopbx-docker.sh rollback --yes` aus. Das Skript stellt das vorige Server-Image und die Datenbanksicherung von vor dem letzten Update wieder her. Alles, was seit diesem Update geändert wurde, geht verloren, und laufende Gespräche enden.

### Auf dem Host und bei eigenem Compose {#from-the-host-and-custom-compose}

Ohne systemd auf dem Host überspringt der Installer die Host-Units sauber. Auf einem Host ohne systemd, bei einem eigenen Docker-Compose-Setup ohne `neopbx-docker.sh` oder bei einer älteren Installation vor dem ersten Update auf eine Version mit Update-Dienst zeigt die Updates-Seite stattdessen den Befehl an. Für {{VERSION}} führst du auf dem Host aus:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh update --release {{VERSION}}
```

Das Verwaltungsskript braucht `sudo`. Es prüft die Dateien der Version mit dem Release-Schlüssel, den es hat, sichert die Daten und holt die neuen Images. Enthält die Version einen Tippfehler, schlägt die Signatur fehl oder ist die Platte für die Sicherung vor dem Update voll, bricht es ab, ohne die Installation zu ändern. Auf einem Host mit systemd richtet ein einmaliges Update mit diesem Befehl auch `neopbx-docker-update.path` und `neopbx-docker-update.service` für künftige Updates im Browser ein. Asterisk ersetzt es nur, wenn kein Anruf läuft. Zurück zur Version davor auf dem Host:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh rollback
```

Das geht mit SQLite und PostgreSQL. Voicemail, Faxe und Aufnahmen, die beim Start des Updates ankamen, bleiben erhalten.

Der Weg zurück meldet alle ab, bei Docker und bei einer nativen Installation. Telefon-Apps klingeln erst wieder, wenn sich ihre Nutzer angemeldet haben. Sag ihnen vorher Bescheid. Widerrufene API-Token und deaktivierte Konten bleiben es.

## Die native Installation und das VM-Image {#the-native-install-and-the-vm-image}

Wähle auf der Updates-Seite **&lt;Version&gt; installieren**. Der Server übergibt das Update an einen Systemdienst, der die Version herunterlädt, prüft, den Server austauscht und zur Version davor zurückkehrt, wenn die neue nicht startet. Das VM-Image aktualisiert dabei auch seine Systempakete und sichert vorher die Daten.

Ein Update aus der Konsole lässt das laufende Asterisk einer nativen Installation in Ruhe. Bringt eine Version einen neuen Asterisk-Build mit, meldet die Admin-Startseite nach dem Update **Dieses Asterisk ist nicht der Build, den dieser Server erwartet**. Anrufe gehen weiter, aber Korrekturen aus dem neuen Build fehlen. Spiele den neuen in einem ruhigen Moment ein, denn Gespräche enden, wenn Asterisk ersetzt wird:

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

Von einer PostgreSQL-Datenbank behält ein Update keine Kopie. [Erstelle eine native Sicherung](/docs/server/backup#back-up-and-restore-a-native-installation), bevor du aktualisierst.

## Kubernetes {#kubernetes}

Eine [Kubernetes-Installation](/docs/server/kubernetes) aktualisiert sich nicht über die Konsole. Aktualisiere sie auf dem Host mit Helm und deiner Values-Datei. Updates, die den Pod ersetzen, unterbrechen laufende Gespräche.

## Gespräche während eines Updates {#calls-during-an-update}

Ein Update startet den Server neu, nicht Asterisk. Normale verbundene Gespräche laufen weiter: Gespräche an Tischtelefonen bleiben bestehen, und Gespräche im Web-Telefon und in den Apps gehen über den SIP-Keeper weiter. Wer in einem Menü oder in einem Anrufablauf bei einem Schritt zum Abspielen, für ein Menü, für eine Eingabe oder zum Auflegen ist, hört die Ansage noch einmal von vorn und kann danach seine Tasten drücken.

Ein Gespräch kann während eines Updates trotzdem enden, wenn es sich in einem Anrufablauf bei einem einmaligen Schritt befindet (Anfrage, Nachschlagen, Mail oder Nachricht, Aufzeichnung, Spracherkennung, Frage nach dem Einverständnis, Discord-Kanal oder ein Schritt, der Variablen setzt), in einem verschachtelten Ablauf aus einem anderen Ablauf, in einem Ablauf nach einem weitergeleiteten Gespräch, in einem Testanruf eines Entwurfs oder in einem Ablauf, dessen Variablen mehr als 64 kB belegen. Warte ab, bis solche Gespräche beendet sind, bevor du aktualisierst. Notrufe bleiben immer bestehen. An [entfernten Standorten](/docs/server/remote-sites#update-the-gateway) verlieren Gespräche den Ton, wenn der Server oder das Gateway neu startet.

Asterisk selbst wird nur ersetzt, wenn kein Gespräch läuft (außer mit `--force`, was laufende Gespräche beendet). Laufen Gespräche, behält das VM-Image seinen Asterisk-Build bis zum nächsten Update, und das Docker- und das native Verwaltungsskript ersetzen Asterisk nur, wenn sie sicher wissen, dass kein Gespräch läuft. Die Bestätigung auf der Updates-Seite sagt dasselbe.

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
