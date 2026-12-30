---
title: Backup and restore
description: Create, schedule and copy backups, then restore to a compatible installation.
order: 8
icon: backup
---

Open **Admin** → **Settings** → **Backup and updates**. A backup includes the database, custom Asterisk files when Asterisk is enabled or on a standby server, uploaded prompts, uploaded greetings of menus and uploaded music on hold. Recordings of calls and meetings, voicemail and faxes are in it too, unless you leave them out. If you give the backup a passphrase, it can also include the server secret, certificates and the settings file when the server can read it.

![The backup schedule in the console](shot:server-backups)

## Make and schedule backups

To recover after losing the host, keep an encrypted backup with keys off the server. If the backup has no keys, you also need the original server secret. Keep it separately.

You need `backup.restore` to set a passphrase, download a backup with keys, manage targets, upload a backup or restore one. The owner has this permission by default. The console asks for your password before it makes a backup with a passphrase, before you add or change a target, and before you change the passphrase or the targets of the schedule.

Select **Back up now**. Give the backup a name and, to include keys, a passphrase of at least 12 characters. Store the passphrase separately. Under **Schedule**, choose when to run and how many scheduled backups to keep or when they expire. NeoPBX skips runs while the server is down. Retention for scheduled backups leaves manual and safety backups in place. If a change makes the scheduled backups reach less far back, such as going from daily to hourly while you keep the same number, NeoPBX asks for your password. An API token can't make that change.

Under **Targets**, add a writable server folder, an SFTP destination or S3-compatible storage. For SFTP, check the presented host key before you trust it. Keep a copy off the machine if you need to recover from losing the server. For S3 storage, the access key needs the right to list the bucket (`s3:ListBucket`) as well as to read, write and delete objects.

### When a target doesn't hold its copies

The archives of recordings, voicemail, faxes and chats also write to these targets. Before NeoPBX copies a backup or one of these files there, or removes one, it checks that the earlier copies are in place. If they aren't, it writes nothing, counts no copy as removed, and tells you on Admin home. It looks again every hour.

- **A backup target is away**: the folder is missing or empty, for example because a network drive isn't mounted, or a bucket is empty. Bring the drive back.
- **A target points to a place without its copies**: you changed the server, account, folder or bucket of the target, and the copies are still at the old place. Admin home names both. Move the copies to the new place or point the target back. NeoPBX doesn't delete anything at the old place in the meantime; deletions that wait there run once the copies are found again.

Several servers can share a target. Each one's schedule counts and removes only the backups that server made, so plan the space for all of them together.

While a target that takes scheduled backups is away, the server keeps its own scheduled backups, also past the number and days you set, until the target has a new one. Before they fill its disk it makes no more of them, and Admin home says that the backup failed. A target that doesn't answer, such as an SFTP server that is switched off, doesn't hold back anything: the number and days you set apply as usual. After you point such a target at another place, the next backup goes there; the backups at the old place stay there.

Each place can be a target only once. If you add the same folder, SFTP account and folder, or bucket and prefix a second time, NeoPBX refuses it and names the target that is there already. Two targets that were at one place before that stay, and Admin home and the list of targets name them: let the schedule and the archives use one of them and delete the other. Its files stay there.

After the update, a healthy target can also count as away when something else deletes old copies on it, such as a lifecycle rule of the bucket or a clean-up script on the NAS: NeoPBX looks for the oldest copies and doesn't find them. Nothing is lost, but the archive stops until you create the empty file `.neopbx-files` described below.

To use a new server for the archive and leave the old copies where they are, add it as a target of its own and choose that target for the archive. If the copies are lost, or you want to start with an empty folder, create an empty file named `.neopbx-files` in the folder that Admin home shows.

### When another server uses the same target {#when-another-server-uses-the-same-target}

A copy of a whole server, such as a cloned machine for tests, has the same id as the first one, and so does a server on which you restored its backup. If both use the same target, each takes the other's backups and copies for its own. NeoPBX notices that and removes nothing there, on neither of the two. Both still write their backups and copies. Admin home says **Another server uses** the target, and so does the target in the list.

