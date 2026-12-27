---
title: neopbx parking
description: 10 Befehle. Parkplätze und Wahlcodes verwalten, Anrufe parken und zurückholen.
order: 41
quoted: true
---

Parkplätze und Wahlcodes verwalten, Anrufe parken und zurückholen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx parking --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx parking add

Add a parking slot.

```text quoted
neopbx parking add --number NUMBER --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department's id; the default department when left out |
| `--number NUMBER` | the slot's internal number (required) |
| `--name NAME` | what people call the slot (required) |
| `--timeout-seconds N` | how long a call stays parked before it comes back, 10 to 3600 |
| `--capacity N` | how many calls the slot holds at once, 1 to 20 |
| `--music-class MUSIC_CLASS` | the music on hold class parked callers hear; empty for the call handling settings' class |
| `--return-to JSON` | where a call goes when its time is up, as {"kind":"extension","id":"5"}; null rings the parker |

Needs the permission parking.edit; changes something, so the token needs read and write access. Calls `POST /api/park-slots`.

```bash quoted
neopbx parking add --number 701 --name "Front desk" --timeout-seconds 120
```

## neopbx parking delete

Delete a parking slot and free its number.

```text quoted
neopbx parking delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the slot's id, from neopbx parking list |

Needs the permission parking.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/park-slots/{id}`.

```bash quoted
neopbx parking delete 2 --yes
```

## neopbx parking list

List the parking slots with the calls parked on them.

```text quoted
neopbx parking list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission parking.view; only reads. Calls `GET /api/park-slots`.

```bash quoted
neopbx parking list
```

## neopbx parking mine

List the parked calls you may take back.

The calls parked now on the slots your extension may take a call back from, oldest first, with the slot each waits on. Empty while the server runs without Asterisk.

```text quoted
neopbx parking mine [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/me/parked`.

```bash quoted
neopbx parking mine
```

## neopbx parking park

Park a call on a slot, or on the first free one.

Parks the other party of the extension's answered call. Acting for another extension needs call.control in its department.

```text quoted
neopbx parking park <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension that acts; your own when left out |
| `--slot SLOT` | the slot's id; the first free slot when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/park`.

```bash quoted
neopbx parking park 3f2a9c1e0b7d4a55
neopbx parking park 3f2a9c1e0b7d4a55 --slot 2
```

## neopbx parking retrieve

Ring an extension with a call parked on a slot.

The extension's devices ring with the parked party; the first to answer talks with it.

```text quoted
neopbx parking retrieve <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the slot's id, from neopbx parking list |

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension that acts; your own when left out |
| `--call CALL` | the parked call's id; the one that waited longest when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/park-slots/{id}/retrieve`.

```bash quoted
neopbx parking retrieve 2
neopbx parking retrieve 2 --extension 7
```

## neopbx parking settings

Show the parking settings: the dial codes and the server's limit.

```text quoted
neopbx parking settings [flags]
```

Needs the permission parking.view; only reads. Calls `GET /api/parking/settings`.

```bash quoted
neopbx parking settings
```

## neopbx parking show

Show a parking slot and the calls parked on it.

```text quoted
neopbx parking show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the slot's id, from neopbx parking list |

Needs the permission parking.view; only reads. Calls `GET /api/park-slots/{id}`.

```bash quoted
neopbx parking show 2
```

## neopbx parking update

Change a parking slot. Give only what changes.

```text quoted
neopbx parking update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the slot's id, from neopbx parking list |

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department's id; the default department when left out |
| `--number NUMBER` | the slot's internal number |
| `--name NAME` | what people call the slot |
| `--timeout-seconds N` | how long a call stays parked before it comes back, 10 to 3600 |
| `--capacity N` | how many calls the slot holds at once, 1 to 20 |
| `--music-class MUSIC_CLASS` | the music on hold class parked callers hear; empty for the call handling settings' class |
| `--return-to JSON` | where a call goes when its time is up, as {"kind":"extension","id":"5"}; null rings the parker |

Needs the permission parking.edit; changes something, so the token needs read and write access. Calls `PATCH /api/park-slots/{id}`.

```bash quoted
neopbx parking update 2 --capacity 3
neopbx parking update 2 --return-to null
```

## neopbx parking update-settings

Change the parking settings. Give only what changes.

```text quoted
neopbx parking update-settings [flags]
```

| Flag | What it is |
|---|---|
| `--park-code PARK_CODE` | the code that parks; followed by a slot's number it parks there |
| `--retrieve-code RETRIEVE_CODE` | the code that retrieves; followed by a slot's number it takes the call from there |
| `--max-parked-calls N` | how many calls may be parked on the server at once; 0 for no limit |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/parking/settings`.

```bash quoted
neopbx parking update-settings --max-parked-calls 20
```
