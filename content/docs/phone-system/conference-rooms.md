---
title: Audio conference rooms
description: Give people a dial-in number for group calls and let moderators manage participants.
order: 18
icon: groups
---

A conference room gives a group call an internal number. You can also route an incoming number, an inbound rule or a menu key to the room.

## Set up a room

1. Open **Conference rooms** and select **Add room**. Pick a department and a free internal number.
2. Set a participant PIN, a moderator PIN or both. Add moderator extensions if they should join as moderators without a PIN.
3. Choose when the room opens and closes, whether participants wait for a moderator and what they hear when someone joins or leaves. Save the room.

Share the number and participant PIN. If the room waits for a moderator, callers hear music until one joins. Outside the open times they hear that the room is closed. A room can hold up to 200 participants. **Limits** on the rooms page lowers that for every room of the server.

## Run the conference

Open the room to see who is speaking. A moderator can mute people, remove them, lock the room, call people into it, record it or end it for everyone. For browser video see [Video meetings](/docs/web-caller/meetings).

![A conference room with three people in it, one more ringing, and a recording running](shot:conference-room)

In Android Auto the phone app lists the rooms you moderate and joins them without a PIN.

## Call people into the room

Select **Call someone in** and choose an extension, or type a phone number. An extension joins as soon as someone answers. Whoever answers at a phone number presses 1 to join, so a mailbox never ends up in the conference.

A phone number is called as if you dialled it yourself. Your outbound rules and call limits apply, your caller ID shows, and the call appears in your call log. You need an extension of your own for it. Emergency numbers and help lines cannot be called into a room.

People who were called and are not in the room stay in the list with the reason, such as **Busy** or **No answer**. Select **Call again** to try once more, or **Stop calling** while their phone rings.

## Call a list of people when the room opens

Open the room, select **Edit** and set when it opens. Under **Call people when it opens** add up to 50 extensions and phone numbers. The room calls all of them at that time, once. Set a new opening time to call them again.

The calls are yours if you were the last to change the list or the opening time. If you lose the right to change the room, your account is disabled or your extension goes to someone else, nobody is called, and the room's page and the audit log say why. By default an extension can have three outside calls at once, so raise that limit for a longer list of phone numbers.

**Limits** on the rooms page sets how many people schedules may call in 24 hours, 100 to begin with.

## Record a conference

A room is recorded only if a recording rule says so. Add a rule under **Recording and speech** in the settings, choose **A conference room** under **Applies to** and pick the room. With **Always** the recording runs while two or more people talk. With **On demand** a moderator starts it with **Record** and ends it with **Stop recording**.

Everyone hears the rule's notice before the recording starts. Whoever joins later hears it before they enter. If the rule lets people object with a key and someone does, nothing is recorded while they are in the room. The same holds for people whose own rule keeps others from recording them.

Someone who has the room on hold during the notice hears it when they come back, before the recording goes on. If the server was down when they came back, everything recorded in that time is cut from the file.

The second time the same person comes back without having heard the notice, the recording goes on without them for the rest of the conference, and no notice plays again. The others still hear them. Only the person left out hears a short prompt: "This conference is being recorded without you." It plays when it happens and each time they call in again while the room is recorded. The room's page names them, and the recording says that someone is not in it. Calling in again doesn't change that. Callers without a number count as one person, so they are left out together. Someone who calls from another number counts as a new person.

When people came back like this six times in one conference, the recording ends. Everyone in the room hears that it stopped, and the room's page says why.

After that a moderator can select **Allow recording again** on the room's page. Everyone then hears the notice from the start, and a new recording begins. Whoever was left out is recorded again too, once they have heard it. For the rest of the conference, whoever joins hears a notice first, even if the rule asks for none. A recording that was cut or ended this way says so under **Ends early**: from when to when, and why.

Only people with `recording.view` in the room's department can play or download the recording. Having been in the conference is not enough.

## Permissions and command line

Use `conference.view` to see rooms and `conference.edit` to set them up. The room's moderator extensions and people with `conference.moderate` in the room's department can run it from the console. Changing the limits needs `server.config`.

List rooms with the [conference commands](/docs/command-line/reference/conferences).


```bash
neopbx conferences list
```
