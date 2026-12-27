---
title: neopbx prompts
description: 12 commands. What the phone system says: the prompt catalogue, the sound packs and the recordings of each prompt set.
order: 21
quoted: true
icon: video_library
---

What the phone system says: the prompt catalogue, the sound packs and the recordings of each prompt set.

`neopbx prompts --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx prompts groups

List the groups of the prompt catalogue.

```text quoted
neopbx prompts groups [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission prompt.view; only reads. Calls `GET /api/prompts/groups`.

```bash quoted
neopbx prompts groups
```

## neopbx prompts languages

List the prompt languages with their sound packs.

missing_sounds counts the sounds of the catalogue the language's pack lacks.

```text quoted
neopbx prompts languages [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission prompt.view; only reads. Calls `GET /api/prompts/languages`.

```bash quoted
neopbx prompts languages
neopbx prompts languages --json
```

## neopbx prompts list

List the prompts of a language with their texts and where each sound plays from.

A sound plays from the set's recording (custom), the language's pack (pack), or is missing.

```text quoted
neopbx prompts list [flags]
```

| Flag | What it is |
|---|---|
| `--language LANGUAGE` | the prompts' language (en, de); default the server's |
| `--set-id SET_ID` | a prompt set whose recordings win over the packs |
| `--group GROUP` | only this group, from neopbx prompts groups |
| `--search SEARCH` | only prompts whose key or text holds this |
| `--source custom\|pack\|missing` | only prompts with a sound from this source |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission prompt.view; only reads. Calls `GET /api/prompts`.

```bash quoted
neopbx prompts list --language de --group queue
neopbx prompts list --set-id 1 --source custom --all
```

## neopbx prompts listen

Save a sound as a WAV file to listen to.

The set's recording when it has one, else the pack's. Write it to a file with -o.

```text quoted
neopbx prompts listen <sound> [flags]
```

| Argument | What it is |
|---|---|
| `<sound>` | the sound's id, from neopbx prompts list (voicemail.new_messages-one-1) |

| Flag | What it is |
|---|---|
| `--language LANGUAGE` | the prompts' language (en, de); default the server's |
| `--set-id SET_ID` | a prompt set whose recordings win over the packs |

Needs the permission prompt.view; only reads. Calls `GET /api/prompts/sounds/{sound}/audio`.

```bash quoted
neopbx prompts listen queue.welcome --language de -o queue-welcome.wav
```

## neopbx prompts original

Download the file a recording was made from, as it was uploaded.

```text quoted
neopbx prompts original <id> <sound> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the prompt set's id, from neopbx prompt-sets list |
| `<sound>` | the sound's id, from neopbx prompts list (voicemail.new_messages-one-1) |

| Flag | What it is |
|---|---|
| `--language LANGUAGE` | the prompts' language (en, de); default the server's |

Needs the permission prompt.view; only reads. Calls `GET /api/prompts/sets/{id}/sounds/{sound}/original`.

```bash quoted
neopbx prompts original 1 queue.welcome --language de -o original.wav
```

## neopbx prompts packs

List the installed sound packs with their voices and licences.

```text quoted
neopbx prompts packs [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission prompt.view; only reads. Calls `GET /api/prompts/packs`.

```bash quoted
neopbx prompts packs
```

## neopbx prompts record

Record by phone: your own extension rings, and you speak after the tone.

Press # or hang up when you are done. The recording is yours alone and changes no prompt: save it with neopbx prompts recording-audio and upload it with neopbx prompts upload.

```text quoted
neopbx prompts record [flags]
```

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `POST /api/prompts/phone-recording`.

```bash quoted
neopbx prompts record
```

## neopbx prompts record-cancel

Cancel the recording you make by phone: the call ends and what it recorded is gone.

```text quoted
neopbx prompts record-cancel [flags]
```

Needs the permission prompt.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/prompts/phone-recording`.

```bash quoted
neopbx prompts record-cancel
```

## neopbx prompts recording

Show how the recording you make by phone is going.

```text quoted
neopbx prompts recording [flags]
```

Needs the permission prompt.edit; only reads. Calls `GET /api/prompts/phone-recording`.

```bash quoted
neopbx prompts recording
```

## neopbx prompts recording-audio

Save the recording you made by phone as a WAV file.

The server keeps it for 15 minutes. Write it to a file with -o.

```text quoted
neopbx prompts recording-audio [flags]
```

Needs the permission prompt.edit; only reads. Calls `GET /api/prompts/phone-recording/audio`.

```bash quoted
neopbx prompts recording-audio -o welcome.wav
```

## neopbx prompts revert

Remove a prompt set's recording of a sound, so the pack's plays again.

```text quoted
neopbx prompts revert <id> <sound> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the prompt set's id, from neopbx prompt-sets list |
| `<sound>` | the sound's id, from neopbx prompts list (voicemail.new_messages-one-1) |

| Flag | What it is |
|---|---|
| `--language LANGUAGE` | the prompts' language (en, de); default the server's |

Needs the permission prompt.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/prompts/sets/{id}/sounds/{sound}`.

```bash quoted
neopbx prompts revert 1 queue.welcome --language de --yes
```

## neopbx prompts upload

Upload a WAV or MP3 recording of a sound into a prompt set.

The server trims the silence at both ends, levels it to the prompts' loudness and keeps the original. It replaces an earlier recording of the sound.

```text quoted
neopbx prompts upload <id> <sound> --file PATH [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the prompt set's id, from neopbx prompt-sets list |
| `<sound>` | the sound's id, from neopbx prompts list (voicemail.new_messages-one-1) |

| Flag | What it is |
|---|---|
| `--language LANGUAGE` | the prompts' language (en, de); default the server's |
| `--file PATH` | the file to upload |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `PUT /api/prompts/sets/{id}/sounds/{sound}`.

```bash quoted
neopbx prompts upload 1 queue.welcome --language de --file welcome.wav
```
