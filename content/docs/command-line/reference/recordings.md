---
title: neopbx recordings
description: 9 commands. Call recordings: list, play, download and delete them, and the recording settings.
order: 50
quoted: true
icon: video_library
---

Call recordings: list, play, download and delete them, and the recording settings.

`neopbx recordings --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx recordings delete

Delete a recording, on the server and in the archive.

A recording whose copy in the archive cannot be removed stays, and the server tries again every hour. Only a signed-in person can delete it in the console and leave the copy there.

```text quoted
neopbx recordings delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx recordings list |

Needs the permission recording.delete; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/recordings/{id}`.

```bash quoted
neopbx recordings delete 3f2a9c1e0b7d4a55 --yes
```

## neopbx recordings delete-many

Delete several recordings, by their ids or by filters.

Give --ids, or filters with --to, the time up to which recordings go. The answer says what became of each. Start with --dry-run: it names what matches and deletes nothing. Then give those ids with --ids, up to 200 at a time: that deletes these and no others. The same filters without --dry-run also take a recording that was still being saved at the dry run. While remaining is more than 0, run it again; stop when nothing was deleted and only the same ones fail.

```text quoted
neopbx recordings delete-many [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the recordings, up to 200 ids separated by commas |
| `--number NUMBER` | part of a number or name |
| `--direction internal\|inbound\|outbound\|emergency` | which calls |
| `--state ready\|failed\|not_deleted` | ready, failed, or not_deleted for those whose deletion failed |
| `--extension EXTENSION` | recordings this extension took part in |
| `--from FROM` | started at or after, RFC 3339 |
| `--to TO` | started before, RFC 3339; needed with filters |
| `--dry-run` | only count what matches |

Needs the permission recording.delete; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/recordings/delete`.

```bash quoted
neopbx recordings delete-many --ids 3f2a9c1e0b7d4a55,9b1c4e7a2d305f68 --yes
neopbx recordings delete-many --direction internal --to 2026-12-01T00:00:00.000Z --dry-run --yes
```

## neopbx recordings download

Download a recording as a file.

```text quoted
neopbx recordings download <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx recordings list |

Needs a signed-in account; only reads. Calls `GET /api/recordings/{id}/download`.

```bash quoted
neopbx recordings download 3f2a9c1e0b7d4a55 -o call.wav
```

## neopbx recordings download-many

Download several recordings as one ZIP file.

All or nothing: a recording you may not open or that is not ready stops the download and is named.

```text quoted
neopbx recordings download-many --ids IDS [flags]
```

| Flag | What it is |
|---|---|
| `--ids IDS` | the recordings, up to 200 ids separated by commas (required) |

Needs a signed-in account; only reads. Calls `GET /api/recordings/download`.

```bash quoted
neopbx recordings download-many --ids 3f2a9c1e0b7d4a55,9b1c4e7a2d305f68 -o calls.zip
```

## neopbx recordings get

Show one recording.

```text quoted
neopbx recordings get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx recordings list |

Needs a signed-in account; only reads. Calls `GET /api/recordings/{id}`.

```bash quoted
neopbx recordings get 3f2a9c1e0b7d4a55
```

## neopbx recordings list

List the recordings, newest first.

```text quoted
neopbx recordings list [flags]
```

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | recordings this extension took part in |
| `--direction DIRECTION` | internal, inbound, outbound or emergency |
| `--state STATE` | recording, processing, ready or failed; not_deleted for those whose deletion failed |
| `--number NUMBER` | part of a number or name |
| `--call CALL` | the recordings of one call |
| `--from FROM` | started at or after, RFC 3339 |
| `--to TO` | started before, RFC 3339 |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/recordings`.

```bash quoted
neopbx recordings list --direction inbound --from 2026-12-01T00:00:00.000Z
```

## neopbx recordings play

Save a recording's audio to listen to.

WAV with a party per channel in stereo. Write it to a file with -o.

```text quoted
neopbx recordings play <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx recordings list |

Needs a signed-in account; only reads. Calls `GET /api/recordings/{id}/audio`.

```bash quoted
neopbx recordings play 3f2a9c1e0b7d4a55 -o call.wav
```

## neopbx recordings settings

Show the recording settings and the storage.

```text quoted
neopbx recordings settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/recordings/settings`.

```bash quoted
neopbx recordings settings
```

## neopbx recordings update-settings

Change the recording settings. Give only what changes.

```text quoted
neopbx recordings update-settings [flags]
```

| Flag | What it is |
|---|---|
| `--stereo` | a party per channel in calls of two |
| `--retention-days N` | days a recording is kept when its rule says nothing; 0 keeps it; less only in the browser |
| `--message-retention-days N` | the same for messages callers leave in call flows |
| `--quota-bytes N` | what recordings may take; 0 for no cap |
| `--min-free-bytes N` | free disk to keep; below it no new call is recorded |
| `--encrypt` | encrypt new recordings with the server secret |
| `--archive-target ARCHIVE_TARGET` | the backup target to archive to; empty for none |
| `--archive-after-days N` | archive recordings older than this; 0 turns it off |
| `--archive-mode copy\|move` | copy keeps the file on the server, move does not |
| `--toggle-code TOGGLE_CODE` | the code that starts and stops a recording during a call |
| `--pause-code PAUSE_CODE` | the code that pauses and resumes it |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/recordings/settings`.

```bash quoted
neopbx recordings update-settings --retention-days 365 --encrypt
```
