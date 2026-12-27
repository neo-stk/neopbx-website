---
title: neopbx bridges
description: 9 commands. Bridges to other phone systems: pairing codes, the prefix to dial, what calls from there reach, their state.
order: 62
quoted: true
icon: hub
---

Bridges to other phone systems: pairing codes, the prefix to dial, what calls from there reach, their state.

`neopbx bridges --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx bridges code

Show a bridge's pairing code again.

```text quoted
neopbx bridges code <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bridge's id, from neopbx bridges list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/bridges/{id}/code`.

```bash quoted
neopbx bridges code 2 --value pairing_code
```

## neopbx bridges create

Make a bridge another server pairs with, and show its pairing code.

accept (the default): the other server registers here. address: both servers know each other by address; give the other server's --host. Paste the pairing code on the other server with neopbx bridges pair.

```text quoted
neopbx bridges create --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the bridge's name (required) |
| `--mode accept\|address` | accept or address |
| `--prefix PREFIX` | what people here dial before a number of the other side (1 to 4 digits) |
| `--send-prepend SEND_PREPEND` | digits put before the number that goes across |
| `--exposed EXPOSED` | the internal numbers calls from the other side may reach (200-299,301); empty for extensions, ring groups, queues, menus and call flows |
| `--codecs A,B` | codecs in order: opus, g722, alaw, ulaw, gsm |
| `--srtp off\|optional\|required` | off, optional or required (needs tls) |
| `--call-limit N` | calls at once, both ways; 0 for no limit |
| `--max-hops N` | servers a call may have passed before it is refused; 0 for 4 |
| `--department DEPARTMENT` | the department whose people and extensions may use it; empty for all |
| `--enabled` | false takes the bridge out of Asterisk |
| `--inbound` | false refuses calls from the other side |
| `--outbound` | false sends no calls to the other side |
| `--outside-calls` | true lets the other side place outside calls over this server's lines |
| `--outside-daily-minutes N` | minutes a day those calls may take together, needed with --outside-calls |
| `--outside-call-limit N` | how many of those calls may be up at once (default 3) |
| `--share-presence` | true shows the other side whether the extensions it reaches are free, ringing or busy |
| `--host HOST` | the other server's host name or address (address mode) |
| `--port N` | the other server's SIP port; 0 for the default |
| `--transport udp\|tcp\|tls` | udp, tcp or tls |

Needs the permission trunk.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/bridges`.

```bash quoted
neopbx bridges create --name 'Hamburg office' --prefix 8 --exposed 200-299 --value pairing_code
```

## neopbx bridges delete

Delete a bridge.

```text quoted
neopbx bridges delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bridge's id, from neopbx bridges list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/bridges/{id}`.

```bash quoted
neopbx bridges delete 2 --yes
```

## neopbx bridges list

List the bridges.

```text quoted
neopbx bridges list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/bridges`.

```bash quoted
neopbx bridges list
```

## neopbx bridges new-password

Give an accept bridge a new password; the other server must pair again.

```text quoted
neopbx bridges new-password <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bridge's id, from neopbx bridges list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/bridges/{id}/password`.

```bash quoted
neopbx bridges new-password 2 --value pairing_code
```

## neopbx bridges pair

Make the bridge that matches another server's pairing code.

The code carries the other server's address and the login; the name defaults to the bridge's name there.

```text quoted
neopbx bridges pair (--code-stdin | --code-fd N | --code CODE) [flags]
```

| Flag | What it is |
|---|---|
| `--code-stdin` | read the code from standard input (its first line), so it stays out of the command line |
| `--code-fd N` | read the code from the open file descriptor N, 3 or higher (its first line) |
| `--code CODE` | the other server's pairing code (this, --code-stdin or --code-fd is required) |
| `--name NAME` | the bridge's name |
| `--prefix PREFIX` | what people here dial before a number of the other side (1 to 4 digits) |
| `--send-prepend SEND_PREPEND` | digits put before the number that goes across |
| `--exposed EXPOSED` | the internal numbers calls from the other side may reach (200-299,301); empty for extensions, ring groups, queues, menus and call flows |
| `--codecs A,B` | codecs in order: opus, g722, alaw, ulaw, gsm |
| `--srtp off\|optional\|required` | off, optional or required (needs tls) |
| `--call-limit N` | calls at once, both ways; 0 for no limit |
| `--max-hops N` | servers a call may have passed before it is refused; 0 for 4 |
| `--department DEPARTMENT` | the department whose people and extensions may use it; empty for all |
| `--enabled` | false takes the bridge out of Asterisk |
| `--inbound` | false refuses calls from the other side |
| `--outbound` | false sends no calls to the other side |
| `--outside-calls` | true lets the other side place outside calls over this server's lines |
| `--outside-daily-minutes N` | minutes a day those calls may take together, needed with --outside-calls |
| `--outside-call-limit N` | how many of those calls may be up at once (default 3) |
| `--share-presence` | true shows the other side whether the extensions it reaches are free, ringing or busy |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `POST /api/bridges/pair`.

```bash quoted
neopbx bridges pair --code-stdin --prefix 9 --exposed 100-199
```

## neopbx bridges show

Show a bridge.

```text quoted
neopbx bridges show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bridge's id, from neopbx bridges list |

Needs the permission trunk.view; only reads. Calls `GET /api/bridges/{id}`.

```bash quoted
neopbx bridges show 2
```

## neopbx bridges status

Show whether a bridge's link holds and how many calls it carries.

```text quoted
neopbx bridges status <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bridge's id, from neopbx bridges list |

Needs the permission trunk.view; only reads. Calls `GET /api/bridges/{id}/status`.

```bash quoted
neopbx bridges status 2
```

## neopbx bridges update

Change a bridge. Give only what changes.

```text quoted
neopbx bridges update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bridge's id, from neopbx bridges list |

| Flag | What it is |
|---|---|
| `--name NAME` | the bridge's name |
| `--prefix PREFIX` | what people here dial before a number of the other side (1 to 4 digits) |
| `--send-prepend SEND_PREPEND` | digits put before the number that goes across |
| `--exposed EXPOSED` | the internal numbers calls from the other side may reach (200-299,301); empty for extensions, ring groups, queues, menus and call flows |
| `--codecs A,B` | codecs in order: opus, g722, alaw, ulaw, gsm |
| `--srtp off\|optional\|required` | off, optional or required (needs tls) |
| `--call-limit N` | calls at once, both ways; 0 for no limit |
| `--max-hops N` | servers a call may have passed before it is refused; 0 for 4 |
| `--department DEPARTMENT` | the department whose people and extensions may use it; empty for all |
| `--enabled` | false takes the bridge out of Asterisk |
| `--inbound` | false refuses calls from the other side |
| `--outbound` | false sends no calls to the other side |
| `--outside-calls` | true lets the other side place outside calls over this server's lines |
| `--outside-daily-minutes N` | minutes a day those calls may take together, needed with --outside-calls |
| `--outside-call-limit N` | how many of those calls may be up at once (default 3) |
| `--share-presence` | true shows the other side whether the extensions it reaches are free, ringing or busy |
| `--host HOST` | the other server's host name or address (address mode) |
| `--port N` | the other server's SIP port; 0 for the default |
| `--transport udp\|tcp\|tls` | udp, tcp or tls |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PATCH /api/bridges/{id}`.

```bash quoted
neopbx bridges update 2 --call-limit 8
```
