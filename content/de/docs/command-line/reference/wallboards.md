---
title: neopbx wallboards
description: 8 Befehle. Wallboards und ihre Kiosk-Links verwalten.
order: 60
quoted: true
---

Wallboards und ihre Kiosk-Links verwalten.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx wallboards --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx wallboards create

Make a wallboard of queues of one department.

```text quoted
neopbx wallboards create --name NAME --department DEPARTMENT --queues A,B [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the board's name (required) |
| `--department DEPARTMENT` | the department the queues belong to (required) |
| `--queues A,B` | the queue ids, comma-separated, at most 20 (required) |

Needs the permission queue.edit; changes something, so the token needs read and write access. Calls `POST /api/wallboards`.

```bash quoted
neopbx wallboards create --name "Support floor" --department 1 --queues 3,4
```

## neopbx wallboards delete

Delete a wallboard; its kiosk link stops working.

```text quoted
neopbx wallboards delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the wallboard's id, from neopbx wallboards list |

Needs the permission queue.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/wallboards/{id}`.

```bash quoted
neopbx wallboards delete 1 --yes
```

## neopbx wallboards get

Show a wallboard.

```text quoted
neopbx wallboards get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the wallboard's id, from neopbx wallboards list |

Needs a signed-in account; only reads. Calls `GET /api/wallboards/{id}`.

```bash quoted
neopbx wallboards get 1
```

## neopbx wallboards kiosk-link

Make a new kiosk link for a wallboard; the old one stops working.

The token is shown once. Open the console address with /kiosk#&lt;token> on the screen that shows the board.

```text quoted
neopbx wallboards kiosk-link <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the wallboard's id, from neopbx wallboards list |

Needs the permission queue.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; the answer holds secrets. Calls `POST /api/wallboards/{id}/kiosk-link`.

```bash quoted
neopbx wallboards kiosk-link 1 --yes --value path
```

## neopbx wallboards kiosk-revoke

End a wallboard's kiosk link.

```text quoted
neopbx wallboards kiosk-revoke <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the wallboard's id, from neopbx wallboards list |

Needs the permission queue.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/wallboards/{id}/kiosk-link`.

```bash quoted
neopbx wallboards kiosk-revoke 1 --yes
```

## neopbx wallboards list

List the wallboards you may see.

```text quoted
neopbx wallboards list [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/wallboards`.

```bash quoted
neopbx wallboards list
```

## neopbx wallboards live

Show a wallboard's numbers now, per queue.

```text quoted
neopbx wallboards live <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the wallboard's id, from neopbx wallboards list |

Needs a signed-in account; only reads. Calls `GET /api/wallboards/{id}/live`.

```bash quoted
neopbx wallboards live 1
neopbx wallboards live 1 --json
```

## neopbx wallboards update

Change a wallboard's name or queues.

```text quoted
neopbx wallboards update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the wallboard's id, from neopbx wallboards list |

| Flag | What it is |
|---|---|
| `--name NAME` | the board's name |
| `--queues A,B` | the queue ids, comma-separated |

Needs the permission queue.edit; changes something, so the token needs read and write access. Calls `PATCH /api/wallboards/{id}`.

```bash quoted
neopbx wallboards update 1 --queues 3,4,5
```
