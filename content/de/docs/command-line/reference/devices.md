---
title: neopbx devices
description: 12 Befehle. Telefone, Web-Clients und Apps einer Nebenstelle, jeweils mit eigener SIP-Anmeldung.
order: 23
quoted: true
---

Telefone, Web-Clients und Apps einer Nebenstelle, jeweils mit eigener SIP-Anmeldung.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx devices --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx devices create

Add a device; its SIP password is shown this once.

One account adds at most 100 devices an hour, through every session and API token of the account; past that the server answers device_add_limited.

```text quoted
neopbx devices create --extension EXTENSION --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension's id (required) |
| `--name NAME` | a name for the device (required) |
| `--kind desk_phone\|web\|app\|adapter\|sip` | what the device is |
| `--transport udp\|tcp\|tls\|ws` | how it connects; ws only for web and app devices |
| `--emergency-caller-id EMERGENCY_CALLER_ID` | the number (E.164) its emergency calls carry |
| `--enabled` | false removes its SIP login until it is turned on again |

Needs the permission device.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/devices`.

```bash quoted
neopbx devices create --extension 5 --name "Desk phone" --kind desk_phone
```

## neopbx devices delete

Delete a device.

```text quoted
neopbx devices delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx devices list |

Needs the permission device.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/devices/{id}`.

```bash quoted
neopbx devices delete 9 --yes
```

## neopbx devices key-targets

List the extensions a device's keys may show.

```text quoted
neopbx devices key-targets <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx devices list |

| Flag | What it is |
|---|---|
| `--search SEARCH` | part of the number or the name |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/devices/{id}/keys/targets`.

```bash quoted
neopbx devices key-targets 9 --search ben
```

## neopbx devices keys

Show a device's programmable keys in order.

```text quoted
neopbx devices keys <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx devices list |

Needs a signed-in account; only reads. Calls `GET /api/devices/{id}/keys`.

```bash quoted
neopbx devices keys 9
```

## neopbx devices list

List devices, without their passwords.

```text quoted
neopbx devices list [flags]
```

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | only this extension's |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission device.view; only reads. Calls `GET /api/devices`.

```bash quoted
neopbx devices list --extension 5
```

## neopbx devices new-password

Give a device a new SIP password and show it.

Counts against the same hourly limit as neopbx devices password.

```text quoted
neopbx devices new-password <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx devices list |

Needs the permission device.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; the answer holds secrets. Calls `POST /api/devices/{id}/password`.

```bash quoted
neopbx devices new-password 9 --yes --value sip_password
```

## neopbx devices new-passwords

Give every device of several extensions a new SIP password and show them.

Web callers and apps signed in through the server keep their short-lived credentials. One extension you may not change refuses the whole request. Each device counts against the same hourly limit as neopbx devices password, and a provisioned phone fetches its file with the new password.

```text quoted
neopbx devices new-passwords --extensions A,B [flags]
```

| Flag | What it is |
|---|---|
| `--extensions A,B` | the extensions' ids (required) |

Needs the permission device.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; the answer holds secrets. Calls `POST /api/devices/passwords`.

```bash quoted
neopbx devices new-passwords --extensions 5,6,7 --yes
```

## neopbx devices password

Show a device's SIP password.

One account gets at most 30 SIP logins an hour, through every session and API token of the account: this, new-password, and a phone's URL or window once per device its file can hold. Past that the server answers password_reveal_limited and says in how many minutes it can go on. Each one is written to the audit log.

```text quoted
neopbx devices password <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx devices list |

Needs the permission device.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/devices/{id}/password/reveal`.

```bash quoted
neopbx devices password 9 --value sip_password
```

## neopbx devices registrations

Show which devices are registered.

```text quoted
neopbx devices registrations [flags]
```

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | only this extension's devices |

Needs the permission device.view; only reads. Calls `GET /api/devices/registrations`.

```bash quoted
neopbx devices registrations --extension 5
```

## neopbx devices set-keys

Replace a device's programmable keys.

The list replaces every key and its order sets the positions. BLF and intercom keys may only show extensions the device's person may see.

```text quoted
neopbx devices set-keys <id> --keys JSON [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx devices list |

| Flag | What it is |
|---|---|
| `--keys JSON` | the keys as a JSON list: [{"kind":"blf","extension_id":"5","label":"Ben"},{"kind":"speed_dial","value":"+493023125000"}] (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PUT /api/devices/{id}/keys`.

```bash quoted
neopbx devices set-keys 9 --keys '[{"kind":"line"},{"kind":"blf","extension_id":"5"}]'
```

## neopbx devices show

Show one device.

```text quoted
neopbx devices show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx devices list |

Needs the permission device.view; only reads. Calls `GET /api/devices/{id}`.

```bash quoted
neopbx devices show 9
```

## neopbx devices update

Change a device. Give only what changes.

```text quoted
neopbx devices update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx devices list |

| Flag | What it is |
|---|---|
| `--name NAME` | a name for the device |
| `--transport udp\|tcp\|tls\|ws` | how it connects; ws only for web and app devices |
| `--emergency-caller-id EMERGENCY_CALLER_ID` | the number (E.164) its emergency calls carry |
| `--enabled` | false removes its SIP login until it is turned on again |

Needs the permission device.edit; changes something, so the token needs read and write access. Calls `PATCH /api/devices/{id}`.

```bash quoted
neopbx devices update 9 --transport tls
```
