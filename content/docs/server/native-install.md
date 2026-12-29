---
title: Native installation on Linux
description: Install the server and Asterisk as systemd services and manage updates without Docker.
order: 10
icon: install_desktop
---

Use the native installer on a Debian or Ubuntu amd64 or arm64 host with systemd. The installer refuses an existing NeoPBX install or a distribution-installed Asterisk. Reserve the [ports](/docs/development/ports) it needs.

::: release
## Install a release {#install-a-release}

Download the installer of the release and run it with `--native`. It checks the release's signature, then downloads the server binary, the Asterisk build and the sound packs that release pins and checks each one.

```bash
curl -fsSLO https://github.com/neo-stk/neopbx/releases/download/v{{VERSION}}/install.sh
sudo bash install.sh --native --release {{VERSION}}
```
:::

## Install from a checkout

Run this from the product checkout. It downloads the server binary, Asterisk tarball and sound packs selected by the installer's pins and checks their digests.

```bash
sudo install/install.sh --native --download
```

If you already have the matching binaries, put the server binary, Asterisk archive and their checksum files in one directory. Supply the sound pack archives under its sounds subdirectory if needed. Replace `<artifact-directory>` with the path to the artifact directory.

```bash
sudo install/install.sh --native --from <artifact-directory>
```

The installer starts the server and Asterisk as separate services. Use the password file at `/var/lib/neopbx/first-owner-password` for the [first sign-in](/docs/getting-started/first-sign-in). A fresh native install serves HTTPS on port 443 with a self-signed certificate, redirects port 80 to HTTPS and binds plain HTTP (port 3376) to loopback (`127.0.0.1`). Older installations keep their existing settings. Set up a trusted certificate or a reverse proxy under [Certificates and HTTPS](/docs/server/certificates).

## Manage and update the services

Server settings live in `/etc/neopbx/neopbx.env`. Server data lives under `/var/lib/neopbx`. Prompts and music live under `/var/lib/neopbx-media`. Asterisk also uses `/etc/asterisk`, `/var/lib/asterisk` and `/var/spool/asterisk`. Use a [NeoPBX backup](/docs/server/backup) to move to another server. After changing the environment file, restart the server.

```bash
sudo systemctl restart neopbx-server
```

Use the native manager to see both services, their health and Asterisk's active calls.

```bash
sudo bash /opt/neopbx/neopbx.sh status
```

The manager also supports start, stop, logs, update and rollback. It normally waits for a quiet Asterisk before replacing it. The SQLite update path keeps a copy of the database from before the update. For PostgreSQL, [take a native backup](/docs/server/backup#back-up-and-restore-a-native-installation) before updating. To go back to the version before, see [Go back on a native install](/docs/server/updates#go-back-on-a-native-install).
