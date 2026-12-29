---
::: release
title: Install NeoPBX
description: Install a release of NeoPBX on Linux with Docker Compose, natively or as a VM image, or build it from a checkout.
:::
::: no-release
title: Install a development build
description: Build NeoPBX from a checkout and install it on Linux with Docker Compose.
:::
order: 1
icon: install_desktop
related: /docs/getting-started/first-sign-in, /docs/development/ports
---

::: release
NeoPBX {{VERSION}} installs on Debian 12 or 13 or Ubuntu 22.04 or 24.04, on amd64 or arm64. Free up the [ports used by NeoPBX](/docs/development/ports) first. The installer checks the release's signature and every file it uses before it changes anything, and offers to install Docker when it is missing.

## Install a release {#install-a-release}

This installs the newest stable release.

```bash
curl -fsSL https://neopbx.org/install | sudo bash
```

To pass options to the installer, put them after `-s --`. This installs a version you name:

```bash
curl -fsSL https://neopbx.org/install | sudo bash -s -- --release {{VERSION}}
```

It puts NeoPBX into `/opt/neopbx`, starts the server, Asterisk and two SIP keepers as four containers (from two images) and prints the console address and the location of the first owner's password file. Continue with [First sign-in](/docs/getting-started/first-sign-in).

To run NeoPBX without Docker, see the [native installation](/docs/server/native-install). For Proxmox VE, VMware, Hyper-V or VirtualBox there is the [VM image](/docs/server/vm-image). The [download page](/download/) lists every way with the newest release's files.

## Install a development build {#install-a-development-build}

A development build is the state of main, for testing.
:::

::: no-release
NeoPBX has no release yet.
:::
A development build can run [calls through Asterisk](/docs/phone-system), the [web caller](/docs/web-caller), [desk phone provisioning](/docs/server/provisioning), [certificate management](/docs/server/certificates) and [backups](/docs/server/backup). The console also supports single sign-on, directory sign-in, passkeys and mail. Use the build for testing.

This page uses Docker Compose. You can also [install natively on Linux](/docs/server/native-install) or [use the Helm chart](/docs/server/kubernetes).

## Prepare a Linux host

Use Debian 12 or 13 or Ubuntu 22.04 or 24.04 on amd64 or arm64. All four containers use the host network. Free up the [ports used by NeoPBX](/docs/development/ports) before installing.

Build the images on a machine with Docker. The install host needs Docker Engine 25 or newer, the Compose plugin 2.24 or newer and curl. The installer offers to install missing tools. You can build the images on another Linux machine of the same architecture and copy the image tarballs and the checkout's install folder to the host.

## Build and save the images

Clone the product repository with its submodules and enter the checkout.

```bash
git clone --recurse-submodules https://github.com/neo-stk/neopbx.git
```

```bash
cd neopbx
```

If you already cloned without submodules, get them before building, so that `web-ui/kit` is there:

```bash
git submodule update --init --recursive
```

Build the server image with the tag from the checkout.

```bash
docker build -f docker/Dockerfile -t "ghcr.io/neo-stk/neopbx:$(cat VERSION)" .
```

In the same shell, get the matching Asterisk image. The script reuses a local copy, pulls the image or builds it from source.

```bash
asterisk=$(docker/asterisk/get.sh)
```

Create the output folder and save both images.

```bash
mkdir -p images
```

```bash
docker save -o images/server.tar "ghcr.io/neo-stk/neopbx:$(cat VERSION)"
```

```bash
docker save -o images/asterisk.tar "$asterisk"
```

## Start NeoPBX

Run the installer from the checkout, or from the folder containing the copied install and images folders. Pass `--load-unchecked-images` for tarballs you built yourself, because `docker save` produces no signed checksums. For downloaded release tarballs, keep `SHA256SUMS` and `SHA256SUMS.sig` next to them and leave that flag out.

```bash
sudo install/install.sh --images-from images --load-unchecked-images
```

The installer checks the host, loads the images and starts the four containers (the server, Asterisk and two SIP keepers). It puts the Compose file, settings and manager script in `/opt/neopbx` by default. It prints the console address and the location of the first owner's password file. Continue with [First sign-in](/docs/getting-started/first-sign-in).

## Set up HTTPS {#put-https-in-front-of-the-console}

The Docker installer enables HTTPS with a self-signed certificate. Set the public host and choose a trusted certificate source under [Certificates](/docs/server/certificates).

If a reverse proxy on the same host terminates HTTPS, set these values in `/opt/neopbx/.env`. Keep `NEOPBX_HOST` on the reachable interface so desk phones can still reach port 3377, and bind only the plain HTTP listener to loopback with `NEOPBX_PLAIN_HOST`.

```ini
NEOPBX_HTTPS=off
NEOPBX_PLAIN_HOST=127.0.0.1
NEOPBX_TRUST_PROXY=loopback
```

Set `NEOPBX_HOST=127.0.0.1` instead only when you want every server listener, including desk phone provisioning on port 3377, bound to loopback. Point the proxy to http://127.0.0.1:3376 and pass WebSocket upgrades. Apply the environment changes through the [manager script](/docs/server/docker-maintenance#apply-settings-and-updates).
