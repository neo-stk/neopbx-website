---
title: Call parking
description: Put a call on a shared slot and pick it up at another phone.
order: 17
icon: pin
---

Park a call when someone needs to continue it from another phone. The caller hears music while they wait.

![Parking slots and their return settings](shot:docs-parking)

## Add a slot

1. Open **Parking** and select **Add slot**. Give the slot a free internal number, a name and a department.
2. Set how many calls the slot holds and how long they can wait. Pick the music and a return destination if needed. With no destination, the call rings the extension that parked it.
3. Select **Save**. Use **Change dial codes…** under **Dial codes and limit** to set codes and the server-wide limit.

## Park and retrieve a call

Blind-transfer the call to the slot, for example `770`. Dial that number from another phone to take the call that has waited longest there. If a slot is full, the transfer fails and the original call stays connected. In the console select **Take** on a parked call. Your own extension rings.

With the default code, a blind transfer to `*00*` parks on the first free slot. Dial `*10*` to take the longest-waiting call across the slots you can use. In multi-company mode only extensions in the slot's department can use it.

When the time is up and none of the phones it comes back to can be reached, the caller stays on the slot with the music. The call comes back every minute, for ten minutes, and then ends.

## Permissions and command line

Use `parking.view` to see slots and `parking.edit` to manage them. The server-wide settings need `server.config`. Acting on behalf of another extension through the API needs `call.control`.

List slots with the [parking commands](/docs/command-line/reference/parking).


```bash
neopbx parking list
```
