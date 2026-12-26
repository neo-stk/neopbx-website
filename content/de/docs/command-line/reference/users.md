---
title: neopbx users
description: 31 Befehle. Konten anlegen, bearbeiten, deaktivieren und löschen sowie Systemrollen ändern.
order: 16
quoted: true
---

Konten anlegen, bearbeiten, deaktivieren und löschen sowie Systemrollen ändern.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx users --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx users add-person

Add a person with their extension, desk phone and voicemail in one step.

What Add a person in the console makes, all or nothing: the account (as users create), with --extension its extension, a desk phone on it and its voicemail box. A number that is taken or outside the department's range makes nothing. A desk phone needs device.edit, switching voicemail off needs voicemail.edit.

```text quoted
neopbx users add-person --username USERNAME [flags]
```

| Flag | What it is |
|---|---|
| `--username USERNAME` | the sign-in name (required) |
| `--department-id DEPARTMENT_ID` | the department (default: the default department) |
| `--role ROLE` | the role in the department: manager, group_admin, receptionist, user or a custom role's key |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | the first password; prefer --password-stdin |
| `--email EMAIL` | the mail address |
| `--first-name FIRST_NAME` | the first name |
| `--last-name LAST_NAME` | the last name |
| `--language LANGUAGE` | the language code (de, en) |
| `--time-zone TIME_ZONE` | the time zone (Europe/Berlin) |
| `--send-mail` | mail the password link to the account's address (default true) |
| `--extension JSON` | the extension as JSON: number, and desk_phone (true adds a desk phone), desk_phone_name, voicemail (false switches the box off) |

Needs the permission account.create; changes something, so the token needs read and write access; changes who may do what; the answer holds secrets. Calls `POST /api/people`.

```bash quoted
neopbx users add-person --username lena --first-name Lena --department-id 2 --extension '{"number":"205","desk_phone":true}'
```

## neopbx users app-invitations

List an account's app invitations, open ones first.

```text quoted
neopbx users app-invitations <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id |

Needs the permission account.view; only reads. Calls `GET /api/users/{id}/app-invitations`.

## neopbx users app-invite

Invite a person to set up the phone app.

Only for an account that never signed in and has no password or passkey. The link works once, in the phone app's scanner or in a browser to choose the password, for 24 hours or the --hours you choose (1, 24, 72 or 168); the account's open invitation ends. On a terminal the command also draws the QR code. With --send-mail the link also goes to the account's address.

```text quoted
neopbx users app-invite <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--hours N` | how long it works: 1, 24, 72 or 168 hours |
| `--send-mail` | mail the link to the account's address |

Needs the permission account.edit; changes something, so the token needs read and write access; changes who may do what; the answer holds secrets. Calls `POST /api/users/{id}/app-invitations`.

```bash quoted
neopbx users app-invite 15
neopbx users app-invite 15 --hours 72 --send-mail
```

## neopbx users app-sessions

List an account’s app sessions.

```text quoted
neopbx users app-sessions <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the id |

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission account.sessions; only reads. Calls `GET /api/users/{id}/app-sessions`.

## neopbx users avatar

Download an account's profile picture, a JPEG or PNG square (use --output).

```text quoted
neopbx users avatar <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--size small\|large` | small (96 pixels) or large (up to 512, the default) |

Needs a signed-in account; only reads. Calls `GET /api/users/{id}/avatar`.

```bash quoted
neopbx users avatar 15 --output anna.jpg
neopbx users avatar 15 --size small --output anna-small.jpg
```

## neopbx users avatars

List the accounts with a profile picture whose name you see, with their extension numbers.

```text quoted
neopbx users avatars [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/users/avatars`.

```bash quoted
neopbx users avatars
```

## neopbx users confirm-emails

Mark the addresses of many accounts as confirmed at once.

Only after you checked that each address is its person's: a confirmed address can link the account to a sign-in provider. Each account must be one you may manage, never your own and never an owner, with an address no other account has as a confirmed one; the others are listed as skipped with the reason. Each confirmation is audited. Find the accounts with neopbx users reach --flag email_unconfirmed.

