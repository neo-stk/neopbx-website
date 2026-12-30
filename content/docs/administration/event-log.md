---
title: Event log
description: Find server warnings and errors, export filtered events and set how long logs are kept.
order: 12
icon: history
---

The event log records server events such as Asterisk connection changes and failed jobs. The [audit log](/docs/administration/audit-log) shows actions taken by people and accounts.

## Find and export events

1. Open **Admin** → **Settings** → **Logs** → **Event log**. Filter by level, source, a search term or a date range.
2. Use **Export CSV** to save the events that match those filters.
3. To change how long the server keeps logs, open **How long logs are kept**. To remove events, use **Purge event log…** and confirm the request and your identity.

Events here describe server activity. For the steps of an individual call, open its [call log entry](/docs/phone-system/call-log). To get email notices for selected event topics, configure **System notifications** under **Admin** → **Settings** → **Backup and updates** → **More system settings**.

## Permissions and command line

Viewing and exporting events need `log.view`. Purging events and changing retention need `server.config`. An API token can neither purge events nor shorten the retention.

List errors with the [event log commands](/docs/command-line/reference/event-log).


```bash
neopbx event-log list --level error
```