1. Decide which of the two goes on with the target.
2. On that server, open **Admin** → **Settings** → **Backup and updates**, go to **Targets** and choose **This server goes on here…** in the target's menu. You need `backup.restore`, and NeoPBX asks for your password. An API token can't do it.
3. Give the other server a target of its own, or turn its target off.

The server you chose removes old backups again, also those the other one made. The other one removes nothing there until you say the same on it.

After you moved to a new machine with a backup, or a standby server took over, do step 2 once on the new server. The same goes for a machine you set back to an earlier snapshot. A restore on the same machine needs nothing. When you clone a running machine, change the clone's targets before you use it: if you start it less than an hour after you made it, it can take up to an hour until the two notice each other.

## Restore a backup

Choose the backup from the list or select **Upload backup…**. In the backup's menu choose the restore action and enter the passphrase if required. NeoPBX verifies the file and makes a safety backup before replacing data on a server with accounts. The console restore restarts the server. Everyone signs in again using the accounts and passwords in the backup.

What you ended since the backup stays ended when you restore on the same server: API tokens you revoked, accounts you disabled and passkeys you removed. Accounts you deleted come back disabled. The audit log names them (`backup.restored`). On another server, or with a very old backup, only revoked tokens and disabled accounts stay that way, so look through the accounts afterwards.

If an uploaded backup has no passphrase and no signature this server can check, NeoPBX can't tell whether somebody changed it. It warns you and asks for the backup's name, or its id when it has none. Restore it only if you trust the place it came from. After five wrong passphrases you wait 15 minutes, for backups on the server and on targets together.

### Restore from a target

To move to a new server or recover a lost one, add the target under **Targets** and choose **Restore from here…** in its menu. The list shows the backups this server can open and how each one opens:

- **Opens with this server's key**: this server made it, without a passphrase.
- **Opens with its passphrase**: it holds its keys, so it also restores on another server.

![Backups on a target](shot:server-target-backups)

NeoPBX checks the version, the passphrase and the free disk space before it fetches the file. After five wrong passphrases you wait 15 minutes. A backup marked **No signature** was made before NeoPBX signed its backups, or was changed on the target. Restore it only if you trust everyone who can write there. To restore it, type its name, or its id when it has none.

A backup without keys from another server is not in the list. Download it, upload it here and enter the old server's secret.

### Files without an entry

A restored database doesn't know the voicemail, faxes, recordings of calls and meetings, prompts, music on hold and chat files that came after the backup. NeoPBX keeps them, on the server and on the backup targets, and Admin home tells people with `backup.view` how many there are. This also works when you put the database back by hand.

Open **Admin** → **Settings** → **Backup and updates** and go to **Files without an entry**. The list appears within a few minutes of the start; a file shows up once it is an hour old.

- **Take back** gives a file its entry again: a message goes to its mailbox as new, a fax to its box, a recording into the list of recordings, a meeting recording to its meeting. The caller or the other side's number isn't known any more. **Take all back** does this for every file whose owner NeoPBX can tell.
- **Delete** removes a file for good, on the server and on the target.

NeoPBX can't tell whose a fax without a copy on a target is, and the same goes for greetings of mailboxes and menus, prompts, music, chat files and voicemail copies made by a version up to 1.0.0. You can only delete those. A mailbox, fax box or meeting you made after the backup gets nothing back, because the files may come from somebody else's. A copy of a recording that still has an entry can be taken back but not deleted here.

For 30 days NeoPBX deletes none of these files by itself, and what you take back doesn't expire in that time. After that it deletes voicemail, faxes and prompts on its own disk that still have no entry. Recordings, music, greetings of menus, chat files and copies on targets stay until you delete them.

If several servers share a backup target, each lists and deletes only the copies it made itself. Copies of recordings from before each server had its own folder are listed once the archive has run after the update.

A copy of a message, a fax or a recording goes back only when this server made it and it is still the same file. NeoPBX checks that, as other people may be able to write to the target. Otherwise the list says **This server cannot tell whether it made this copy**, and you can only delete it. That can happen to copies from before the update: run the archive once before you restore an older backup. It also happens on a new server when you restore a backup without keys and leave out the old server's secret.

