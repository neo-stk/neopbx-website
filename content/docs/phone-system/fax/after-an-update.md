---
title: Fax after an update
description: What changes for an existing NeoPBX install when it gets automatic fax boxes, fax detection with one switch and fax progress.
order: 6
icon: update
---

An install that had NeoPBX before fax was simplified keeps working as it did. This is what changes after the update, and what you may want to do.

## New numbers do not listen

A new install lets every newly entered number take faxes. An updated install has **New numbers take faxes** set to **None** (`detect_new_numbers` `off`), so numbers you enter after the update behave as before. Numbers that took faxes before keep doing so. To let new numbers listen, change the setting under **Settings**, **Mail and fax**, or:

```bash
neopbx fax settings-set --detect-new-numbers all
```

Read [what listening costs](/docs/phone-system/fax/detection#what-it-costs) first.

## Every person and department gets a box

The update makes a fax box for every person with an extension and every department that has none, named after them. Boxes, numbers and fax detection from before stay as they were, and a person gets no second box. A personal box from before belongs to the person who has its extension now.

## Personal boxes are private

`fax.view` and `fax.send` no longer reach a colleague's personal box, including one made by hand before the update. `fax.edit` still manages it and can send its failed faxes again or cancel them, but sends from none. An account with only `fax.view`, such as a receptionist, now reads the department and shared boxes only. Where someone reads another person's faxes, give them a shared box, or add their address to the box's mail addresses.

## One place for fax in the console

Faxes and boxes are under **Supervisor**, **Calls**, on the pages **Faxes** and **Fax boxes**. The old page for fax numbers under **Incoming calls** is gone: its address leads to **Fax boxes**, and a number, a line and a person each have a fax switch on their own page; see [Let a number take faxes](/docs/phone-system/fax#let-a-number-take-faxes). The fax settings stay under **Settings**, **Mail and fax**. People read and send their faxes in the web caller under **Fax**.

## Fax calls count as faxes

Calls that became faxes now count in the call reports' column **Faxes**, and no longer as answered or missed calls, ring or talk time or queue visits. This also changes reports of earlier periods. The line reports count fax calls as before.

## The manager user may read a running fax

NeoPBX's manager user in Asterisk's `manager.conf` now has `write = call`, which it needs to read the page of a running fax. The next configuration write after the update makes the change. With `NEOPBX_ASTERISK_AMI_PORT=0` faxes still run and show their stages, but no page while they run.

## Failure reasons are a fixed list

A fax's `error` is now one of the reasons on [Fax problems](/docs/phone-system/fax/problems). Faxes from before keep the codes they had. A fax to a number that is no fax machine, or that the outbound rules refuse, is no longer tried again.
