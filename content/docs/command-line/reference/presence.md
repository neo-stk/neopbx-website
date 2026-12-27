---
title: neopbx presence
description: 2 commands. BLF and presence: what extensions are doing right now.
order: 38
quoted: true
icon: monitoring
---

BLF and presence: what extensions are doing right now.

`neopbx presence --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx presence list

List what the extensions you may see are doing.

```text quoted
neopbx presence list [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | only this department's |
| `--search SEARCH` | part of the number or the name |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/presence`.

```bash quoted
neopbx presence list
neopbx presence list --search 20 --value number --value line
```

## neopbx presence show

Show what one extension is doing.

```text quoted
neopbx presence show <extension_id> [flags]
```

| Argument | What it is |
|---|---|
| `<extension_id>` | the extension's id, from neopbx extensions list |

Needs a signed-in account; only reads. Calls `GET /api/presence/{extension_id}`.

```bash quoted
neopbx presence show 5
```
