---
title: neopbx call-flows
description: 24 commands. Call flows: voice applications built from components, with drafts, versions and test runs.
order: 4
quoted: true
icon: flowchart
---

Call flows: voice applications built from components, with drafts, versions and test runs.

`neopbx call-flows --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx call-flows call-me

Ring your own phone and run the flow's draft when you answer, as a call to its number would.

```text quoted
neopbx call-flows call-me <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `POST /api/call-flows/{id}/call-me`.

```bash quoted
neopbx call-flows call-me 3
```

## neopbx call-flows check

Check a document without saving it and list its problems.

```text quoted
neopbx call-flows check --document JSON [flags]
```

| Flag | What it is |
|---|---|
| `--document JSON` | the document as JSON (required) |
| `--department DEPARTMENT` | the department whose destinations count |
| `--flow FLOW` | check it as this flow's draft, with the flow's secrets |

Needs the permission callflow.view; changes something, so the token needs read and write access. Calls `POST /api/call-flows/check`.

```bash quoted
neopbx call-flows check --document "$(cat flow.json)"
```

## neopbx call-flows components

Show the designer's components, functions and built-in variables.

```text quoted
neopbx call-flows components [flags]
```

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows/components`.

```bash quoted
neopbx call-flows components
```

## neopbx call-flows create

Add a call flow with a number of the number space.

```text quoted
neopbx call-flows create --number NUMBER --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the flow's internal number (required) |
| `--name NAME` | a name, such as Order line (required) |
| `--department DEPARTMENT` | the department the flow belongs to |
| `--description DESCRIPTION` | what the flow is for |
| `--template TEMPLATE` | start from a ready-made flow: menu, order_status or after_hours |
| `--document JSON` | start from a document (an export) as JSON |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `POST /api/call-flows`.

```bash quoted
neopbx call-flows create --number 700 --name 'Order line' --template order_status
neopbx call-flows create --number 701 --name Imported --document "$(cat flow.json)"
```

## neopbx call-flows delete

Delete a call flow with its versions and secrets.

```text quoted
neopbx call-flows delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

Needs the permission callflow.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/call-flows/{id}`.

```bash quoted
neopbx call-flows delete 3 --yes
```

## neopbx call-flows delete-secret

Remove a secret of a flow.

```text quoted
neopbx call-flows delete-secret <id> <name> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |
| `<name>` | the secret's name, such as api_key |

Needs the permission callflow.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/call-flows/{id}/secrets/{name}`.

```bash quoted
neopbx call-flows delete-secret 3 api_key --yes
```

## neopbx call-flows figures

Count how a flow's calls of the last 7 or 30 days went: per step, per way and how they ended.

```text quoted
neopbx call-flows figures <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

| Flag | What it is |
|---|---|
| `--days N` | 7 or 30 days, 7 by default |

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows/{id}/figures`.

```bash quoted
neopbx call-flows figures 3
neopbx call-flows figures 3 --days 30 --value steps
```

## neopbx call-flows from-menu

Make a call flow that does what a voice menu does, publish it when it checks clean, and optionally move the menu's numbers to it.

```text quoted
neopbx call-flows from-menu --menu MENU [flags]
```

| Flag | What it is |
|---|---|
| `--menu MENU` | the voice menu's id, from neopbx ivr-menus list (required) |
| `--number NUMBER` | the flow's internal number; not needed with --dry-run |
| `--name NAME` | a name; empty takes the menu's |
| `--move-numbers` | send the numbers that point at the menu to the flow |
| `--accept-left A,B` | what the flow leaves out, as --dry-run says it; needed to move the numbers when the flow leaves anything out |
| `--dry-run` | make nothing and say what the flow would leave out |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `POST /api/call-flows/from-menu`.

```bash quoted
neopbx call-flows from-menu --menu 3 --number 702
neopbx call-flows from-menu --menu 3 --dry-run
neopbx call-flows from-menu --menu 3 --number 702 --move-numbers --accept-left direct_dial
```

## neopbx call-flows list

List the call flows.

```text quoted
neopbx call-flows list [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | only flows whose name or number holds this |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows`.

```bash quoted
neopbx call-flows list
neopbx call-flows list --search order
```

## neopbx call-flows publish

Publish a flow's draft as its next version, which calls run from then on.

```text quoted
neopbx call-flows publish <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

| Flag | What it is |
|---|---|
| `--note NOTE` | what changed, for the version list |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `POST /api/call-flows/{id}/publish`.

```bash quoted
neopbx call-flows publish 3 --note 'New menu option'
```

## neopbx call-flows restore

Put a published version into the draft to edit it again.

```text quoted
neopbx call-flows restore <id> <version> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |
| `<version>` | the version's number, from neopbx call-flows versions |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `POST /api/call-flows/{id}/versions/{version}/restore`.

```bash quoted
neopbx call-flows restore 3 2
```

## neopbx call-flows rollback

Publish an earlier version again as the next version.

