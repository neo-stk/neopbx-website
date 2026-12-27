---
title: neopbx extensions
description: 9 commands. Extensions: the internal numbers of people, with their departments and accounts.
order: 22
quoted: true
icon: person
---

Extensions: the internal numbers of people, with their departments and accounts.

`neopbx extensions --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx extensions check-many

Check what extensions create-many would do with each item, without making anything.

```text quoted
neopbx extensions check-many --items JSON [flags]
```

| Flag | What it is |
|---|---|
| `--items JSON` | the extensions as a JSON list, as for extensions create-many (required) |

Needs the permission extension.edit; changes something, so the token needs read and write access. Calls `POST /api/extensions/bulk/check`.

```bash quoted
neopbx extensions check-many --items '[{"number":"210","name":"Reception"}]'
```

## neopbx extensions create

Add an extension.

```text quoted
neopbx extensions create --number NUMBER --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the internal number, 2 to 8 digits (required) |
| `--name NAME` | the name callers see (required) |
| `--department DEPARTMENT` | the department's id; the default one when left out |
| `--account ACCOUNT` | the id of the account it belongs to; empty removes the link |
| `--enabled` | false keeps the extension but lets nobody call from it or to it |
| `--outbound-caller-id OUTBOUND_CALLER_ID` | the number (E.164) outside calls present |
| `--emergency-caller-id EMERGENCY_CALLER_ID` | the number (E.164) emergency calls carry |
| `--outbound-calls all\|national\|internal` | which outside numbers it may call |
| `--hide-in-phonebook` | leave it out of the lists people pick colleagues from |
| `--prompt-set PROMPT_SET` | id of the prompt set it hears and its voicemail speaks with; empty for its department's |
| `--recording-mail` | mail its person a link to each new recording of their calls |
| `--recording-transcripts server\|on\|off` | transcripts of its recordings: as the server is set, on or off; on needs server.config |
| `--voicemail-transcripts server\|on\|off` | transcripts of its voicemail messages: as the server is set, on or off; on needs server.config |
| `--show-number department\|always\|never` | whether outside calls show its number; department takes its department's default |
| `--forwarded-caller server\|own\|caller` | what a call it forwards outside shows: as the server is set, our number or the caller's |
| `--ring-seconds N` | how long its devices ring; 0 for the server's default |

Needs the permission extension.edit; changes something, so the token needs read and write access. Calls `POST /api/extensions`.

```bash quoted
neopbx extensions create --number 210 --name Reception
neopbx extensions create --number 211 --name "Anna Wolf" --account 12
```

## neopbx extensions create-many

Add many extensions at once from a JSON list.

All or nothing: when one item is refused, none is made and the error names the item.

```text quoted
neopbx extensions create-many --items JSON [flags]
```

| Flag | What it is |
|---|---|
| `--items JSON` | the extensions as a JSON list of objects with number, name and the other fields (required) |

Needs the permission extension.edit; changes something, so the token needs read and write access. Calls `POST /api/extensions/bulk`.

```bash quoted
neopbx extensions create-many --items '[{"number":"301","name":"Desk 1"},{"number":"302","name":"Desk 2"}]'
```

## neopbx extensions delete

Delete an extension with its devices.

```text quoted
neopbx extensions delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list |

Needs the permission extension.delete; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/extensions/{id}`.

```bash quoted
neopbx extensions delete 5 --yes
```

## neopbx extensions import

Add extensions from a CSV file in the layout of 3CX's user export.

Reads Number, FirstName, LastName, EmailAddress (links the account with that address), OutboundCallerID, DID (several joined with a colon; points numbers that exist at the extension), Department and Disabled, and NeoPBX's own OutboundCalls, EmergencyCallerID, RingSeconds and ShowNumber. Other columns are named and not read. At most 1000 rows.

