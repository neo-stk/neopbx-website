---
title: neopbx switchboard
description: 1 command. The receptionist's view: extensions, their calls and the calls that wait.
order: 61
quoted: true
icon: swap_vert
---

The receptionist's view: extensions, their calls and the calls that wait.

`neopbx switchboard --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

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