```text quoted
neopbx call-flows rollback <id> <version> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |
| `<version>` | the version's number, from neopbx call-flows versions |

| Flag | What it is |
|---|---|
| `--note NOTE` | why, for the version list |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `POST /api/call-flows/{id}/versions/{version}/publish`.

```bash quoted
neopbx call-flows rollback 3 2 --note 'Back to the old menu'
```

## neopbx call-flows save-draft

Replace a flow's draft with a document; the answer lists its problems.

```text quoted
neopbx call-flows save-draft <id> --document JSON [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

| Flag | What it is |
|---|---|
| `--document JSON` | the document as JSON (required) |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `PUT /api/call-flows/{id}/draft`.

```bash quoted
neopbx call-flows save-draft 3 --document "$(cat flow.json)"
```

## neopbx call-flows schema

Show the JSON Schema of the call flow document.

```text quoted
neopbx call-flows schema [flags]
```

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows/schema`.

```bash quoted
neopbx call-flows schema --value '$schema'
neopbx call-flows schema --json > call-flow.schema.json
```

## neopbx call-flows secrets

List the names of a flow's secrets and the host each may go to.

```text quoted
neopbx call-flows secrets <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows/{id}/secrets`.

```bash quoted
neopbx call-flows secrets 3
```

## neopbx call-flows set-secret

Keep a secret that the flow's HTTP requests name as {{secret.NAME}}.

```text quoted
neopbx call-flows set-secret <id> <name> (--secret-stdin | --secret-fd N | --secret SECRET) [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |
| `<name>` | the secret's name, such as api_key |

| Flag | What it is |
|---|---|
| `--secret-stdin` | read the secret from standard input (its first line), so it stays out of the command line |
| `--secret-fd N` | read the secret from the open file descriptor N, 3 or higher (its first line) |
| `--secret SECRET` | the secret (this, --secret-stdin or --secret-fd is required) |
| `--host HOST` | the one host requests may send it to; without it the host of the draft's requests that name it |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `PUT /api/call-flows/{id}/secrets/{name}`.

```text quoted
neopbx call-flows set-secret 3 api_key --secret-stdin < key.txt
```

## neopbx call-flows settings

Show which networks the HTTP requests of flows may reach, and the caps on their messages.

```text quoted
neopbx call-flows settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/call-flows/settings`.

```bash quoted
neopbx call-flows settings
```

## neopbx call-flows settings-update

Change which networks the HTTP requests of flows may reach, and the caps on their messages.

```text quoted
neopbx call-flows settings-update [flags]
```

| Flag | What it is |
|---|---|
| `--allowed-networks A,B` | private addresses or networks requests may reach, comma-separated |
| `--plain-http` | allow plain http besides https |
| `--sms-per-flow-hour N` | texts a flow may send in an hour |
| `--sms-per-recipient-day N` | texts one number may get from a department's flows in a day |
| `--mails-per-flow-hour N` | mails a flow may send in an hour |
| `--mails-per-recipient-day N` | mails one address may get from a department's flows in a day |
| `--posts-per-flow-hour N` | team chat posts and webhook events a flow may send in an hour |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/call-flows/settings`.

```bash quoted
neopbx call-flows settings-update --allowed-networks 10.20.0.0/16 --plain-http=false
neopbx call-flows settings-update --sms-per-flow-hour 50 --sms-per-recipient-day 5
```

## neopbx call-flows show

Show a call flow with its draft and the draft's problems.

```text quoted
neopbx call-flows show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows/{id}`.

```bash quoted
neopbx call-flows show 3
neopbx call-flows show 3 --value draft > flow.json
```

## neopbx call-flows templates

List the ready-made flows a new flow can start from.

```text quoted
neopbx call-flows templates [flags]
```

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows/templates`.

```bash quoted
neopbx call-flows templates
```

## neopbx call-flows test

Run a flow against a simulated Asterisk with a scripted caller and show the trace.

```text quoted
neopbx call-flows test <id> --script JSON [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

| Flag | What it is |
|---|---|
| `--source draft\|published` | which document runs |
| `--script JSON` | the caller and the answers as JSON: {"inputs":["2","4711#"],"responses":[{"node_id":"shop","status":200,"body":"{}"}]} (required) |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `POST /api/call-flows/{id}/test`.

```bash quoted
neopbx call-flows test 3 --script '{"inputs":["1"]}'
```

## neopbx call-flows update

Change a call flow's number, name, description or department. Give only what changes.

```text quoted
neopbx call-flows update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the flow's internal number |
| `--name NAME` | a name |
| `--department DEPARTMENT` | the department the flow belongs to |
| `--description DESCRIPTION` | what the flow is for |

Needs the permission callflow.edit; changes something, so the token needs read and write access. Calls `PATCH /api/call-flows/{id}`.

```bash quoted
neopbx call-flows update 3 --name 'Orders'
```

## neopbx call-flows version

Show a published version with its document.

```text quoted
neopbx call-flows version <id> <version> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |
| `<version>` | the version's number, from neopbx call-flows versions |

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows/{id}/versions/{version}`.

```bash quoted
neopbx call-flows version 3 2 --value document > v2.json
```

## neopbx call-flows versions

List a flow's published versions, newest first.

```text quoted
neopbx call-flows versions <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the flow's id, from neopbx call-flows list |

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission callflow.view; only reads. Calls `GET /api/call-flows/{id}/versions`.

```bash quoted
neopbx call-flows versions 3
```
