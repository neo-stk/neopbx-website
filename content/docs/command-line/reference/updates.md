---
title: neopbx updates
description: 7 commands. Updates of the server: what is available, installing a signed release, the channel.
order: 74
quoted: true
icon: update
---

Updates of the server: what is available, installing a signed release, the channel.

`neopbx updates --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx updates cancel

Take back an install a native server has not started yet.

```text quoted
neopbx updates cancel [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/system/updates/request`.

```bash quoted
neopbx updates cancel --yes
```

## neopbx updates check

Look for a newer signed release now.

```text quoted
neopbx updates check [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/system/updates/check`.

```bash quoted
neopbx updates check
```

## neopbx updates go-back

On the VM image: go back to the version before the last update, with the database as it was before it.

Changes made since the update are lost. Only while the version the last update installed runs; other installs answer update_by_manager.

```text quoted
neopbx updates go-back [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/system/updates/go-back`.

```bash quoted
neopbx updates go-back --yes
```

## neopbx updates install

Install the newest release: the server checks its signature, swaps its binary and restarts.

On a native install the root unit installs it; a Docker install is updated by its manager and answers update_by_manager. The old binary comes back when the new one does not start.

```text quoted
neopbx updates install [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/system/updates/install`.

```bash quoted
neopbx updates install
```

## neopbx updates set-settings

Change the channel or the daily check. Give only what changes.

```text quoted
neopbx updates set-settings [flags]
```

| Flag | What it is |
|---|---|
| `--channel stable\|prerelease` | stable, or prerelease for release candidates too |
| `--check` | look for a release once a day |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/settings/updates`.

```bash quoted
neopbx updates set-settings --channel prerelease
```

## neopbx updates settings

Show the channel and whether the server looks for releases daily.

```text quoted
neopbx updates settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/updates`.

```bash quoted
neopbx updates settings
```

## neopbx updates status

Show the running version, the last check, what is available and how it is installed.

```text quoted
neopbx updates status [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/system/updates`.

```bash quoted
neopbx updates status
```
