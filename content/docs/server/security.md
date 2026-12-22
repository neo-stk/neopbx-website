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

## Limit outside calls

Open **Call limits** and set limits for the server or individual departments. Limits can stop new outside calls when a threshold is reached. Emergency calls are exempt. Use **Passwords** to review password rules and flagged accounts.

## Permissions and command line

Open and change these security settings with `server.config`. The console asks you to verify your identity before applying changes.

List the block entries with the [security commands](/docs/command-line/reference/security).


```bash
neopbx security list --action block
```
