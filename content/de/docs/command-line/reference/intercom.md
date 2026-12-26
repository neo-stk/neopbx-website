---
title: neopbx intercom
description: 2 Befehle. Wahlcode und erlaubte Anrufer für Intercom.
order: 34
quoted: true
---

Wahlcode und erlaubte Anrufer für Intercom.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx intercom --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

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
