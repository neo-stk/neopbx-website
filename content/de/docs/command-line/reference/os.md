---
title: neopbx os
description: 2 Befehle. Das System des VM-Images: ausstehende Updates von Debian, Neustart, Uhr und Update-Fenster.
order: 76
quoted: true
---

Das System des VM-Images: ausstehende Updates von Debian, Neustart, Uhr und Update-Fenster.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx os --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx os set

On the VM image: when the update window starts, how long it lasts and whether the VM may restart in it. Give only what changes.

Security updates start in the window's first hour, in the VM's time zone; with restart on, the VM restarts in the window when an update needs it, once no call is up. When calls stay up the whole window, the restart waits for the next one. The VM's root unit carries the change out within seconds. Other installs answer os_not_here.

```text quoted
neopbx os set [flags]
```

| Flag | What it is |
|---|---|
| `--window-start N` | the hour, 0 to 23 |
| `--window-hours N` | how many hours the window lasts, 1 to 8 |
| `--restart` | let the VM restart in the window when an update needs it |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/system/os`.

```bash quoted
neopbx os set --window-start 2
neopbx os set --window-hours 4
neopbx os set --restart=false
```

## neopbx os show

On the VM image: the system's waiting updates, the last run, a waiting restart, the clock, the journal's size and the update window.

```text quoted
neopbx os show [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/system/os`.

```bash quoted
neopbx os show
neopbx os show --json
```
