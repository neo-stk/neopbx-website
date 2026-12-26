---
title: neopbx lookup
description: 13 Befehle. Anbieter für die Nummernsuche: die Systeme, die der Server fragt, wem eine Nummer gehört, NeoDesk zuerst.
order: 72
quoted: true
---

Anbieter für die Nummernsuche: die Systeme, die der Server fragt, wem eine Nummer gehört, NeoDesk zuerst.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx lookup --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx lookup add

Add a lookup provider.

A provider from a template takes its mapping and sign-in unless flags name them. The secret is bound to the address's host.

```text quoted
neopbx lookup add --name NAME --base-url BASE_URL [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | what people see next to a contact the provider found (required) |
| `--template TEMPLATE` | the template to start from: neodesk, rest_json or custom |
| `--enabled` | whether calls are looked up there |
| `--base-url BASE_URL` | the provider's address; https, or http when private networks are allowed (required) |
| `--auth-kind none\|api_key\|bearer\|basic\|oauth2` | how the server signs in |
| `--auth-header AUTH_HEADER` | the header that carries an API key |
| `--auth-query AUTH_QUERY` | the query parameter that carries an API key, instead of a header |
| `--auth-username AUTH_USERNAME` | the user name of basic authentication |
| `--secret-stdin` | read the secret from standard input (its first line), so it stays out of the command line |
| `--secret-fd N` | read the secret from the open file descriptor N, 3 or higher (its first line) |
| `--secret SECRET` | the API key, token, password or OAuth 2 client secret; "" removes it |
| `--oauth JSON` | the OAuth 2 settings as JSON: grant, client_id, authorize_url, token_url, scopes, client_auth, issuer, revoke_url, redirect_key (docs/lookup.md) |
| `--allowed-networks A,B` | private addresses and networks the provider may be in |
| `--departments A,B` | department ids whose calls use the provider; none for all |
| `--timeout-ms N` | how long one request may take, 200 to 10000 |
| `--cache-seconds N` | how long an answer is kept, 0 to 3600 |
| `--search-limit N` | how many searches one person may make there in an hour, 10 to 5000 |
| `--log-calls` | send the journal request when a call ends |
| `--send-sentiment` | give the journal request the mood score of a recorded call as {call.sentiment}; needs recording.view |
| `--mapping JSON` | the requests and paths as JSON (docs/lookup.md) |

Needs the permission integration.edit; changes something, so the token needs read and write access. Calls `POST /api/lookup/providers`.

```bash quoted
printf '%s' "$NEODESK_TOKEN" | neopbx lookup add --name NeoDesk --template neodesk --base-url https://desk.example.com --secret-stdin
printf '%s' "$CRM_SECRET" | neopbx lookup add --name CRM --template rest_json --base-url https://crm.example.com/api --auth-kind oauth2 --oauth '{"grant":"client_credentials","client_id":"neopbx","token_url":"https://crm.example.com/oauth/token"}' --secret-stdin
```

## neopbx lookup change

Change a lookup provider; only the flags given change.

A new address needs the secret again.

```text quoted
neopbx lookup change <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the provider's id, from neopbx lookup list |

| Flag | What it is |
|---|---|
| `--name NAME` | what people see next to a contact the provider found |
| `--enabled` | whether calls are looked up there |
| `--base-url BASE_URL` | the provider's address; https, or http when private networks are allowed |
| `--auth-kind none\|api_key\|bearer\|basic\|oauth2` | how the server signs in |
| `--auth-header AUTH_HEADER` | the header that carries an API key |
| `--auth-query AUTH_QUERY` | the query parameter that carries an API key, instead of a header |
| `--auth-username AUTH_USERNAME` | the user name of basic authentication |
| `--secret-stdin` | read the secret from standard input (its first line), so it stays out of the command line |
| `--secret-fd N` | read the secret from the open file descriptor N, 3 or higher (its first line) |
| `--secret SECRET` | the API key, token, password or OAuth 2 client secret; "" removes it |
| `--oauth JSON` | the OAuth 2 settings as JSON: grant, client_id, authorize_url, token_url, scopes, client_auth, issuer, revoke_url, redirect_key (docs/lookup.md) |
| `--allowed-networks A,B` | private addresses and networks the provider may be in |
| `--departments A,B` | department ids whose calls use the provider; none for all |
| `--timeout-ms N` | how long one request may take, 200 to 10000 |
| `--cache-seconds N` | how long an answer is kept, 0 to 3600 |
| `--search-limit N` | how many searches one person may make there in an hour, 10 to 5000 |
| `--log-calls` | send the journal request when a call ends |
| `--send-sentiment` | give the journal request the mood score of a recorded call as {call.sentiment}; needs recording.view |
| `--mapping JSON` | the requests and paths as JSON (docs/lookup.md) |

