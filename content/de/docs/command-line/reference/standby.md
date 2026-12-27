---
title: neopbx standby
description: 2 Befehle. Der Standby-Server: die Rolle, die Einstellungen, ein Abgleich und eine Übernahme.
order: 80
quoted: true
---

Der Standby-Server: die Rolle, die Einstellungen, ein Abgleich und eine Übernahme.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx standby --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx standby show

Show the role, the standby's settings and what it knows.

```text quoted
neopbx standby show [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/system/standby`.

```bash quoted
neopbx standby show
```

## neopbx standby sync

Take and check the newest backup of the active server now.

```text quoted
neopbx standby sync [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/system/standby/sync`.

```bash quoted
neopbx standby sync
```
