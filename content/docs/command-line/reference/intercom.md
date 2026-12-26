---
title: neopbx intercom
description: 2 commands. Intercom: the code that calls an extension and lets it answer by itself.
order: 34
quoted: true
icon: cell_tower
---

Intercom: the code that calls an extension and lets it answer by itself.

`neopbx intercom --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx intercom set

Change the intercom settings.

```text quoted
neopbx intercom set [flags]
```

| Flag | What it is |
|---|---|
| `--code CODE` | * or # and one to three digits, dialled before an extension's number |
| `--scope off\|department\|everyone` | who may call whom over intercom |

Needs the permission ringgroup.edit; changes something, so the token needs read and write access. Calls `PATCH /api/intercom/settings`.

```bash quoted
neopbx intercom set --code '*90' --scope department
```

## neopbx intercom show

Show the intercom code and who may call whom.

```text quoted
neopbx intercom show [flags]
```

Needs the permission ringgroup.view; only reads. Calls `GET /api/intercom/settings`.

```bash quoted
neopbx intercom show
```
