---
title: neopbx conferences
description: 16 commands. Audio conference rooms, who is in them, and the moderator's actions.
order: 42
quoted: true
icon: groups
---

Audio conference rooms, who is in them, and the moderator's actions.

`neopbx conferences --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx conferences add

Add a conference room.

```text quoted
neopbx conferences add --number NUMBER --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department's id; the default department when left out |
| `--number NUMBER` | the room's internal number (required) |
| `--name NAME` | what people call the room (required) |
| `--participant-pin-stdin` | read the participant pin from standard input (its first line), so it stays out of the command line |
| `--participant-pin-fd N` | read the participant pin from the open file descriptor N, 3 or higher (its first line) |
| `--participant-pin PARTICIPANT_PIN` | the PIN callers dial, 4 to 12 digits; empty removes it |
| `--moderator-pin-stdin` | read the moderator pin from standard input (its first line), so it stays out of the command line |
| `--moderator-pin-fd N` | read the moderator pin from the open file descriptor N, 3 or higher (its first line) |
| `--moderator-pin MODERATOR_PIN` | the PIN that makes a caller a moderator; empty removes it |
| `--max-participants N` | how many people the room holds, 2 to 200 |
| `--wait-for-moderator` | participants hear music until a moderator is in the room |
| `--end-with-moderator` | the conference ends when the last moderator leaves |
| `--mute-on-join` | participants join muted |
| `--announce tones\|names\|none` | what the room plays when someone joins or leaves |
| `--music-when-alone` | a person alone in the room hears music on hold |
| `--dtmf-passthrough` | keys pass on to the others instead of controlling the conference |
| `--opens-at OPENS_AT` | when the room starts to take callers, RFC 3339; empty for always |
| `--closes-at CLOSES_AT` | when the room stops taking callers, RFC 3339; empty for never |
| `--moderators A,B` | extension ids that are moderators without a PIN |
| `--call-list JSON` | who the room calls when it opens, as JSON: extension_id or number, name and role; [] calls nobody |

Needs the permission conference.edit; changes something, so the token needs read and write access. Calls `POST /api/conference-rooms`.

```text quoted
neopbx conferences add --number 800 --name "Weekly call" --participant-pin-stdin < pin.txt
```

## neopbx conferences delete

Delete a conference room and free its number.

```text quoted
neopbx conferences delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

Needs the permission conference.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/conference-rooms/{id}`.

```bash quoted
neopbx conferences delete 1 --yes
```

## neopbx conferences end

End a conference for everyone in the room.

```text quoted
neopbx conferences end <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/conference-rooms/{id}/end`.

```bash quoted
neopbx conferences end 1 --yes
```

## neopbx conferences invite

Call an extension or a number into a room.

```text quoted
neopbx conferences invite <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | the extension to call |
| `--number NUMBER` | a number to call instead, with your own extension's rules, caller ID and limits |
| `--name NAME` | what the room shows for the number |
| `--role participant\|moderator` | participant or moderator |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/conference-rooms/{id}/participants`.

```bash quoted
neopbx conferences invite 1 --extension 7
neopbx conferences invite 1 --number +493023125990 --name Dana
```

## neopbx conferences list

List the conference rooms with how many people are in each.