Needs the permission integration.edit; changes something, so the token needs read and write access. Calls `PATCH /api/lookup/providers/{id}`.

```bash quoted
neopbx lookup change 1 --enabled false
neopbx lookup change 2 --log-calls true --departments 1,3
```

## neopbx lookup create-contact

Make a contact at a lookup provider for a number nobody knows.

```text quoted
neopbx lookup create-contact <id> --number NUMBER [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the provider's id, from neopbx lookup list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the contact's number as people dial it (required) |
| `--first-name FIRST_NAME` | the first name |
| `--last-name LAST_NAME` | the last name |
| `--company COMPANY` | the company |
| `--email EMAIL` | the e-mail address |

Needs the permission lookup.search; changes something, so the token needs read and write access. Calls `POST /api/lookup/providers/{id}/contacts`.

```bash quoted
neopbx lookup create-contact 2 --number 03023125799 --first-name Pia --last-name Krause --company 'Krause Bau'
```

## neopbx lookup get

Show one lookup provider with its mapping and what it did lately.

```text quoted
neopbx lookup get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the provider's id, from neopbx lookup list |

Needs the permission integration.view; only reads. Calls `GET /api/lookup/providers/{id}`.

```bash quoted
neopbx lookup get 1
neopbx lookup get 1 --value status
```

## neopbx lookup list

List the lookup providers in their order.

Secrets are never shown, only whether one is set.

```text quoted
neopbx lookup list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission integration.view; only reads. Calls `GET /api/lookup/providers`.

```bash quoted
neopbx lookup list
```

## neopbx lookup order

Put the lookup providers in an order; the first that knows a number names it.

```text quoted
neopbx lookup order --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | every provider's id, in the new order (required) |

Needs the permission integration.edit; changes something, so the token needs read and write access. Calls `PUT /api/lookup/providers/order`.

```bash quoted
neopbx lookup order --ids 2,1
```

## neopbx lookup redirect-url

Make the redirect address to register at a new provider with OAuth 2.

Give its redirect_key to neopbx lookup add with --oauth. The address of a provider that is there is in neopbx lookup get.

```text quoted
neopbx lookup redirect-url [flags]
```

Needs the permission integration.view; only reads. Calls `GET /api/lookup/redirect-url`.

```bash quoted
neopbx lookup redirect-url
```

## neopbx lookup remove

Remove a lookup provider.

```text quoted
neopbx lookup remove <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the provider's id, from neopbx lookup list |

Needs the permission integration.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/lookup/providers/{id}`.

```bash quoted
neopbx lookup remove 2 --yes
```

## neopbx lookup search

Search the lookup providers of your departments for contacts.

```text quoted
neopbx lookup search --q Q [flags]
```

| Flag | What it is |
|---|---|
| `--q Q` | two to 100 characters of a name or company, with two letters or digits (required) |
| `--per-provider N` | how many contacts each provider may answer, up to 25 |

Needs the permission lookup.search; only reads. Calls `GET /api/lookup/search`.

```bash quoted
neopbx lookup search --q vogel
neopbx lookup search --q vogel --per-provider 5
```

## neopbx lookup search-providers

List the lookup providers you can search and add contacts at.

```text quoted
neopbx lookup search-providers [flags]
```

Needs the permission lookup.search; only reads. Calls `GET /api/lookup/search/providers`.

```bash quoted
neopbx lookup search-providers
```

## neopbx lookup sign-out

Forget the server's OAuth 2 sign-in at a lookup provider.

The provider is told as well; revocation says whether that worked. Calls get no name from it until somebody signs in again in the console.

```text quoted
neopbx lookup sign-out <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the provider's id, from neopbx lookup list |

Needs the permission integration.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/lookup/providers/{id}/sign-in`.

```bash quoted
neopbx lookup sign-out 2 --yes
```

## neopbx lookup templates

List the shipped lookup templates with their mapping.

```text quoted
neopbx lookup templates [flags]
```

Needs the permission integration.view; only reads. Calls `GET /api/lookup/templates`.

```bash quoted
neopbx lookup templates
neopbx lookup templates --value mapping
```

## neopbx lookup test

Ask a lookup provider about a number or an e-mail address, with every request it took.

Skips the cache and works on a provider that is off.

```text quoted
neopbx lookup test <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the provider's id, from neopbx lookup list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number as people dial it |
| `--email EMAIL` | an e-mail address instead, for a mapping with lookup_email |

Needs the permission integration.edit; changes something, so the token needs read and write access. Calls `POST /api/lookup/providers/{id}/test`.

```bash quoted
neopbx lookup test 1 --number '+49 30 23125700'
neopbx lookup test 1 --email pia@fernhill-it.example
neopbx lookup test 1 --number 03023125700 --value requests
```
