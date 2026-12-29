---
title: Phone system bridges
description: Connect two phone systems and choose which internal numbers colleagues can call across the link.
order: 21
icon: hub
---

A bridge connects the internal number plans of two phone systems. People dial a prefix followed by a number on the other system.

## Connect two systems

1. Set a public hostname or external address under **Settings** → **Network and certificates**. On the first server open **Lines** → **Sites and links** and select **Add bridge**.
2. Under **How the servers find each other**, select **The other server registers here** if the other server initiates the connection. For fixed addresses on both ends, select **By address** and enter the peer's address.
3. Choose the dialing prefix and the numbers the remote system may reach. Save and copy the pairing code. Keep it private because it can contain a password.
4. On the second server open **Bridges** and choose **Pair with a code…**. Paste the code, set that server's prefix and choose which of its numbers to expose. Save and check the link state before dialing over it.

NeoPBX treats calls to the other side's numbers as internal calls. Incoming calls can reach only the exposed numbers and their permitted department. A bridge without exposed numbers reaches only extensions, ring groups, queues, IVR menus and call flows. Every other kind of number, such as paging groups, shared voicemail boxes or conference rooms, is reached only when its number is listed. You can cap simultaneous calls. Emergency calls use the emergency route, and the bridge rejects loops.

## Send outside calls over a bridge

An [outbound rule](/docs/phone-system/outbound) can name a bridge next to your trunks, for example as the last way out when your own provider fails. The other server then places the call and shows one of its own numbers. If it can't take the call, NeoPBX tries the next trunk of the rule.

The other server has to allow this. Its administrator edits the bridge there and turns on **Let the other side call outside numbers over this server's trunks**. It is off by default because those calls are billed there. That server's outbound rules, blocked numbers and call limits apply to them, and the whole bridge counts as one caller for the limits.

Turning it on takes your password and a number of **Minutes of these calls per day**. **These calls at once** limits how many run at the same time, 3 at first. A bridge that already allowed these calls before 1.3.0 keeps working, and Admin Home asks for the daily limit. A call that came in over a bridge never goes out over another one, so connect those two servers directly.

Emergency calls and calls to help lines never cross a bridge. They need a trunk on the server where the caller is.

## Show who is free on the other server

A key on a phone can show whether a colleague on the other server is free, ringing or busy, and call them. It works between two NeoPBX servers.

1. On the colleague's server, edit the bridge and turn on **Show the other side who is free, ringing or busy**. It is off by default.
2. On your server, open the keys of your phone, add a key of the kind **Extension of another server** and enter the number with the bridge's prefix, such as 95201.

The other side sees only extensions it can call over the bridge, and only these three states. Names, statuses and calls stay on the server. Do not disturb shows as busy, and a phone that is switched off shows as free. Each server decides for its own extensions.

An extension with **Hide in the phonebook** turned on is not shown to the other side. To show it anyway, add its number on its own under **Numbers the other side reaches**, such as 200-299,250.

If the key shows the extension as not available, the other server does not share it or the link is down. On many desk phones the lamp then looks the same as for a free extension.

## Permissions and command line

Use `trunk.view` to see bridges in scope. To manage them, you need `trunk.edit` across all departments. The console asks you to verify your identity before it shows the pairing code.

Check bridges with the [bridge commands](/docs/command-line/reference/bridges).


```bash
neopbx bridges list
```
