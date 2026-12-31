---
title: Updates
description: Update NeoPBX to a new release with Docker, the native install or the VM image, and check a release's files with the release key.
order: 16
icon: update
related: /docs/server/docker-maintenance, /docs/server/native-install, /docs/server/vm-image
---

::: no-release
NeoPBX has no release yet. A development build updates from a newer checkout: see [Apply settings and updates](/docs/server/docker-maintenance#apply-settings-and-updates) for Docker and [Manage and update the services](/docs/server/native-install#manage-and-update-the-services) for the native install.
:::

::: release
The newest release is {{VERSION}}. The server looks for new releases itself and shows them under **Admin** → **Settings** → **Backup and updates**, in the **Updates** section on that page.

## Docker

### In the browser

On a Linux host with systemd, `neopbx-docker.sh` installs and enables the host units `neopbx-docker-update.path` and `neopbx-docker-update.service` on install and update, and removes them on uninstall. With the host unit active, the Updates page shows **Install &lt;version&gt;** instead of a shell command, tracks live progress across the container restart and offers **Go back to &lt;version&gt;** after an update.

The container never mounts `/var/run/docker.sock`. Instead, the server writes the request to `request.json` inside `updates/` on the existing `/var/lib/neopbx` bind mount (`<data-root>/neopbx/updates/request.json` on the host, where `<data-root>` defaults to `/opt/neopbx/data`). That triggers `neopbx-docker-update.path`, which starts `neopbx-docker-update.service` to run `neopbx-docker.sh run-update-request` on the host.

The host service validates the request strictly and runs the manager script:

- **Install &lt;version&gt;:** runs `neopbx-docker.sh update --release <version> --yes`. It checks `SHA256SUMS.sig` against the host's release key and verifies the image digests, backs up the data before replacing the server container, reports live progress across the restart and rolls back automatically if the new server fails its health check. Asterisk is recreated only when no call is up, so ordinary connected calls continue (see [Calls during an update](#calls-during-an-update) for calls that can end).
- **Go back to &lt;version&gt;:** runs `neopbx-docker.sh rollback --yes`. It restores the previous server image and the database backup from before the last update. Everything changed since that update is lost, and calls in progress end.

### From the host and custom Compose

Without systemd on the host, the installer skips the host update units cleanly. On a host without systemd, in a custom Docker Compose setup without `neopbx-docker.sh` or on an older install that has not yet been updated to a release with the update service, the Updates page shows the command to run instead. For {{VERSION}}, run on the host:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh update --release {{VERSION}}
```

The manager requires `sudo`. It checks the release's files with the release key it holds, backs up the data and takes the new images. If the version has a typo, the signature fails or the disk is full during the pre-update backup, it stops without changing the installation. On a systemd host, updating once with this command also installs and enables `neopbx-docker-update.path` and `neopbx-docker-update.service` for future browser updates. It replaces Asterisk only when no call is up. To go back to the version before from the host:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh rollback
```

It works with SQLite and PostgreSQL. Voicemail, faxes and recordings that came in while the update began are kept.

Going back signs everybody out, in Docker and on a native install. Phone apps ring again once their people have signed in, so tell them before you go back. API tokens you revoked and accounts you disabled since stay that way.

## The native install and the VM image

Choose **Install &lt;version&gt;** on the Updates page. The server hands the update to a system service, which downloads the release, checks it, swaps the server and goes back to the version before if the new one does not start. The VM image also updates its system packages and backs up the data first.

An update from the console leaves the running Asterisk of a native install alone. When a version brings a new Asterisk build, Admin Home says **This Asterisk is not the build this server expects** after the update. Calls work meanwhile, but fixes in the new build are missing. Put the new one in at a quiet moment, because calls end when Asterisk is replaced:

```bash
sudo bash /opt/neopbx/neopbx.sh update --download
```

### Go back on a native install {#go-back-on-a-native-install}

With SQLite, an update keeps the database from before it for 14 days. To go back to the version before with that database:

```bash
sudo bash /opt/neopbx/neopbx.sh rollback --with-database
```

Everything since the update is lost: settings, accounts, the call log, and the entries of new recordings, voicemail messages and faxes. The command says so and asks first. If the version before does not start, the newer one runs again with all its data.

Without `--with-database`, the current database stays. That works only when the version before can open it. If it can't, nothing changes and the command says what to do instead.

If a rollback is cut off, for example by a power failure, take back the newest database:

```bash
sudo bash /opt/neopbx/neopbx.sh rollback --undo
```

If Admin Home then says **This Asterisk is not the build this server expects**, install the right one:

```bash
sudo bash /opt/neopbx/neopbx.sh update --download
```

An update keeps no copy of a PostgreSQL database. [Take a native backup](/docs/server/backup#back-up-and-restore-a-native-installation) before you update.

## Kubernetes

A [Kubernetes installation](/docs/server/kubernetes) does not update from the console. Update it from the host with Helm and your values file. Updates that replace the Pod interrupt active calls.

## Calls during an update {#calls-during-an-update}

An update restarts the server, not Asterisk. Ordinary connected calls continue: calls on desk phones stay up, and calls in the web caller and the apps go on through the SIP keeper. Callers in a menu, or in a call flow at a play, menu, input or disconnect step, hear the prompt again from its start and can press their keys then.

A call can still end during an update if it is in a call flow at a one-time step (a request, a lookup, a mail or message, a recording, speech recognition, a consent question, a Discord channel or a step that sets variables), in a nested flow run by another flow, in a flow continuing after a call it put through, in a draft test call, or in a flow whose variables hold more than 64 kB. Wait for those calls to finish before updating. Emergency calls are always kept. At [remote sites](/docs/server/remote-sites#update-the-gateway), calls lose their audio when the server or the gateway restarts.

Asterisk itself is replaced only while no call is up (unless you pass `--force`, which ends active calls). With calls up, the VM image keeps its Asterisk build until the next update, and the Docker and native managers replace Asterisk only when they can confirm there is no call. The confirmation on the Updates page says the same.

## Check a release {#check-a-release}

Each release has `SHA256SUMS`, the SHA-256 of every file, and `SHA256SUMS.sig`, its signature with the NeoPBX release key. The installer and the server check both before they use a file. To check a download yourself, save the key as `release-key.pub`:

```text
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAQFt6U8jEDRTL3/8aPE20bzftW8H5i4O0rSdeSU2tsaY=
-----END PUBLIC KEY-----
```

Then check the signature and the files you downloaded next to it:

```bash
openssl pkeyutl -verify -pubin -inkey release-key.pub -rawin -in SHA256SUMS -sigfile SHA256SUMS.sig
sha256sum -c SHA256SUMS --ignore-missing
```

The desktop app's release has `manifest.json` with the SHA-256 of each package and `manifest.json.sig`, signed with the same key. The app checks both before it installs an update.
:::
