---
title: Backup and restore
description: Create, schedule and copy backups, then restore to a compatible installation.
order: 8
icon: backup
---

Open **Settings** → **Backups**. A backup includes the database, custom Asterisk files when Asterisk is enabled and uploaded prompt recordings. If you give the backup a passphrase, it can also include the server secret, certificates and the settings file when the server can read it.

![Backup operations in the console](shot:server-backups)

## Make and schedule backups

Select **Back up now**. Give the backup a name and, to include keys, a passphrase of at least 12 characters. Store the passphrase separately. Under **Schedule**, choose when to run and how many scheduled backups to keep or when they expire. NeoPBX skips runs while the server is down. Retention for scheduled backups leaves manual and safety backups in place.

Under **Targets**, add a writable server folder, an SFTP destination or S3-compatible storage. For SFTP, check the presented host key before you trust it. Keep a copy off the machine if you need to recover from losing the server.

## Restore a backup

Choose the backup from the list or select **Upload backup…**. In the backup's menu choose the restore action and enter the passphrase if required. NeoPBX verifies the file and makes a safety backup before replacing data on a server with accounts. The console restore restarts the server. Everyone signs in again using the accounts and passwords in the backup.

If an uploaded backup has no passphrase and no signature this server can check, NeoPBX can't tell whether somebody changed it. It warns you and asks for the backup's name, or its id when it has none. Restore it only if you trust the place it came from. After five wrong passphrases you wait 15 minutes, for backups on the server and on targets together.

### Restore from a target

To move to a new server or recover a lost one, add the target under **Targets** and choose **Restore from here…** in its menu. The list shows the backups this server can open and how each one opens:

- **Opens with this server's key**: this server made it, without a passphrase.
- **Opens with its passphrase**: it holds its keys, so it also restores on another server.

![Backups on a target](shot:server-target-backups)

NeoPBX checks the version, the passphrase and the free disk space before it fetches the file. After five wrong passphrases you wait 15 minutes. A backup marked **No signature** was made before NeoPBX signed its backups, or was changed on the target. Restore it only if you trust everyone who can write there. To restore it, type its name, or its id when it has none.

A backup without keys from another server is not in the list. Download it, upload it here and enter the old server's secret.

### What a restore needs

Restore SQLite into SQLite and PostgreSQL into PostgreSQL. Moving an unencrypted backup without keys to a different machine requires the old server secret to read stored credentials. A backed-up settings file is saved separately for comparison so the destination machine keeps its current paths and network settings.

## Back up a Docker installation with its settings

The Docker manager can include the host's environment file when you set a passphrase. Replace `<passphrase-file>` with the file containing your backup passphrase.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh backup --passphrase-file <passphrase-file>
```

See the [backups command reference](/docs/command-line/reference/backups) for remote commands or the [server's backup instructions](https://github.com/neo-stk/neopbx/blob/main/docs/backup.md#on-the-server) for local restore commands.
