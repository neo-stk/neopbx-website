---
title: neopbx recording-rules
description: 5 commands. Recording rules: which calls are recorded, with announcement, control and retention.
order: 51
quoted: true
icon: policy
---

Recording rules: which calls are recorded, with announcement, control and retention.

`neopbx recording-rules --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx recording-rules create

Add a recording rule.

A rule of the whole server or a trunk needs recording.edit from a system role. External calls only: --direction external.

```text quoted
neopbx recording-rules create --name NAME --applies-to server|department|trunk|queue|extension|conference_room --mode always|on_demand|never [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the rule's name (required) |
| `--applies-to server\|department\|trunk\|queue\|extension\|conference_room` | what the rule covers (required) |
| `--department DEPARTMENT` | the department of a department or queue rule |
| `--target TARGET` | the extension, trunk or queue id |
| `--direction all\|external\|inbound\|outbound\|internal\|emergency` | which calls |
| `--mode always\|on_demand\|never` | record always, on demand or never (required) |
| `--announcement none\|notice\|notice_key\|notice_optin` | what the parties hear before the recording starts |
| `--objection-key OBJECTION_KEY` | the key that objects with notice_key (default 5), or the caller agrees with under notice_optin (default 1) |
| `--allow-control` | the parties may pause, stop and start it |
| `--protect` | extension rules: others may not record this extension's calls |
| `--retention-days N` | days its recordings are kept; 0 for the server's setting; less only in the browser |
| `--position N` | order among rules of the same kind |
| `--enabled` | whether the rule applies |

Needs the permission recording.edit; changes something, so the token needs read and write access. Calls `POST /api/recording-rules`.

```bash quoted
neopbx recording-rules create --name 'Support hotline' --applies-to department --department 2 --mode always --direction external --announcement notice
```

## neopbx recording-rules delete

Delete a recording rule; its recordings stay. One that keeps longer than the setting only in the browser.

```text quoted
neopbx recording-rules delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx recording-rules list |

Needs the permission recording.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/recording-rules/{id}`.

```bash quoted
neopbx recording-rules delete 3 --yes
```

## neopbx recording-rules get

Show one recording rule.

```text quoted
neopbx recording-rules get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx recording-rules list |

Needs the permission recording.edit; only reads. Calls `GET /api/recording-rules/{id}`.

```bash quoted
neopbx recording-rules get 3
```

## neopbx recording-rules list

List the recording rules in the order they are tried.

```text quoted
neopbx recording-rules list [flags]
```

| Flag | What it is |
|---|---|
| `--applies-to APPLIES_TO` | only rules of this kind |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission recording.edit; only reads. Calls `GET /api/recording-rules`.

```bash quoted
neopbx recording-rules list --applies-to extension
```

## neopbx recording-rules update

Change a recording rule. Give only what changes.

```text quoted
neopbx recording-rules update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the rule's id, from neopbx recording-rules list |

| Flag | What it is |
|---|---|
| `--name NAME` | the rule's name |
| `--applies-to server\|department\|trunk\|queue\|extension\|conference_room` | what the rule covers |
| `--department DEPARTMENT` | the department of a department or queue rule |
| `--target TARGET` | the extension, trunk or queue id |
| `--direction all\|external\|inbound\|outbound\|internal\|emergency` | which calls |
| `--mode always\|on_demand\|never` | record always, on demand or never |
| `--announcement none\|notice\|notice_key\|notice_optin` | what the parties hear before the recording starts |
| `--objection-key OBJECTION_KEY` | the key that objects with notice_key (default 5), or the caller agrees with under notice_optin (default 1) |
| `--allow-control` | the parties may pause, stop and start it |
| `--protect` | extension rules: others may not record this extension's calls |
| `--retention-days N` | days its recordings are kept; 0 for the server's setting; less only in the browser |
| `--position N` | order among rules of the same kind |
| `--enabled` | whether the rule applies; one that keeps longer than the setting goes off only in the browser |

Needs the permission recording.edit; changes something, so the token needs read and write access. Calls `PATCH /api/recording-rules/{id}`.

```bash quoted
neopbx recording-rules update 3 --enabled=false
```
