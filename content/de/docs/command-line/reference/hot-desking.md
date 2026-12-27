---
title: neopbx hot-desking
description: 10 Befehle. Tischtelefone teilen und Nebenstellen dort an- und abmelden.
order: 44
quoted: true
---

Tischtelefone teilen und Nebenstellen dort an- und abmelden.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx hot-desking --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx hot-desking list

List the shared desk phones and who is logged in.

```text quoted
neopbx hot-desking list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission device.view; only reads. Calls `GET /api/hotdesk/devices`.

```bash quoted
neopbx hot-desking list
```

## neopbx hot-desking login

Log an extension in at a shared desk phone.

```text quoted
neopbx hot-desking login <device_id> --extension EXTENSION [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | the device's id, from neopbx devices list |

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension's id (required) |

Needs the permission device.edit; changes something, so the token needs read and write access. Calls `POST /api/hotdesk/devices/{device_id}/login`.

```bash quoted
neopbx hot-desking login 12 --extension 7
```

## neopbx hot-desking logout

Log a shared desk phone out.

```text quoted
neopbx hot-desking logout <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | the device's id, from neopbx devices list |

Needs the permission device.edit; changes something, so the token needs read and write access. Calls `POST /api/hotdesk/devices/{device_id}/logout`.

```bash quoted
neopbx hot-desking logout 12
```

## neopbx hot-desking set-user

Allow an extension to log in at shared phones, or set its PIN.

```text quoted
neopbx hot-desking set-user <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list |

| Flag | What it is |
|---|---|
| `--allowed` | the extension may log in at shared desk phones |
| `--pin-stdin` | read the pin from standard input (its first line), so it stays out of the command line |
| `--pin-fd N` | read the pin from the open file descriptor N, 3 or higher (its first line) |
| `--pin PIN` | the PIN, 4 to 12 digits; empty removes it |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/extensions/{id}/hotdesk`.

```bash quoted
neopbx hot-desking set-user 7 --allowed
neopbx hot-desking set-user 7 --pin-stdin < pin.txt
```

## neopbx hot-desking settings

Show the hot desking dial code.

```text quoted
neopbx hot-desking settings [flags]
```

Needs the permission device.view; only reads. Calls `GET /api/hotdesk/settings`.

```bash quoted
neopbx hot-desking settings
```

## neopbx hot-desking share

Make a desk phone a shared desk phone, or change its logout time and what it calls while nobody is logged in.

```text quoted
neopbx hot-desking share <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | the device's id, from neopbx devices list |

| Flag | What it is |
|---|---|
| `--logout-time LOGOUT_TIME` | HH:MM: the phone logs out every day then; empty for none |
| `--idle-calls emergency\|all` | what it may call while nobody is logged in: emergency (emergency numbers alone, for a new shared phone) or all (what its home extension may call) |

Needs the permission device.edit; changes something, so the token needs read and write access. Calls `PUT /api/hotdesk/devices/{device_id}`.

```bash quoted
neopbx hot-desking share 12 --logout-time 18:00
neopbx hot-desking share 12 --idle-calls all
```

## neopbx hot-desking show

Show a shared desk phone.

```text quoted
neopbx hot-desking show <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | the device's id, from neopbx devices list |

Needs the permission device.view; only reads. Calls `GET /api/hotdesk/devices/{device_id}`.

```bash quoted
neopbx hot-desking show 12
```

## neopbx hot-desking unshare

Stop sharing a desk phone; whoever is logged in is logged out.

```text quoted
neopbx hot-desking unshare <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | the device's id, from neopbx devices list |

Needs the permission device.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/hotdesk/devices/{device_id}`.

```bash quoted
neopbx hot-desking unshare 12 --yes
```

## neopbx hot-desking update-settings

Change the hot desking dial code.

```text quoted
neopbx hot-desking update-settings --dial-code DIAL_CODE [flags]
```

| Flag | What it is |
|---|---|
| `--dial-code DIAL_CODE` | followed by an extension's number it logs in, alone it logs out; empty turns it off (required) |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/hotdesk/settings`.

```bash quoted
neopbx hot-desking update-settings --dial-code "*77*"
```

## neopbx hot-desking user

Show whether an extension may log in at shared phones and has a PIN.

```text quoted
neopbx hot-desking user <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the extension's id, from neopbx extensions list |

Needs a signed-in account; only reads. Calls `GET /api/extensions/{id}/hotdesk`.

```bash quoted
neopbx hot-desking user 7
```
