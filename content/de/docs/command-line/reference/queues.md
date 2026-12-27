---
title: neopbx queues
description: 18 Befehle. Warteschlangen mit ihren Einstellungen, Agenten und aktuellen Anrufen.
order: 30
quoted: true
---

Warteschlangen mit ihren Einstellungen, Agenten und aktuellen Anrufen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx queues --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx queues agent

Log an agent into or out of a queue on their behalf.

```text quoted
neopbx queues agent <id> <extension_id> --logged-in [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list |
| `<extension_id>` | the agent's extension id |

| Flag | What it is |
|---|---|
| `--logged-in` | true logs in, false logs out (required) |

Needs the permission queue.agents; changes something, so the token needs read and write access. Calls `PATCH /api/queues/{id}/agents/{extension_id}`.

```bash quoted
neopbx queues agent 3 5 --logged-in=false
```

## neopbx queues agent-state

Show your agent state: queues, logins and break.

```text quoted
neopbx queues agent-state [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/me/agent`.

## neopbx queues break-reasons

List configured queue break reasons.

```text quoted
neopbx queues break-reasons [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | only break reasons of this department id |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission queue.view; only reads. Calls `GET /api/queues/break-reasons`.

## neopbx queues create

Add a queue.

```text quoted
neopbx queues create --number NUMBER --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the queue's internal number, 2 to 8 digits (required) |
| `--name NAME` | the queue's name (required) |
| `--department DEPARTMENT` | the department's id; the default one when left out |
| `--strategy ring_all\|hunt\|hunt_random_start\|round_robin\|longest_waiting\|least_talk_time\|fewest_answered\|hunt_by_threes_random\|hunt_by_threes_prioritized\|skills_ring_all\|skills_hunt_random_start\|skills_round_robin\|skills_fewest_answered` | which agents a waiting caller is offered to |
| `--escalation availability\|time\|cumulative` | how skills-based strategies reach the next skill level |
| `--escalation-seconds N` | the wait after which the next skill level joins |
| `--ring-seconds N` | how long one offer rings an agent, 5 to 600 |
| `--max-wait-seconds N` | the longest wait before the timeout destination; 0 is no limit |
| `--max-callers N` | how many callers may wait; 0 is no limit |
| `--wrap-up-seconds N` | the pause after a queue call before the agent's next one |
| `--priority N` | agents in several queues get this queue's callers first when it is higher, 0 to 100 |
| `--sla-seconds N` | the wait the queue aims to answer within; 0 sets none |
| `--missed-calls-logout N` | log an agent out after this many offers in a row they missed; 0 never |
| `--music-class MUSIC_CLASS` | the music on hold class; empty for the default |
| `--language LANGUAGE` | the prompts' language; empty for the server's |
| `--intro-prompt INTRO_PROMPT` | a prompt played when the caller enters |
| `--intro-full` | offer the caller only after the intro played |
| `--position-interval-seconds N` | announce the caller's place this often; 0 never |
| `--announce-wait` | add the expected wait to the position announcement |
| `--comfort-prompts A,B` | prompts played while the caller waits, in order |
| `--comfort-interval-seconds N` | how often a comfort prompt plays; 0 never |
| `--comfort-random` | play the comfort prompts in random order |
| `--callback off\|offer` | offer: callers can book a callback and keep their place |
| `--callback-after-seconds N` | the wait before the callback is offered |
| `--callback-key CALLBACK_KEY` | the key that books the callback |
| `--callback-on-timeout` | book a callback instead of the timeout destination |
| `--leave-prompts` | tell a caller why before the queue sends them on (on by default) |
| `--followup-days N` | days abandoned calls stay on the follow-up list, 0 for none (7 by default) |
| `--show-name SHOW_NAME` | where the queue's name goes with the caller's on ringing devices: off, before or after (off by default) |
| `--ring-mobiles` | ring agents' mobile numbers too, while their status rings the mobile |
| `--chat-limit N` | open chats an agent may hold before the queue offers them no other, 0 for no limit (3 by default) |
| `--prompt-set PROMPT_SET` | id of the prompt set the queue speaks with; empty for its department's |
| `--chat-during-calls` | offer chats to agents on a call or in wrap-up too |
| `--recording-transcripts server\|on\|off` | transcripts of its recordings: as the server is set, on or off; on needs server.config |
| `--schedule SCHEDULE` | id of the office hours the queue follows, "" for none |
| `--supervisor-mails A,B` | events mailed to the supervisors: callback_booked, callback_failed, sla_breached, abandoned, agent_logged_out |
| `--callback-prefix CALLBACK_PREFIX` | digits dialled before a callback number that is not in E.164 |
| `--priority-callers A,B` | caller number patterns that wait ahead, like +4930* or *1234 |
| `--timeout-destination JSON` | where callers go after the maximum wait, as {"kind":"extension","id":"5"} or null |
| `--full-destination JSON` | where callers go when the queue is full, or null |
| `--no-agents-destination JSON` | where callers go when no agent is logged in, or null to let them wait |
| `--stats-reset never\|daily\|weekly\|monthly` | when the live counters start again |
| `--agents JSON` | the agents in order, as [{"extension_id":"5","skill":1}] |

Needs the permission queue.edit; changes something, so the token needs read and write access. Calls `POST /api/queues`.

```bash quoted
neopbx queues create --number 801 --name Support --strategy round_robin --agents '[{"extension_id":"5"},{"extension_id":"6"}]'
```

## neopbx queues create-break-reason

Add a configured queue break reason.

```text quoted
neopbx queues create-break-reason --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | display name of the break reason (required) |
| `--department DEPARTMENT` | department id; omit for a server-wide break reason |
| `--position N` | sort position (0 to 1000) |

Needs the permission queue.edit; changes something, so the token needs read and write access. Calls `POST /api/queues/break-reasons`.

```bash quoted
neopbx queues create-break-reason --name Lunch --position 1
```

## neopbx queues delete

Delete a queue; callers waiting in it are let go.

```text quoted
neopbx queues delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list |

Needs the permission queue.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/queues/{id}`.

## neopbx queues delete-break-reason

Delete a configured queue break reason.

```text quoted
neopbx queues delete-break-reason <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the break reason's id, from neopbx queues break-reasons |

Needs the permission queue.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/queues/break-reasons/{id}`.

## neopbx queues get

Show one queue with its settings and agents.

```text quoted
neopbx queues get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list |

Needs the permission queue.view; only reads. Calls `GET /api/queues/{id}`.

## neopbx queues list

List the queues with their live numbers.

```text quoted
neopbx queues list [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | only queues whose number or name holds this |
| `--department DEPARTMENT` | only this department's queues |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission queue.view; only reads. Calls `GET /api/queues`.

```bash quoted
neopbx queues list
neopbx queues list --all --value number
```

## neopbx queues live

Show who waits in a queue and what its agents do now.

```text quoted
neopbx queues live <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list |

Needs the permission queue.view; only reads. Calls `GET /api/queues/{id}/live`.

```bash quoted
neopbx queues live 3
neopbx queues live 3 --json
```

## neopbx queues login

Log your extension into or out of one queue.

```text quoted
neopbx queues login <id> --logged-in [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list |

| Flag | What it is |
|---|---|
| `--logged-in` | true logs in, false logs out (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/me/queues/{id}`.

```bash quoted
neopbx queues login 3 --logged-in=true
```

## neopbx queues mine

List the queues your extension is an agent of.

```text quoted
neopbx queues mine [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/me/queues`.

## neopbx queues reset-counters

Start a queue's live counters again.

```text quoted
neopbx queues reset-counters <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list |

Needs the permission queue.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/queues/{id}/counters/reset`.

## neopbx queues set-agent-state

Take or end a break, or log into or out of all your queues.

```text quoted
neopbx queues set-agent-state [flags]
```

| Flag | What it is |
|---|---|
| `--on-break` | true starts a break, false ends it |
| `--logged-in` | true logs into every queue, false out of every one |
| `--reason REASON` | free-text break reason |
| `--reason-id REASON_ID` | configured break reason id |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/me/agent`.

```bash quoted
neopbx queues set-agent-state --on-break=true --reason Lunch
```

## neopbx queues set-supervisors

Replace a queue's supervisors.

```text quoted
neopbx queues set-supervisors <id> --extensions A,B [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list or neopbx supervisor queues |

| Flag | What it is |
|---|---|
| `--extensions A,B` | the supervisors' extension ids, comma-separated; empty for none (required) |

Needs the permission queue.edit; changes something, so the token needs read and write access. Calls `PUT /api/queues/{id}/supervisors`.

```bash quoted
neopbx queues set-supervisors 3 --extensions 4,9
```

## neopbx queues supervisors

List a queue's supervisors.

```text quoted
neopbx queues supervisors <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list or neopbx supervisor queues |

Needs the permission queue.view; only reads. Calls `GET /api/queues/{id}/supervisors`.

```bash quoted
neopbx queues supervisors 3
```

## neopbx queues update

Change a queue. Give only what changes.

```text quoted
neopbx queues update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the queue's id, from neopbx queues list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the queue's internal number, 2 to 8 digits |
| `--name NAME` | the queue's name |
| `--department DEPARTMENT` | the department's id; the default one when left out |
| `--strategy ring_all\|hunt\|hunt_random_start\|round_robin\|longest_waiting\|least_talk_time\|fewest_answered\|hunt_by_threes_random\|hunt_by_threes_prioritized\|skills_ring_all\|skills_hunt_random_start\|skills_round_robin\|skills_fewest_answered` | which agents a waiting caller is offered to |
| `--escalation availability\|time\|cumulative` | how skills-based strategies reach the next skill level |
| `--escalation-seconds N` | the wait after which the next skill level joins |
| `--ring-seconds N` | how long one offer rings an agent, 5 to 600 |
| `--max-wait-seconds N` | the longest wait before the timeout destination; 0 is no limit |
| `--max-callers N` | how many callers may wait; 0 is no limit |
| `--wrap-up-seconds N` | the pause after a queue call before the agent's next one |
| `--priority N` | agents in several queues get this queue's callers first when it is higher, 0 to 100 |
| `--sla-seconds N` | the wait the queue aims to answer within; 0 sets none |
| `--missed-calls-logout N` | log an agent out after this many offers in a row they missed; 0 never |
| `--music-class MUSIC_CLASS` | the music on hold class; empty for the default |
| `--language LANGUAGE` | the prompts' language; empty for the server's |
| `--intro-prompt INTRO_PROMPT` | a prompt played when the caller enters |
| `--intro-full` | offer the caller only after the intro played |
| `--position-interval-seconds N` | announce the caller's place this often; 0 never |
| `--announce-wait` | add the expected wait to the position announcement |
| `--comfort-prompts A,B` | prompts played while the caller waits, in order |
| `--comfort-interval-seconds N` | how often a comfort prompt plays; 0 never |
| `--comfort-random` | play the comfort prompts in random order |
| `--callback off\|offer` | offer: callers can book a callback and keep their place |
| `--callback-after-seconds N` | the wait before the callback is offered |
| `--callback-key CALLBACK_KEY` | the key that books the callback |
| `--callback-on-timeout` | book a callback instead of the timeout destination |
| `--leave-prompts` | tell a caller why before the queue sends them on (on by default) |
| `--followup-days N` | days abandoned calls stay on the follow-up list, 0 for none (7 by default) |
| `--show-name SHOW_NAME` | where the queue's name goes with the caller's on ringing devices: off, before or after (off by default) |
| `--ring-mobiles` | ring agents' mobile numbers too, while their status rings the mobile |
| `--chat-limit N` | open chats an agent may hold before the queue offers them no other, 0 for no limit (3 by default) |
| `--prompt-set PROMPT_SET` | id of the prompt set the queue speaks with; empty for its department's |
| `--chat-during-calls` | offer chats to agents on a call or in wrap-up too |
| `--recording-transcripts server\|on\|off` | transcripts of its recordings: as the server is set, on or off; on needs server.config |
| `--schedule SCHEDULE` | id of the office hours the queue follows, "" for none |
| `--supervisor-mails A,B` | events mailed to the supervisors: callback_booked, callback_failed, sla_breached, abandoned, agent_logged_out |
| `--callback-prefix CALLBACK_PREFIX` | digits dialled before a callback number that is not in E.164 |
| `--priority-callers A,B` | caller number patterns that wait ahead, like +4930* or *1234 |
| `--timeout-destination JSON` | where callers go after the maximum wait, as {"kind":"extension","id":"5"} or null |
| `--full-destination JSON` | where callers go when the queue is full, or null |
| `--no-agents-destination JSON` | where callers go when no agent is logged in, or null to let them wait |
| `--stats-reset never\|daily\|weekly\|monthly` | when the live counters start again |
| `--agents JSON` | the agents in order, as [{"extension_id":"5","skill":1}] |

Needs the permission queue.edit; changes something, so the token needs read and write access. Calls `PATCH /api/queues/{id}`.

```bash quoted
neopbx queues update 3 --wrap-up-seconds 30 --sla-seconds 20
```

## neopbx queues update-break-reason

Change a configured queue break reason.

```text quoted
neopbx queues update-break-reason <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the break reason's id, from neopbx queues break-reasons |

| Flag | What it is |
|---|---|
| `--name NAME` | new display name |
| `--position N` | new sort position (0 to 1000) |

Needs the permission queue.edit; changes something, so the token needs read and write access. Calls `PATCH /api/queues/break-reasons/{id}`.