```text quoted
neopbx conferences list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission conference.view; only reads. Calls `GET /api/conference-rooms`.

```bash quoted
neopbx conferences list
```

## neopbx conferences lock

Lock a room so nobody new gets in, or unlock it.

```text quoted
neopbx conferences lock <id> --locked [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

| Flag | What it is |
|---|---|
| `--locked` | true locks, false unlocks (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/conference-rooms/{id}/lock`.

```bash quoted
neopbx conferences lock 1 --locked
neopbx conferences lock 1 --locked=false
```

## neopbx conferences mine

List the conference rooms you moderate.

The rooms your extension moderates and joins without a PIN, by number, with how many people are in each.

```text quoted
neopbx conferences mine [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/me/conference-rooms`.

```bash quoted
neopbx conferences mine
```

## neopbx conferences mute

Mute or unmute one person in a room.

```text quoted
neopbx conferences mute <id> <call_id> --muted [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |
| `<call_id>` | the person's call id, from neopbx conferences participants |

| Flag | What it is |
|---|---|
| `--muted` | true mutes, false unmutes (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/conference-rooms/{id}/participants/{call_id}`.

```bash quoted
neopbx conferences mute 1 3f2a9c1e0b7d4a55 --muted
```

## neopbx conferences mute-all

Mute or unmute every participant of a room.

```text quoted
neopbx conferences mute-all <id> --muted [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

| Flag | What it is |
|---|---|
| `--muted` | true mutes, false unmutes (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/conference-rooms/{id}/mute`.

```bash quoted
neopbx conferences mute-all 1 --muted
```

## neopbx conferences participants

Show who is in a room now and who speaks.

```text quoted
neopbx conferences participants <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

Needs a signed-in account; only reads. Calls `GET /api/conference-rooms/{id}/participants`.

```bash quoted
neopbx conferences participants 1
```

## neopbx conferences record

Start or stop recording a room, as its recording rule allows.

```text quoted
neopbx conferences record <id> --action start|stop [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

| Flag | What it is |
|---|---|
| `--action start\|stop` | start or stop (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/conference-rooms/{id}/recording`.

```bash quoted
neopbx conferences record 1 --action start
```

## neopbx conferences remove

Remove a person from a room, or stop calling one in.

```text quoted
neopbx conferences remove <id> <call_id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |
| `<call_id>` | the person's call id, from neopbx conferences participants |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/conference-rooms/{id}/participants/{call_id}`.

```bash quoted
neopbx conferences remove 1 3f2a9c1e0b7d4a55 --yes
```

## neopbx conferences settings

Show the limits of the conference rooms.

```text quoted
neopbx conferences settings [flags]
```

Needs the permission conference.view; only reads. Calls `GET /api/conference-rooms/settings`.

```bash quoted
neopbx conferences settings
```

## neopbx conferences show

Show a conference room.

```text quoted
neopbx conferences show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

Needs the permission conference.view; only reads. Calls `GET /api/conference-rooms/{id}`.

```bash quoted
neopbx conferences show 1
```

## neopbx conferences update

Change a conference room. Give only what changes.

```text quoted
neopbx conferences update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the room's id, from neopbx conferences list |

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department's id; the default department when left out |
| `--number NUMBER` | the room's internal number |
| `--name NAME` | what people call the room |
| `--participant-pin-stdin` | read the participant pin from standard input (its first line), so it stays out of the command line |
| `--participant-pin-fd N` | read the participant pin from the open file descriptor N, 3 or higher (its first line) |
| `--participant-pin PARTICIPANT_PIN` | the PIN callers dial, 4 to 12 digits; empty removes it |
| `--moderator-pin-stdin` | read the moderator pin from standard input (its first line), so it stays out of the command line |
| `--moderator-pin-fd N` | read the moderator pin from the open file descriptor N, 3 or higher (its first line) |
| `--moderator-pin MODERATOR_PIN` | the PIN that makes a caller a moderator; empty removes it |
| `--max-participants N` | how many people the room holds, 2 to 200 |
| `--wait-for-moderator` | participants hear music until a moderator is in the room |
| `--end-with-moderator` | the conference ends when the last moderator leaves |
| `--mute-on-join` | participants join muted |
| `--announce tones\|names\|none` | what the room plays when someone joins or leaves |
| `--music-when-alone` | a person alone in the room hears music on hold |
| `--dtmf-passthrough` | keys pass on to the others instead of controlling the conference |
| `--opens-at OPENS_AT` | when the room starts to take callers, RFC 3339; empty for always |
| `--closes-at CLOSES_AT` | when the room stops taking callers, RFC 3339; empty for never |
| `--moderators A,B` | extension ids that are moderators without a PIN |
| `--call-list JSON` | who the room calls when it opens, as JSON: extension_id or number, name and role; [] calls nobody |

Needs the permission conference.edit; changes something, so the token needs read and write access. Calls `PATCH /api/conference-rooms/{id}`.

```bash quoted
neopbx conferences update 1 --mute-on-join
neopbx conferences update 1 --participant-pin ""
neopbx conferences update 1 --opens-at 2027-01-11T09:00:00Z --call-list '[{"extension_id":"7"},{"number":"+493023125990","name":"Dana"}]'
```

## neopbx conferences update-settings

Change the limits of the conference rooms. Give only what changes.

```text quoted
neopbx conferences update-settings [flags]
```

| Flag | What it is |
|---|---|
| `--max-participants N` | the most people in any room, 2 to 200 |
| `--max-scheduled-calls N` | how many people schedules may call in 24 hours; 0 for none |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/conference-rooms/settings`.

```bash quoted
neopbx conferences update-settings --max-scheduled-calls 50
```
