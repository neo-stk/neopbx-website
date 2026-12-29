---
title: neopbx api-tokens
description: 3 Befehle. API-Token für Skripte und die Kommandozeile.
order: 2
quoted: true
---

API-Token für Skripte und die Kommandozeile.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx api-tokens --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx api-tokens current

Show the token this command line uses, its account and what it may do now.

The same answer neopbx whoami prints: the token's name, whether it follows the account or holds its own permissions, whether it only reads, when it ends, the account and the permissions the token may use now. A browser session has no token and gets 404.

```text quoted
neopbx api-tokens current [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/tokens/current`.

```bash quoted
neopbx api-tokens current
neopbx api-tokens current --json
```

## neopbx api-tokens list

List your API tokens: name, access, expiry, last use.

Tokens are made in the console (Admin, Settings, Integrations and API, API tokens): a token never makes another one. Listing your own tokens needs no permission; a token without token.create lists only itself; --everyone needs token.manage from a system role.

```text quoted
neopbx api-tokens list [flags]
```

| Flag | What it is |
|---|---|
| `--everyone` | every account's tokens (token.manage) |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/tokens`.

```bash quoted
neopbx api-tokens list
neopbx api-tokens list --everyone --all --value id
```

## neopbx api-tokens revoke

Revoke an API token at once. Scripts that use it stop working.

Your own tokens need no permission; another account's token needs token.manage. A token may always revoke itself, a read-only one too; it revokes the other tokens of its account only when it carries token.create, and while signed in as someone only when that account holds token.create. neopbx logout --revoke revokes the saved token and forgets it.

```text quoted
neopbx api-tokens revoke <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the token's id: the 12 characters after npt_ (see neopbx api-tokens list) |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/tokens/{id}`.

```bash quoted
neopbx api-tokens revoke k3m9x2a7pq4r --yes
```
