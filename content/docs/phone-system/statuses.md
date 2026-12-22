---
title: Statuses and forwarding
description: Set your availability, choose when devices ring and forward calls by status.
order: 6
icon: support_agent
---

Open **My status** to tell colleagues whether you're available, away or in do not disturb. You can rename the two additional statuses, which start as Lunch and Business trip. Add a message or an end time if you want the status to change back automatically. Being on a call is a separate line state.

![Extensions with their current status](shot:calling-status)

## Decide what rings

On **My status**, open the settings for the status you want to change. You can set the ring time, allow another call while you're talking, ring your mobile alongside other devices, and control ring group calls or queue logins. Do not disturb sends calls straight to the no-answer rule.

**Notify the apps of incoming calls** decides whether a call wakes your phone app or reaches a browser without an open phone tab. When it is off, that holds for calls to you, to a ring group and to a queue. Devices that are connected ring as before. If the emergency service may be calling back after an emergency call, NeoPBX notifies the apps whatever your status says.

## Set forwarding and exceptions

Set destinations for unanswered calls, busy calls and calls when no device is registered. You can choose different destinations for internal and external callers. A forward to an outside number follows [outbound rules and restrictions](/docs/phone-system/outbound). You cannot set an emergency number as a forwarding target.

Exceptions run before the rules for the current status. Use them for a particular caller pattern, the number the caller dialled or a time range. Use the status schedule to change your status at set times during the week. An administrator with access to **Statuses** can open an extension's status and forwarding settings.
