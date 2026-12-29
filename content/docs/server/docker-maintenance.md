---
title: Maintain a Docker installation
description: Find the server’s data, check the containers, apply settings, update from a checkout and back up the data.
order: 4
icon: build
related: /docs/getting-started/install, /docs/server/asterisk
---

The Docker installer puts the manager script, `compose.yml` and `.env` in `/opt/neopbx` by default. Run the manager script on the Docker host. If you picked a different installation directory, use it in the commands below.

## Check the containers

The status command shows the containers, their health, the link to Asterisk and the console address.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh status
```

Read the server log and follow new lines. Use `asterisk` in place of `server` to follow the other container.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh logs server --follow
```

## Apply settings and updates

Edit `/opt/neopbx/.env` to change Compose settings or [server environment variables](/docs/server/settings). From the newer checkout, prepare the image tarballs as for the [development install](/docs/getting-started/install#build-and-save-the-images). Replace `<images-directory>` with the absolute path to the folder containing the tarballs, without the angle brackets. Pass `--load-unchecked-images` for images you built yourself (leave it out for downloaded release tarballs that include `SHA256SUMS` and `SHA256SUMS.sig`).

```bash
sudo bash install/neopbx-docker.sh update --images-from '<images-directory>' --load-unchecked-images
```

The script copies in the checkout's Compose file and manager. It keeps the old Compose file as `compose.yml.prev` and adds missing entries to `.env`. It loads the images and applies the server's new configuration or image. When the Asterisk image changes, the script normally recreates it only when it can confirm there are no active calls. An update with `--force` can interrupt calls.

## Where the data lives

These paths are relative to the install folder. The `DATA_ROOT` setting moves the data directories together.

| Path | Contents |
|---|---|
| `.env` | Image and data settings passed through Docker Compose. |
| `data/neopbx/` | SQLite database, server secret and ARI password. The installer also puts the first owner password file here. |
| `data/asterisk/etc/` | Configuration the server writes for Asterisk. Put your own additions in `custom/` under this folder. |
| `data/asterisk/spool/` | Asterisk's spool. |
| `data/asterisk/lib/` | Asterisk's own database and other persistent files. |

Docker puts the Asterisk control socket in an in-memory volume. The server secret is needed to read the stored authenticator keys. Keep it with the database when you move an installation.

## Back up the data

For routine backups, and whenever you use PostgreSQL or a custom `DATA_ROOT`, use the built-in [Docker backup command](/docs/server/backup#back-up-a-docker-installation-with-its-settings), which runs while NeoPBX stays up, includes the database dump and never overwrites an existing archive.

For an offline file archive of the default SQLite installation, stop the whole stack (the server, Asterisk and both SIP keepers), archive the settings, Compose file and data into a timestamped file, then start the stack again. Keep the archive private. It contains account password hashes and server secrets. If `tar` stops with an error (for example on a full disk), start the stack again and keep any earlier backup intact.

```bash
cd /opt/neopbx
```

```bash
sudo bash neopbx-docker.sh stop
```

```bash
sudo tar -czf "/root/neopbx-$(date +%F-%H%M%S).tar.gz" .env compose.yml data
```

```bash
sudo bash neopbx-docker.sh start
```

To restore that offline archive, unpack it into an empty install folder on a host with the matching images (never over an untested running install without a copy). Put the manager script from the matching checkout alongside the Compose file, then use the same start command.
