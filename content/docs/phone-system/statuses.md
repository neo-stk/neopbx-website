---
title: Statuses and forwarding
description: Set your availability, choose when devices ring and forward calls by status.
order: 6
icon: support_agent
---

Open **Status and forwarding** to tell colleagues whether you're available, away or in do not disturb. You can rename the two additional statuses, which start as Lunch and Business trip. Add a message or an end time if you want the status to change back automatically. Being on a call is a separate line state.

![Your own status with its message and end](shot:calling-status)

## Decide what rings

On **Status and forwarding**, open the settings for the status you want to change. You can set the ring time, allow another call while you're talking, ring your mobile alongside other devices, and control ring group calls or queue logins. Do not disturb sends calls straight to the no-answer rule. On many desk phones, the phone's own [do not disturb button](/docs/server/provisioning#the-do-not-disturb-button) sets the status too.

**Notify the apps of incoming calls** decides whether a call wakes your phone app or reaches a browser without an open phone tab. When it is off, that holds for calls to you, to a ring group and to a queue. Devices that are connected ring as before.

## After an emergency call

The emergency service may call back. For an hour after an emergency call, calls from outside to the caller's department ring every device of the person they are for: desk phones, the phone app and browsers. That also holds in do not disturb, in a status that rings no device and for members of a ring group. The calls also get through when the line is at its call limit or takes no incoming calls, but not on a line that is switched off. If nobody answers, the no-answer rule applies as usual.

NeoPBX can't tell the emergency service from other callers. So for that hour, **every** outside call to the department rings through do not disturb. If the emergency call showed the server's emergency number or the main number of a trunk, this applies to everyone. Calls from colleagues still follow your status. A queue doesn't ring agents who are logged out, and do not disturb logs you out by default. Don't let the number shown for emergency calls lead only to a queue.

After a restart, the server looks up the emergency calls of the last hour. While its database can't tell it yet, every outside call counts as a possible call back.

If you got another extension in that hour, a call to your old one rings your devices too. The web caller and the apps then show "Incoming on 201", and a desk phone shows "For 201" with the caller, so you know why it rings. Your devices also ring when the person who has your old extension now is on an emergency call. That person's devices stay quiet.

## Set forwarding and exceptions

Set destinations for unanswered calls, busy calls and calls when no device is registered. You can choose different destinations for internal and external callers. A forward to an outside number follows [outbound rules and restrictions](/docs/phone-system/outbound). You cannot set an emergency number as a forwarding target. Calls can also go to voicemail, a queue, a ring group, a menu, a call flow or a fax box.

Exceptions run before the rules for the current status. Use them for a particular caller pattern, the number the caller dialled or a time range. Use the status schedule to change your status at set times during the week. An administrator with access to **Statuses** can open an extension's status and forwarding settings.

Turn on **Ring here again when nobody answers there** on an exception to get the call back when its destination does not take it.

In the phone app and the desktop app you find the same under **Settings**, **Forwarding**: the rules of each status, the exceptions with office hours, and every place a call can go to.

## Forward your calls by dial code

For a day out of the office, forward your calls from your phone. These forwards hold in every status until you switch them off:

| Dial | Forwards | Switch it off |
|---|---|---|
| `*21*` and the number | every call | `#21` |
| `*61*` and the number | the calls nobody answers | `#61` |
| `*68*` and the number | the calls while you're busy, and those you decline | `#68` |

The code without a number takes the one you used last. On a phone whose `#` key dials, use the code with your own number to switch the forward off, for example `*21*201` at extension 201. Or an administrator changes the switch-off codes to ones without `#` under **Dial codes**: `*21` can stand beside `*21*` and a number.

Calls to a ring group or a queue go on ringing your devices. On a phone without a person, such as in a meeting room, the codes forward to an extension only. An administrator can set an outside number for it in the console.

You find the same under **Call forwarding** on **Status and forwarding**. The web caller and the apps show a forward that is on, and one tap switches it off. A number your extension may not call, an emergency number and a help line can't be the target. Your devices still ring for a possible call back from the emergency service, and when the person your calls go to calls you.

An administrator can change the codes under **Dial codes**. If one of your own codes was already in the way of a new one, yours stays and the new one is switched off there.

## Choose the number a forwarded call shows

A call that goes on to a mobile or another outside number shows your number. It can show who is calling instead:

1. Set **What a forwarded call shows** to **The caller's number**, for the whole server in the call settings or for one extension on its forwarding page.
2. Turn on **The provider allows other numbers than ours** on the line. Providers often call this CLIP no screening. At easybell, choose it in the customer portal first. On lines of htp Business FleX it is on already.

If the provider refuses the caller's number, the call goes out once more with yours. Callers who hide their number stay hidden, and your number shows. It also shows for calls from colleagues and over a bridge. Emergency calls always show their own caller ID.

## Follow the office hours

If your department has [office hours](/docs/phone-system/office-hours) of its own, an exception can apply during them, outside them, during breaks or on holidays. An exception with its own days and times can leave out holidays.

Turn on **Change the status with the office hours** to have your status set when they begin, end or break. A status you set by hand holds until the office hours change next.

![An exception that applies outside office hours](shot:forwarding-office-hours)

If someone in your department called an emergency number within the last hour, office hours do not hold back calls from outside, because it may be the emergency service calling you back.
