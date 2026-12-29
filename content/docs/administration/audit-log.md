---
title: Audit log
seoTitle: Audit log in the console - NeoPBX docs
description: Find changes and sign-in events, see who made them and check the details of an entry.
order: 7
icon: policy
related: /docs/administration/roles, /docs/development/api-reference/audit
---

Open **Admin** → **Settings** → **Logs** → **Audit log** to see what happened, when and who did it. For each entry, the table shows the time, actor, action, target and how it happened, for example through the console, an API token or the server command line.

![The audit log table with area and date filters](shot:audit-log)

## Find an entry

Filter by **Area** or enter a date range. Open an entry to see its details and the source address when available. If an administrator had signed in as someone else, the entry can identify both the account in use and the administrator behind it. Use **Audit entries** from a user's action menu to open the log for that account.

## Access and retention

A system role with the audit permission can see all entries. A department role with that permission sees only entries for the departments it reaches. NeoPBX keeps entries for 365 days. It masks details whose field names refer to secrets such as passwords, tokens or keys.
