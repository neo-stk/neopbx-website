---
title: neopbx ring-groups
description: 5 Befehle. Interne Nummern, die mehrere Nebenstellen nach einer Strategie klingeln lassen.
order: 32
quoted: true
---

Interne Nummern, die mehrere Nebenstellen nach einer Strategie klingeln lassen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx ring-groups --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx ring-groups create

Add a ring group.

```text quoted
neopbx ring-groups create --number NUMBER --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the internal number, 2 to 8 digits (required) |
| `--name NAME` | the name callers see (required) |
| `--department DEPARTMENT` | the department's id; the default one when left out |
| `--strategy ring_all\|hunt\|prioritised_hunt` | how the members ring |
| `--ring-seconds N` | 5 to 600: the whole ring time for ring_all, per member for the hunts |
| `--no-answer JSON` | where unanswered calls go, as JSON: {"kind":"extension","id":"5"}, or null |
| `--schedule SCHEDULE` | the office hours calls follow (a schedule's id); empty for none |
| `--closed-destination JSON` | where calls go while the office hours are not open, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--break-destination JSON` | where calls go during a break, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--holiday-destination JSON` | where calls go on a holiday, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--members A,B` | the members' extension ids in the order they ring, comma-separated |

Needs the permission ringgroup.edit; changes something, so the token needs read and write access. Calls `POST /api/ring-groups`.

```bash quoted
neopbx ring-groups create --number 600 --name Support --members 7,8,9
neopbx ring-groups create --number 601 --name Sales --strategy prioritised_hunt --ring-seconds 15 --members 12,11 --no-answer '{"kind":"extension","id":"5"}'
```

## neopbx ring-groups delete

Delete a ring group.

```text quoted
neopbx ring-groups delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the ring group's id, from neopbx ring-groups list |

Needs the permission ringgroup.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/ring-groups/{id}`.

```bash quoted
neopbx ring-groups delete 3 --yes
```

## neopbx ring-groups list

List the ring groups.

```text quoted
neopbx ring-groups list [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | only ring groups whose number or name holds this |
| `--department DEPARTMENT` | only this department's |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission ringgroup.view; only reads. Calls `GET /api/ring-groups`.

```bash quoted
neopbx ring-groups list
neopbx ring-groups list --search support --value number
```

## neopbx ring-groups show

Show one ring group with its members.

```text quoted
neopbx ring-groups show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the ring group's id, from neopbx ring-groups list |

Needs the permission ringgroup.view; only reads. Calls `GET /api/ring-groups/{id}`.

```bash quoted
neopbx ring-groups show 3
```

## neopbx ring-groups update

Change a ring group. Give only what changes.

--members replaces the members and their order.

```text quoted
neopbx ring-groups update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the ring group's id, from neopbx ring-groups list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the internal number, 2 to 8 digits |
| `--name NAME` | the name callers see |
| `--department DEPARTMENT` | the department's id; the default one when left out |
| `--strategy ring_all\|hunt\|prioritised_hunt` | how the members ring |
| `--ring-seconds N` | 5 to 600: the whole ring time for ring_all, per member for the hunts |
| `--no-answer JSON` | where unanswered calls go, as JSON: {"kind":"extension","id":"5"}, or null |
| `--schedule SCHEDULE` | the office hours calls follow (a schedule's id); empty for none |
| `--closed-destination JSON` | where calls go while the office hours are not open, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--break-destination JSON` | where calls go during a break, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--holiday-destination JSON` | where calls go on a holiday, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--members A,B` | the members' extension ids in the order they ring, comma-separated |

Needs the permission ringgroup.edit; changes something, so the token needs read and write access. Calls `PATCH /api/ring-groups/{id}`.

```bash quoted
neopbx ring-groups update 3 --members 9,7,8
neopbx ring-groups update 3 --no-answer null
```
