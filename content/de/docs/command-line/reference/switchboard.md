---
title: neopbx switchboard
description: 1 Befehl. Nebenstellen und wartende Anrufe in der Vermittlung sehen.
order: 61
quoted: true
---

Nebenstellen und wartende Anrufe in der Vermittlung sehen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx switchboard --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx switchboard show

Show every extension you may see with its presence and calls.

```text quoted
neopbx switchboard show [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/switchboard`.

```bash quoted
neopbx switchboard show
neopbx switchboard show --json
```
