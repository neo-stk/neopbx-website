---
title: neopbx supervisor
description: 5 Befehle. Warteschlangen, Agenten und wartende Anrufer im Monitor sehen.
order: 59
quoted: true
---

Warteschlangen, Agenten und wartende Anrufer im Monitor sehen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx supervisor --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx supervisor live

Show the live board: the calls up now you may see, with callers waiting, queues, agents and parked calls in the answer.

```text quoted
neopbx supervisor live [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/supervisor/live`.

```bash quoted
neopbx supervisor live
neopbx supervisor live --json
```

## neopbx supervisor people

List the extensions you may see on the live board with their status, line and calls: the people and the transfer targets.

```text quoted
neopbx supervisor people [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | only extensions whose name or number holds this |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/supervisor/live/people`.

```bash quoted
neopbx supervisor people
neopbx supervisor people --search 20
```

## neopbx supervisor queue

Show a queue's callers and agents with their calls.

```text quoted
neopbx supervisor queue <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list or neopbx supervisor queues |

Needs a signed-in account; only reads. Calls `GET /api/supervisor/queues/{id}`.

```bash quoted
neopbx supervisor queue 3
neopbx supervisor queue 3 --json
```

## neopbx supervisor queues

List the queues you may watch, with what you may do in each.

```text quoted
neopbx supervisor queues [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/supervisor/queues`.

```bash quoted
neopbx supervisor queues
```

## neopbx supervisor set-agent

Log an agent into or out of a queue, or start or end their break.

```text quoted
neopbx supervisor set-agent <id> <extension_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list or neopbx supervisor queues |
| `<extension_id>` | the agent's extension id, from neopbx supervisor queue |

| Flag | What it is |
|---|---|
| `--logged-in` | true logs the agent into this queue, false out |
| `--on-break` | true starts the agent's break in every queue, false ends it |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/supervisor/queues/{id}/agents/{extension_id}`.

```bash quoted
neopbx supervisor set-agent 3 6 --logged-in false
neopbx supervisor set-agent 3 6 --on-break true
```
