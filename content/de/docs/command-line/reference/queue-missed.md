---
title: neopbx queue-missed
description: 2 Befehle. Verpasste Anrufe von Warteschlangen nachverfolgen und als erledigt markieren.
order: 49
quoted: true
---

Verpasste Anrufe von Warteschlangen nachverfolgen und als erledigt markieren.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx queue-missed --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx queue-missed handle

Take an abandoned queue call off the follow-up list of the team.

```text quoted
neopbx queue-missed handle <call_id> [flags]
```

| Argument | What it is |
|---|---|
| `<call_id>` | the call's id, from neopbx queue-missed list |

| Flag | What it is |
|---|---|
| `--called-back` | you called the caller back |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/me/queue-missed/{call_id}/handled`.

```bash quoted
neopbx queue-missed handle 8b77f6ec61610162 --called-back
```

## neopbx queue-missed list

List the abandoned calls of your queues to follow up.

The calls that hung up while waiting in a queue you are an agent or supervisor of, or that queue.view reaches, within the queue's follow-up days, newest first.

```text quoted
neopbx queue-missed list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/me/queue-missed`.

```bash quoted
neopbx queue-missed list
```
