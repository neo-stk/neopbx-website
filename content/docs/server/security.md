---
title: Attack protection and address lists
description: Control which addresses reach the server and set limits for failed sign-ins, SIP registrations and outside calls.
order: 13
icon: shield
---

Use the address list to allow trusted networks or block abusive sources. Automatic blocks respond to repeated failed sign-ins and SIP registration failures.

## Set addresses and automatic blocks

1. Open **Settings** → **Sign-in and security** and go to **Addresses**. Select **Add address**, enter an IP address or CIDR range and choose whether to allow or block it. Set an expiry if the entry is temporary.
2. Check an address against the list to see which entry applies. Start with an exact address when you only need to block one source.
3. Under **Automatic blocks**, set the thresholds and block duration for the console and SIP. Review blocks under **Events**. Under **Feeds**, you can add a list of addresses to refresh automatically.

To remove many entries at once, tick them and select **Remove…**. To clear out one kind of block, such as wrong SIP passwords, choose it as the source and select **Remove all**. NeoPBX refuses a removal that would shut you out.

The server checks the source address of console traffic and SIP traffic it handles. With a reverse proxy, set [trusted proxies](/docs/server/settings#listener-storage-and-console) so the console sees the actual client. Allow entries take precedence over block entries. NeoPBX keeps an administrator from blocking their current address. Existing calls can finish. Media traffic still needs your network firewall.

## What an automatic block shuts off

| Reason | What is blocked | What goes on |
|---|---|---|
| Failed SIP requests | SIP from this address | The console, the web caller and the apps |
| Failed sign-ins | SIP, and every new sign-in from this address | Whoever is signed in there already, in the console, the web caller and the apps |

An entry you or a feed made shuts off SIP, the console, the web caller and the apps, also for people who are signed in there. [Emergency calls](#emergency-calls-from-a-blocked-address) still go out.

- Failed SIP requests count only over TCP and TLS. Failures over UDP block nobody and are listed under **Events** as **Sender not proven**. To block such an address, add it by hand or use a feed.
- The addresses of your lines, of registered phones and of the gateways of remote sites are never blocked automatically.
- An administrator who is signed in at a blocked address can remove the entry there after entering their password again.

A phone that registered from the blocked address in the last day keeps working there. Any other phone reaches only emergency numbers from there. Remove the entry to let it through.

**Home** names a block under **Needs attention** when it keeps a phone, a person or the gateway of a remote site out. **Unblock** lifts it: an entry is removed, and an address from a feed is added to the allowed ones. A phone that never registered from that address isn't named.

## Emergency calls from a blocked address

A desk phone, the web caller or an app with a valid sign-in reaches emergency numbers from a blocked address, whoever or whatever blocked it. When the emergency service calls back, the web caller and the apps ring there too.

- Don't count on this for a desk phone that has to work. Many desk phones don't dial while they aren't registered, and they can't register from a blocked address. Remove the entry, or allow the address.
- At an address you or a feed blocked, nobody can sign in anew. The web caller and the apps have to be signed in there already.
- Emergency calls from a blocked address have a limit of their own, which the devices there share. Phones on TLS or TCP keep a part for themselves.
- With `--sip-firewall`, it is Asterisk that refuses blocked addresses, not the firewall, so that emergency calls get through.
- Each such call is under **Events** with its address, and in the call log.

This needs the Asterisk build of 1.3.0 or newer. On a native install, [put it in from the command line](/docs/server/updates#the-native-install-and-the-vm-image). The text above the address list says whether emergency calls get through.

## Limit SIP requests

NeoPBX counts the SIP requests of each address and each phone before it checks a password. Set both limits under **Automatic blocks**: 30 requests a second per phone and 100 per address unless you change them. Ten seconds' worth may arrive at once, so an office can start all its phones together. Enter 0 to turn a limit off. NeoPBX refuses less than 10 per phone and 20 per address, because an office would take very long to come back after an outage.

- What is over a limit is left out. The phone tries again by itself, and nobody is blocked.
- Emergency calls are never limited, even from a phone that has sent too much. Only from a [blocked address](#emergency-calls-from-a-blocked-address) do they have a limit.
- One broken phone uses up its own limit only. The other phones at the same address keep working.
- Phones that restart, or come back on a new port, register again within a few seconds, also while their address is over its limit. A fifth of the address's limit is kept for phones that registered from there in the last 24 hours. This needs the Asterisk image of the same version; **Home** says when an older one runs.
- The addresses of your lines and bridges are never limited. For web phones, phones behind a site gateway and allowed addresses, only the limit per phone counts.

If a phone or an address stays over a limit for a minute, **Home** names it. The security events and the event log keep an entry with its address.

## Limit outside calls

Open **Settings** → **Sign-in and security** and go to **Limits of outside calls**. The minutes per day and the limits of single departments are under **More call limits**. Limits can stop new outside calls when a threshold is reached. Emergency calls are exempt. **Password rules** on the same page has the rules for passwords, and **More password rules** lists flagged accounts.

## Permissions and command line

Open and change these security settings with `server.config`. The console asks you to verify your identity before applying changes.

List the block entries with the [security commands](/docs/command-line/reference/security).


```bash
neopbx security list --action block
```
