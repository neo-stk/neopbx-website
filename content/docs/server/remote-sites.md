---
title: Remote sites
description: Connect the desk phones of another office through a small gateway, without port forwarding.
order: 17
icon: lan
---

A remote site is an office whose desk phones reach NeoPBX through a small gateway on the office network. The gateway opens one connection to your server, so the office needs no port forwarding and no public address. It runs on a Raspberry Pi 3B or newer, or on any small Linux machine.

## Add a site and its gateway

1. Open **Lines**, then **Sites**, and select **Add site**. Choose the country for emergency numbers and tones.
2. On the site's page, select **Pair a gateway**. NeoPBX shows a line that installs and pairs the gateway. The code in it works once, within 24 hours.
3. Run that line on the machine in the office.
4. Choose the devices of the site. The gateway passes on requests of these devices only.

## Connect the phones

Phones register at the gateway's address on its **SIP port**, 5060 unless you change it, over UDP or TCP. SIP over TLS between the phones and the gateway is not available yet. Set such a phone to TCP.

If the connection of a phone on TCP drops during a call, the audio goes on and the phone picks the call up again once it has reconnected.

## The connection to the server

The gateway connects over TLS, on UDP port 443 or on the port of the web console where UDP is blocked. It checks the server's certificate against the authorities its system trusts and the server's name, or against the certificate it was paired with. This check cannot be turned off. When the gateway refuses a certificate, `neopbx-sbc status` shows the reason.

After a break the gateway connects again by itself. Calls go on if it is back within two minutes. While the connection is down, phones at the site cannot call, and that includes emergency calls. Keep another way to reach the emergency services there, such as a mobile phone.

## Command line

Manage sites with the [sites commands](/docs/command-line/reference/sites).
