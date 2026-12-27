---
title: neopbx event-log
description: 4 Befehle. Ereignisse nachschlagen und die Aufbewahrung der Protokolle einstellen.
order: 69
quoted: true
---

Ereignisse nachschlagen und die Aufbewahrung der Protokolle einstellen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx event-log --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx event-log export

Export the server's events as a CSV file.

```text quoted
neopbx event-log export [flags]
```

| Flag | What it is |
|---|---|
| `--level error\|warning\|info` | only this level |
| `--source server\|asterisk\|trunk\|certificate\|backup\|security\|reports` | only this source |
| `--search SEARCH` | part of the code or of a value |
| `--from FROM` | at or after, RFC 3339 |
| `--to TO` | before, RFC 3339 |

Needs the permission log.view; only reads. Calls `GET /api/event-log/export`.

```bash quoted
neopbx event-log export --level error -o errors.csv
```

## neopbx event-log list

List the server's events, newest first.

```text quoted
neopbx event-log list [flags]
```

| Flag | What it is |
|---|---|
| `--level error\|warning\|info` | only this level |
| `--source server\|asterisk\|trunk\|certificate\|backup\|security\|reports` | only this source |
| `--search SEARCH` | part of the code or of a value |
| `--from FROM` | at or after, RFC 3339 |
| `--to TO` | before, RFC 3339 |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission log.view; only reads. Calls `GET /api/event-log`.

```bash quoted
neopbx event-log list --level error
neopbx event-log list --source trunk --limit 20
```

## neopbx event-log retention

Show how many days the event log, the agents' states and the report runs are kept.

```text quoted
neopbx event-log retention [flags]
```

Needs the permission log.view; only reads. Calls `GET /api/settings/logs`.

```bash quoted
neopbx event-log retention
```

## neopbx event-log set-retention

Change how many days the logs are kept. Give only what changes.

```text quoted
neopbx event-log set-retention [flags]
```

| Flag | What it is |
|---|---|
| `--events N` | days the event log keeps an event, 1 to 3650; less only in the browser |
| `--agent-states N` | days the agents' states are kept; less only in the browser |
| `--report-runs N` | days the runs of scheduled reports are kept; less only in the browser |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/settings/logs`.

```bash quoted
neopbx event-log set-retention --events 365
```