You need `backup.restore` to take files back or delete them, to delete recordings of calls or meetings `recording.delete` as well, and NeoPBX asks for your password. An API token can only list them.

### What a restore needs

Restore SQLite into SQLite and PostgreSQL into PostgreSQL. Moving an unencrypted backup without keys to a different machine requires the old server secret to read stored credentials. A backed-up settings file is saved separately for comparison so the destination machine keeps its current paths and network settings.

## Back up and restore a native installation

On a [native installation](/docs/server/native-install), run the built-in backup command on the server host while NeoPBX runs. It backs up the database (SQLite or PostgreSQL), custom Asterisk files, uploaded prompts, greetings, music on hold, recordings, voicemail and faxes. With a passphrase of at least 12 characters, it also includes the server secret, certificates and `/etc/neopbx/neopbx.env`.

For PostgreSQL, `pg_dump` of at least the PostgreSQL server's major version must be on `PATH` or in `NEOPBX_POSTGRES_BIN_DIR` in `/etc/neopbx/neopbx.env`. If `pg_dump` is missing or older than the database server, the backup stops with an error before writing an archive.

Do not use a plain `tar` of `/var/lib/neopbx` and the Asterisk folders as your backup on PostgreSQL: that archive finishes without a database dump and leaves the database behind. A plain offline `tar` with the services stopped only covers the default local SQLite layout.

Replace `<passphrase-file>` with a file containing your backup passphrase on one line. Because `neopbx local` runs as the `neopbx` service account, run it with `sudo` and make sure `neopbx` can read `<passphrase-file>` (an ordinary user without `sudo` cannot read `/etc/neopbx/neopbx.env` or `/var/lib/neopbx`).

```bash
sudo neopbx local backup --passphrase-file <passphrase-file>
```

If only `root` may read the passphrase file (for example `/root/neopbx-passphrase` with mode `0600`) or write to an `--out` folder such as `/root/backups`, run the server binary directly as `root`. It opens those paths as `root` and drops to the `neopbx` account for the backup work.

```bash
sudo NEOPBX_ENV_FILE=/etc/neopbx/neopbx.env /opt/neopbx/bin/neopbx-server backup --passphrase-file /root/neopbx-passphrase
```

The command writes into a temporary work folder inside `/var/lib/neopbx/backups` first and never overwrites an existing archive. If a path has a typo, `pg_dump` is missing or the disk fills up, it stops with an error and removes its temporary files. Copy the finished archive from `/var/lib/neopbx/backups` off the host.

### Check that the database is in the backup

When the backup finishes, the command prints the file path, size and included groups, starting with `database`:

```text
Wrote /var/lib/neopbx/backups/neopbx-...tar (... bytes): database, ...
```

Inside the `.tar` archive, `manifest.json` is never encrypted, so you can check it without entering the passphrase. Replace `<backup-file>` with the path the command printed:

```bash
sudo tar -xOf <backup-file> manifest.json
```

Confirm that `"contents"` contains `"database"` and that `"database"` shows `"dialect": "postgres"`, `"file": "database/neopbx.sql"` and your `pg_dump` version under `"tool"` (for SQLite it shows `"dialect": "sqlite"`, `"file": "database/neopbx.db"` and `"tool": "vacuum into"`).

### Restore on a native installation

To check and prepare a restore while the server keeps running, pass `--at-next-start` and restart `neopbx-server` afterwards. To restore while stopped, stop only the server (Asterisk keeps running with the emergency failsafe), run the restore, then start the server again. Replace `<backup-file>` and `<passphrase-file>` with your paths.

```bash
sudo systemctl stop neopbx-server
sudo neopbx local restore <backup-file> --passphrase-file <passphrase-file> --yes
sudo systemctl start neopbx-server
```

If only `root` can read `<backup-file>` or `<passphrase-file>`, run `/opt/neopbx/bin/neopbx-server` directly instead of `neopbx local`:

```bash
sudo NEOPBX_ENV_FILE=/etc/neopbx/neopbx.env /opt/neopbx/bin/neopbx-server restore <backup-file> --passphrase-file <passphrase-file> --yes
```

