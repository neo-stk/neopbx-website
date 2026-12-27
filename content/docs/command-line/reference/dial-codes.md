---
title: neopbx dial-codes
description: 2 commands. The dial codes phones use to start features, such as *32 for do not disturb.
order: 37
quoted: true
icon: pin
---

The dial codes phones use to start features, such as *32 for do not disturb.

`neopbx dial-codes --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx dial-codes list

List the dial codes.

```text quoted
neopbx dial-codes list [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/feature-codes`.

```bash quoted
neopbx dial-codes list
```

## neopbx dial-codes set

Change a dial code or switch it on or off.

```text quoted
neopbx dial-codes set <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the code's id, from neopbx dial-codes list |

| Flag | What it is |
|---|---|
| `--code CODE` | what phones dial: * or # and up to seven more of 0-9, * and # |
| `--enabled` | false switches the code off |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/feature-codes/{id}`.

```bash quoted
neopbx dial-codes set 3 --code "*78"
neopbx dial-codes set 6 --enabled false
```
