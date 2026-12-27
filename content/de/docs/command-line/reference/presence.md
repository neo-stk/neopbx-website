---
title: neopbx presence
description: 2 Befehle. Besetztlampen und Präsenz der Nebenstellen.
order: 38
quoted: true
---

Besetztlampen und Präsenz der Nebenstellen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx presence --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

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