```text quoted
neopbx users confirm-emails --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the accounts' ids, from neopbx users reach --flag email_unconfirmed (required) |

Needs the permission account.edit; changes something, so the token needs read and write access; changes who may do what. Calls `POST /api/users/email-confirmations`.

```bash quoted
neopbx users confirm-emails --ids 14,15,22
```

## neopbx users create

Add an account to a department with a role.

Without --password the answer holds a one-time link (72 hours) with which the person sets a password. When the server can send mail and the account has an address, the link also goes there by mail (mail_queued); --send-mail=false only answers it. The password takes 8 to 128 characters. You may give only roles below your own rank.

```text quoted
neopbx users create --username USERNAME [flags]
```

| Flag | What it is |
|---|---|
| `--username USERNAME` | the sign-in name (required) |
| `--department-id DEPARTMENT_ID` | the department (default: the default department) |
| `--role ROLE` | the role in the department: manager, group_admin, receptionist, user or a custom role's key |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | the first password; prefer --password-stdin |
| `--email EMAIL` | the mail address |
| `--first-name FIRST_NAME` | the first name |
| `--last-name LAST_NAME` | the last name |
| `--language LANGUAGE` | the language code (de, en) |
| `--time-zone TIME_ZONE` | the time zone (Europe/Berlin) |
| `--send-mail` | mail the password link to the account's address (default true) |

Needs the permission account.create; changes something, so the token needs read and write access; changes who may do what; the answer holds secrets. Calls `POST /api/users`.

```bash quoted
neopbx users create --username anna --department-id 2 --role user --email anna@example.com
printf '%s\n' "$PASSWORD" | neopbx users create --username ben --role manager --password-stdin
```

## neopbx users delete

Delete an account for good.

Its sessions and tokens end with it. The last active owner cannot be deleted.

```text quoted
neopbx users delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.delete; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/users/{id}`.

```bash quoted
neopbx users delete 15 --yes
```

## neopbx users disable

Disable an account: it cannot sign in, its sessions end and its tokens are refused.

```text quoted
neopbx users disable <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `POST /api/users/{id}/disable`.

```bash quoted
neopbx users disable 15 --yes
```

## neopbx users enable

Enable a disabled account again.

