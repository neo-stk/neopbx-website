---
title: neopbx call-rules
description: 19 Befehle. Regeln für eingehende und ausgehende Anrufe, gesperrte Nummern und Bereiche sowie Testläufe für Rufnummern.
order: 27
quoted: true
---

Regeln für eingehende und ausgehende Anrufe, gesperrte Nummern und Bereiche sowie Testläufe für Rufnummern.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx call-rules --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx call-rules allow-range

Remove a refused range or an always allowed number.

```text quoted
neopbx call-rules allow-range <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the range's id, from neopbx call-rules list-refused |

Needs the permission route.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/refused-ranges/{id}`.

```bash quoted
neopbx call-rules allow-range 3 --yes
```

## neopbx call-rules block

Block a number or pattern.

```text quoted
neopbx call-rules block --pattern PATTERN [flags]
```

| Flag | What it is |
|---|---|
| `--pattern PATTERN` | the number in E.164, anonymous, or with a * at the start or end (required) |
| `--direction inbound\|outbound\|both` | which calls |
| `--department DEPARTMENT` | only for this department |
| `--note NOTE` | why |

Needs the permission route.edit; changes something, so the token needs read and write access. Calls `POST /api/blocked-numbers`.

```bash quoted
neopbx call-rules block --pattern anonymous --direction inbound
```

## neopbx call-rules create-inbound

Add an inbound rule for a DID.

```text quoted
neopbx call-rules create-inbound --did DID --caller-pattern CALLER_PATTERN --destination JSON [flags]
```

