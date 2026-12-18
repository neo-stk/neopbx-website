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

Die Updates-Seite zeigt den Befehl mit der angebotenen Version. Für {{VERSION}} führst du auf dem Host aus:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh update --release {{VERSION}}
```

Das Verwaltungsskript prüft die Dateien der Version mit dem Release-Schlüssel, den es hat, sichert die Daten und holt die neuen Images. Asterisk ersetzt es nur, wenn kein Anruf läuft. Zurück zur Version davor:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh rollback
```

## Die native Installation und das VM-Image {#the-native-install-and-the-vm-image}

Wähle auf der Updates-Seite **&lt;Version&gt; installieren**. Der Server übergibt das Update an einen Systemdienst, der die Version herunterlädt, prüft, den Server austauscht und zur Version davor zurückkehrt, wenn die neue nicht startet. Das VM-Image aktualisiert dabei auch seine Systempakete und sichert vorher die Daten.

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
