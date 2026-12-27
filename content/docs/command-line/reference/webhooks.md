---
title: neopbx webhooks
description: 10 commands. Webhooks: signed HTTP deliveries of events to other systems, and their delivery log.
order: 55
quoted: true
icon: link
---

Webhooks: signed HTTP deliveries of events to other systems, and their delivery log.

`neopbx webhooks --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx webhooks create

Add a webhook and show its signing secret once.

Keep the secret: the receiver checks the X-NeoPBX-Signature header with it. neopbx webhooks rotate-secret makes a new one.

```text quoted
neopbx webhooks create --name NAME --target TARGET --events A,B [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | a name people know it by (required) |
| `--target TARGET` | where the deliveries go, an http or https URL (required) |
| `--events A,B` | event types, from neopbx events types (required) |
| `--department DEPARTMENT` | only the events of this department; empty for all |
| `--allowed-networks A,B` | private networks the address may lie in, like 10.20.0.0/16 |
| `--enabled` | on or off |
| `--send-sentiment` | add the mood score of a recorded call to call.record; needs recording.view |

Needs the permission integration.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/webhooks`.

```bash quoted
neopbx webhooks create --name 'Ticket system' --target https://tickets.example.com/neopbx --events call.record,call.ended
```

## neopbx webhooks delete

Delete a webhook with its delivery log.

```text quoted
neopbx webhooks delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the webhook's id |

Needs the permission integration.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/webhooks/{id}`.

```bash quoted
neopbx webhooks delete 2 --yes
```

## neopbx webhooks deliveries

List a webhook's deliveries, newest first.

```text quoted
neopbx webhooks deliveries <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the webhook's id |

| Flag | What it is |
|---|---|
| `--status pending\|succeeded\|failed\|cancelled` | only this state |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission integration.view; only reads. Calls `GET /api/webhooks/{id}/deliveries`.

```bash quoted
neopbx webhooks deliveries 2 --status failed
```

## neopbx webhooks delivery

Show a delivery with its request and the receiver's answer.

```text quoted
neopbx webhooks delivery <id> <delivery_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the webhook's id |
| `<delivery_id>` | the delivery's id, from neopbx webhooks deliveries |

Needs the permission integration.view; only reads. Calls `GET /api/webhooks/{id}/deliveries/{delivery_id}`.

```bash quoted
neopbx webhooks delivery 2 381 --json
```

## neopbx webhooks list

List the webhooks.

```text quoted
neopbx webhooks list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission integration.view; only reads. Calls `GET /api/webhooks`.

```bash quoted
neopbx webhooks list
```

## neopbx webhooks redeliver

Send a delivery again now.

```text quoted
neopbx webhooks redeliver <id> <delivery_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the webhook's id |
| `<delivery_id>` | the delivery's id |

Needs the permission integration.edit; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/webhooks/{id}/deliveries/{delivery_id}/redeliver`.

```bash quoted
neopbx webhooks redeliver 2 381
```

## neopbx webhooks rotate-secret

Make a new signing secret and show it once; the old one stops working at once.

```text quoted
neopbx webhooks rotate-secret <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the webhook's id |

Needs the permission integration.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; the answer holds secrets. Calls `POST /api/webhooks/{id}/secret`.

```bash quoted
neopbx webhooks rotate-secret 2 --yes
```

## neopbx webhooks show

Show a webhook.

```text quoted
neopbx webhooks show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the webhook's id, from neopbx webhooks list |

Needs the permission integration.view; only reads. Calls `GET /api/webhooks/{id}`.

```bash quoted
neopbx webhooks show 2
```

## neopbx webhooks test

Send a test delivery now and show the receiver's answer.

```text quoted
neopbx webhooks test <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the webhook's id |

Needs the permission integration.edit; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/webhooks/{id}/test`.

```bash quoted
neopbx webhooks test 2
```

## neopbx webhooks update

Change a webhook. Give only what changes.

```text quoted
neopbx webhooks update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the webhook's id |

| Flag | What it is |
|---|---|
| `--name NAME` | a name people know it by |
| `--target TARGET` | where the deliveries go, an http or https URL |
| `--events A,B` | event types, from neopbx events types |
| `--department DEPARTMENT` | only the events of this department; empty for all |
| `--allowed-networks A,B` | private networks the address may lie in, like 10.20.0.0/16 |
| `--enabled` | on or off |
| `--send-sentiment` | add the mood score of a recorded call to call.record; needs recording.view |

Needs the permission integration.edit; changes something, so the token needs read and write access. Calls `PATCH /api/webhooks/{id}`.

```bash quoted
neopbx webhooks update 2 --events call.record,signin.failed
neopbx webhooks update 2 --enabled=true
```
