---
title: neopbx standby
description: 2 commands. The standby server: its role, settings and state, and a sync.
order: 80
quoted: true
icon: dns
---

The standby server: its role, settings and state, and a sync.

`neopbx standby --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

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
