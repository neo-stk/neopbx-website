---
title: Remote sites
description: Connect the desk phones of another office through a small gateway, without port forwarding.
order: 17
icon: lan
---

A remote site is an office whose desk phones reach NeoPBX through a small gateway on the office network. The gateway opens one connection to your server, so the office needs no port forwarding and no public address. It runs on Linux with `systemd` on `amd64`, `arm64` or `armv7`, for example Debian 12 or 13, Ubuntu 22.04 or 24.04, or Raspberry Pi OS on a Raspberry Pi 3B or newer.

## Add a site and its gateway

1. Open **Lines** → **Sites and links**, and select **Add site**. Choose the country for emergency numbers and tones.
2. On the site's page, select **Pair a gateway**. NeoPBX shows a line that installs and pairs the gateway. The code in it works once, within 24 hours.
3. Run that line on the machine in the office.
4. Choose the devices of the site. The gateway passes on requests of these devices only.

## Connect the phones

Phones register at the gateway's address on its **SIP port**, 5060 unless you change it, over UDP or TCP. SIP over TLS between the phones and the gateway is not available yet. Set such a phone to TCP.

If the connection of a phone on TCP drops during a call, the audio goes on and the phone picks the call up again once it has reconnected.

## The connection to the server

The gateway connects over TLS, on UDP port 443 or on the port of the web console where UDP is blocked. It checks the server's certificate against the authorities its system trusts and the server's name, or against the certificate it was paired with. This check cannot be turned off. When the gateway refuses a certificate, `neopbx-sbc status` shows the reason.

After a break the gateway connects again by itself. Calls go on if it is back within two minutes. While the connection is down, phones at the site cannot call, and that includes emergency calls. Keep another way to reach the emergency services there, such as a mobile phone.

When the server restarts, a site is back about a second after the server, and its phones ring right away. If the server is gone without a clean stop, as after a power cut, a phone at the site can take up to about 30 seconds to say that a call does not go through. Hang up and dial again until it does.

## Update the gateway

Update the server first, then run this on the gateway's machine:

```bash
curl -fsSL https://raw.githubusercontent.com/neo-stk/neopbx/v{{VERSION}}/install/sbc/install.sh | sudo sh -s -- --version {{VERSION}}
```

The gateway stays paired. Do both while nobody at the site is on the phone, because calls there lose their sound when the server or the gateway restarts.

An older gateway keeps working, but when many calls come at once, emergency calls get their sound first only with 1.2.1 or newer on both sides.

During the update from 1.2.0 a site is away for up to 40 seconds, emergency calls included, and its phones ring again once they have registered. Restart a phone to have it register at once.

## Command line

Manage sites with the [sites commands](/docs/command-line/reference/sites).
