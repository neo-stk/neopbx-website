---
title: Numbers and inbound rules
description: Assign provider numbers to destinations and route calls by the caller's number.
order: 3
icon: pin
---

Each outside number, also called a DID, belongs to a trunk and a department. Its destination is where incoming calls normally go.

![Provider numbers with their trunks and destinations](shot:calling-numbers)

## Add numbers and set a destination

Open **Numbers** and select **Add numbers**. Choose the trunk and department. You can add one number or a consecutive range of up to 1,000 numbers. Set a destination, such as an extension, ring group, queue or digital receptionist.

To add a list from your provider, choose **Import CSV…** under **More**. The first row names the columns: `number`, `name`, `trunk`, `department` and `destination`. Trunk and department are names, and the destination is an internal number. Rows without a trunk or department take the ones you choose in the sheet. The preview shows what will happen to each row before anything is added.

![The preview of a number import with two rows left out](shot:import-numbers)

If the number has [office hours](/docs/phone-system/office-hours), the schedule can send calls elsewhere when the office is closed, on a break or on a holiday.

## Route by caller

Open **Call rules**, choose **Inbound** and select **Add inbound rule**. Choose the number being called, a caller pattern and a destination. Use `anonymous` for callers with no visible number, `*` for any caller, or put `*` at one end of a string of digits to match a prefix or suffix.

A caller who withholds their number is anonymous everywhere in NeoPBX, also when your provider passes the number on: on ringing phones, in conference rooms, in the call log and its exports, in the web caller and the apps, for webhooks and lookup providers. Nobody can look the number up later, because NeoPBX doesn't keep it. Calls logged before you updated to this version keep what they show. A fax still shows the station ID the sender's machine transmits, which is often its number.

Rules and blocks for `anonymous` apply to such a call. A block of a number catches that person also when they hide it, and the call log then shows a blocked anonymous call. A rule for the number doesn't apply. For an hour after an emergency call, neither a rule nor a block stops a hidden caller, because the [emergency service may be calling back](/docs/phone-system/statuses#after-an-emergency-call).

NeoPBX checks the rules for the called number in order. A rule can follow office hours and use the destination for the current state. If no rule applies, NeoPBX uses the number's destination. If none applies there either, the call can go to the trunk's default destination. A trunk cannot deliver a call to a DID assigned to a different trunk.
