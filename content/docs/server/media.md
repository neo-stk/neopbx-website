---
title: Call media settings
description: Set codecs, SIP and media encryption, keypad signaling and NAT settings for devices and trunks.
order: 14
icon: tune
---

Media settings control the formats and network options NeoPBX offers when a device or trunk places a call.

## Set defaults and overrides

1. Open **Settings** → **Network and certificates** and open **More media settings**. In the group for your device type or trunks, enable the codecs you want to offer. Use the arrows to set their order.
2. Set SRTP for audio, TLS for SIP and the DTMF mode for keypad tones. Match the options your phones and provider support. Use G.711 first on an adapter that carries fax.
3. Set NAT options, ICE servers and the tone zone for the tones callers hear. Under the device and trunk overrides, add only exceptions to the group settings. Save and confirm your identity.

If TLS or SRTP is required and an endpoint cannot meet the requirement, NeoPBX can restrict it to emergency calls. G.729 needs both sides to support it because this build passes it through. The TURN shared secret applies to the web caller. Apps receive STUN. See [Asterisk networking](/docs/server/asterisk#change-the-call-network) for local networks and the external address.

## Permissions and command line

Use `server.config` to read or change server-wide media settings. A save in the console asks you to verify your identity.

Read the effective server settings with the [media commands](/docs/command-line/reference/media).


```bash
neopbx media settings
```