Before replacing an installation with accounts, `restore` checks the archive and makes a safety backup first. If a file name has a typo, the passphrase is wrong or the disk is full, it stops without changing live data; start `neopbx-server` again if you already stopped it. On a PostgreSQL server shared with other databases, if a restore reports a full lock table, set `max_locks_per_transaction = 256` in `postgresql.conf`, restart PostgreSQL and run the restore again (the existing data stays unchanged).

If the server does not start after a restore, check how the last restore ended from the data folder:

```bash
sudo neopbx local restore --status
```

## Keep a standby server

A standby server is a second NeoPBX install that takes over when the first one is gone. It takes no calls until then. It fetches the active server's scheduled backups from a target both can reach, checks each one and keeps the newest.

1. On the active server, let the schedule copy its backups to a target, with a passphrase. The standby takes only backups its own saved passphrase opens.
2. On the second server, add the same target. Then open **Settings** → **Backup and updates**, go to **Standby server** and set **Role** to **Standby server**. Enter the address of the active server, the target and the passphrase.
3. Restart the second server. **Newest checked backup** shows what it would take over with.

To take over, stop the old active server first and choose **Take over now…** on the standby. It restores the newest checked backup and restarts as the active server, so what changed since that backup is missing. You need `backup.restore`, and NeoPBX asks for your password. An API token can't do it.

**Take over by itself** is off by default. When only the network between the two is broken, the standby can't tell that from a server that is gone, and both would be active. Leave it off unless your hook script stops the old server. The hook runs once the backup, the database and the disk are checked, for two minutes at most. When an automatic takeover fails, NeoPBX tries again after 1, 2, 4, 8 and then every 10 minutes. It doesn't run a hook again that went through. Admin home then says that the old server must not run beside this one. If you moved the address back yourself, turn **Take over by itself** off.

When you change the address of the active server or the target, or point the target at another place, the standby drops the backup it has. It looks for a new one at once and doesn't take over until it has checked a backup from the new source. Look at **Newest checked backup** after such a change. You can't delete the target while the standby uses it.

When a backup on the target doesn't pass the check, the standby goes on with the one before it, and its Admin home names the file and the reason. While it has no checked backup, it can't take over, and the event log and the alert mail say so every day. You can't delete the backup it would take over with.

After a takeover, the old active server can become the new standby with the data folder it has:

1. Keep it off the network, or stop its Asterisk. Otherwise its lines sign in beside the new server's. With Docker:

   ```bash
   docker stop neopbx-asterisk
   ```

   On a native install:

   ```bash
   sudo systemctl stop neopbx-asterisk
   ```

2. Turn its backup schedule off and set **Role** to **Standby server**.
3. Restart the server, then start Asterisk again. It signs its lines out by itself. Registrations you added in `custom/` you take out by hand.

If the standby is a copy of the whole machine, delete the file `server-id` in the copy's data folder first.

The new active server removes no old backups on the targets until you [say there that it goes on](#when-another-server-uses-the-same-target).

## Back up a Docker installation with its settings

The Docker manager can include the host's environment file when you set a passphrase. Run it with `sudo` while the server is running. Replace `<passphrase-file>` with the file containing your backup passphrase.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh backup --passphrase-file <passphrase-file>
```

It saves the archive in `/opt/neopbx/data/neopbx/backups` (with another data folder, in `neopbx/backups` inside it) and never overwrites an existing archive. Check that the database is in it, with the path the command printed in place of `<backup-file>`:

```bash
sudo tar -xOf <backup-file> manifest.json
```

Then copy the archive off the host.

To restore on the Docker host, run the manager script with `sudo`. It stops the server while leaving Asterisk running, makes a safety backup, verifies the archive before replacing data and starts the server again. Replace `<backup-file>` with the archive and `<passphrase-file>` with the file containing its passphrase.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh restore <backup-file> --passphrase-file <passphrase-file>
```

See the [backups command reference](/docs/command-line/reference/backups) for remote commands or the [server's backup instructions](https://github.com/neo-stk/neopbx/blob/main/docs/backup.md#on-the-server) for local restore commands.
