---
title: neopbx events
description: 1 Befehl. Ereignisse für Webhooks und den Ereignis-Socket nachschlagen.
order: 56
quoted: true
---

Ereignisse für Webhooks und den Ereignis-Socket nachschlagen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx events --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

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