```text quoted
neopbx extensions import --file PATH [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department of rows that name none |
| `--check` | only say what would happen to each row |
| `--good-rows` | import the rows that check out when others are refused; without it one refused row keeps the whole file out |
| `--file PATH` | the file to upload |

Needs the permission extension.edit; changes something, so the token needs read and write access. Calls `POST /api/extensions/import`.

```bash quoted
neopbx extensions import --file users.csv
neopbx extensions import --file users.csv --good-rows --yes
```

## neopbx extensions list

List the extensions.

```text quoted
neopbx extensions list [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | only extensions whose number or name holds this |
| `--department DEPARTMENT` | only this department's |
| `--account ACCOUNT` | only this account's extension |
| `--enabled` | true: only extensions that are on; false: only those that are off |
| `--linked` | true: only extensions with an account; false: only those without one |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission extension.view; only reads. Calls `GET /api/extensions`.

```bash quoted
neopbx extensions list
neopbx extensions list --search 20 --value number
neopbx extensions list --linked false
```

## neopbx extensions show

Show one extension.

```text quoted
neopbx extensions show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list |

Needs the permission extension.view; only reads. Calls `GET /api/extensions/{id}`.

```bash quoted
neopbx extensions show 5
```

## neopbx extensions update

Change an extension. Give only what changes.

```text quoted
neopbx extensions update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the internal number, 2 to 8 digits |
| `--name NAME` | the name callers see |
| `--department DEPARTMENT` | the department's id; the default one when left out |
| `--account ACCOUNT` | the id of the account it belongs to; empty removes the link |
| `--enabled` | false keeps the extension but lets nobody call from it or to it |
| `--outbound-caller-id OUTBOUND_CALLER_ID` | the number (E.164) outside calls present |
| `--emergency-caller-id EMERGENCY_CALLER_ID` | the number (E.164) emergency calls carry |
| `--outbound-calls all\|national\|internal` | which outside numbers it may call |
| `--hide-in-phonebook` | leave it out of the lists people pick colleagues from |
| `--prompt-set PROMPT_SET` | id of the prompt set it hears and its voicemail speaks with; empty for its department's |
| `--recording-mail` | mail its person a link to each new recording of their calls |
| `--recording-transcripts server\|on\|off` | transcripts of its recordings: as the server is set, on or off; on needs server.config |
| `--voicemail-transcripts server\|on\|off` | transcripts of its voicemail messages: as the server is set, on or off; on needs server.config |
| `--show-number department\|always\|never` | whether outside calls show its number; department takes its department's default |
| `--forwarded-caller server\|own\|caller` | what a call it forwards outside shows: as the server is set, our number or the caller's |
| `--ring-seconds N` | how long its devices ring; 0 for the server's default |

Needs the permission extension.edit; changes something, so the token needs read and write access. Calls `PATCH /api/extensions/{id}`.

```bash quoted
neopbx extensions update 5 --outbound-calls national
```

## neopbx extensions update-many

Change several extensions at once. Give only what changes.

All or nothing: when one extension cannot take the change, none is changed and the error names it. An extension you may not change answers as one that does not exist.

```text quoted
neopbx extensions update-many --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the extensions' ids, from neopbx extensions list (required) |
| `--department DEPARTMENT` | the department they move to |
| `--enabled` | false keeps the extensions but lets nobody call from them or to them |
| `--outbound-calls all\|national\|internal` | which outside numbers they may call |
| `--hide-in-phonebook` | leave them out of the lists people pick colleagues from |
| `--recording-mail` | mail its person a link to each new recording of their calls |
| `--recording-transcripts server\|on\|off` | transcripts of its recordings: as the server is set, on or off; on needs server.config |
| `--voicemail-transcripts server\|on\|off` | transcripts of its voicemail messages: as the server is set, on or off; on needs server.config |
| `--show-number department\|always\|never` | whether outside calls show their number; department takes the department's default |
| `--ring-seconds N` | how long their devices ring; 0 for the server's default |
| `--forwarding JSON` | what one status does with calls: status and the parts of its profile that change |
| `--greeting JSON` | the voicemail greeting: kind (unavailable or busy) and from_extension_id, whose greeting is copied; empty for the default prompt |
| `--check` | only say what would happen to each, and change nothing |

Needs the permission extension.edit; changes something, so the token needs read and write access. Calls `POST /api/extensions/bulk/update`.

```bash quoted
neopbx extensions update-many --ids 5,6,7 --outbound-calls national
neopbx extensions update-many --ids 5,6,7 --department 2 --check
neopbx extensions update-many --ids 5,6,7 --forwarding '{"status":"away","forward":{"no_answer":{"internal":{"kind":"voicemail","id":""},"external":{"kind":"voicemail","id":""}}}}'
neopbx extensions update-many --ids 5,6,7 --greeting '{"kind":"unavailable","from_extension_id":"5"}'
```
