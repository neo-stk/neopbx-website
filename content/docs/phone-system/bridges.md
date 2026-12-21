---
title: Phone system bridges
description: Connect two phone systems and choose which internal numbers colleagues can call across the link.
order: 21
icon: hub
---

A bridge connects the internal number plans of two phone systems. People dial a prefix followed by a number on the other system.

## Connect two systems

1. Set a public hostname or external address in **Settings**, under **Network**. On the first server open **Bridges** and select **Add bridge**.
2. Under **How the servers find each other**, select **The other server registers here** if the other server initiates the connection. For fixed addresses on both ends, select **By address** and enter the peer's address.
3. Choose the dialing prefix and the numbers the remote system may reach. Save and copy the pairing code. Keep it private because it can contain a password.
4. On the second server open **Bridges** and choose **Pair with a code…**. Paste the code, set that server's prefix and choose which of its numbers to expose. Save and check the link state before dialing over it.

NeoPBX treats bridge calls as internal calls. Incoming calls can reach only the exposed numbers and their permitted department. A bridge without exposed numbers reaches only extensions, ring groups, queues, IVR menus and call flows. Every other kind of number, such as paging groups, shared voicemail boxes or conference rooms, is reached only when its number is listed. You can cap simultaneous calls. Emergency calls use the emergency route, and the bridge rejects loops.

## Permissions and command line

Use `trunk.view` to see bridges in scope. To manage them, you need `trunk.edit` across all departments. The console asks you to verify your identity before it shows the pairing code.

Check bridges with the [bridge commands](/docs/command-line/reference/bridges).


```bash
neopbx bridges list
```
