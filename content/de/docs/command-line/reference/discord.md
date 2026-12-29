---
title: neopbx discord
description: 18 Befehle. Discord-Sprachkanäle, die Anrufer wählen können: die Bots, die Kanäle und wer sich einwählen darf.
order: 81
quoted: true
---

Discord-Sprachkanäle, die Anrufer wählen können: die Bots, die Kanäle und wer sich einwählen darf.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx discord --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx discord add

Set up a Discord channel callers can dial.

From outside only people's own mobile numbers and the listed callers get in; a caller's number can be forged, the PIN is what holds.

```text quoted
neopbx discord add --bot BOT --server SERVER --voice-channel VOICE_CHANNEL --number NUMBER --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department's id; the default department when left out |
| `--bot BOT` | the bot's id, from neopbx discord bots (required) |
| `--server SERVER` | the Discord server's id, from neopbx discord servers (required) |
| `--voice-channel VOICE_CHANNEL` | the voice channel's id, from neopbx discord voice-channels (required) |
| `--number NUMBER` | the internal number people dial (required) |
| `--name NAME` | what the phone system calls the channel (required) |
| `--inside-everyone` | people of every department may dial it (not in multi-company mode) |
| `--inside-departments A,B` | department ids whose people may dial it; none for the channel's own |
| `--outside-anyone` | every caller from outside whose number is shown gets in (the PIN still applies) |
| `--outside-people` | a person's own mobile number gets in from outside |
| `--callers A,B` | other numbers that may call in from outside |
| `--pin-stdin` | read the pin from standard input (its first line), so it stays out of the command line |
| `--pin-fd N` | read the pin from the open file descriptor N, 3 or higher (its first line) |
| `--pin PIN` | the PIN callers from outside dial, 4 to 12 digits; empty removes it |
| `--show-caller-name` | the bot's nickname and the message name a caller the phone system knows |
| `--max-minutes N` | a call ends after this long, 0 for no limit |
| `--alone-seconds N` | how long a caller stays with nobody from Discord in the channel, 0 without end |
| `--fallback JSON` | where a call goes that came without a call flow when the channel cannot be reached or nobody is there, like {"kind":"queue","id":"1"}; null for none |
| `--welcome WELCOME` | what a caller hears first: standard, none or an announcement's key like announcement.3 |
| `--waiting WAITING` | what a caller hears until they enter: music, ringing or none |
| `--music-class MUSIC_CLASS` | the music on hold class while waiting; empty for the server's default |
| `--mute-hint` | callers hear how to mute themselves |
| `--message` | write about each call into the voice channel's own chat |
| `--ping-role PING_ROLE` | the role the message notifies, from neopbx discord roles; empty for none |
| `--control-role CONTROL_ROLE` | the role that may answer, mute, hang up and send on by the message's buttons; the server's id for everyone, empty for nobody |
| `--show-number` | the message shows the caller's number |
| `--sound-join SOUND_JOIN` | what people in the channel hear when a caller joins: standard, none or an announcement's key |
| `--sound-leave SOUND_LEAVE` | what people in the channel hear when a caller leaves: standard, none or an announcement's key |
| `--sound-ring SOUND_RING` | what people in the channel hear when a call rings first: standard, none or an announcement's key |

Needs the permission discord.edit; changes something, so the token needs read and write access. Calls `POST /api/discord/channels`.

```text quoted
neopbx discord add --bot 1 --server 1200000000000000001 --voice-channel 1300000000000000001 --number 850 --name Support --pin-stdin < pin.txt
```

## neopbx discord bot

Show a Discord bot with its servers and invitation link.

```text quoted
neopbx discord bot <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bot's id, from neopbx discord bots |

Needs the permission integration.view; only reads. Calls `GET /api/discord/bots/{id}`.

```bash quoted
neopbx discord bot 1
neopbx discord bot 1 --value invite_url
```

## neopbx discord bots

List the Discord bots with their connection and servers.

The tokens are never shown.

```text quoted
neopbx discord bots [flags]
```

Needs the permission integration.view; only reads. Calls `GET /api/discord/bots`.

```bash quoted
neopbx discord bots
```

## neopbx discord calls

Show who is in a Discord channel by phone now.

