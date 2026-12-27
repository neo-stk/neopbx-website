---
title: neopbx meetings
description: 20 commands. Video meetings: your meetings and personal room, their participants, recordings and settings.
order: 54
quoted: true
icon: video_settings
---

Video meetings: your meetings and personal room, their participants, recordings and settings.

`neopbx meetings --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx meetings action

Lock, unlock, end or record a meeting, or admit its lobby.

```text quoted
neopbx meetings action <id> --action admit_all|lock|unlock|end|start_recording|stop_recording [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

| Flag | What it is |
|---|---|
| `--action admit_all\|lock\|unlock\|end\|start_recording\|stop_recording` | what to do (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/meetings/{id}/actions`.

```bash quoted
neopbx meetings action 12 --action lock
neopbx meetings action 12 --action end
```

## neopbx meetings create

Make a scheduled or ad hoc meeting.

```text quoted
neopbx meetings create [flags]
```

| Flag | What it is |
|---|---|
| `--kind scheduled\|instant` | scheduled or instant (the default) |
| `--title TITLE` | the title |
| `--description DESCRIPTION` | what the meeting is about |
| `--profile meeting\|webinar` | meeting or webinar |
| `--lobby` | participants wait until an organiser admits them |
| `--wait-for-organiser` | participants wait until an organiser is there |
| `--allow-guests` | people without an account may join by link |
| `--rights JSON` | what participants may send, as JSON: {"audio":true,"video":true,"screen_share":false,"chat":true} |
| `--starts-at STARTS_AT` | the start of a scheduled meeting, RFC 3339 |
| `--ends-at ENDS_AT` | the end of a scheduled meeting, RFC 3339 |
| `--time-zone TIME_ZONE` | the time zone of invitations, such as Europe/Berlin |
| `--passcode PASSCODE` | four to ten digits, or empty for none |
| `--invitees JSON` | who to invite, as JSON: [{"email":"kai@example.org","name":"Kai"}] |
| `--department DEPARTMENT` | the department |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/meetings`.

```bash quoted
neopbx meetings create --title "Planning" --kind scheduled --starts-at 2026-12-10T09:00:00Z --ends-at 2026-12-10T10:00:00Z --passcode 482913
```

## neopbx meetings delete

Delete a meeting.

```text quoted
neopbx meetings delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/meetings/{id}`.

```bash quoted
neopbx meetings delete 12 --yes
```

## neopbx meetings dial-out

Call a phone into a live meeting with your extension's rules.

```text quoted
neopbx meetings dial-out <id> --number NUMBER [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number to call (required) |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/meetings/{id}/dial-out`.

```bash quoted
neopbx meetings dial-out 12 --number 030 23125017
```

## neopbx meetings get

Show a meeting.

```text quoted
neopbx meetings get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

Needs a signed-in account; only reads; the answer holds secrets. Calls `GET /api/meetings/{id}`.

```bash quoted
neopbx meetings get 12
```

## neopbx meetings ics

Save the calendar invitation of a scheduled meeting (use --output).

```text quoted
neopbx meetings ics <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

Needs a signed-in account; only reads. Calls `GET /api/meetings/{id}/invitation.ics`.

```bash quoted
neopbx meetings ics 12 -o meeting.ics
```

## neopbx meetings invite

Mail the invitations of a scheduled meeting.

```text quoted
neopbx meetings invite <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

| Flag | What it is |
|---|---|
| `--emails A,B` | only these invitees |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/meetings/{id}/invitations`.

```bash quoted
neopbx meetings invite 12
```

## neopbx meetings join-by-phone

Join a meeting by your own phone: your extension rings, the lobby applies.

```text quoted
neopbx meetings join-by-phone <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/meetings/{id}/join-by-phone`.

```bash quoted
neopbx meetings join-by-phone 12
```

## neopbx meetings list

List your meetings.

--everyone adds the meetings of the departments meeting.view reaches.

```text quoted
neopbx meetings list [flags]
```

| Flag | What it is |
|---|---|
| `--everyone mine\|all` | also the meetings of the departments you may see |
| `--kind personal\|scheduled\|instant` | only this kind |
| `--search SEARCH` | part of the title or the meeting number |
| `--upcoming true\|false` | only meetings still to come |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/meetings`.

```bash quoted
neopbx meetings list --upcoming true
neopbx meetings list --everyone all --search budget
```

## neopbx meetings participant-action

Admit, deny, remove or mute a participant.

```text quoted
neopbx meetings participant-action <id> <pid> --action admit|deny|remove|mute_audio|mute_video|stop_screen_share|make_co_organiser|make_participant|lower_hand [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |
| `<pid>` | the participant's id, from neopbx meetings participants |

| Flag | What it is |
|---|---|
| `--action admit\|deny\|remove\|mute_audio\|mute_video\|stop_screen_share\|make_co_organiser\|make_participant\|lower_hand` | what to do (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/meetings/{id}/participants/{pid}/actions`.

```bash quoted
neopbx meetings participant-action 12 40 --action admit
```

## neopbx meetings participants

List the participants of a meeting's current session.

```text quoted
neopbx meetings participants <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

Needs a signed-in account; only reads. Calls `GET /api/meetings/{id}/participants`.

```bash quoted
neopbx meetings participants 12
```

## neopbx meetings personal

Show your personal room.

```text quoted
neopbx meetings personal [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/meetings/personal`.

```bash quoted
neopbx meetings personal
```

## neopbx meetings personal-setup

Set up your personal room, or show the one you have.

```text quoted
neopbx meetings personal-setup [flags]
```

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/meetings/personal`.

```bash quoted
neopbx meetings personal-setup
```

## neopbx meetings recording-delete

Delete a recording.

```text quoted
neopbx meetings recording-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx meetings recordings |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/meetings/recordings/{id}`.

```bash quoted
neopbx meetings recording-delete 3 --yes
```

## neopbx meetings recording-download

Save a recording (use --output).

```text quoted
neopbx meetings recording-download <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx meetings recordings |

Needs a signed-in account; only reads. Calls `GET /api/meetings/recordings/{id}/file`.

```bash quoted
neopbx meetings recording-download 3 -o meeting.mp4
```

## neopbx meetings recordings

List a meeting's recordings.

```text quoted
neopbx meetings recordings <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

Needs a signed-in account; only reads. Calls `GET /api/meetings/{id}/recordings`.

```bash quoted
neopbx meetings recordings 12
```

## neopbx meetings settings

Show the meeting settings.

```text quoted
neopbx meetings settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/meetings/settings`.

```bash quoted
neopbx meetings settings
```

## neopbx meetings settings-set

Change the meeting settings.

```text quoted
neopbx meetings settings-set [flags]
```

| Flag | What it is |
|---|---|
| `--max-participants N` | the most people in one meeting, 2 to 1000 |
| `--recording-retention-days N` | how long recordings are kept, 0 for ever; less only in the browser |
| `--dial-in-number DIAL_IN_NUMBER` | the number invitations name for dial-in |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PUT /api/meetings/settings`.

```bash quoted
neopbx meetings settings-set --max-participants 50 --dial-in-number +493023125100
```

## neopbx meetings status

Show whether the server runs meetings and whether the SFU answers.

```text quoted
neopbx meetings status [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/meetings/status`.

```bash quoted
neopbx meetings status
```

## neopbx meetings update

Change a meeting.

```text quoted
neopbx meetings update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the meeting's id, from neopbx meetings list |

| Flag | What it is |
|---|---|
| `--title TITLE` | the title |
| `--description DESCRIPTION` | what the meeting is about |
| `--profile meeting\|webinar` | meeting or webinar |
| `--lobby` | participants wait until an organiser admits them |
| `--wait-for-organiser` | participants wait until an organiser is there |
| `--allow-guests` | people without an account may join by link |
| `--rights JSON` | what participants may send, as JSON: {"audio":true,"video":true,"screen_share":false,"chat":true} |
| `--starts-at STARTS_AT` | the start of a scheduled meeting, RFC 3339 |
| `--ends-at ENDS_AT` | the end of a scheduled meeting, RFC 3339 |
| `--time-zone TIME_ZONE` | the time zone of invitations, such as Europe/Berlin |
| `--passcode PASSCODE` | four to ten digits, or empty for none |
| `--invitees JSON` | who to invite, as JSON: [{"email":"kai@example.org","name":"Kai"}] |
| `--locked` | only organisers may join |
| `--department DEPARTMENT` | the department |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/meetings/{id}`.

```bash quoted
neopbx meetings update 12 --lobby true
```
