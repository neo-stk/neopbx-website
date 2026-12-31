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

After a break the gateway connects again by itself. Calls go on if it is back within two minutes. While the connection is down, phones at the site cannot call, and that includes emergency calls. Give the site [a line of its own for them](#emergency-calls-without-the-server), or keep a mobile phone there.

When the server restarts, a site is back about a second after the server, and its phones ring right away. Calls stay up. They are silent for a few seconds, then both sides hear each other again. If the server is gone without a clean stop, as after a power cut, a phone at a site without a line of its own can take up to about 30 seconds to say that a call does not go through. Hang up and dial again until it does.

## Emergency calls without the server

A site can have one line of its own for emergency calls. While the gateway can't reach the server, it calls the emergency numbers over this line. Other numbers don't go through until the server is back.

The line is connected to a device on the site's network that takes calls over SIP on UDP, such as an analogue adapter, a mobile gateway or the office's router. A SIP provider on the internet does not work here, because the site may have lost its internet connection.

1. Give the device a fixed IP address and let it take calls from the gateway. If it asks for a password, make an account there that is only for this. The password is also saved on the gateway's machine. If that machine is lost or stolen, change the password on the device.
2. On the site's page, under **Own line for emergency calls**, select **Add line** and enter the device's address. If it needs a password, select **The device asks for a password** and enter the user name and password. The SIP port and the number of calls at once are under **More settings**.
3. Select **Test call** and enter the number of a phone next to you. When you answer, you hear a tone. Emergency numbers are never called as a test. A site makes at most 10 test calls in 24 hours.
4. Tell the people at the site that only emergency calls work while the server is away.

The site's page shows whether the device answers, and Admin home warns you when it doesn't. The gateway tries an emergency call over the line even then.

How soon an emergency call takes the line depends on how the server went away:

| The server | The emergency call takes the line |
|---|---|
| was stopped or restarts | at once |
| lost the connection to the gateway | after 2 seconds |
| does not answer any more | after 8 seconds |

- In the last case the emergency services may get a second call on which nobody speaks, because the server may have placed the call too.
- When the line is busy or doesn't take the call, the call waits for the server as it does without a line. If the server doesn't come back in time, the phone says that the call doesn't go through.
- A call that rings over the line stays on it, also when the server comes back.
- Any phone on the gateway's own network can call the emergency services over the line, because the gateway can't check a phone's password without the server.
- At a site in another country, only that country's emergency numbers go out over the line.
- Whether the emergency services see the site's emergency caller ID or the line's own number depends on the device and the line. If they call back over the line, that call does not reach NeoPBX, so keep a phone connected to the line.

Once the connection is back, the calls are in the call log and the event log, and NeoPBX tells the people who are told of emergency calls at the site.

If the site's page says that the gateway needs an update first, [update it](#update-the-gateway). An older gateway doesn't get the line.

## Update the gateway

Update the server first, then run this on the gateway's machine:

```bash
curl -fsSL https://raw.githubusercontent.com/neo-stk/neopbx/v{{VERSION}}/install/sbc/install.sh | sudo sh -s -- --version {{VERSION}}
```

The gateway stays paired. Do this while nobody at the site is on the phone: when the gateway restarts, calls there lose their sound until somebody puts the call on hold and resumes it.

An older gateway keeps working, but when many calls come at once, emergency calls get their sound first only with 1.2.1 or newer on both sides.

During the update from 1.2.0 a site is away for up to 40 seconds, emergency calls included, and its phones ring again once they have registered. Restart a phone to have it register at once.

## Command line

Manage sites with the [sites commands](/docs/command-line/reference/sites).
