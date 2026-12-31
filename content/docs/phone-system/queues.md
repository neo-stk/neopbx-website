---
title: Queues
description: Set up agent strategies, waiting announcements, callbacks and service-level monitoring.
order: 9
icon: support_agent
---

A queue answers calls and plays music while it offers the calls to agents. Use its internal number to call it directly or choose it as a destination for incoming calls.

![Queues with their strategies and agents](shot:calling-queues)

## Choose who rings

Open **Queues** and select **Add queue**. Assign a department, internal number and the extensions that answer calls. Set how long each offer rings and how much wrap-up time agents get after a call.

| Strategy | How the queue offers calls |
|---|---|
| Ring all | Offers the call to every free agent at once. |
| In order | Tries agents in list order, optionally starting at a random place. |
| Round robin | Starts after the agent that received the last offer. |
| Free the longest, least talk time or fewest answered | Picks an agent based on their available time or this queue's counters. |
| Three at a time | Offers to groups of three in list order or at random. |
| By skill | Applies ring all, random-start hunting, round robin or fewest answered within a skill level. You can move to other levels based on availability or time. |

Agents sign in separately to each queue under **My queues**. A break applies across their queues. The queue skips agents who are busy, on break or wrapping up. Wrap-up starts when the call ends, or when the agent transfers or parks it. An agent who moves a queue call to another device or their mobile stays busy until it ends. You can set the queue to sign an agent out after consecutive missed offers.

## Show the queue's name on ringing phones

In a queue's settings, **On ringing phones** puts its name before or after the caller's, for example "Sales: Max Weber". An agent of several queues then sees what a call is for. It is off at first, because a small display may cut the caller's name off. The number stays the caller's, so calling back works, and a caller who hides their number stays hidden. Only devices of the queue's department show the name. A call that may be the emergency service calling back shows nothing added. [Numbers](/docs/phone-system/inbound) with a name have the same setting; the queue's name wins.

## Set waiting and callbacks

Set the hold music, announcements, maximum queue size and maximum wait. Choose where calls go when the queue is full, the wait ends or no agent is logged in.

If you offer a callback, a caller with a number can press the configured key and hang up while keeping their place. You can also book a callback at the wait limit. When it's their turn, NeoPBX rings an agent first. After the agent answers, it dials the caller using the agent's outbound rules.

## Check the service level

Set the service-level time for the queue. The live view flags callers who wait past it and counts calls answered within the target, breaches, abandoned calls and callbacks. The live counters start over when the server restarts. They can also reset on a schedule or by hand.
