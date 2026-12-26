---
title: neopbx roles
description: 7 Befehle. Vorgegebene und eigene Rollen mit ihren Berechtigungen.
order: 12
quoted: true
---

Vorgegebene und eigene Rollen mit ihren Berechtigungen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx roles --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx roles catalog

List every permission with its console section, and the sections.

```text quoted
neopbx roles catalog [flags]
```

Needs the permission role.view; only reads. Calls `GET /api/permissions`.

```bash quoted
neopbx roles catalog
neopbx roles catalog --value name
```

## neopbx roles create

Add a custom role on a built-in base role.

A custom role has its base role's rank, kind and ceiling, and exactly the permissions given.

```text quoted
neopbx roles create --key KEY --name NAME --base-role system_admin|manager|group_admin|receptionist|user [flags]
```

| Flag | What it is |
|---|---|
| `--key KEY` | the role's key: lower case letters, digits and underscores (required) |
| `--name NAME` | the role's name for people (required) |
| `--description DESCRIPTION` | what the role is for |
| `--base-role system_admin\|manager\|group_admin\|receptionist\|user` | the built-in role it builds on (required) |
| `--permissions A,B` | its permissions, comma-separated, within the base role's ceiling |

Needs the permission role.edit; changes something, so the token needs read and write access; changes who may do what. Calls `POST /api/roles`.

```bash quoted
neopbx roles create --key shift_lead --name "Shift lead" --base-role receptionist --permissions presence.view,call.control,queue.agents
```

## neopbx roles delete

Delete a custom role nobody holds.

```text quoted
neopbx roles delete <key> [flags]
```

| Argument | What it is |
|---|---|
| `<key>` | the role's key, from neopbx roles list |

Needs the permission role.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/roles/{key}`.

```bash quoted
neopbx roles delete shift_lead --yes
```

## neopbx roles list

List the built-in and custom roles with their rank and permissions.

neopbx roles show &lt;key> shows one role with its permissions and the ceiling it may hold.

```text quoted
neopbx roles list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission role.view; only reads. Calls `GET /api/roles`.

```bash quoted
neopbx roles list
neopbx roles list --value key
```

## neopbx roles permissions-set

Set a role's permissions, replacing the old set.

Within the role's ceiling. Only the owner and roles above the role's rank may; the owner role is fixed.

```text quoted
neopbx roles permissions-set <key> --permissions A,B [flags]
```

| Argument | What it is |
|---|---|
| `<key>` | the role's key, from neopbx roles list |

| Flag | What it is |
|---|---|
| `--permissions A,B` | the permissions, comma-separated (see neopbx roles catalog) (required) |

Needs the permission role.edit; changes something, so the token needs read and write access; changes who may do what. Calls `PUT /api/roles/{key}/permissions`.

```bash quoted
neopbx roles permissions-set receptionist --permissions presence.view,status.edit,call.control
```

## neopbx roles show

Show one role: its permissions, its ceiling and how many accounts hold it.

```text quoted
neopbx roles show <key> [flags]
```

| Argument | What it is |
|---|---|
| `<key>` | the role's key, from neopbx roles list |

Needs the permission role.view; only reads. Calls `GET /api/roles/{key}`.

```bash quoted
neopbx roles show manager
neopbx roles show manager --value permissions
```

## neopbx roles update

Rename a custom role or change its description.

```text quoted
neopbx roles update <key> --name NAME [flags]
```

| Argument | What it is |
|---|---|
| `<key>` | the role's key, from neopbx roles list |

| Flag | What it is |
|---|---|
| `--name NAME` | the new name (required) |
| `--description DESCRIPTION` | the new description |

Needs the permission role.edit; changes something, so the token needs read and write access; changes who may do what. Calls `PATCH /api/roles/{key}`.

```bash quoted
neopbx roles update shift_lead --name "Shift leader"
```
