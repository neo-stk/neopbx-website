---
title: Fax
description: Let a number take faxes with one switch, and manage the fax boxes that every person and department has without setup.
order: 20
icon: receipt_long
fold: true
---

Fax works without setup. Every person with an extension has a fax box of their own, and every department has one. Sending needs a file and a number; people do it in the web caller, see [Send and read faxes](/docs/web-caller/fax). This page is for admins: which numbers take faxes, and the boxes.

![Fax in the console under Supervisor, Calls, Faxes](shot:docs-fax)

## Let a number take faxes {alias=receive-faxes}

A number that takes faxes keeps ringing for voice calls. While nobody has answered, it listens for a fax machine; a fax goes into a fax box.

1. Open the number under **Admin**, **Incoming calls**. Under **Fax**, turn on **This number also takes faxes**. It applies at once. The line under the switch names the box: the person's own box for a number that leads straight to a person, else the department's. **Change** picks another box.
2. For a person, turn on **Takes faxes on their number** on their page under **Admin**, **People**. The line under it names the numbers it covers: every number that leads straight to them. Their faxes always go to their own box. A person without such a number has no switch.
3. For calls of a line that match no entered number, turn on **Calls for numbers not entered here also take faxes** on the line's page under **Admin**, **Lines**.

![The switch on a number, with the box its faxes go to](shot:docs-fax-number)

In the number list, a fax mark shows which numbers take faxes, and each number's menu has the item **Takes faxes**, ticked when it does.

![The switch on a person's page](shot:docs-fax-person)

![The switch on a line's page](shot:docs-fax-line)

**What it costs:** a number that takes faxes answers every call at once. The caller pays from the first second even when nobody picks up, a forward on no answer or a mailbox at your provider for this number never starts, and a freephone number costs you every call. [How fax detection works](/docs/phone-system/fax/detection) explains why and what the caller hears.

**New numbers:** under **Settings**, **Mail and fax**, **New numbers take faxes** decides whether numbers you enter later listen from the start: **Every new number** (the default on a new install), **Only a person's direct number**, or **None** (the default after an update).

A fax machine that sends no calling tone reaches the voice destination. The person who answers selects **Take as fax**.

## Where faxes go {alias=send-a-fax}

- A person reads their own box in the web caller's **Fax** tab. Nobody else reads it.
- Department and team boxes show in the **Fax** tab of their members, and under **Supervisor**, **Calls**, **Faxes** for whoever has `fax.view` or `fax.edit` in the department. The list there works like the web caller's, with the reader, the sender and live progress. **Select**, next to the search, picks several faxes; **Delete…** deletes them and **Done** ends the selection.
- If [mail](/docs/server/mail) is set up, a box also mails received faxes as PDF to its mail addresses.

## Boxes {#boxes}

Under **Supervisor**, **Calls**, **Fax boxes** you see each box with who reads it and the numbers and lines whose faxes arrive in it. Department and team boxes come first; people's own boxes are behind one row, such as "People's own boxes, 9", with a search. NeoPBX makes the boxes of people and departments by itself; they go with their person or department and cannot be deleted.

![The fax boxes, with people's own boxes behind one row](shot:docs-fax-boxes)

To add a box for a team, such as invoices, choose **Add a box** at the end of the search row. A box needs a name and who reads it: a department, a person, or a team of people you choose. The fax number, the mail addresses, the internal number, the station ID and the page header are under **More**, each showing what it uses when you leave it empty.

![The form for a new fax box](shot:docs-fax-box)

A person's box belongs to the person, not the extension. When an extension changes hands, the next person starts with an empty box.

## Fax calls

A call that became a fax looks like one on the live board, in the call list and in the call log: the fax mark and **Fax**, the box, the direction and, while it runs, the page, a moving bar and about how long a sent fax still takes. A fax call on the live board offers only **End**. A call that only sounded like a fax machine shows as "Missed call, sounded like a fax machine". The call reports count fax calls in their own column **Faxes**.

![A fax being sent, on the live board](shot:docs-fax-live)

## More about fax {alias=permissions-and-command-line}

- [How fax detection works](/docs/phone-system/fax/detection): what listening costs, wrong detections, recordings.
- [Fax problems](/docs/phone-system/fax/problems): each failure reason and what to do.
- [Fax settings and limits](/docs/phone-system/fax/settings): the settings, the limits and who may do what.
- [Print received faxes](/docs/phone-system/fax/printing): add a printer, choose it for a box, and what the messages mean.
- [Print faxes through a computer](/docs/phone-system/fax/print-through-a-computer): for a server that does not reach your printer.
- [Mail to fax](/docs/phone-system/fax/mail-to-fax): send a fax by writing a mail.
- [Fax in the API and command line](/docs/phone-system/fax/api): scripts, events, webhooks, MCP.
- [Fax after an update](/docs/phone-system/fax/after-an-update): what changes for an existing install.
