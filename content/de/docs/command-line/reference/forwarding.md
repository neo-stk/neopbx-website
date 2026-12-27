---
title: neopbx forwarding
description: 11 Befehle. Weiterleitungen je Status für unbeantwortete und besetzte Anrufe sowie nicht registrierte Geräte, Ausnahmen und Zeitpläne.
order: 36
quoted: true
---

Weiterleitungen je Status für unbeantwortete und besetzte Anrufe sowie nicht registrierte Geräte, Ausnahmen und Zeitpläne.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx forwarding --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx forwarding add-exception

Add a forwarding exception at the end of the list.

```text quoted
neopbx forwarding add-exception <id> --destination JSON [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |

| Flag | What it is |
|---|---|
| `--name NAME` | a name people see |
| `--caller-pattern CALLER_PATTERN` | the callers it takes: a number, anonymous, *, or digits with * at the start or end |
| `--did DID` | only calls to this number (E.164) |
| `--hours JSON` | days and times as JSON: {"days":[1,2,3,4,5],"from":"09:00","to":"17:00"}, or the department's office hours: {"when":"out_of_office"} |
| `--destination JSON` | where the calls go as JSON: {"kind":"extension","id":"7"} (required) |
| `--rebound` | the extension rings when nobody answers at the destination |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/extensions/{id}/forwarding/exceptions`.

```bash quoted
neopbx forwarding add-exception 5 --caller-pattern "+4940*" --destination '{"kind":"extension","id":"7"}'
```

## neopbx forwarding add-schedule

Set an extension's status at a time of the week.

```text quoted
neopbx forwarding add-schedule <id> --time TIME --status available|away|dnd|custom_1|custom_2 [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |

| Flag | What it is |
|---|---|
| `--days JSON` | ISO weekdays as a JSON list, [1,2,3,4,5] for Monday to Friday; [] for every day |
| `--time TIME` | HH:MM in the zone of the extension's department (required) |
| `--status available\|away\|dnd\|custom_1\|custom_2` | the status it sets (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/extensions/{id}/status-schedule`.

```bash quoted
neopbx forwarding add-schedule 5 --days '[1,2,3,4,5]' --time 12:00 --status custom_1
```

## neopbx forwarding calls

Forward an extension's calls to a number in every status, or stop it.

```text quoted
neopbx forwarding calls <id> <case> --enabled [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |
| `<case>` | all, no_answer or busy |

| Flag | What it is |
|---|---|
| `--enabled` | true forwards the calls, false stops it (required) |
| `--number NUMBER` | an extension's or an outside number; without it the one used last |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PUT /api/extensions/{id}/forwarding/calls/{case}`.

```bash quoted
neopbx forwarding calls 5 all --enabled true --number "0171 39200001"
neopbx forwarding calls 5 all --enabled false
```

## neopbx forwarding change-exception

Change a forwarding exception.

```text quoted
neopbx forwarding change-exception <id> <exception_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |
| `<exception_id>` | the exception's id, from neopbx forwarding exceptions |

| Flag | What it is |
|---|---|
| `--name NAME` | a name people see |
| `--position N` | its place in the list, 1 for the first |
| `--caller-pattern CALLER_PATTERN` | the callers it takes |
| `--did DID` | only calls to this number (E.164) |
| `--hours JSON` | days and times as JSON |
| `--destination JSON` | where the calls go as JSON |
| `--rebound` | the extension rings when nobody answers at the destination |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/extensions/{id}/forwarding/exceptions/{exception_id}`.

```bash quoted
neopbx forwarding change-exception 5 3 --position 1
```

## neopbx forwarding delete-exception

Delete a forwarding exception.

```text quoted
neopbx forwarding delete-exception <id> <exception_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |
| `<exception_id>` | the exception's id, from neopbx forwarding exceptions |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/extensions/{id}/forwarding/exceptions/{exception_id}`.

```bash quoted
neopbx forwarding delete-exception 5 3 --yes
```

## neopbx forwarding delete-schedule

Delete an entry of an extension's status schedule.

```text quoted
neopbx forwarding delete-schedule <id> <entry_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |
| `<entry_id>` | the entry's id, from neopbx forwarding schedule |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/extensions/{id}/status-schedule/{entry_id}`.

```bash quoted
neopbx forwarding delete-schedule 5 2 --yes
```

## neopbx forwarding exceptions

List an extension's forwarding exceptions in order.

```text quoted
neopbx forwarding exceptions <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |

Needs a signed-in account; only reads. Calls `GET /api/extensions/{id}/forwarding/exceptions`.

```bash quoted
neopbx forwarding exceptions 5
```

## neopbx forwarding get

Show an extension's forwarding settings for every status.

```text quoted
neopbx forwarding get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |

Needs a signed-in account; only reads. Calls `GET /api/extensions/{id}/forwarding`.

```bash quoted
neopbx forwarding get 5 --json
```

## neopbx forwarding schedule

List an extension's status schedule.

```text quoted
neopbx forwarding schedule <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |

Needs a signed-in account; only reads. Calls `GET /api/extensions/{id}/status-schedule`.

```bash quoted
neopbx forwarding schedule 5
```

## neopbx forwarding set

Change an extension's mobile number, custom status names or status profiles.

Each profile sent replaces that status's profile; get the current ones with neopbx forwarding get ID --json first.

```text quoted
neopbx forwarding set <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |

| Flag | What it is |
|---|---|
| `--mobile-number MOBILE_NUMBER` | the mobile number "my mobile" rings; empty for none |
| `--mobile-confirm` | the mobile must accept a call with 1 first |
| `--custom-1-name CUSTOM_1_NAME` | this extension's name of the first custom status |
| `--custom-2-name CUSTOM_2_NAME` | this extension's name of the second custom status |
| `--forwarded-caller server\|own\|caller` | what a call that goes on outside shows: as the server is set, our number or the caller's |
| `--phone-forwards-outside server\|on\|off` | whether the phone of an extension without a person may forward to outside numbers by dial code: as the server is set, on or off |
| `--profiles JSON` | status profiles as a JSON list, as forwarding get shows them |
| `--office-hours JSON` | the statuses the department's office hours set, as JSON: {"enabled":true,"open":"available","closed":"dnd","break":"away"} |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/extensions/{id}/forwarding`.

```bash quoted
neopbx forwarding set 5 --mobile-number "030 23125090" --mobile-confirm true
```

## neopbx forwarding targets

List the queues, ring groups, menus and other places an extension's rules may send calls to.

```text quoted
neopbx forwarding targets <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list or neopbx statuses mine |

| Flag | What it is |
|---|---|
| `--kind KIND` | only this kind, such as queue |
| `--q Q` | part of the number or the name |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/extensions/{id}/forwarding/targets`.

```bash quoted
neopbx forwarding targets 5 --kind queue
```
