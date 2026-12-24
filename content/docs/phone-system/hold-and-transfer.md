---
title: Hold and transfer
description: Put a call on hold, transfer it directly or speak to the recipient first.
order: 12
icon: swap_vert
---

Use your phone's hold control to pause a call. The other party hears music on hold. Resume from the same phone to speak again. When a second call comes in and your status allows it, you can hold the first call and answer the second.

## Transfer directly

A direct or blind transfer sends the other party to a number without a consultation call. Use your phone's transfer control and enter the destination. The person you're transferring hears music while the destination rings. If the destination cannot take the call, NeoPBX can ring you back when the call handling settings allow it.

## Ask before transferring

Put the first call on hold and ring the recipient. Once they answer, use your phone's attended transfer control to join the two other parties and leave both calls. Transferring before the recipient answers turns it into a blind transfer. See the [web caller controls](/docs/web-caller/calls#transfer-a-call) if you're using the browser.

## What an outside party sees

An outside party keeps seeing the caller ID the call started with, also after a transfer. NeoPBX never tells the provider the name or internal number of whoever takes over. Over a [bridge](/docs/phone-system/bridges) to another NeoPBX server, the phones there show who has the call now, unless the caller hides their number.

## Add someone to your call

Three people can talk in one call. To bring in a colleague or an outside number without calling them first, add them from **Supervisor**, **Live**: open **More** on the call and choose **Add person**. You two keep talking while the other phone rings, and all three hear each other once it's answered. If nobody answers, your call stays as it was and the board says why.

Only a person or an outside number can join, not a menu, a queue or a mailbox. Call an emergency number on its own and merge the two calls afterwards. If you made the call of three and put it on hold, the other two go on talking.

## Control calls on the live board

**Supervisor**, **Live** shows every call you may see, with controls for the ones you may control. **Hold**, **Resume**, **Transfer** and **Park** work on a call you're on, and on a colleague's call when your role allows it.

![A call on the live board with its controls and the open More menu](shot:live-call-controls)

- **Transfer** sends the call to a person or number. When someone on the call has a second call, the same sheet can connect the two other people and take that person out of both.
- **Merge** under **More** joins two calls of the same person into one call of three.

Controlling a colleague's call needs `call.control` in the department of the call and in the colleague's. An emergency call can only be held, transferred, merged, parked, recorded, sent tones or ended by the people on it. A colleague's call to a help line can only be ended.

## Settings for hold and transfers

Under **Settings**, **Server**, **Hold and transfers** you set the music callers hear on hold, how many seconds a transfer or an added person rings, and whether the call rings back when nobody takes it. On the command line:

```bash
neopbx calls update-handling --transfer-ring-seconds 25
neopbx calls add 3f2a9c1e0b7d4a55 --number 203
```

## Take your call on another phone

You're talking on one phone and want to go on at another one of your own devices, such as the desk phone in the workshop. Dial `*88` there: your call is on that phone at once, and the first one hangs up. The other party notices nothing. If you have several calls, the one you're talking on comes over. The code only brings your own calls, never a colleague's.

In the web caller and the apps, use **Take it here** instead. An administrator can change the code under **Lines**, **Dial codes**.
