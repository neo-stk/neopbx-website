---
::: release
title: NeoPBX installieren
description: Installiere eine Version von NeoPBX unter Linux mit Docker Compose, nativ oder als VM-Image, oder baue es aus einem Checkout.
:::
::: no-release
title: Einen Entwicklungsstand installieren
description: Baue NeoPBX aus einem Checkout und installiere es unter Linux mit Docker Compose.
:::
order: 1
---

::: release
NeoPBX {{VERSION}} läuft unter Debian 12 oder 13 oder Ubuntu 22.04 oder 24.04, auf amd64 oder arm64. Gib vorher die [Ports von NeoPBX](/docs/development/ports) frei. Der Installer prüft die Signatur der Version und jede Datei, die er verwendet, bevor er etwas ändert, und bietet an, Docker zu installieren, wenn es fehlt.

## Eine Version installieren {#install-a-release}

So installierst du die neueste stabile Version.

```bash
curl -fsSL https://neopbx.org/install | sudo bash
```

Optionen für den Installer stehen hinter `-s --`. So installierst du eine bestimmte Version:

```bash
curl -fsSL https://neopbx.org/install | sudo bash -s -- --release {{VERSION}}
```

Er legt NeoPBX in `/opt/neopbx` ab, startet den Server, Asterisk und zwei SIP-Keeper als vier Container (aus zwei Images) und nennt die Adresse der Konsole und wo die Passwortdatei des ersten Inhabers liegt. Weiter geht es mit der [ersten Anmeldung](/docs/getting-started/first-sign-in).

Ohne Docker hilft die [native Installation](/docs/server/native-install). Für Proxmox VE, VMware, Hyper-V oder VirtualBox gibt es das [VM-Image](/docs/server/vm-image). Die [Download-Seite](/de/download/) nennt alle Wege mit den Dateien der neuesten Version.

## Einen Entwicklungsstand installieren {#install-a-development-build}

Ein Entwicklungsstand ist der Stand von main, zum Testen.
:::

::: no-release
NeoPBX ist noch nicht veröffentlicht.
:::
Mit einem Entwicklungsstand kannst du [über Asterisk telefonieren](/docs/phone-system), das [Web-Telefon](/docs/web-caller) verwenden, [Tischtelefone provisionieren](/docs/server/provisioning), [Zertifikate verwalten](/docs/server/certificates) und [Sicherungen erstellen](/docs/server/backup). Die Konsole unterstützt auch Single Sign-on, Anmeldung über einen Verzeichnisdienst, Passkeys und Mailversand. Verwende den Entwicklungsstand zum Testen.

Diese Seite verwendet Docker Compose. Du kannst NeoPBX auch [nativ unter Linux installieren](/docs/server/native-install) oder [mit dem Helm-Chart betreiben](/docs/server/kubernetes).

## Linux-Host vorbereiten {#prepare-a-linux-host}

Verwende Debian 12 oder 13 oder Ubuntu 22.04 oder 24.04 auf amd64 oder arm64. Alle vier Container nutzen das Netz des Hosts. Halte die [Ports von NeoPBX](/docs/development/ports) für die Installation frei.

Baue die Images auf einem Rechner mit Docker. Der Zielhost braucht Docker Engine ab 25, das Compose-Plugin ab 2.24 und curl. Das Installationsskript bietet an, fehlende Programme zu installieren. Du kannst die Images auf einem anderen Linux-Rechner mit gleicher Architektur bauen und die Image-Archive und den Ordner install aus dem Checkout auf den Zielhost kopieren.

## Images bauen und speichern {#build-and-save-the-images}

Klone das Produkt-Repository mit seinen Submodulen und wechsle in den Checkout.

```bash
git clone --recurse-submodules https://github.com/neo-stk/neopbx.git
```

```bash
cd neopbx
```

Wenn du schon ohne Submodule geklont hast, hole sie vor dem Bauen nach, damit `web-ui/kit` vorhanden ist:

```bash
git submodule update --init --recursive
```

Baue das Server-Image mit dem Tag aus dem Checkout.

```bash
docker build -f docker/Dockerfile -t "ghcr.io/neo-stk/neopbx:$(cat VERSION)" .
```

Hole in derselben Shell das passende Asterisk-Image. Das Skript nutzt eine lokale Kopie, lädt das Image herunter oder baut es aus dem Quellcode.

```bash
asterisk=$(docker/asterisk/get.sh)
```

Lege den Zielordner an und speichere beide Images.

```bash
mkdir -p images
```

```bash
docker save -o images/server.tar "ghcr.io/neo-stk/neopbx:$(cat VERSION)"
```

```bash
docker save -o images/asterisk.tar "$asterisk"
```

## NeoPBX starten {#start-neopbx}

Starte das Installationsskript aus dem Checkout oder aus dem Verzeichnis mit den kopierten Ordnern install und images. Gib `--load-unchecked-images` für selbst gebaute Archive an, weil `docker save` keine signierten Prüfsummen erzeugt. Für heruntergeladene Release-Archive legst du `SHA256SUMS` und `SHA256SUMS.sig` daneben und lässt das Flag weg.

```bash
sudo install/install.sh --images-from images --load-unchecked-images
```

Das Skript prüft den Host, lädt die Images und startet die vier Container (Server, Asterisk und zwei SIP-Keeper). Es legt die Compose-Datei, die Einstellungen und das Verwaltungsskript standardmäßig in `/opt/neopbx` ab. Es zeigt die Adresse der Konsole und den Pfad zur Datei mit dem ersten Passwort des Inhabers. Weiter geht es mit der [ersten Anmeldung](/docs/getting-started/first-sign-in).

## HTTPS für die Konsole einrichten {#put-https-in-front-of-the-console}

Das Docker-Installationsskript aktiviert HTTPS mit einem selbst signierten Zertifikat. Trage den öffentlichen Host ein und wähle unter [Zertifikate](/docs/server/certificates) eine vertrauenswürdige Zertifikatsquelle.

Wenn ein Reverse Proxy auf demselben Host HTTPS übernimmt, setze diese Werte in `/opt/neopbx/.env`. Belasse `NEOPBX_HOST` auf einer erreichbaren Schnittstelle, damit Tischtelefone Port 3377 weiter erreichen, und binde mit `NEOPBX_PLAIN_HOST` nur den HTTP-Listener an Loopback.

```ini
NEOPBX_HTTPS=off
NEOPBX_PLAIN_HOST=127.0.0.1
NEOPBX_TRUST_PROXY=loopback
```

Setze `NEOPBX_HOST=127.0.0.1` nur dann, wenn alle Server-Listener einschließlich der Telefon-Provisionierung auf Port 3377 an Loopback gebunden sein sollen. Leite Anfragen an http://127.0.0.1:3376 weiter und reiche WebSocket-Upgrades durch. Übernimm die Änderungen mit dem [Verwaltungsskript](/docs/server/docker-maintenance#apply-settings-and-updates).
