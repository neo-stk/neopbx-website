---
title: neopbx ssh
description: 2 commands. SSH on the VM image: whether it is on, switching it on with keys and off.
order: 75
quoted: true
icon: terminal
---

SSH on the VM image: whether it is on, switching it on with keys and off.

`neopbx ssh --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx ssh off

On the VM image: switch SSH off. Open SSH sessions end, the keys and the sudo rule go.

Switching SSH on gives root on the machine, so it takes a browser session: in the console under Settings, Backup and updates, Updates, SSH. What was changed as root while SSH was on stays. Other installs answer ssh_not_here.

```text quoted
neopbx ssh off [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/system/ssh`.

```bash quoted
neopbx ssh off --yes
```

## neopbx ssh show

On the VM image: whether SSH is on, for which account and keys, and whether a change still waits. Switching it on is done in the console.

```text quoted
neopbx ssh show [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/system/ssh`.

```bash quoted
neopbx ssh show
```
