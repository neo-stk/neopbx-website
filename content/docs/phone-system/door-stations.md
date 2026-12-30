---
title: Door stations
description: Open the door from a call and see who is outside on the door station's camera.
order: 27
icon: lock
---

A door station rings like any other phone. The people you list for it can open its door while they talk to it, and see its camera while it rings.

![A call from the front door in the web caller, with the camera and the button that opens the door](shot:door-call)

## Set up a door

1. Give the door station an extension without a person: open **Admin**, **Devices**, **Rooms and doors** and select **Add**. Add a SIP device to it and sign the station in with its login, or set it up as a phone when the [supported phones](/docs/server/provisioning) list the model.
2. On the extension's page, select **Make this a door station**. In **Code that opens the door**, enter the code set on the station.
3. Under **Who may open it**, add the people. Nobody else can open the door, administrators included. The right belongs to the extension: whoever has it next can open the door too, once somebody with `door.edit` gave it to them.
4. Select **Save**.

![Who may open the front door, its key and its camera](shot:door-settings)

NeoPBX stores the code encrypted and never shows it again. It is in no log, and the recording of a call is silent while the code goes out.

## Open the door

Answer the call first. Then press **Open the door** in the web caller, the desktop app or the phone app. On a desk phone, press the pound key, or the key you set under **Key to press in the call**.

- The door opens only for the person on the call. Someone who is listed but not on the call cannot open it.
- You can't open a door while the call is on hold.
- Keys pressed by anyone on the call never reach the station, so somebody who knows the code cannot type it in.
- A person can open a door once every three seconds and six times a minute.
- With **Also from the person's mobile** on, the key works on a mobile too when the call went on to it. It is off by default, because a phone number alone does not prove who is calling.
- While the server is down, no call opens a door. The station can still ring for inbound calls and call the emergency services, but when somebody rings at it no phone rings.

The [audit log](/docs/administration/audit-log) names the person, the door and the call for each opening.

## Show the camera

Under **Camera**, enter the address of a still picture or an MJPEG stream, and the login if the camera asks for one. The address needs `https`, or has to be in the server's own networks.

The server fetches the picture, so the apps never learn the address or the password. Only people who may open the door see it, and only while the door rings them or talks to them. The picture changes once a second. A desk phone shows the station's own video when both support it in the call.

## Set the door station

| Station | What to set |
|---|---|
| Grandstream GDS37xx and GDS372x | NeoPBX writes the code into the station's file when it sets up the station. Camera address: `/snapshot/view0.jpg` on the station. |
| Akuvox | Set the same code under the DTMF settings of the door relay. The code has one to four digits. |
| Other stations | Set the same code on the station and let it take tones as RFC 4733 or SIP INFO. |

Turn off in-band tones on the station. Otherwise it can hear a code that somebody plays as sound.

If the door stays shut, open **More** and send the code as **SIP INFO** instead.

## Permissions

You need `extension.view` to see a door and `door.edit` to set one up, change it or remove it. By default only the owner and the system administrator have `door.edit`, because it decides who gets into the building. Changing extensions with `extension.edit` is not enough. Someone without `door.edit` does not see the camera's address. The owner can give the right to another role under [Roles](/docs/administration/roles).

You also need `door.edit` to change how somebody on a door's list signs in: password links, app invitations, another email address or sign-in source, turning off the second factor and **Sign in as**. The same goes for people who have `door.edit` themselves.

And you need it to hand out an extension that is on a door's list:

- give it to a person, also to yourself
- set up a phone for it, or show or renew its SIP login
- log it in at a shared phone for somebody, or set its PIN
- change the person's mobile or forwarding, while the door has **Also from the person's mobile** on

A manager who sets up phones for these people needs this right too. What people do for themselves, such as setting their own PIN, needs nothing more.

If the person's account is turned off, the extension opens nothing until it is on again. If the account is deleted or the extension is taken from them, it stays on the list but opens nothing. Give it to somebody, or select **Edit** and save the door, to let it open the door again.

In multi-company mode you can only list people of the door's own company.
