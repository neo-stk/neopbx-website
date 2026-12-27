---
title: neopbx trunks
description: 14 commands. Trunks to providers, the provider templates they are made from, and the departments that may use them.
order: 25
quoted: true
icon: router
---

Trunks to providers, the provider templates they are made from, and the departments that may use them.

`neopbx trunks --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx trunks called-places

Show where a line's last calls carried the called number.

The request, To and P-Called-Party-ID of the last inbound calls, and the place the number was read from.

```text quoted
neopbx trunks called-places <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the line's id, from neopbx trunks list |

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.edit; only reads. Calls `GET /api/trunks/{id}/called-places`.

```bash quoted
neopbx trunks called-places 2
```

## neopbx trunks create

Add a trunk from a provider template or by hand.

```text quoted
neopbx trunks create --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the trunk's name (required) |
| `--template TEMPLATE` | a provider template's id, or generic |
| `--numbers A,B` | its numbers in E.164, which become DIDs |
| `--department DEPARTMENT` | the department of those DIDs |
| `--variant VARIANT` | the template's variant; the first when left out |
| `--transport TRANSPORT` | udp, tcp or tls; the template's recommendation when left out |
| `--inputs-stdin` | read the inputs from standard input (its first line), so it stays out of the command line |
| `--inputs-fd N` | read the inputs from the open file descriptor N, 3 or higher (its first line) |
| `--inputs JSON` | the template's fields as JSON: login, auth_login, domain, host, proxy; bulk_registration (true or false) where the variant signs in for all numbers at once; ip_version (ipv4 or ipv6) |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | the SIP password |
| `--settings-stdin` | read the settings from standard input (its first line), so it stays out of the command line |
| `--settings-fd N` | read the settings from the open file descriptor N, 3 or higher (its first line) |
| `--settings JSON` | a generic trunk's fields as JSON: mode, host, port, username, auth_username, from_domain, outbound_proxy, caller_id_mode, number_format, inbound_source, ip_version (ipv4 or ipv6) and more |
| `--main-number MAIN_NUMBER` | the number (E.164) presented when an extension's own may not be |
| `--call-limit N` | calls at once; 0 for no limit |
| `--emergency-location` | send the caller's address, floor and room with emergency calls; needs TCP or TLS |
| `--inbound` | false refuses calls from the provider |
| `--outbound` | false sends no calls to the provider |
| `--foreign-numbers` | the provider lets calls show numbers that are not the line's |
| `--enabled` | false takes the trunk out of Asterisk |
| `--default-destination JSON` | where calls to an unknown number go, as JSON: {"kind":"extension","id":"5"} |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `POST /api/trunks`.

```bash quoted
{ echo '{"login":"3023125"}'; cat password.txt; } | neopbx trunks create --name Plusnet --template plusnet-ipfonie-extended --inputs-stdin --password-stdin --numbers +493023125000
{ jq -c . trunk.json; cat password.txt; } | neopbx trunks create --name Carrier --template generic --settings-stdin --password-stdin --numbers +493023125000
neopbx trunks create --name Carrier --template generic --settings-stdin --password-fd 3 --numbers +493023125000 < trunk-one-line.json 3< password.txt
```

## neopbx trunks delete

Delete a trunk without DIDs.

```text quoted
neopbx trunks delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/trunks/{id}`.

```bash quoted
neopbx trunks delete 2 --yes
```

## neopbx trunks departments

Set which departments may use a trunk.

```text quoted
neopbx trunks departments <id> --departments JSON [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

| Flag | What it is |
|---|---|
| `--departments JSON` | a JSON list: [{"department_id":"3","call_limit":4}] (required) |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PUT /api/trunks/{id}/departments`.

```bash quoted
neopbx trunks departments 2 --departments '[{"department_id":"1"}]'
```

## neopbx trunks history

List when a trunk went down and came back up.

```text quoted
neopbx trunks history <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/trunks/{id}/history`.

```bash quoted
neopbx trunks history 2
```

## neopbx trunks list

List the trunks.

```text quoted
neopbx trunks list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/trunks`.

```bash quoted
neopbx trunks list
```

## neopbx trunks provider

Show a provider template with its variants and fields.

```text quoted
neopbx trunks provider <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the template's id, from neopbx trunks providers |

Needs the permission trunk.view; only reads. Calls `GET /api/providers/{id}`.

```bash quoted
neopbx trunks provider plusnet-ipfonie-extended
```

## neopbx trunks providers

List the provider templates.

```text quoted
neopbx trunks providers [flags]
```

| Flag | What it is |
|---|---|
| `--country COUNTRY` | only this country's, DE |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/providers`.

```bash quoted
neopbx trunks providers --country DE
```

## neopbx trunks register

Have Asterisk send a trunk's registration again now.

The provider answers after the command returns; neopbx trunks status shows the result. On NeoPBX's Asterisk a trunk takes one sign-in at a time: while its last one waits for the provider's answer, at most 70 seconds, the command is refused with trunk_sign_in_under_way (exit 6) and the trunk signs in by itself.

```text quoted
neopbx trunks register <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/trunks/{id}/register`.

```bash quoted
neopbx trunks register 2
```

## neopbx trunks show

Show one trunk, without its password.

```text quoted
neopbx trunks show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

Needs the permission trunk.view; only reads. Calls `GET /api/trunks/{id}`.

```bash quoted
neopbx trunks show 2
```

## neopbx trunks states

List the state of every trunk: up, down with the reason, off, and since when.

```text quoted
neopbx trunks states [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/trunks/states`.

```bash quoted
neopbx trunks states
```

## neopbx trunks status

Show whether a trunk is registered, reachable and how many calls it carries.

```text quoted
neopbx trunks status <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

Needs the permission trunk.view; only reads. Calls `GET /api/trunks/{id}/status`.

```bash quoted
neopbx trunks status 2
```

## neopbx trunks test

Test a trunk's connection and say what failed first.

Looks up the provider's address, has Asterisk send the registration again and waits up to eight seconds for the provider. Nothing is dialled.

```text quoted
neopbx trunks test <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/trunks/{id}/test`.

```bash quoted
neopbx trunks test 2
```

## neopbx trunks update

Change a trunk. Give only what changes.

```text quoted
neopbx trunks update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

| Flag | What it is |
|---|---|
| `--name NAME` | the trunk's name |
| `--variant VARIANT` | the template's variant; the first when left out |
| `--transport TRANSPORT` | udp, tcp or tls; the template's recommendation when left out |
| `--inputs-stdin` | read the inputs from standard input (its first line), so it stays out of the command line |
| `--inputs-fd N` | read the inputs from the open file descriptor N, 3 or higher (its first line) |
| `--inputs JSON` | the template's fields as JSON: login, auth_login, domain, host, proxy; bulk_registration (true or false) where the variant signs in for all numbers at once; ip_version (ipv4 or ipv6) |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | the SIP password |
| `--settings-stdin` | read the settings from standard input (its first line), so it stays out of the command line |
| `--settings-fd N` | read the settings from the open file descriptor N, 3 or higher (its first line) |
| `--settings JSON` | a generic trunk's fields as JSON: mode, host, port, username, auth_username, from_domain, outbound_proxy, caller_id_mode, number_format, inbound_source, ip_version (ipv4 or ipv6) and more |
| `--main-number MAIN_NUMBER` | the number (E.164) presented when an extension's own may not be |
| `--call-limit N` | calls at once; 0 for no limit |
| `--emergency-location` | send the caller's address, floor and room with emergency calls; needs TCP or TLS |
| `--inbound` | false refuses calls from the provider |
| `--outbound` | false sends no calls to the provider |
| `--foreign-numbers` | the provider lets calls show numbers that are not the line's |
| `--enabled` | false takes the trunk out of Asterisk |
| `--default-destination JSON` | where calls to an unknown number go, as JSON: {"kind":"extension","id":"5"} |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PATCH /api/trunks/{id}`.

```bash quoted
neopbx trunks update 2 --call-limit 8
neopbx trunks update 2 --password-stdin < password.txt
```
