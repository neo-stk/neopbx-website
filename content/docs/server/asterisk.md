---
title: Asterisk connection
seoTitle: Monitor the Asterisk connection - NeoPBX docs
description: Check the link to Asterisk, apply its configuration and see when it needs a restart.
order: 1
icon: dns
related: /docs/server/docker-maintenance, /docs/development/ports
---

NeoPBX writes Asterisk's configuration and connects to it through the Asterisk REST Interface (ARI) on the same host. Asterisk handles SIP and media. The console stays available if Asterisk stops, and the server keeps trying to reconnect.

## Check the connection

Open **Admin** → **Settings** → **Network and certificates** → **Phone engine**. The page shows the link state. When connected, you can see Asterisk's uptime, active calls and registered devices. You can also see when the server last wrote the configuration and whether files on disk match it. **Asterisk is switched off on this server** means the server is running in console-only mode, as in the sample below.

![The Asterisk page on a test server running with Asterisk switched off](shot:phone-system)

## Change the call network

Open **Admin** → **Settings** → **Network and certificates** to set SIP ports and the UDP range for audio and video. If the server is behind NAT, see [Behind a router](#behind-a-router). With an external address set, NeoPBX adds its own private, shared, loopback and link-local IPv4 addresses to the local networks Asterisk uses. Asterisk uses those entries to advertise the external address for audio to outside peers. Review the additions on that same page. NeoPBX detects addresses in the network namespace it shares with Asterisk. A specific SIP bind limits the automatic list to that address. See [Ports](/docs/development/ports) for defaults.

![The network settings for IPv6 and phones outside the office](shot:call-network)

SIP and audio run over IPv4. To let phones reach the server over IPv6 too, open **More network settings** and set **SIP and audio over IPv6** to **On**, or to **On when the server has a public IPv6 address**. Lines stay on IPv4 unless their provider needs IPv6. See [IPv4 or IPv6](/docs/phone-system/trunks#ipv4-or-ipv6). The setting is refused while `NEOPBX_SIP_BIND` limits SIP to one address.

Saving writes the new configuration. RTP range changes take effect after a reload for new calls. The external address and the local networks take effect at once. Changes to the SIP ports and to IPv6 require an Asterisk restart. See [Certificates and HTTPS](/docs/server/certificates#use-a-reverse-proxy-or-sip-over-tls) for the SIP TLS listener and its certificate.

## Behind a router

A server in an office usually has a private address, and the router has the public one. NeoPBX has to tell providers and phones outside the public address. Otherwise they send the sound to an address they cannot reach, and calls are silent.

1. Forward the SIP ports and the UDP range for audio and video from the router to the server. [Ports](/docs/development/ports) lists them.
2. Open **Admin** → **Settings** → **Network and certificates**, then **More network settings**. Enter the router's public IPv4 address in **External address**. If your public address changes, enter a hostname that your router keeps current. NeoPBX looks the name up every minute. If the name gives no answer or a private address, calls keep the last address, also after a restart. After a new address your lines sign in again.
3. Under **Local networks**, add the networks of your phones, such as `192.168.7.0/24`. Phones there get the server's private address. Add networks connected through a VPN too.
4. Save.

A server with a public address of its own needs no external address.

**Home** in the administration says **Calls may have no sound** or **Calls to outside numbers are refused** when these settings do not fit:

| What it says | What to do |
|---|---|
| The external address does not lead to an IPv4 address | Correct the hostname, or enter the IP address |
| The external address is a private address | Enter the router's public address, not the server's |
| Providers see this server at another address | Enter that address as the external address |
| The local networks include the provider's address | Remove that network, for example `0.0.0.0/0` |
| No external address is set | Enter the router's public address, or a hostname the router keeps current |
| The external address has no IPv4 address, so calls are refused | Correct the hostname, or enter the IP address |
| Phones are told the external address | Add the phones' network to the local networks |

NeoPBX refuses calls to outside numbers only when it never learned an address for the hostname, because the provider would send their sound to a private address. Calls inside work, and emergency calls still go out, but may have no sound.

The server cannot see its own public address from behind a router. Open the line and select **Test connection**: the test asks your provider at which address it sees the server and compares it with the external address. NeoPBX asks no other service and does not change the setting.

## Apply or restart

Asterisk reads the files NeoPBX writes. Put local additions in the `custom/` folder in Asterisk's configuration directory. If someone edits a file NeoPBX manages, **Asterisk** reports the difference. Select **Apply now** there to write the managed configuration again.

When a change needs a restart, select **Restart when no call is up** to wait for Asterisk to be idle. **Restart now…** asks for confirmation and ends active calls. Restarting the NeoPBX server alone leaves Asterisk running.
