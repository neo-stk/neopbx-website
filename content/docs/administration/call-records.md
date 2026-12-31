---
title: Call record output
description: Write a record of each ended call to a file or a TCP address for billing and other programs.
order: 13
icon: assignment
---

The server can hand a record of every call that ends to another program, such as a billing system: into a file, into a file for each call, or over the network. It is off until you switch it on.

![The settings of the call record output with its target, format and fields](shot:call-records)

## Set it up

1. Open **Admin**, **Settings**, **Logs** and expand **Call record output**.
2. Under **Where to**, pick **One file**, **A file for each call** or **A TCP address**. **Format** is CSV, or JSON with one object per line.
3. Choose the **Fields** and put them in the order the other program expects.
4. Select **Test** to see whether the target answers. No record is sent.
5. Turn on **Write a record of every call that ends** and select **Save**.

Only calls that end while the output is on go out. With a **Department** chosen, only its calls do.

## Files on the server

Files are in the folder the page shows, inside the server's data folder. One file starts anew when it reaches the size you set, about once a day, and after a restart of the server. The finished one has the time of its last call in the name. A CSV file begins with the field names.

A record stays in the files as long as the call journal keeps the call (365 days unless you change it under **Settings** → **Server** → **More calling settings** → **Call journal**). If your billing needs the records longer, enter the days under **Keep records for**; 0 follows the journal. A file is deleted once all its calls are past that time, so a record can stay up to a day longer than its call. When all files together reach **Space for all files**, the oldest are deleted earlier. An API token can keep the files longer, but not make them go sooner.

A program that collects the files may move or delete them at any time.

## A TCP address

NeoPBX connects to the address and sends one line per call. Only a signed-in administrator can change the address; an API token can't. The connection uses TLS and the server checks the certificate. If your target has a certificate of your own authority, paste that authority's certificate into **Own certificate authority (PEM)**.

Without TLS, records go to the server itself only. To send them unencrypted to another machine, turn on **Send unencrypted to another machine**. Everyone on the way can then read who called whom.

## When the target does not answer

Calls are never held up. The records wait on the server, also over a restart, and go out when the target answers again. Up to 100,000 wait. If there are more, the oldest are dropped, and **Admin**, **Home** says how many. **Send again** on the settings page sends them after all.

After a restart a record can arrive twice. Both have the same `id`.

## Calls to help lines

A call to a help line, such as a crisis or counselling line, shows `Help line` in place of the number, as in the call log. Nobody can find out which one was called. Emergency numbers stay visible.

## Permissions and command line

You need `server.config`, and you confirm your identity before each change. Changes are in the [audit log](/docs/administration/audit-log).

```bash
neopbx call-records update-settings --mode file --format csv --enabled
```
