---
title: BLF, presence and pickup
description: See who's ringing or on a call, set BLF keys and pick up a ringing call.
order: 13
icon: monitoring
---

Presence shows the status a colleague set and what their extension is doing. A line can be idle, ringing, calling, on a call, on hold or offline. Who you can see depends on your departments and on the permission **See the status of others**. It alone decides, also whether you see that someone is on a call. All built-in roles have it. A custom role or an API token without it (`presence.view`) sees no statuses.

## Set up BLF

A busy lamp field (BLF) key watches a colleague's extension. Open the device from **Extensions** and find its programmable keys. Assign a **BLF** key to a visible extension. On supported phones, a registered phone can subscribe to that extension's line state. Individual desk phone models decide how to show it. In the web caller, the team list shows the line state of every colleague you may see.

![The team in the web caller while a call rings at Mira Novak](shot:web-caller-team)

A phone shows only the extensions its person may see. When that changes, for example because the extension moves to another department, the keys for extensions it may no longer see go out within a few seconds.

## Pick up a call

With the default code, dial `*20*` followed by the extension's number to take the call that has been ringing there the longest. Dial `*20*` alone to take the longest-ringing call you may pick up. When you take it, the other devices stop ringing. In the web caller, select **Pick up** in the team list or on the colleague's page.

A department can allow colleagues to pick up its calls or restrict pickup to people with call control. An administrator can change or switch off the feature code. If a BLF key is set up for pickup, the phone can dial the code for you.
