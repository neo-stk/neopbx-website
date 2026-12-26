---
title: neopbx emergency
description: 9 Befehle. Der Notrufweg und die Telefonie-Einstellungen für Land, Ortsvorwahl und Aufbewahrung der Anrufliste.
order: 28
quoted: true
---

Der Notrufweg und die Telefonie-Einstellungen für Land, Ortsvorwahl und Aufbewahrung der Anrufliste.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx emergency --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx emergency check

Say whether a dialled number is an emergency call for you.

Reads the number as the call engine does when you dial it: your department's outside lines, the country of your device's site and the server's. Nothing is dialled.

```text quoted
neopbx emergency check --number NUMBER [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number as dialled (required) |
| `--device DEVICE` | one of your devices, for the country of its site |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/emergency/check`.

```bash quoted
neopbx emergency check --number 9112
```

## neopbx emergency countries

List the countries with a number plan and their emergency numbers.

```text quoted
neopbx emergency countries [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission server.config; only reads. Calls `GET /api/calling/countries`.

```bash quoted
neopbx emergency countries
```

## neopbx emergency dry-run

Show where an emergency call from an extension would go.

Nothing is dialled.

```text quoted
neopbx emergency dry-run --extension EXTENSION --number NUMBER [flags]
```

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension that dials (required) |
| `--number NUMBER` | the number as dialled (required) |
| `--device DEVICE` | the device that dials, for its emergency caller ID |
| `--anonymous` | hide the caller's number |

Needs the permission route.view; changes something, so the token needs read and write access. Calls `POST /api/emergency/dry-run`.

```bash quoted
neopbx emergency dry-run --extension 5 --number 112
```

## neopbx emergency numbers

Show the server's emergency numbers and every form it takes them in.

```text quoted
neopbx emergency numbers [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/emergency/numbers`.

```bash quoted
neopbx emergency numbers
```

## neopbx emergency set

Set the server's emergency trunk, caller ID and ring time per line.

```text quoted
neopbx emergency set [flags]
```

| Flag | What it is |
|---|---|
| `--trunk TRUNK` | the emergency trunk's id |
| `--caller-id CALLER_ID` | the number (E.164) emergency calls carry |
| `--ring-seconds N` | seconds an emergency call rings on one line before it tries the next, 15 to 120 |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PUT /api/emergency`.

```bash quoted
neopbx emergency set --trunk 2 --caller-id +493023125000
neopbx emergency set --ring-seconds 30
```

## neopbx emergency set-department

Set a department's own emergency trunk and caller ID.

```text quoted
neopbx emergency set-department <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the department's id |

| Flag | What it is |
|---|---|
| `--trunk TRUNK` | its emergency trunk's id; empty for the server's |
| `--caller-id CALLER_ID` | its emergency caller ID; empty for the server's |

Needs the permission route.edit; changes something, so the token needs read and write access. Calls `PUT /api/emergency/departments/{id}`.

```bash quoted
neopbx emergency set-department 3 --caller-id +493023125300
```

## neopbx emergency settings

Show the calling settings: country, area code, journal retention, inbound fallback.

```text quoted
neopbx emergency settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/calling/settings`.

```bash quoted
neopbx emergency settings
```

## neopbx emergency show

Show the emergency route of the server and the departments.

```text quoted
neopbx emergency show [flags]
```

Needs the permission route.view; only reads. Calls `GET /api/emergency`.

```bash quoted
neopbx emergency show
```

## neopbx emergency update-settings

Change the calling settings.

```text quoted
neopbx emergency update-settings [flags]
```

| Flag | What it is |
|---|---|
| `--country COUNTRY` | the country whose number plan applies, DE |
| `--area-code AREA_CODE` | the area code for local numbers, 30 |
| `--journal-retention-days N` | how long calls stay in the journal; 0 keeps them; fewer days only in the browser |
| `--fallback-extension FALLBACK_EXTENSION` | the extension the failsafe rings for inbound calls |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/calling/settings`.

```bash quoted
neopbx emergency update-settings --area-code 30 --journal-retention-days 730
```
