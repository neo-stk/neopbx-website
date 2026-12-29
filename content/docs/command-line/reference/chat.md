---
title: neopbx chat
description: 41 commands. Team chat, conversations with people outside the company, SMS numbers, quick replies and the chat settings.
order: 71
quoted: true
icon: chat
---

Team chat, conversations with people outside the company, SMS numbers, quick replies and the chat settings.

`neopbx chat --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx chat add-member

Add a person to a group.

```text quoted
neopbx chat add-member <id> --account ACCOUNT [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

| Flag | What it is |
|---|---|
| `--account ACCOUNT` | the account to add (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations/{id}/members`.

```bash quoted
neopbx chat add-member 12 --account 9
```

## neopbx chat close

Mark an external conversation dealt with.

```text quoted
neopbx chat close <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

| Flag | What it is |
|---|---|
| `--transcript-to TRANSCRIPT_TO` | a mail address that gets the transcript |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations/{id}/close`.

```bash quoted
neopbx chat close 12 --transcript-to ada@fernhill.example
```

## neopbx chat contact-update

Change a contact: its name, or an opt-out.

```text quoted
neopbx chat contact-update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the contact's id |

| Flag | What it is |
|---|---|
| `--name NAME` | the name |
| `--opted-out` | the person does not want messages |

Needs the permission chat.edit; changes something, so the token needs read and write access. Calls `PATCH /api/chat/contacts/{id}`.

## neopbx chat contacts

List the people outside the company of your departments.

```text quoted
neopbx chat contacts [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | part of the name or number |
| `--opted-out` | only the people who sent STOP |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission chat.edit; only reads. Calls `GET /api/chat/contacts`.

## neopbx chat decline

Hand a chat a queue offers you on to the next agent.

```text quoted
neopbx chat decline <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations/{id}/decline`.

## neopbx chat delete

Delete a group or an external conversation with every message.

```text quoted
neopbx chat delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/chat/conversations/{id}`.

```bash quoted
neopbx chat delete 12 --yes
```

## neopbx chat delete-message

Delete a message.

```text quoted
neopbx chat delete-message <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the message's id, from neopbx chat messages |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/chat/messages/{id}`.

## neopbx chat edit-message

Change the text of your own message.

```text quoted
neopbx chat edit-message <id> --body BODY [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the message's id, from neopbx chat messages |

| Flag | What it is |
|---|---|
| `--body BODY` | the new text (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/chat/messages/{id}`.

## neopbx chat export

Save a conversation as text or JSON (use --output).

```text quoted
neopbx chat export <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

| Flag | What it is |
|---|---|
| `--format text\|json` | text (default) or json |

Needs a signed-in account; only reads. Calls `GET /api/chat/conversations/{id}/export`.

```bash quoted
neopbx chat export 12 -o chat-12.txt
```

## neopbx chat file

Download a file of a message (use --output).

```text quoted
neopbx chat file <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the file's id, from the message |

Needs a signed-in account; only reads. Calls `GET /api/chat/files/{id}`.

```bash quoted
neopbx chat file 31 -o offer.pdf
```

## neopbx chat list

List the conversations you may read, the newest first.

```text quoted
neopbx chat list [flags]
```

| Flag | What it is |
|---|---|
| `--show team\|external\|waiting\|mine\|closed` | which conversations |
| `--search SEARCH` | part of a title, a person's name or a contact's number |
| `--blocked hidden\|only` | missed live chats of blocked addresses, with --show closed: leave them out, or list only them |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/chat/conversations`.

```bash quoted
neopbx chat list --show waiting
neopbx chat list --search Elbe
```

## neopbx chat members

List the members of a conversation.

```text quoted
neopbx chat members <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

Needs a signed-in account; only reads. Calls `GET /api/chat/conversations/{id}/members`.

## neopbx chat messages

Read the messages of a conversation, the newest page first.

```text quoted
neopbx chat messages <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

| Flag | What it is |
|---|---|
| `--after AFTER` | only the messages after this id |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/chat/conversations/{id}/messages`.

```bash quoted
neopbx chat messages 12
neopbx chat messages 12 --after 340
```

## neopbx chat people

List the people you may chat with.

```text quoted
neopbx chat people [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | part of a name or an extension number |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/chat/people`.

## neopbx chat preferences

Show your own chat settings.

```text quoted
neopbx chat preferences [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/chat/preferences`.

## neopbx chat preferences-set

Change your own chat settings.

```text quoted
neopbx chat preferences-set [flags]
```

| Flag | What it is |
|---|---|
| `--digest-mail` | mail about messages you missed |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/chat/preferences`.

## neopbx chat quick-replies

List the quick replies you may use.

```text quoted
neopbx chat quick-replies [flags]
```

| Flag | What it is |
|---|---|
| `--category CATEGORY` | only this category |
| `--language LANGUAGE` | only this language code |
| `--search SEARCH` | part of the title or text |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/chat/quick-replies`.

## neopbx chat quick-reply-add

Add a quick reply.

```text quoted
neopbx chat quick-reply-add --title TITLE --body BODY [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department; empty for every department |
| `--category CATEGORY` | the category |
| `--language LANGUAGE` | a language code, empty for any |
| `--title TITLE` | the title (required) |
| `--body BODY` | the text (required) |

Needs the permission chat.edit; changes something, so the token needs read and write access. Calls `POST /api/chat/quick-replies`.

```bash quoted
neopbx chat quick-reply-add --category Orders --language en --title "Order ready" --body "Your order is ready to collect."
```

## neopbx chat quick-reply-delete

Delete a quick reply.

```text quoted
neopbx chat quick-reply-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the quick reply's id |

Needs the permission chat.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/chat/quick-replies/{id}`.

## neopbx chat quick-reply-update

Change a quick reply. Give only what changes.

```text quoted
neopbx chat quick-reply-update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the quick reply's id |

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department; empty for every department |
| `--category CATEGORY` | the category |
| `--language LANGUAGE` | a language code, empty for any |
| `--title TITLE` | the title |
| `--body BODY` | the text |

Needs the permission chat.edit; changes something, so the token needs read and write access. Calls `PATCH /api/chat/quick-replies/{id}`.

## neopbx chat read

Mark a conversation read.

```text quoted
neopbx chat read <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

| Flag | What it is |
|---|---|
| `--last-read LAST_READ` | the newest message you read; the newest of all without it |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations/{id}/read`.

## neopbx chat remove-member

Remove a person from a group, or leave it with your own id.

```text quoted
neopbx chat remove-member <id> <account_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |
| `<account_id>` | the member's account id |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/chat/conversations/{id}/members/{account_id}`.

```bash quoted
neopbx chat remove-member 12 9 --yes
```

## neopbx chat reopen

Open a closed conversation again.

```text quoted
neopbx chat reopen <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations/{id}/reopen`.

## neopbx chat search

Search the messages you may read.

```text quoted
neopbx chat search --words WORDS [flags]
```

| Flag | What it is |
|---|---|
| `--words WORDS` | the words to find, at least two characters (required) |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/chat/search`.

```bash quoted
neopbx chat search --words invoice
```

## neopbx chat send

Send a message to a conversation.

@username names a reader. Files are uploaded first with neopbx chat upload.

```text quoted
neopbx chat send <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

| Flag | What it is |
|---|---|
| `--body BODY` | the text |
| `--reply-to REPLY_TO` | the id of the message this one answers |
| `--files A,B` | ids of your uploads, comma-separated |
| `--client-id CLIENT_ID` | your own id for the message |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations/{id}/messages`.

```bash quoted
neopbx chat send 12 --body "The invoice is out."
```

## neopbx chat set-role

Change a group member's role.

The owner makes members admins; role owner hands the group on.

```text quoted
neopbx chat set-role <id> <account_id> --role owner|admin|member [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |
| `<account_id>` | the member's account id |

| Flag | What it is |
|---|---|
| `--role owner\|admin\|member` | the new role (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/chat/conversations/{id}/members/{account_id}`.

```bash quoted
neopbx chat set-role 12 9 --role admin
```

## neopbx chat settings

Show the chat's settings.

```text quoted
neopbx chat settings [flags]
```

Needs the permission chat.edit; only reads. Calls `GET /api/chat/settings`.

## neopbx chat settings-set

Change the chat's settings. Give only what changes.

Needs chat.edit from a system role.

```text quoted
neopbx chat settings-set [flags]
```

| Flag | What it is |
|---|---|
| `--retention-days N` | delete messages older than this; 0 keeps them; less only in the browser |
| `--close-after-days N` | close external conversations quiet for this long; 0 never |
| `--edit-minutes N` | how long authors may change a message |
| `--max-file-bytes N` | the largest file |
| `--digest-minutes N` | mail unread messages after this long; 0 never |
| `--clamd-address CLAMD_ADDRESS` | a clamd that checks uploads: host:port or a socket path |
| `--visitor-retention-days N` | delete website visitors and their chats this long after they were last seen; less only in the browser |
| `--archive-target ARCHIVE_TARGET` | the backup target the chat is archived to every day; empty for none (needs backup.view). Written unencrypted when the backup schedule has no passphrase. Once set, only changed in the browser |
| `--archive-team-chats` | archive the chats of colleagues with each other too (needs backup.view) |
| `--archive-without-encryption` | go on unencrypted with an archive that stopped because the backup schedule lost its passphrase (needs backup.view) |

Needs the permission chat.edit; changes something, so the token needs read and write access. Calls `PATCH /api/chat/settings`.

```bash quoted
neopbx chat settings-set --retention-days 0 --digest-minutes 60
neopbx chat settings-set --archive-target 3
```

## neopbx chat show

Show one conversation.

```text quoted
neopbx chat show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

Needs a signed-in account; only reads. Calls `GET /api/chat/conversations/{id}`.

## neopbx chat sms

Show the SMS provider and the webhook address to give it.

```text quoted
neopbx chat sms [flags]
```

Needs the permission chat.edit; only reads. Calls `GET /api/chat/sms`.

## neopbx chat sms-number-add

Let a number take SMS.

```text quoted
neopbx chat sms-number-add --did DID [flags]
```

| Flag | What it is |
|---|---|
| `--did DID` | the number (DID) id, from neopbx dids list (required) |
| `--destination JSON` | where its messages go, as JSON: {"kind":"ring_group","id":"2"} |
| `--enabled` | the number takes SMS |
| `--notice-after N` | minutes an SMS conversation waits with nobody taking or answering it before its supervisors get a mail, 1 to 1440; 0 sends none (the default) |
| `--schedule SCHEDULE` | the office hours the number follows (a schedule's id); empty for none, always open |
| `--closed-destination JSON` | where a conversation that starts while the office hours are not open waits, as JSON: {"kind":"ring_group","id":"2"}, or null for the number's destination |
| `--closed-reply CLOSED_REPLY` | the auto reply a person who writes while the office hours are not open gets, once per closed stretch, as an SMS that costs like any other; at most 1530 characters, only with a schedule; empty sends none (the default) |

Needs the permission chat.edit; changes something, so the token needs read and write access. Calls `POST /api/chat/sms/numbers`.

```bash quoted
neopbx chat sms-number-add --did 5 --destination '{"kind":"ring_group","id":"1"}'
```

## neopbx chat sms-number-delete

Stop a number taking SMS.

```text quoted
neopbx chat sms-number-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the SMS number's id |

Needs the permission chat.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/chat/sms/numbers/{id}`.

## neopbx chat sms-number-update

Change where an SMS number sends its messages, its office hours, or turn it off.

```text quoted
neopbx chat sms-number-update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the SMS number's id |

| Flag | What it is |
|---|---|
| `--destination JSON` | where its messages go, as JSON: {"kind":"ring_group","id":"2"}, or null for none |
| `--enabled` | the number takes SMS |
| `--notice-after N` | minutes an SMS conversation waits with nobody taking or answering it before its supervisors get a mail, 1 to 1440; 0 sends none (the default) |
| `--schedule SCHEDULE` | the office hours the number follows (a schedule's id); empty for none, always open |
| `--closed-destination JSON` | where a conversation that starts while the office hours are not open waits, as JSON: {"kind":"ring_group","id":"2"}, or null for the number's destination |
| `--closed-reply CLOSED_REPLY` | the auto reply a person who writes while the office hours are not open gets, once per closed stretch, as an SMS that costs like any other; at most 1530 characters, only with a schedule; empty sends none (the default) |

Needs the permission chat.edit; changes something, so the token needs read and write access. Calls `PATCH /api/chat/sms/numbers/{id}`.

## neopbx chat sms-numbers

List the numbers that take SMS.

```text quoted
neopbx chat sms-numbers [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/chat/sms/numbers`.

## neopbx chat sms-set

Set the SMS provider and its keys.

Needs chat.edit from a system role. An empty key removes it.

```text quoted
neopbx chat sms-set [flags]
```

| Flag | What it is |
|---|---|
| `--provider \|seven\|test` | the provider |
| `--api-key-stdin` | read the api key from standard input (its first line), so it stays out of the command line |
| `--api-key-fd N` | read the api key from the open file descriptor N, 3 or higher (its first line) |
| `--api-key API_KEY` | the provider's API key |
| `--signing-key-stdin` | read the signing key from standard input (its first line), so it stays out of the command line |
| `--signing-key-fd N` | read the signing key from the open file descriptor N, 3 or higher (its first line) |
| `--signing-key SIGNING_KEY` | the key the provider signs webhooks with |
| `--new-webhook-address` | make a new webhook address; the old one stops working |

Needs the permission chat.edit; changes something, so the token needs read and write access. Calls `PATCH /api/chat/sms`.

```text quoted
neopbx chat sms-set --provider seven --api-key-stdin --signing-key-fd 3 3<signing.txt
```

## neopbx chat start

Start a conversation with a person, a group, or an SMS conversation.

A direct conversation with a person you already have is shown as it is. An SMS conversation needs one of your SMS numbers (neopbx chat sms-numbers) and the number as you dial it.

```text quoted
neopbx chat start --kind direct|group|external [flags]
```

| Flag | What it is |
|---|---|
| `--kind direct\|group\|external` | direct, group or external (required) |
| `--account ACCOUNT` | the other person of a direct conversation |
| `--title TITLE` | the group's title |
| `--members A,B` | the accounts of a group, comma-separated |
| `--channel sms` | the channel of an external conversation |
| `--number NUMBER` | the SMS number to send from |
| `--to TO` | the number to text |
| `--body BODY` | the first message of an SMS conversation |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations`.

```bash quoted
neopbx chat start --kind direct --account 7
neopbx chat start --kind group --title "Project Elbe" --members 7,9
neopbx chat start --kind external --channel sms --number 1 --to "030 23125821" --body "Your order is ready."
```

## neopbx chat take

Take an external conversation that waits.

```text quoted
neopbx chat take <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations/{id}/take`.

## neopbx chat transfer

Hand an external conversation to a person or a destination.

```text quoted
neopbx chat transfer <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

| Flag | What it is |
|---|---|
| `--account ACCOUNT` | the account to give it to |
| `--destination JSON` | where it waits again, as JSON: {"kind":"ring_group","id":"2"} |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/conversations/{id}/transfer`.

```bash quoted
neopbx chat transfer 12 --account 9
neopbx chat transfer 12 --destination '{"kind":"queue","id":"1"}'
```

## neopbx chat unread

Count your unread messages and the conversations that wait to be taken.

```text quoted
neopbx chat unread [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/chat/unread`.

## neopbx chat update

Rename a group, or mute or unmute a conversation for yourself.

```text quoted
neopbx chat update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the conversation's id, from neopbx chat list |

| Flag | What it is |
|---|---|
| `--title TITLE` | the group's new title |
| `--muted` | no notifications unless a message names you |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/chat/conversations/{id}`.

```bash quoted
neopbx chat update 12 --muted true
```

## neopbx chat upload

Upload a file to send with neopbx chat send --files.

```text quoted
neopbx chat upload --file PATH [flags]
```

| Flag | What it is |
|---|---|
| `--file PATH` | the file to upload |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/chat/files`.

```bash quoted
neopbx chat upload --file offer.pdf
```
