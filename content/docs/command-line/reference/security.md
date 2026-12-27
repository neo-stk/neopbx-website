---
title: neopbx security
description: 23 commands. Manage address lists, automatic blocks, feeds, password rules and call limits.
order: 31
quoted: true
icon: shield
---

Attack protection: blocked and allowed addresses, the thresholds of automatic blocks, address feeds, the security events, the password rules and the limits of outside calls.

`neopbx security --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx security add

Block or allow an address, a network or a range.

A block that would hold the address this command connects from is refused. Give --expires-at for a block that ends by itself.

```text quoted
neopbx security add --action block|allow --address ADDRESS [flags]
```

| Flag | What it is |
|---|---|
| `--action block\|allow` | block, or allow to let an address through every block (required) |
| `--address ADDRESS` | 203.0.113.7, 203.0.113.0/24, 2001:db8::/48 or 203.0.113.10-203.0.113.20 (required) |
| `--reason REASON` | why, for the list |
| `--expires-at EXPIRES_AT` | when it ends, RFC 3339; leave out for never |

Needs the permission server.config; changes something, so the token needs read and write access; changes who may do what. Calls `POST /api/security/addresses`.

```bash quoted
neopbx security add --action block --address 203.0.113.0/24 --reason 'Scanner network'
neopbx security add --action allow --address 198.51.100.20 --reason 'Office'
```

## neopbx security call-limits

Show the limits of outside calls: the server's and each department's.

```text quoted
neopbx security call-limits [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/security/call-limits`.

```bash quoted
neopbx security call-limits --json
```

## neopbx security call-limits-set

Change the server's limits of outside calls.

Reads the current limits and changes only the ones given.

```text quoted
neopbx security call-limits-set [flags]
```

| Flag | What it is |
|---|---|
| `--allowed-countries A,B` | country calling codes like 49,43,41; empty allows every country |
| `--max-outbound-calls N` | outside calls one extension may have at once; 0 is no limit |
| `--max-call-seconds N` | how long an answered outside call may last; 0 is no limit |
| `--max-internal-call-seconds N` | how long an answered internal or incoming call may last; 0 is no limit |
| `--daily-national-minutes N` | minutes per day and extension to national numbers; 0 is no limit |
| `--daily-mobile-minutes N` | minutes per day and extension to mobile numbers |
| `--daily-international-minutes N` | minutes per day and extension abroad |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/security/call-limits`.

```bash quoted
neopbx security call-limits-set --allowed-countries 49,43,41 --daily-international-minutes 60
```

## neopbx security change

Change an entry's reason or when it ends.

```text quoted
neopbx security change <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the entry's id |

| Flag | What it is |
|---|---|
| `--reason REASON` | why |
| `--expires-at EXPIRES_AT` | when it ends, RFC 3339 |

Needs the permission server.config; changes something, so the token needs read and write access; changes who may do what. Calls `PATCH /api/security/addresses/{id}`.

```bash quoted
neopbx security change 12 --expires-at 2026-12-31T00:00:00Z
```

## neopbx security check

Check whether an address is allowed or blocked, and by which entry or feed.

```text quoted
neopbx security check --address ADDRESS [flags]
```

| Flag | What it is |
|---|---|
| `--address ADDRESS` | the address (required) |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/security/addresses/check`.

```bash quoted
neopbx security check --address 203.0.113.7
```

## neopbx security countries

List the country calling codes with the regions that use them.

```text quoted
neopbx security countries [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/security/countries`.

```bash quoted
neopbx security countries
```

## neopbx security department-limits-set

Set a department's own limits of outside calls; values left out take the server's.

```text quoted
neopbx security department-limits-set <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the department's id |

| Flag | What it is |
|---|---|
| `--allowed-countries A,B` | country calling codes; leave out for the server's list |
| `--max-outbound-calls N` | outside calls at once per extension |
| `--max-call-seconds N` | how long an answered outside call may last |
| `--max-internal-call-seconds N` | how long an answered internal or incoming call may last |
| `--daily-national-minutes N` | minutes per day to national numbers |
| `--daily-mobile-minutes N` | minutes per day to mobile numbers |
| `--daily-international-minutes N` | minutes per day abroad |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/security/call-limits/departments/{id}`.

```bash quoted
neopbx security department-limits-set 3 --allowed-countries 49 --max-outbound-calls 1
```

## neopbx security events

List the security events: blocks, spared known addresses, failures over UDP, sources over the limit of SIP requests, expired entries and feed fetches.

```text quoted
neopbx security events [flags]
```

| Flag | What it is |
|---|---|
| `--kind blocked\|spared\|unproven\|limited\|expired\|feed_fetched\|feed_failed` | only one kind |
| `--address ADDRESS` | only one address or network |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission server.config; only reads. Calls `GET /api/security/events`.

```bash quoted
neopbx security events --kind blocked
```

## neopbx security feed-add

Add a feed: a list of addresses to block that the server fetches from an https address.

```text quoted
neopbx security feed-add --name NAME --feed-url FEED_URL [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | a name for the list (required) |
| `--feed-url FEED_URL` | the https address of the list; one address or network per line (required) |
| `--enabled` | fetch and use it (the default) |
| `--refresh-seconds N` | how often to fetch it again, 900 or more |

Needs the permission server.config; changes something, so the token needs read and write access; changes who may do what. Calls `POST /api/security/feeds`.

```bash quoted
neopbx security feed-add --name 'SIP scanners' --feed-url https://lists.example.com/sip.txt
```

## neopbx security feed-fetch

Fetch a feed now.

```text quoted
neopbx security feed-fetch <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the feed's id |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/security/feeds/{id}/fetch`.

```bash quoted
neopbx security feed-fetch 2
```

## neopbx security feed-remove

Remove a feed and the blocks of its addresses.

```text quoted
neopbx security feed-remove <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the feed's id |

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/security/feeds/{id}`.

```bash quoted
neopbx security feed-remove 2 --yes
```

## neopbx security feed-set

Change a feed. Give only what changes.

```text quoted
neopbx security feed-set <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the feed's id, from neopbx security feeds |

| Flag | What it is |
|---|---|
| `--name NAME` | a name |
| `--feed-url FEED_URL` | the https address |
| `--enabled` | fetch and use it |
| `--refresh-seconds N` | how often to fetch it again |

Needs the permission server.config; changes something, so the token needs read and write access; changes who may do what. Calls `PATCH /api/security/feeds/{id}`.

```bash quoted
neopbx security feed-set 2 --enabled=false
```

## neopbx security feeds

List the address feeds.

```text quoted
neopbx security feeds [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission server.config; only reads. Calls `GET /api/security/feeds`.

```bash quoted
neopbx security feeds
```

## neopbx security list

List the allowed and blocked addresses that have not expired.

```text quoted
neopbx security list [flags]
```

| Flag | What it is |
|---|---|
| `--action allow\|block` | only allow or block entries |
| `--source manual\|local\|sip_password\|sip_unknown_user\|sip_bad_request\|web_sign_in` | only entries of one source |
| `--search SEARCH` | part of the address or the reason |
| `--contains CONTAINS` | only entries whose networks hold this address |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission server.config; only reads. Calls `GET /api/security/addresses`.

```bash quoted
neopbx security list --action block
neopbx security list --contains 203.0.113.7
```

## neopbx security password-policy

Show the password rules for local accounts.

```text quoted
neopbx security password-policy [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/security/password-policy`.

```bash quoted
neopbx security password-policy
```

## neopbx security password-policy-set

Change the password rules for local accounts.

Reads the current rules and changes only the ones given.

```text quoted
neopbx security password-policy-set [flags]
```

| Flag | What it is |
|---|---|
| `--min-length N` | the fewest characters, 8 to 128 |
| `--require-mixed-case` | upper and lower case letters |
| `--require-digit` | a digit |
| `--require-symbol` | a character that is no letter or digit |
| `--refuse-common` | refuse the most common passwords |
| `--refuse-username` | refuse a password that holds the username |

Needs the permission server.config; changes something, so the token needs read and write access; changes who may do what. Calls `PUT /api/security/password-policy`.

```bash quoted
neopbx security password-policy-set --min-length 10 --require-mixed-case
```

## neopbx security remove

Remove an entry: unblock a blocked address, or end an allow entry.

Removing an allow entry that keeps the address this command connects from open is refused.

```text quoted
neopbx security remove <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the entry's id |

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/security/addresses/{id}`.

```bash quoted
neopbx security remove 12 --yes
```

## neopbx security remove-many

Remove many entries at once: some by id, or every entry of a source.

Give either --ids or --source. A selection with the allow entry that keeps the address this command connects from open is refused, and nothing is removed.

```text quoted
neopbx security remove-many [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the entries' ids, at most 500 |
| `--source manual\|local\|sip_password\|sip_unknown_user\|sip_bad_request\|web_sign_in` | every entry of this source |

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `POST /api/security/addresses/remove`.

```bash quoted
neopbx security remove-many --source sip_password --yes
neopbx security remove-many --ids 12,13 --yes
```

## neopbx security settings

Show the thresholds of the automatic blocks and the notices.

```text quoted
neopbx security settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/security/settings`.

```bash quoted
neopbx security settings
```

## neopbx security settings-set

Change the thresholds of the automatic blocks and the notices. Give only what changes.

```text quoted
neopbx security settings-set [flags]
```

| Flag | What it is |
|---|---|
| `--sip-password-failures N` | wrong SIP passwords within the window that block an address; 0 is off |
| `--sip-unknown-users N` | requests for SIP users that do not exist within the window; 0 is off |
| `--sip-bad-requests N` | malformed or refused SIP requests within the window; 0 is off |
| `--sip-window-seconds N` | the window the SIP failures count in |
| `--sip-block-seconds N` | how long a SIP block lasts; 0 until deleted |
| `--sip-address-requests-per-second N` | SIP requests a second one address may send, registered phones not counted; at least 20, or 0 for no limit |
| `--sip-phone-requests-per-second N` | SIP requests a second one phone may send; at least 10, or 0 for no limit |
| `--web-failures N` | failed sign-ins within the window that block an address; 0 is off |
| `--web-window-seconds N` | the window failed sign-ins count in |
| `--web-block-seconds N` | how long a web block lasts; 0 until deleted |
| `--trust-known-addresses` | spare addresses a device registered or an account signed in from in the last day |
| `--notify-mail` | mail the admins about blocks |
| `--notify-interval-seconds N` | at most one mail per interval |
| `--notify-to A,B` | mail addresses; empty for every owner and system admin |

Needs the permission server.config; changes something, so the token needs read and write access; changes who may do what. Calls `PATCH /api/security/settings`.

```bash quoted
neopbx security settings-set --sip-password-failures 5 --sip-block-seconds 86400
```

## neopbx security show

Show one entry of the address list.

```text quoted
neopbx security show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the entry's id, from neopbx security list |

Needs the permission server.config; only reads. Calls `GET /api/security/addresses/{id}`.

```bash quoted
neopbx security show 12
```

## neopbx security status

Show the state of the attack protection: entries, feed networks, Asterisk's SIP ACL and whether Asterisk's security events arrive.

```text quoted
neopbx security status [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/security/status`.

```bash quoted
neopbx security status
```

## neopbx security weak-passwords

List the accounts whose password broke the rules at their last sign-in.

```text quoted
neopbx security weak-passwords [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission server.config; only reads. Calls `GET /api/security/weak-passwords`.

```bash quoted
neopbx security weak-passwords
```
