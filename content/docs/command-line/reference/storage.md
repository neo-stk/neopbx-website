---
title: neopbx storage
description: 4 commands. What the server keeps on disk, how long, and how full the disks are.
order: 77
quoted: true
icon: hard_drive
---

What the server keeps on disk, how long, and how full the disks are.

`neopbx storage --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx storage measure

Measure every kind of data now.

```text quoted
neopbx storage measure [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/system/storage/measure`.

```bash quoted
neopbx storage measure
```

## neopbx storage set-thresholds

Change when a disk counts as low and as full. Give only what changes.

```text quoted
neopbx storage set-thresholds [flags]
```

| Flag | What it is |
|---|---|
| `--low N` | free percent below which a disk is low, at most 50 |
| `--full N` | free percent below which a disk is full, below --low |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/settings/storage`.

```bash quoted
neopbx storage set-thresholds --low 20 --full 5
```

## neopbx storage show

Show the disks and what each kind of data takes, with its retention.

```text quoted
neopbx storage show [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/system/storage`.

```bash quoted
neopbx storage show
neopbx storage show --json
```

## neopbx storage thresholds

Show when a disk counts as low and as full.

```text quoted
neopbx storage thresholds [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/storage`.

```bash quoted
neopbx storage thresholds
```
