---
title: Attack protection and address lists
description: Control which addresses reach the server and set limits for failed sign-ins, SIP registrations and outside calls.
order: 13
icon: shield
---

Use the address list to allow trusted networks or block abusive sources. Automatic blocks respond to repeated failed sign-ins and SIP registration failures.

## Set addresses and automatic blocks

1. Open **Security**, then **Addresses**. Select **Add address**, enter an IP address or CIDR range and choose whether to allow or block it. Set an expiry if the entry is temporary.
2. Check an address against the list to see which entry applies. Start with an exact address when you only need to block one source.
3. Under **Automatic blocks**, set the thresholds and block duration for the console and SIP. Review blocks under **Events**. Under **Feeds**, you can add a list of addresses to refresh automatically.

To remove many entries at once, tick them and select **Remove…**. To clear out one kind of block, such as wrong SIP passwords, choose it as the source and select **Remove all**. NeoPBX refuses a removal that would shut you out.

The server checks the source address of console traffic and SIP traffic it handles. With a reverse proxy, set [trusted proxies](/docs/server/settings#listener-storage-and-console) so the console sees the actual client. Allow entries take precedence over block entries. NeoPBX keeps an administrator from blocking their current address. Existing calls can finish. Media traffic still needs your network firewall.

## What an automatic block shuts off

| Reason | What is blocked | What goes on |
|---|---|---|
| Failed SIP requests | SIP from this address | The console, the web caller and the apps |
| Failed sign-ins | SIP, and every new sign-in from this address | Whoever is signed in there already, in the console, the web caller and the apps |

An entry you or a feed made shuts off SIP, the console, the web caller and the apps, also for people who are signed in there.

- Failed SIP requests count only over TCP and TLS. Failures over UDP block nobody and are listed under **Events** as **Sender not proven**. To block such an address, add it by hand or use a feed.
- The addresses of your lines, of registered phones and of the gateways of remote sites are never blocked automatically.
- An administrator who is signed in at a blocked address can remove the entry there after entering their password again.

A phone that has not registered from a blocked address in the last day cannot call from there, not even emergency numbers. Remove the entry to let it through.

## Limit SIP requests

NeoPBX counts the SIP requests of each address and each phone before it checks a password. Set both limits under **Automatic blocks**: 30 requests a second per phone and 100 per address unless you change them. Ten seconds' worth may arrive at once, so an office can start all its phones together. Enter 0 to turn a limit off. NeoPBX refuses less than 10 per phone and 20 per address, because an office would take very long to come back after an outage.

- What is over a limit is left out. The phone tries again by itself, and nobody is blocked.
- Emergency calls are never limited, even from a phone that has sent too much.
- One broken phone uses up its own limit only. The other phones at the same address keep working.
- Phones that restart, or come back on a new port, register again within a few seconds, also while their address is over its limit. A fifth of the address's limit is kept for phones that registered from there in the last 24 hours. This needs the Asterisk image of the same version; **Home** says when an older one runs.
- The addresses of your lines and bridges are never limited. For web phones, phones behind a site gateway and allowed addresses, only the limit per phone counts.

If a phone or an address stays over a limit for a minute, **Home** names it. The security events and the event log keep an entry with its address.

## Limit outside calls

Open **Call limits** and set limits for the server or individual departments. Limits can stop new outside calls when a threshold is reached. Emergency calls are exempt. Use **Passwords** to review password rules and flagged accounts.

## Permissions and command line

Open and change these security settings with `server.config`. The console asks you to verify your identity before applying changes.

List the block entries with the [security commands](/docs/command-line/reference/security).


```bash
neopbx security list --action block
```
