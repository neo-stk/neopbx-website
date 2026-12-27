---
title: neopbx settings
description: 18 Befehle. Allgemeine Einstellungen, Netzwerk, Darstellung, Anmeldung und Mail.
order: 15
quoted: true
---

Allgemeine Einstellungen, Netzwerk, Darstellung, Anmeldung und Mail.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx settings --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx settings accounts

Show the sign-in settings: second factor, sessions, lockout, the console's allow list.

Changing them needs a step-up in the browser (Settings, Sign-in), which API tokens cannot do.

```text quoted
neopbx settings accounts [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/accounts`.

```bash quoted
neopbx settings accounts
neopbx settings accounts --value session_idle_seconds
```

## neopbx settings appearance

Show the console's appearance: product name, theme, accents, pictures and themes.

```text quoted
neopbx settings appearance [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/appearance`.

```bash quoted
neopbx settings appearance
neopbx settings appearance --value themes
```

## neopbx settings appearance-set

Change the console's appearance. Give only what changes.

Colours that break the console's contrast rule are refused with the pair that fails.

```text quoted
neopbx settings appearance-set [flags]
```

| Flag | What it is |
|---|---|
| `--app-name APP_NAME` | the product name; empty for NeoPBX |
| `--app-description APP_DESCRIPTION` | a short description of the console |
| `--footer-text FOOTER_TEXT` | the line under the navigation |
| `--theme-mode light\|dark\|system` | the console's default theme |
| `--theme-id THEME_ID` | the theme in use, from neopbx settings appearance; empty for the built-in one |
| `--accent-light ACCENT_LIGHT` | the accent on the light theme, #rrggbb; empty for the theme's own |
| `--accent-dark ACCENT_DARK` | the accent on the dark theme, #rrggbb; empty for the theme's own |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/settings/appearance`.

```bash quoted
neopbx settings appearance-set --app-name 'Fernhill Phone' --accent-light '#0b5c2e'
```

## neopbx settings general

Show the general settings: server name, default language, time zone, formats.

```text quoted
neopbx settings general [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/general`.

```bash quoted
neopbx settings general
neopbx settings general --value time_zone
```

## neopbx settings general-set

Change the general settings. Give only what changes; each applies right away.

```text quoted
neopbx settings general-set [flags]
```

