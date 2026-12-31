---
title: Switchboard
description: See colleagues, live calls and waiting callers, then take a call or send it to an extension.
order: 23
icon: swap_vert
---

The switchboard puts extension status and waiting calls on one page. Reception staff can take waiting calls or send them to a colleague.

![The live page with active and parked calls, queues and agents](shot:docs-switchboard)

## Take or transfer a call

1. Open **Switchboard**. Read the list of extensions and their status. The waiting list includes ringing calls and callers in queues.
2. Drag a call onto an extension to send it there. With the keyboard, choose **Pick** on the call and choose **Send to** on the destination extension. Press Escape to cancel the selection.
3. Select **Pick up** to send a waiting call to your own extension. Your phones ring, then you speak to the caller when you answer.

A waiting call leaves its previous destination. Sending an active call to an extension transfers it without consultation. Emergency calls cannot be diverted.

**Park** on an active call puts the other side on a parking slot. It then waits under **Parked calls**, where you take it back. You cannot park a colleague's call to the emergency service or a help line.

## Set someone's status

Open the menu next to an extension on **Live** and select **Set status**. Choose the status, add a message if you like and set how long it lasts. The audit log records who set it.

**Compact** shows one line per person, which helps with many extensions. The browser remembers the choice.

## Permissions and command line

The switchboard needs `presence.view`. To divert a call ringing at another extension or waiting in a queue, you need `call.control` for the call's department. You can divert calls that ring on your own extension. Parking a colleague's call also needs `call.control` in their department. Setting a colleague's status needs `status.edit` in theirs.

Read the switchboard with its [command line reference](/docs/command-line/reference/switchboard).


```bash
neopbx switchboard show
```