```text quoted
neopbx discord calls <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the channel's id, from neopbx discord channels |

Needs the permission discord.view; only reads. Calls `GET /api/discord/channels/{id}/calls`.

```bash quoted
neopbx discord calls 1
```

## neopbx discord change

Change a Discord channel and who may call into it; only the flags given change.

```text quoted
neopbx discord change <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the channel's id, from neopbx discord channels |

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department's id; the default department when left out |
| `--bot BOT` | the bot's id, from neopbx discord bots |
| `--server SERVER` | the Discord server's id, from neopbx discord servers |
| `--voice-channel VOICE_CHANNEL` | the voice channel's id, from neopbx discord voice-channels |
| `--number NUMBER` | the internal number people dial |
| `--name NAME` | what the phone system calls the channel |
| `--inside-everyone` | people of every department may dial it (not in multi-company mode) |
| `--inside-departments A,B` | department ids whose people may dial it; none for the channel's own |
| `--outside-anyone` | every caller from outside whose number is shown gets in (the PIN still applies) |
| `--outside-people` | a person's own mobile number gets in from outside |
| `--callers A,B` | other numbers that may call in from outside |
| `--pin-stdin` | read the pin from standard input (its first line), so it stays out of the command line |
| `--pin-fd N` | read the pin from the open file descriptor N, 3 or higher (its first line) |
| `--pin PIN` | the PIN callers from outside dial, 4 to 12 digits; empty removes it |
| `--show-caller-name` | the bot's nickname and the message name a caller the phone system knows |
| `--max-minutes N` | a call ends after this long, 0 for no limit |
| `--alone-seconds N` | how long a caller stays with nobody from Discord in the channel, 0 without end |
| `--fallback JSON` | where a call goes that came without a call flow when the channel cannot be reached or nobody is there, like {"kind":"queue","id":"1"}; null for none |
| `--welcome WELCOME` | what a caller hears first: standard, none or an announcement's key like announcement.3 |
| `--waiting WAITING` | what a caller hears until they enter: music, ringing or none |
| `--music-class MUSIC_CLASS` | the music on hold class while waiting; empty for the server's default |
| `--mute-hint` | callers hear how to mute themselves |
| `--message` | write about each call into the voice channel's own chat |
| `--ping-role PING_ROLE` | the role the message notifies, from neopbx discord roles; empty for none |
| `--control-role CONTROL_ROLE` | the role that may answer, mute, hang up and send on by the message's buttons; the server's id for everyone, empty for nobody |
| `--show-number` | the message shows the caller's number |
| `--sound-join SOUND_JOIN` | what people in the channel hear when a caller joins: standard, none or an announcement's key |
| `--sound-leave SOUND_LEAVE` | what people in the channel hear when a caller leaves: standard, none or an announcement's key |
| `--sound-ring SOUND_RING` | what people in the channel hear when a call rings first: standard, none or an announcement's key |

Needs the permission discord.edit; changes something, so the token needs read and write access. Calls `PATCH /api/discord/channels/{id}`.

```bash quoted
neopbx discord change 1 --callers '+49 30 23125 123'
neopbx discord change 1 --pin ""
neopbx discord change 1 --alone-seconds 60 --fallback '{"kind":"extension","id":"6"}'
```

## neopbx discord change-bot

Rename a Discord bot or replace its token.

```text quoted
neopbx discord change-bot <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bot's id, from neopbx discord bots |

| Flag | What it is |
|---|---|
| `--name NAME` | what the console calls the bot |
| `--bot-token-stdin` | read the bot token from standard input (its first line), so it stays out of the command line |
| `--bot-token-fd N` | read the bot token from the open file descriptor N, 3 or higher (its first line) |
| `--bot-token BOT_TOKEN` | a new token for the bot |

Needs the permission integration.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `PATCH /api/discord/bots/{id}`.

```text quoted
neopbx discord change-bot 1 --bot-token-stdin < bot-token.txt
```

## neopbx discord channel

Show a Discord channel and who may call into it.

```text quoted
neopbx discord channel <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the channel's id, from neopbx discord channels |

Needs the permission discord.view; only reads. Calls `GET /api/discord/channels/{id}`.

```bash quoted
neopbx discord channel 1
```

## neopbx discord channels

List the Discord channels callers can dial, with how many callers are in each.

