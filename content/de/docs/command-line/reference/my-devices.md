---
title: neopbx my-devices
description: 3 Befehle. Deine eigenen Geräte: die Browser, Desktop-Apps und Telefon-Apps, mit denen du telefonierst, und die Tischtelefone deiner Nebenstelle.
order: 47
quoted: true
---

Deine eigenen Geräte: die Browser, Desktop-Apps und Telefon-Apps, mit denen du telefonierst, und die Tischtelefone deiner Nebenstelle.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx my-devices --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx my-devices list

List your devices.

own is true for a browser, desktop app or phone app of yours, which you may rename and remove; a desk phone an admin set up is listed too.

```text quoted
neopbx my-devices list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/me/devices`.

```bash quoted
neopbx my-devices list
```

## neopbx my-devices remove

Remove one of your devices; its registration ends at once.

```text quoted
neopbx my-devices remove <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx my-devices list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/me/devices/{id}`.

```bash quoted
neopbx my-devices remove 14 --yes
```

## neopbx my-devices rename

Rename one of your devices.

```text quoted
neopbx my-devices rename <id> --name NAME [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the device's id, from neopbx my-devices list |

| Flag | What it is |
|---|---|
| `--name NAME` | the new name, 1 to 80 characters (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/me/devices/{id}`.

```bash quoted
neopbx my-devices rename 14 --name "Office PC"
```