| Flag | What it is |
|---|---|
| `--did DID` | the DID's id (required) |
| `--caller-pattern CALLER_PATTERN` | anonymous, * or digits with a * at the start or end (required) |
| `--destination JSON` | where matching calls go, as JSON: {"kind":"extension","id":"5"} (required) |
| `--name NAME` | the rule's name |
| `--position N` | the rule's place; lower is tried first |
| `--schedule SCHEDULE` | the office hours calls follow (a schedule's id); empty for none |
| `--closed-destination JSON` | where calls go while the office hours are not open, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--break-destination JSON` | where calls go during a break, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--holiday-destination JSON` | where calls go on a holiday, as JSON: {"kind":"extension","id":"5"}, or null for none |

Needs the permission route.edit; changes something, so the token needs read and write access. Calls `POST /api/inbound-rules`.

```bash quoted
neopbx call-rules create-inbound --did 4 --caller-pattern '+4940*' --destination '{"kind":"extension","id":"6"}'
```

## neopbx call-rules create-outbound

Add an outbound rule.

```text quoted
neopbx call-rules create-outbound --name NAME --trunks A,B [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the rule's name (required) |
| `--trunks A,B` | the trunks' ids, tried in order; a bridge as b and its id (required) |
| `--department DEPARTMENT` | only calls from this department; empty for the whole server |
| `--position N` | the rule's place; lower is tried first |
| `--prefix PREFIX` | only numbers dialled with this start |
| `--min-length N` | only numbers at least this long |
| `--max-length N` | only numbers at most this long |
| `--extensions EXTENSIONS` | only calls from these extensions: 200-299,301 |
| `--strip-digits N` | digits taken off the front |
| `--prepend PREPEND` | digits put before the number |
| `--shows SHOWS` | what the calls show: extension (its own number), main (the line's main number) or number (--caller-id) |
| `--caller-id CALLER_ID` | with --shows number: a number of one of the rule's lines, like +493023125000 |

Needs the permission route.edit; changes something, so the token needs read and write access. Calls `POST /api/outbound-rules`.

```bash quoted
neopbx call-rules create-outbound --name Mobile --prefix 01 --trunks 2,3
```

## neopbx call-rules delete-inbound

Delete an inbound rule.

```text quoted
neopbx call-rules delete-inbound <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx call-rules list-inbound or list-outbound |

Needs the permission route.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/inbound-rules/{id}`.

```bash quoted
neopbx call-rules delete-inbound 3 --yes
```

## neopbx call-rules delete-outbound

Delete an outbound rule.

```text quoted
neopbx call-rules delete-outbound <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx call-rules list-inbound or list-outbound |

Needs the permission route.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/outbound-rules/{id}`.

```bash quoted
neopbx call-rules delete-outbound 2 --yes
```

## neopbx call-rules destinations

List the destinations calls can go to: every internal number with what owns it.

```text quoted
neopbx call-rules destinations [flags]
```

| Flag | What it is |
|---|---|
| `--kind KIND` | only this kind, such as extension |
| `--search SEARCH` | part of the number or the name |
| `--department DEPARTMENT` | only this department's |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/destinations`.

```bash quoted
neopbx call-rules destinations --search reception
```

## neopbx call-rules dry-run

Show which rule and trunk a number dialled by an extension would take.

Nothing is dialled. It shows the number and caller ID each trunk would get.

```text quoted
neopbx call-rules dry-run --extension EXTENSION --number NUMBER [flags]
```

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension that dials (required) |
| `--number NUMBER` | the number as dialled (required) |
| `--device DEVICE` | the device that dials, for its emergency caller ID |
| `--anonymous` | hide the caller's number |

Needs the permission route.view; changes something, so the token needs read and write access. Calls `POST /api/outbound-rules/dry-run`.

```bash quoted
neopbx call-rules dry-run --extension 5 --number 03023125999
```

## neopbx call-rules list-blocked

List the blocked numbers.

```text quoted
neopbx call-rules list-blocked [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission route.view; only reads. Calls `GET /api/blocked-numbers`.

```bash quoted
neopbx call-rules list-blocked
```

## neopbx call-rules list-inbound

List the inbound rules.

```text quoted
neopbx call-rules list-inbound [flags]
```

| Flag | What it is |
|---|---|
| `--did DID` | only this DID's |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission route.view; only reads. Calls `GET /api/inbound-rules`.

```bash quoted
neopbx call-rules list-inbound --did 4
```

## neopbx call-rules list-outbound

List the outbound rules in the order they are tried.

```text quoted
neopbx call-rules list-outbound [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission route.view; only reads. Calls `GET /api/outbound-rules`.

```bash quoted
neopbx call-rules list-outbound
```

## neopbx call-rules list-refused

List the refused number ranges and the numbers always allowed in them.

```text quoted
neopbx call-rules list-refused [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission route.view; only reads. Calls `GET /api/refused-ranges`.

```bash quoted
neopbx call-rules list-refused
```

## neopbx call-rules order-outbound

Put the outbound rules into a new order.

Name every outbound rule you see, once, in the order they are to be tried.

```text quoted
neopbx call-rules order-outbound --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the rules' ids in their new order (required) |

Needs the permission route.edit; changes something, so the token needs read and write access. Calls `PUT /api/outbound-rules/order`.

```bash quoted
neopbx call-rules order-outbound --ids 3,1,2
```

## neopbx call-rules refuse

Refuse outbound calls to a range, or always allow one number in it.

```text quoted
neopbx call-rules refuse --prefix PREFIX [flags]
```

| Flag | What it is |
|---|---|
| `--prefix PREFIX` | the start of the numbers in E.164, +49900, an x for any digit; with --allowed the whole number (required) |
| `--allowed` | always allow this one number instead of refusing a range |
| `--note NOTE` | why |

Needs the permission route.edit; changes something, so the token needs read and write access. Calls `POST /api/refused-ranges`.

```bash quoted
neopbx call-rules refuse --prefix +49137 --note Televoting
neopbx call-rules refuse --prefix +493023125100 --allowed --note Reception
```

## neopbx call-rules show-inbound

Show one inbound rule.

```text quoted
neopbx call-rules show-inbound <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx call-rules list-inbound or list-outbound |

Needs the permission route.view; only reads. Calls `GET /api/inbound-rules/{id}`.

```bash quoted
neopbx call-rules show-inbound 3
```

## neopbx call-rules show-outbound

Show one outbound rule.

```text quoted
neopbx call-rules show-outbound <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx call-rules list-inbound or list-outbound |

Needs the permission route.view; only reads. Calls `GET /api/outbound-rules/{id}`.

```bash quoted
neopbx call-rules show-outbound 2
```

## neopbx call-rules unblock

Remove a blocked number.

```text quoted
neopbx call-rules unblock <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the entry's id, from neopbx call-rules list-blocked |

Needs the permission route.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/blocked-numbers/{id}`.

```bash quoted
neopbx call-rules unblock 7 --yes
```

## neopbx call-rules update-inbound

Change an inbound rule.

```text quoted
neopbx call-rules update-inbound <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx call-rules list-inbound or list-outbound |

| Flag | What it is |
|---|---|
| `--caller-pattern CALLER_PATTERN` | anonymous, * or digits with a * at the start or end |
| `--destination JSON` | where matching calls go, as JSON: {"kind":"extension","id":"5"} |
| `--name NAME` | the rule's name |
| `--position N` | the rule's place |
| `--schedule SCHEDULE` | the office hours calls follow (a schedule's id); empty for none |
| `--closed-destination JSON` | where calls go while the office hours are not open, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--break-destination JSON` | where calls go during a break, as JSON: {"kind":"extension","id":"5"}, or null for none |
| `--holiday-destination JSON` | where calls go on a holiday, as JSON: {"kind":"extension","id":"5"}, or null for none |

Needs the permission route.edit; changes something, so the token needs read and write access. Calls `PATCH /api/inbound-rules/{id}`.

```bash quoted
neopbx call-rules update-inbound 3 --position 1
```

## neopbx call-rules update-outbound

Change an outbound rule.

```text quoted
neopbx call-rules update-outbound <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx call-rules list-inbound or list-outbound |

| Flag | What it is |
|---|---|
| `--name NAME` | the rule's name |
| `--trunks A,B` | the trunks' ids, tried in order; a bridge as b and its id |
| `--department DEPARTMENT` | only calls from this department; empty for the whole server |
| `--position N` | the rule's place; lower is tried first |
| `--prefix PREFIX` | only numbers dialled with this start |
| `--min-length N` | only numbers at least this long |
| `--max-length N` | only numbers at most this long |
| `--extensions EXTENSIONS` | only calls from these extensions: 200-299,301 |
| `--strip-digits N` | digits taken off the front |
| `--prepend PREPEND` | digits put before the number |
| `--shows SHOWS` | what the calls show: extension (its own number), main (the line's main number) or number (--caller-id) |
| `--caller-id CALLER_ID` | with --shows number: a number of one of the rule's lines, like +493023125000 |

Needs the permission route.edit; changes something, so the token needs read and write access. Calls `PATCH /api/outbound-rules/{id}`.

```bash quoted
neopbx call-rules update-outbound 2 --trunks 3,2
```
