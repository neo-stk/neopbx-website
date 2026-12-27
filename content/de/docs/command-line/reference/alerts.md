---
title: neopbx alerts
description: 3 Befehle. Systembenachrichtigungen: welche Ereignisse des Ereignisprotokolls an die Admins gemailt werden.
order: 78
quoted: true
---

Systembenachrichtigungen: welche Ereignisse des Ereignisprotokolls an die Admins gemailt werden.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx alerts --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx alerts show

Show which events are mailed, to whom and how often at most.

```text quoted
neopbx alerts show [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/alerts`.

```bash quoted
neopbx alerts show
```

## neopbx alerts test

Send a test notification to every recipient.

```text quoted
neopbx alerts test [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/settings/alerts/test`.

```bash quoted
neopbx alerts test
```

## neopbx alerts update

Change the system notifications. Give only what changes.

```text quoted
neopbx alerts update [flags]
```

| Flag | What it is |
|---|---|
| `--to-admins` | mail the owners and system admins with an address |
| `--addresses A,B` | the extra recipients, comma separated, at most 10; replaces the list |
| `--topics JSON` | topics to switch, as JSON: {"disk": true, "attack": false} |
| `--interval N` | least minutes between two mails about the same event, 5 to 1440 |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/settings/alerts`.

```bash quoted
neopbx alerts update --addresses oncall@example.com --interval 30
```