```text quoted
neopbx users enable <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.edit; changes something, so the token needs read and write access; changes who may do what. Calls `POST /api/users/{id}/enable`.

```bash quoted
neopbx users enable 15
```

## neopbx users export

Save the accounts you may see as CSV (use --output).

The columns users import reads, then the other departments and the status.

```text quoted
neopbx users export [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | only accounts whose username, name or mail address holds this |
| `--status active\|disabled` | only active or disabled accounts |
| `--department-id DEPARTMENT_ID` | only members of this department |

Needs the permission account.view; only reads. Calls `GET /api/users/export`.

```bash quoted
neopbx users export -o people.csv
```

## neopbx users fax

Show which of a person's numbers take faxes.

Lists the entered numbers that lead straight to the person's extension, whether each listens for fax machines and into which box, and the person's own box.

```text quoted
neopbx users fax <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission number.view; only reads. Calls `GET /api/users/{id}/fax`.

```bash quoted
neopbx users fax 15
```

## neopbx users fax-off

Stop a person's numbers taking faxes.

The person's box and its faxes stay.

```text quoted
neopbx users fax-off <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission number.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/users/{id}/fax`.

```bash quoted
neopbx users fax-off 15 --yes
```

## neopbx users fax-on

Let a person's numbers take faxes into their own box.

Every entered number that leads straight to the person's extension answers its calls, listens for a fax machine first and sends faxes into the person's own box; other calls go where they went. Needs number.edit in the department of each of the numbers.

```text quoted
neopbx users fax-on <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission number.edit; changes something, so the token needs read and write access. Calls `PUT /api/users/{id}/fax`.

```bash quoted
neopbx users fax-on 15
```

## neopbx users import

Add accounts from a CSV file, each with a one-time password link.

Reads username, email, first_name, last_name, department, role, language and time_zone, and the columns of 3CX's user export (EmailAddress, FirstName, LastName, Department, Role). Without a username the account gets one from its address or name. Without a role it gets user; a system role is refused. The links are shown this once and mailed unless --send-mail is false. At most 1000 rows.

```text quoted
neopbx users import --file PATH [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department of rows that name none |
| `--send-mail` | false sends no mail with the password link |
| `--check` | only say what would happen to each row |
| `--good-rows` | import the rows that check out when others are refused; without it one refused row keeps the whole file out |
| `--file PATH` | the file to upload |

Needs the permission account.create; changes something, so the token needs read and write access; changes who may do what; the answer holds secrets. Calls `POST /api/users/import`.

```bash quoted
neopbx users import --file people.csv
neopbx users import --file people.csv --send-mail false --yes
```

## neopbx users list

List the accounts you may see, with their status and system role.

```text quoted
neopbx users list [flags]
```

| Flag | What it is |
|---|---|
| `--sort username\|-username\|name\|-name\|email\|-email\|last_sign_in\|-last_sign_in\|created\|-created` | the order; with a minus in front from the end |
| `--search SEARCH` | only accounts whose username, name or mail address holds this |
| `--status active\|disabled` | only active or disabled accounts |
| `--department-id DEPARTMENT_ID` | only members of this department |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission account.view; only reads. Calls `GET /api/users`.

```bash quoted
neopbx users list --search anna
neopbx users list --department-id 2 --all --value username
```

## neopbx users passkeys

List an account's passkeys.

Removing one needs a step-up: use the person's page in the console.

```text quoted
neopbx users passkeys <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.edit; only reads. Calls `GET /api/users/{id}/passkeys`.

```bash quoted
neopbx users passkeys 15
```

## neopbx users password-link

Make a one-time link with which the account sets a new password.

The link works once, for 72 hours; older links of the account end. With --send-mail it also goes to the account's address by mail; else pass it on.

```text quoted
neopbx users password-link <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--send-mail` | mail the link to the account's address |

Needs the permission account.edit; changes something, so the token needs read and write access; changes who may do what; the answer holds secrets. Calls `POST /api/users/{id}/password-link`.

```bash quoted
neopbx users password-link 15 --value url
neopbx users password-link 15 --send-mail
```

## neopbx users reach

List the people you may see with their extension and whether calls reach them now.

reach is reachable (a device is registered), unreachable (none is), no_device, no_extension, extension_off, disabled or unknown (you may not see the devices, or the server has no connection to Asterisk). Each part shows only what the separate commands would show you.

```text quoted
neopbx users reach [flags]
```

| Flag | What it is |
|---|---|
| `--sort name\|-name\|extension\|-extension\|last_sign_in\|-last_sign_in` | the order; with a minus in front from the end |
| `--search SEARCH` | only people whose name, username, mail address, extension or direct number holds this |
| `--department-id DEPARTMENT_ID` | only members of this department |
| `--status active\|disabled` | only active or disabled accounts |
| `--reach reachable\|unreachable\|no_device` | only people with this reach |
| `--flag email_unconfirmed\|email_duplicate\|directory_entry_gone\|directory_unchecked` | only accounts with this flag: an address nobody confirmed, an address confirmed on several accounts, a directory account disabled because its entry is gone, or one whose entry could not be checked for a while |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission account.view; only reads. Calls `GET /api/people`.

```bash quoted
neopbx users reach --reach unreachable
neopbx users reach --reach no_device --all --value user.username
```

## neopbx users reach-show

Show one person with their extension, devices and whether calls reach them now.

```text quoted
neopbx users reach-show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.view; only reads. Calls `GET /api/people/{id}`.

```bash quoted
neopbx users reach-show 15
```

## neopbx users remove-app-session

Remove one of an account's app sessions.

```text quoted
neopbx users remove-app-session <id> <session_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the id |
| `<session_id>` | the session id |

Needs the permission account.sessions; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/users/{id}/app-sessions/{session_id}`.

## neopbx users remove-avatar

Remove an account's profile picture; the initials show again.

A picture from the sign-in provider or the directory is not taken again until it changes there.

```text quoted
neopbx users remove-avatar <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/users/{id}/avatar`.

```bash quoted
neopbx users remove-avatar 15 --yes
```

## neopbx users set-avatar

Set an account's profile picture from a JPEG, PNG, WebP or GIF file of up to 8.4 MB.

The server cuts the middle square and keeps its own copy without the file's metadata. It wins over the picture from the sign-in provider or the directory until it is removed.

```text quoted
neopbx users set-avatar <id> --file PATH [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--file PATH` | the file to upload |

Needs the permission account.edit; changes something, so the token needs read and write access. Calls `PUT /api/users/{id}/avatar`.

```bash quoted
neopbx users set-avatar 15 --file anna.jpg
```

## neopbx users show

Show one account with its departments and roles.

```text quoted
neopbx users show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.view; only reads. Calls `GET /api/users/{id}`.

```bash quoted
neopbx users show 15
```

## neopbx users sign-in-changes

Show an account's address, where it signs in and what other parties did to how it signs in since it was made.

Password links made, a password set through a link or on the server, the address set or confirmed by someone else, app invitations made, used and finished, a sign-in provider linked, the second factor removed: what to look at before giving the account a system role. Only whoever may give a system role.

```text quoted
neopbx users sign-in-changes <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission role.assign; only reads. Calls `GET /api/users/{id}/sign-in-changes`.

```bash quoted
neopbx users sign-in-changes 15
```

## neopbx users sign-in-source

Change where an account signs in: a password here, the directory or an identity provider.

Every way into the account from before ends: sessions, app sign-ins, API tokens, passkeys, the second factor and the password. With local, make a password link afterwards. It takes account.edit in every department.

```text quoted
neopbx users sign-in-source <id> --source SOURCE [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--source SOURCE` | local, ldap (the directory) or oidc (a provider) (required) |
| `--provider-id PROVIDER_ID` | the provider's id, for oidc, from neopbx oidc list |
| `--subject SUBJECT` | the provider's ID of the person (sub), for oidc |
| `--dn DN` | the directory entry, for ldap; left out finds it by the username |

Needs the permission account.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `PUT /api/users/{id}/sign-in-source`.

```bash quoted
neopbx users sign-in-source 15 --source oidc --provider-id 1 --subject 8f2c1b7e --yes
neopbx users sign-in-source 15 --source ldap --yes
neopbx users sign-in-source 15 --source local --yes
```

## neopbx users system-role

Give an account a system role, valid in every department, or take it away.

Only the owner may. An empty role takes it away; the last owner keeps the owner role.

```text quoted
neopbx users system-role <id> --role ROLE [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--role ROLE` | owner, system_admin, a custom role on system_admin, or "" to take it away (required) |

Needs the permission role.assign; changes something, so the token needs read and write access; changes who may do what. Calls `PUT /api/users/{id}/system-role`.

```bash quoted
neopbx users system-role 15 --role system_admin
neopbx users system-role 15 --role ""
```

## neopbx users update

Change an account's profile. Give only what changes.

Roles change with neopbx departments member-set and neopbx users system-role.

```text quoted
neopbx users update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--email EMAIL` | the mail address |
| `--email-confirmed` | vouch that the account's address is its own (true) or take that back (false); an address set here is confirmed anyway |
| `--first-name FIRST_NAME` | the first name |
| `--last-name LAST_NAME` | the last name |
| `--language LANGUAGE` | the language code (de, en) |
| `--time-zone TIME_ZONE` | the time zone (Europe/Berlin) |
| `--formats FORMATS` | the locale for dates and numbers (de-DE) |
| `--clock 12\|24` | 12 or 24 hours |

Needs the permission account.edit; changes something, so the token needs read and write access. Calls `PATCH /api/users/{id}`.

```bash quoted
neopbx users update 15 --last-name Meyer
neopbx users update 15 --language de --time-zone Europe/Berlin
neopbx users update 15 --email-confirmed=true
```

## neopbx users update-many

Disable, enable or move several accounts at once.

All or nothing: when one account cannot take the change, none is changed and the error names it. An account you may not change, your own included, answers as one that does not exist. Accounts with a system role are changed one by one.

```text quoted
neopbx users update-many --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the accounts' ids, from neopbx users list (required) |
| `--enabled` | false disables the accounts and signs them out, true enables them |
| `--department DEPARTMENT` | the department they join |
| `--role ROLE` | their role in that department; without it they keep the one they have there, or become user |
| `--move` | take them out of their other departments |
| `--check` | only say what would happen to each, and change nothing |

Needs a signed-in account; changes something, so the token needs read and write access; changes who may do what. Calls `POST /api/users/bulk/update`.

```bash quoted
neopbx users update-many --ids 14,15 --enabled false
neopbx users update-many --ids 14,15 --department 2 --role receptionist --move true
```

## neopbx users withdraw-app-invitation

Withdraw an open app invitation so its code stops working.

```text quoted
neopbx users withdraw-app-invitation <id> <invitation_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id |
| `<invitation_id>` | the invitation's id, from neopbx users app-invitations |

Needs the permission account.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/users/{id}/app-invitations/{invitation_id}`.
