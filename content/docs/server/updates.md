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
The newest release is {{VERSION}}. The server looks for new releases itself and shows them under Settings > Backup and updates, on the System page in the Updates tab.

## Docker

The Updates page shows the command with the release on offer. For {{VERSION}}, run on the host:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh update --release {{VERSION}}
```

The manager checks the release's files with the release key it holds, backs up the data and takes the new images. It replaces Asterisk only when no call is up. To go back to the version before:

```bash
sudo bash /opt/neopbx/neopbx-docker.sh rollback
```

## The native install and the VM image

Choose **Install &lt;version&gt;** on the Updates page. The server hands the update to a system service, which downloads the release, checks it, swaps the server and goes back to the version before if the new one does not start. The VM image also updates its system packages and backs up the data first.

## Calls during an update {#calls-during-an-update}

An update restarts the server, not Asterisk, so calls in progress go on: calls on desk phones stay up, and calls in the web caller and the apps go on through the SIP keeper. Asterisk is replaced only while no call is up. With calls up, the VM image keeps its Asterisk build until the next update, and the Docker manager recreates Asterisk only when it can confirm there is no call. The confirmation on the Updates page says the same.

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
