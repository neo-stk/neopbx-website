---
title: neopbx sites
description: 16 commands. Remote sites whose phones reach the server through a gateway: pairing codes, devices, the tunnel's state.
order: 63
quoted: true
icon: lan
---

Remote sites whose phones reach the server through a gateway: pairing codes, devices, the tunnel's state.

`neopbx sites --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx sites code

Make a one-time pairing code for the site's gateway, with the lines that install and pair it.

The code works once, for 24 hours. Run the install line on the gateway machine as it is.

```text quoted
neopbx sites code <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/sites/{id}/code`.

```bash quoted
neopbx sites code 2 --value install_command
```

## neopbx sites countries

List the countries a site can take, with their emergency numbers.

```text quoted
neopbx sites countries [flags]
```

Needs the permission trunk.view; only reads. Calls `GET /api/sites/countries`.

```bash quoted
neopbx sites countries
```

## neopbx sites create

Add a remote site; pair its gateway with neopbx sites code.

```text quoted
neopbx sites create --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the site's name (required) |
| `--department DEPARTMENT` | the department whose devices the site may carry; empty for all |
| `--country COUNTRY` | the country for emergency numbers and tones of every site of the site's department, such as AT; empty for the server's (neopbx sites countries) |
| `--emergency-caller-id EMERGENCY_CALLER_ID` | the number (E.164) emergency calls from phones at the site show, before the department's; empty for none |
| `--enabled` | false refuses the site's gateway |
| `--settings JSON` | the gateway's settings as JSON: sip_port, media_ports, provisioning_port, provisioning_http_port, pnp, log_level |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `POST /api/sites`.

```bash quoted
neopbx sites create --name 'Hamburg office' --settings '{"pnp":true}'
```

## neopbx sites delete

Delete a remote site; its gateway is cut off.

```text quoted
neopbx sites delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/sites/{id}`.

```bash quoted
neopbx sites delete 2 --yes
```

## neopbx sites devices

List the devices that may come through the site's gateway.

```text quoted
neopbx sites devices <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/sites/{id}/devices`.

```bash quoted
neopbx sites devices 2
```

## neopbx sites discovered

List the phones that asked over SIP plug and play on the site's LAN.

```text quoted
neopbx sites discovered <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/sites/{id}/discovered`.

```bash quoted
neopbx sites discovered 2
```

## neopbx sites list

List the remote sites with their gateway's state.

```text quoted
neopbx sites list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/sites`.

```bash quoted
neopbx sites list
```

## neopbx sites phones

List the phones that registered through the site's gateway.

```text quoted
neopbx sites phones <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/sites/{id}/phones`.

```bash quoted
neopbx sites phones 2
```

## neopbx sites remove-emergency-line

Remove the site's own line for emergency calls.

```text quoted
neopbx sites remove-emergency-line <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/sites/{id}/emergency-line`.

```bash quoted
neopbx sites remove-emergency-line 2 --yes
```

## neopbx sites set-devices

Set every device of the site at once.

```text quoted
neopbx sites set-devices <id> --devices A,B [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

| Flag | What it is |
|---|---|
| `--devices A,B` | the device ids, comma separated; empty frees them all (required) |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PUT /api/sites/{id}/devices`.

```bash quoted
neopbx sites set-devices 2 --devices 14,15,16
```

## neopbx sites set-emergency-line

Set the site's own line for emergency calls while its gateway can't reach the server.

The line is a device in the site's own network that takes calls over SIP, such as an analogue adapter or the site's router. Without --password the saved one stays as long as the address, the port and the user name do.

```text quoted
neopbx sites set-emergency-line <id> --address ADDRESS [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

| Flag | What it is |
|---|---|
| `--address ADDRESS` | the device's IP address in the site's network (required) |
| `--port N` | its SIP port over UDP, 5060 when left out |
| `--user USER` | the user name the device asks for |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | the password the device asks for; prefer --password-stdin |
| `--calls N` | how many calls the line takes at once, 1 when left out |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PUT /api/sites/{id}/emergency-line`.

```bash quoted
neopbx sites set-emergency-line 2 --address 192.168.1.30 --user gateway --password-stdin
```

## neopbx sites show

Show a remote site.

```text quoted
neopbx sites show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

Needs the permission trunk.view; only reads. Calls `GET /api/sites/{id}`.

```bash quoted
neopbx sites show 2
```

## neopbx sites status

Show whether the site's tunnel is up, over what, and the last request it refused.

```text quoted
neopbx sites status <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

Needs the permission trunk.view; only reads. Calls `GET /api/sites/{id}/status`.

```bash quoted
neopbx sites status 2
```

## neopbx sites test-emergency-line

Call a number over the site's own emergency line to test it.

The gateway calls the number, plays a tone for a few seconds and hangs up. How it went is in neopbx sites status. At most 10 test calls within 24 hours for a site.

```text quoted
neopbx sites test-emergency-line <id> --number NUMBER [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number to call, not an emergency number (required) |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `POST /api/sites/{id}/emergency-line/test`.

```bash quoted
neopbx sites test-emergency-line 2 --number +493023125000
```

## neopbx sites unpair

Forget the site's gateway; it must pair again with a new code.

```text quoted
neopbx sites unpair <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/sites/{id}/unpair`.

```bash quoted
neopbx sites unpair 2 --yes
```

## neopbx sites update

Change a remote site and its gateway's settings. Give only what changes.

A connected gateway gets new settings at once. --enabled false cuts its tunnel.

```text quoted
neopbx sites update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the site's id, from neopbx sites list |

| Flag | What it is |
|---|---|
| `--name NAME` | the site's name |
| `--department DEPARTMENT` | the department whose devices the site may carry; empty for all |
| `--country COUNTRY` | the country for emergency numbers and tones of every site of the site's department, such as AT; empty for the server's (neopbx sites countries) |
| `--emergency-caller-id EMERGENCY_CALLER_ID` | the number (E.164) emergency calls from phones at the site show, before the department's; empty for none |
| `--enabled` | false refuses the site's gateway |
| `--settings JSON` | the gateway's settings as JSON: sip_port, media_ports, provisioning_port, provisioning_http_port, pnp, log_level |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PATCH /api/sites/{id}`.

```bash quoted
neopbx sites update 2 --settings '{"log_level":"debug"}'
neopbx sites update 2 --country AT
```