| Flag | What it is |
|---|---|
| `--server-name SERVER_NAME` | a name for this server, shown on the sign-in page |
| `--default-language DEFAULT_LANGUAGE` | the language of a request that names none (de, en) |
| `--time-zone TIME_ZONE` | the server's time zone (Europe/Berlin) |
| `--default-formats DEFAULT_FORMATS` | the locale for dates and numbers of accounts that chose none (de-DE); empty for the language's |
| `--default-clock DEFAULT_CLOCK` | 12h, 24h, or empty for what the formats say |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/settings/general`.

```bash quoted
neopbx settings general-set --time-zone Europe/Berlin --default-language de
```

## neopbx settings mail

Show the mail settings: server, connection, sender and which security notices go out.

The password is never shown; password_set says whether one is stored. neopbx settings mail-set changes the sender and the notices; the mail server itself is changed in the console.

```text quoted
neopbx settings mail [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/mail`.

```bash quoted
neopbx settings mail
neopbx settings mail --value configured
```

## neopbx settings mail-outbox

List the mail queue, newest first: what was sent, what waits and what failed.

A mail is tried up to eight times over about a day. Rows stay 30 days.

```text quoted
neopbx settings mail-outbox [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission server.config; only reads. Calls `GET /api/settings/mail/outbox`.

```bash quoted
neopbx settings mail-outbox
neopbx settings mail-outbox --all --json
```

## neopbx settings mail-set

Change the mail sender or which security notices go out.

An API token can change the sender's address and name and the notice switches; settings you leave out stay as they are. The mail server, port, connection type, user name and password decide where password reset links go: they are changed in the console (Settings, Mail, after a step-up), or with a token only while the server allows it under Settings, Server, API tokens.

```text quoted
neopbx settings mail-set [flags]
```

| Flag | What it is |
|---|---|
| `--from-address FROM_ADDRESS` | the sender's mail address |
| `--from-name FROM_NAME` | the sender's name |
| `--notices JSON` | replace the security notice switches with a JSON object; omitted notices are on |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/settings/mail`.

```bash quoted
neopbx settings mail-set --from-address it@example.com --from-name 'Fernhill IT'
neopbx settings mail-set --notices '{"new_sign_in":false}'
```

## neopbx settings mail-test

Send a test mail now and show the mail server's refusal if there is one.

Without --to the mail goes to the address of the account the token acts as.

```text quoted
neopbx settings mail-test [flags]
```

| Flag | What it is |
|---|---|
| `--to TO` | the address to send the test mail to |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/settings/mail/test`.

```bash quoted
neopbx settings mail-test --to it@example.com
```

## neopbx settings network

Show the network settings for calls: SIP ports, audio ports, external address, local networks.

Automatic local networks list the server addresses Asterisk uses to rewrite private audio addresses for calls outside your local networks.

```text quoted
neopbx settings network [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/network`.

```bash quoted
neopbx settings network
neopbx settings network --value automatic_local_networks
```

## neopbx settings network-set

Change the network settings for calls. Give only what changes.

The server checks the values, saves them and applies Asterisk's configuration at once. The SIP ports, IPv6, the external address and the local networks take effect after a restart of Asterisk: the answer's apply.restart_needed says so; run neopbx pbx restart.

```text quoted
neopbx settings network-set [flags]
```

| Flag | What it is |
|---|---|
| `--sip-port N` | SIP over UDP and TCP |
| `--sip-tls-port N` | SIP over TLS |
| `--rtp-port-start N` | the first UDP port for audio |
| `--rtp-port-end N` | the last UDP port for audio |
| `--ipv6 IPV6` | SIP and audio over IPv6 too: off, on, or auto (on when the server has a public IPv6 address) |
| `--external-address EXTERNAL_ADDRESS` | the public IPv4 address or host name with an IPv4 address (empty clears it) |
| `--local-networks A,B` | networks in CIDR form that reach the server without NAT |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/settings/network`.

```bash quoted
neopbx settings network-set --external-address 203.0.113.10 --local-networks 192.168.10.0/24,10.0.0.0/8
```

## neopbx settings picture-remove

Remove an uploaded logo or the favicon; the console shows NeoPBX's again.

```text quoted
neopbx settings picture-remove <kind> [flags]
```

| Argument | What it is |
|---|---|
| `<kind>` | logo, logo_dark or favicon |

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/settings/appearance/files/{kind}`.

```bash quoted
neopbx settings picture-remove logo_dark --yes
```

## neopbx settings picture-upload

Upload a logo or the favicon.

Logos: SVG, PNG, JPEG or WebP up to 524,288 bytes. The favicon: SVG or PNG up to 131,072 bytes. SVG files with scripts or outside links are refused with those parts named.

```text quoted
neopbx settings picture-upload <kind> --content-type image/svg+xml|image/png|image/jpeg|image/webp --data-base64 DATA_BASE64 [flags]
```

| Argument | What it is |
|---|---|
| `<kind>` | logo, logo_dark or favicon |

| Flag | What it is |
|---|---|
| `--content-type image/svg+xml\|image/png\|image/jpeg\|image/webp` | the file's type (required) |
| `--data-base64 DATA_BASE64` | the file in base64 (required) |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/settings/appearance/files/{kind}`.

```bash quoted
neopbx settings picture-upload logo --content-type image/svg+xml --data-base64 "$(base64 -w0 logo.svg)"
```

## neopbx settings push-relay

Show the mobile push relay settings and delivery status.

```text quoted
neopbx settings push-relay [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/push-relay`.

## neopbx settings push-relay-set

Change the mobile push relay settings.

```text quoted
neopbx settings push-relay-set [flags]
```

| Flag | What it is |
|---|---|
| `--mode MODE` | default, off or own |
| `--relay-url RELAY_URL` | HTTPS origin of your relay |
| `--register` | register this server with the relay now |
| `--registration-key-stdin` | read the registration key from standard input (its first line), so it stays out of the command line |
| `--registration-key-fd N` | read the registration key from the open file descriptor N, 3 or higher (its first line) |
| `--registration-key REGISTRATION_KEY` | registration key for a closed relay |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/settings/push-relay`.

```bash quoted
neopbx settings push-relay-set --mode off
neopbx settings push-relay-set --mode own --relay-url https://relay.example.com --register true --registration-key-stdin
```

## neopbx settings theme-create

Make a theme from the colours of a light and a dark palette.

Every colour of both palettes as #rrggbb; neopbx settings appearance --value builtin shows the built-in ones to start from.

```text quoted
neopbx settings theme-create --name NAME --light JSON --dark JSON [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the theme's name (required) |
| `--light JSON` | the light palette as JSON (required) |
| `--dark JSON` | the dark palette as JSON (required) |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/settings/appearance/themes`.

```bash quoted
neopbx settings theme-create --name Fernhill --light "$(cat light.json)" --dark "$(cat dark.json)"
```

## neopbx settings theme-delete

Delete a theme that is not in use.

```text quoted
neopbx settings theme-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the theme's id, from neopbx settings appearance |

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/settings/appearance/themes/{id}`.

```bash quoted
neopbx settings theme-delete 3 --yes
```

## neopbx settings theme-update

Change a theme's name or colours.

```text quoted
neopbx settings theme-update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the theme's id, from neopbx settings appearance |

| Flag | What it is |
|---|---|
| `--name NAME` | the theme's name |
| `--light JSON` | the light palette as JSON |
| `--dark JSON` | the dark palette as JSON |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/settings/appearance/themes/{id}`.

```bash quoted
neopbx settings theme-update 3 --name 'Fernhill green'
```
