---
title: neopbx sessions
description: 4 Befehle. Die Browser, in denen ein Konto angemeldet ist.
order: 14
quoted: true
---

Die Browser, in denen ein Konto angemeldet ist.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx sessions --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx sessions all

List active browser sessions you may manage.

```text quoted
neopbx sessions all [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission account.sessions; only reads. Calls `GET /api/sessions`.

```bash quoted
neopbx sessions all
```

## neopbx sessions end

Sign an account out on one browser.

```text quoted
neopbx sessions end <id> <session_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |
| `<session_id>` | the session's id, from neopbx sessions list |

Needs the permission account.sessions; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/users/{id}/sessions/{session_id}`.

```bash quoted
neopbx sessions end 15 3f2a9c0d41b7e8a6 --yes
```

## neopbx sessions end-all

Sign an account out on every browser.

Its API tokens keep working: revoke them with neopbx api-tokens revoke, or disable the account.

```text quoted
neopbx sessions end-all <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.sessions; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/users/{id}/sessions`.

```bash quoted
neopbx sessions end-all 15 --yes
```

## neopbx sessions list

List the browsers an account is signed in on.

Your own sessions are not listed for API tokens: see Signed-in browsers in the console.

```text quoted
neopbx sessions list <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission account.sessions; only reads. Calls `GET /api/users/{id}/sessions`.

```bash quoted
neopbx sessions list 15
```
