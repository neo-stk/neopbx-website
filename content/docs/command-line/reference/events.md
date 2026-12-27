---
title: neopbx events
description: 1 command. The catalogue of events that webhooks and the API's events socket send.
order: 56
quoted: true
icon: api
---

The catalogue of events that webhooks and the API's events socket send.

`neopbx events --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx events types

List the event types with a description and an example of their data.

```text quoted
neopbx events types [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/event-types`.

```bash quoted
neopbx events types
neopbx events types --value type
```