```text quoted
neopbx discord channels [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission discord.view; only reads. Calls `GET /api/discord/channels`.

```bash quoted
neopbx discord channels
```

## neopbx discord connect

Connect a Discord bot with its token.

The server asks Discord whether it accepts the token; an account's own token is refused.

```text quoted
neopbx discord connect (--bot-token-stdin | --bot-token-fd N | --bot-token BOT_TOKEN) [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | what the console calls the bot; the bot's name on Discord when left out |
| `--bot-token-stdin` | read the bot token from standard input (its first line), so it stays out of the command line |
| `--bot-token-fd N` | read the bot token from the open file descriptor N, 3 or higher (its first line) |
| `--bot-token BOT_TOKEN` | the bot's token from Discord's developer portal (this, --bot-token-stdin or --bot-token-fd is required) |

Needs the permission integration.edit; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/discord/bots`.

```text quoted
neopbx discord connect --name Fernhill --bot-token-stdin < bot-token.txt
```

## neopbx discord delete

Delete a Discord channel and free its number.

```text quoted
neopbx discord delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the channel's id, from neopbx discord channels |

Needs the permission discord.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/discord/channels/{id}`.

```bash quoted
neopbx discord delete 1 --yes
```

## neopbx discord disconnect

Remove a Discord bot and the channels it serves.

```text quoted
neopbx discord disconnect <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bot's id, from neopbx discord bots |

Needs the permission integration.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/discord/bots/{id}`.

```bash quoted
neopbx discord disconnect 1 --yes
```

## neopbx discord end

End every call in a Discord channel; the bot leaves.

```text quoted
neopbx discord end <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the channel's id, from neopbx discord channels |

Needs the permission discord.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/discord/channels/{id}/end`.

```bash quoted
neopbx discord end 1 --yes
```

## neopbx discord mine

List the Discord channels you may call from your extension.

```text quoted
neopbx discord mine [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/me/discord-channels`.

```bash quoted
neopbx discord mine
```

## neopbx discord roles

List a Discord server's roles, for the message about a call and its buttons.

```text quoted
neopbx discord roles <bot_id> <guild_id> [flags]
```

| Argument | What it is |
|---|---|
| `<bot_id>` | the bot's id, from neopbx discord servers |
| `<guild_id>` | the Discord server's id, from neopbx discord servers |

Needs the permission discord.edit; only reads. Calls `GET /api/discord/servers/{bot_id}/{guild_id}/roles`.

```bash quoted
neopbx discord roles 1 1200000000000000001
```

## neopbx discord servers

List the Discord servers the bots are in.

```text quoted
neopbx discord servers [flags]
```

Needs the permission discord.edit; only reads. Calls `GET /api/discord/servers`.

```bash quoted
neopbx discord servers
```

## neopbx discord sound

Save a standard sound of the Discord channels as a WAV file to listen to.

```text quoted
neopbx discord sound <sound> [flags]
```

| Argument | What it is |
|---|---|
| `<sound>` | join, leave or ring |

Needs a signed-in account; only reads. Calls `GET /api/discord/sounds/{sound}`.

```bash quoted
neopbx discord sound join -o join.wav
```

## neopbx discord test

Let a bot join a voice channel for a few seconds and say what failed.

```text quoted
neopbx discord test <id> --server SERVER --voice-channel VOICE_CHANNEL [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the bot's id, from neopbx discord bots |

| Flag | What it is |
|---|---|
| `--server SERVER` | the Discord server's id (required) |
| `--voice-channel VOICE_CHANNEL` | the voice channel's id (required) |

Needs the permission integration.edit; changes something, so the token needs read and write access. Calls `POST /api/discord/bots/{id}/test`.

```bash quoted
neopbx discord test 1 --server 1200000000000000001 --voice-channel 1300000000000000001
```

## neopbx discord voice-channels

List a Discord server's voice channels as the bot sees them.

```text quoted
neopbx discord voice-channels <bot_id> <guild_id> [flags]
```

| Argument | What it is |
|---|---|
| `<bot_id>` | the bot's id, from neopbx discord servers |
| `<guild_id>` | the Discord server's id, from neopbx discord servers |

Needs the permission discord.edit; only reads. Calls `GET /api/discord/servers/{bot_id}/{guild_id}/channels`.

```bash quoted
neopbx discord voice-channels 1 1200000000000000001
```
