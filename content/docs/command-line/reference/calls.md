---
title: neopbx calls
description: 25 commands. The call journal, the calls up now, and making, holding, transferring, merging and ending calls.
order: 29
quoted: true
icon: history
---

The call journal, the calls up now, and making, holding, transferring, merging and ending calls.

`neopbx calls --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx calls add

Add a person or an outside number to a call of two.

Rings the number and joins it to the call once it answers; the two go on talking meanwhile. neopbx calls live says who rings and why nobody joined. An emergency number is called on its own.

```text quoted
neopbx calls add <id> --number NUMBER [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the extension or outside number to add (required) |
| `--extension EXTENSION` | the extension whose part of the call acts; your own when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/add`.

```bash quoted
neopbx calls add 3f2a9c1e0b7d4a55 --number 203
```

## neopbx calls caller-ids

List the numbers your outside calls may show, your own first.

```text quoted
neopbx calls caller-ids [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/me/caller-ids`.

```bash quoted
neopbx calls caller-ids
```

## neopbx calls cancel-add

Stop ringing the person being added to a call.

```text quoted
neopbx calls cancel-add <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension whose part of the call acts; your own when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/add/cancel`.

```bash quoted
neopbx calls cancel-add 3f2a9c1e0b7d4a55
```

## neopbx calls divert

Send a call that rings or waits in a queue to another number.

A divert to your own number picks the call up. A call ringing at your extension needs no permission; any other needs call.control.

```text quoted
neopbx calls divert <id> --number NUMBER [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--number NUMBER` | where the call goes (required) |
| `--extension EXTENSION` | the extension whose rights the number is dialled with; yours when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/divert`.

```bash quoted
neopbx calls divert 3f2a9c1e0b7d4a55 --number 201
```

## neopbx calls dtmf

Send DTMF digits into a call: the other parties hear them.

```text quoted
neopbx calls dtmf <id> --digits DIGITS [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--digits DIGITS` | 0-9, A-D, * and # (required) |
| `--extension EXTENSION` | the extension whose part of the call sends them; your own when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/dtmf`.

```bash quoted
neopbx calls dtmf 3f2a9c1e0b7d4a55 --digits 1#
```

## neopbx calls export

Export the call journal as a CSV file, newest first.

Takes the filters of neopbx calls list and writes at most 100000 calls. Use -o to save the file. The export is written to the audit log.

```text quoted
neopbx calls export [flags]
```

| Flag | What it is |
|---|---|
| `--own` | your own calls only, those of an extension you had included |
| `--extension EXTENSION` | calls of this extension |
| `--direction DIRECTION` | internal, inbound, outbound or emergency |
| `--outcome OUTCOME` | answered, no_answer, busy |
| `--trunk TRUNK` | calls on this trunk |
| `--number NUMBER` | part of a number |
| `--department DEPARTMENT` | calls of this department |
| `--ended-by ENDED_BY` | caller, callee or system |
| `--from FROM` | started at or after, RFC 3339 |
| `--to TO` | started before, RFC 3339 |

Needs a signed-in account; only reads. Calls `GET /api/calls/export`.

```bash quoted
neopbx calls export --direction inbound --from 2026-12-01T00:00:00.000Z -o calls.csv
```

## neopbx calls fax

Take a call as a fax: the other party's fax goes into your own fax box.

For when you answered a call and hear a fax machine. Your side of the call ends, and the fax lands in your fax box (the box of the kind user for your extension) and shows under Fax like any received fax. Only for your own call: there is no acting for another extension. A calling fax machine gives up some 35 to 60 seconds after the answer, so take the fax within about 30 seconds.

```text quoted
neopbx calls fax <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; runs something on the server or a phone. Calls `POST /api/calls/{id}/fax`.

```bash quoted
neopbx calls fax 3f2a9c1e0b7d4a55 --yes
```

## neopbx calls filters

List the departments, extensions and trunks the call log can filter by.

```text quoted
neopbx calls filters [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/calls/filters`.

```bash quoted
neopbx calls filters --json
```

## neopbx calls handling

Show the call handling settings: music on hold class, transfer ring time, ring back, names a day.

```text quoted
neopbx calls handling [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/calling/call-handling`.

```bash quoted
neopbx calls handling
```

## neopbx calls hangup

End a live call.

```text quoted
neopbx calls hangup <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; runs something on the server or a phone. Calls `POST /api/calls/{id}/hangup`.

```bash quoted
neopbx calls hangup 3f2a9c1e0b7d4a55 --yes
```

## neopbx calls hold

Put a call on hold: the other party hears music on hold.

The extension's device hears nothing until neopbx calls resume. In a call of three the extension steps out and the other two go on talking without music. Acting for another extension needs call.control in its department and in the call's; an emergency call only its own people hold.

```text quoted
neopbx calls hold <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension whose part of the call acts; your own when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/hold`.

```bash quoted
neopbx calls hold 3f2a9c1e0b7d4a55
```

## neopbx calls list

List the call journal, newest first.

```text quoted
neopbx calls list [flags]
```

| Flag | What it is |
|---|---|
| `--own` | your own calls only, those of an extension you had included |
| `--extension EXTENSION` | calls of this extension |
| `--direction DIRECTION` | internal, inbound, outbound or emergency |
| `--outcome OUTCOME` | answered, no_answer, busy |
| `--trunk TRUNK` | calls on this trunk |
| `--number NUMBER` | part of a number |
| `--department DEPARTMENT` | calls of this department |
| `--ended-by ENDED_BY` | caller, callee or system |
| `--from FROM` | started at or after, RFC 3339 |
| `--to TO` | started before, RFC 3339 |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/calls`.

```bash quoted
neopbx calls list --direction inbound --limit 20
```

## neopbx calls live

List the calls up now.

```text quoted
neopbx calls live [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/calls/live`.

```bash quoted
neopbx calls live
```

## neopbx calls make

Make a call for an extension: its device rings, then the number is dialled.

```text quoted
neopbx calls make --number NUMBER [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number to call (required) |
| `--extension EXTENSION` | the extension; your own when left out |
| `--device DEVICE` | only this device rings |
| `--anonymous` | hide the caller's number |
| `--caller-id CALLER_ID` | the number to show, one of neopbx calls caller-ids |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls`.

```bash quoted
neopbx calls make --number 03023125999
```

## neopbx calls merge

Merge two calls of the extension into a conference of three.

The other party of the call named with --call joins this call, and that call ends. The three talk until fewer than two are left.

```text quoted
neopbx calls merge <id> --call CALL [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--call CALL` | the extension's other call (required) |
| `--extension EXTENSION` | the extension whose part of the call acts; your own when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/merge`.

```bash quoted
neopbx calls merge 3f2a9c1e0b7d4a55 --call 9b1d0e7c2a4f6e81
```

## neopbx calls pickup

Pick up a call that rings at a colleague: your own devices ring, and the one that answers takes it.

```text quoted
neopbx calls pickup [flags]
```

| Flag | What it is |
|---|---|
| `--call CALL` | the ringing call, from neopbx calls live |
| `--ringing-extension RINGING_EXTENSION` | the extension it rings at, from neopbx extensions list; without a call or an extension, the call that has rung longest |
| `--device DEVICE` | only this device of yours rings |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/pickup`.

```bash quoted
neopbx calls pickup --ringing-extension 6
```

## neopbx calls record

Start, pause, resume or stop the recording of a live call.

A party may do it as its rules allow; anyone else needs call.control in the call's department.

```text quoted
neopbx calls record <id> --action start|pause|resume|stop [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--action start\|pause\|resume\|stop` | what to do (required) |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/recording`.

```bash quoted
neopbx calls record 3f2a9c1e0b7d4a55 --action pause
```

## neopbx calls recording

Show how a live call is recorded.

```text quoted
neopbx calls recording <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

Needs a signed-in account; only reads. Calls `GET /api/calls/{id}/recording`.

```bash quoted
neopbx calls recording 3f2a9c1e0b7d4a55
```

## neopbx calls resume

Take a call off the hold neopbx calls hold put it on.

```text quoted
neopbx calls resume <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension whose part of the call acts; your own when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/resume`.

```bash quoted
neopbx calls resume 3f2a9c1e0b7d4a55
```

## neopbx calls show

Show a call of the journal with its legs.

```text quoted
neopbx calls show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id |

Needs a signed-in account; only reads. Calls `GET /api/calls/{id}`.

```bash quoted
neopbx calls show 3f2a9c1e0b7d4a55
```

## neopbx calls shown-number

Say which number your call to a number will show.

A number an outbound rule sets wins over the one you choose; set_by_rule says so.

```text quoted
neopbx calls shown-number --number NUMBER [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number you want to call (required) |
| `--caller-id CALLER_ID` | the number you want to show, one of neopbx calls caller-ids |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/me/caller-ids/shown`.

```bash quoted
neopbx calls shown-number --number 03023125999
```

## neopbx calls state

Show the calls, devices and extensions you may see, as the events socket sends them.

```text quoted
neopbx calls state [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/call-control/state`.

```bash quoted
neopbx calls state --json
```

## neopbx calls trace

Show why a call went where it went.

The rules that matched, the office hours, the lines tried and why one did not take the call, oldest first. A rule, line or destination you may not see is marked hidden.

```text quoted
neopbx calls trace <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls list |

Needs a signed-in account; only reads. Calls `GET /api/calls/{id}/trace`.

```bash quoted
neopbx calls trace 3f2a9c1e0b7d4a55
```

## neopbx calls transfer

Transfer a call to a number, or join it with another call of the extension.

With --number the other party is handed to the number, which is dialled with the extension's rights, and the extension leaves the call; when nobody answers, the extension rings again if the call handling settings say so. With --call the other parties of the two calls talk to each other and the extension leaves both (an attended transfer). Give one of the two.

```text quoted
neopbx calls transfer <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number to hand the call to |
| `--call CALL` | the extension's other call, whose other party takes this one |
| `--extension EXTENSION` | the extension whose part of the call acts; your own when left out |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls/{id}/transfer`.

```bash quoted
neopbx calls transfer 3f2a9c1e0b7d4a55 --number 203
neopbx calls transfer 3f2a9c1e0b7d4a55 --call 9b1d0e7c2a4f6e81
```

## neopbx calls update-handling

Change the call handling settings. Give only what changes.

```text quoted
neopbx calls update-handling [flags]
```

| Flag | What it is |
|---|---|
| `--music-class MUSIC_CLASS` | the music on hold class held parties hear |
| `--transfer-ring-seconds N` | how long the target of a blind transfer rings; 0 for its own ring time |
| `--transfer-ring-back` | ring the transferring extension again when nobody answers |
| `--dial-by-name-per-day N` | how many names an outside caller looks for in 24 hours; 0 for no limit |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/calling/call-handling`.

```bash quoted
neopbx calls update-handling --transfer-ring-seconds 25 --transfer-ring-back=false
```
