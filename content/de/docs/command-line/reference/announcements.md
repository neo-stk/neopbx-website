---
title: neopbx announcements
description: 8 Befehle. Eigene Ansagen: benannte Aufnahmen für Warteschlangen, Menüs, Anrufabläufe und Feiertage.
order: 19
quoted: true
---

Eigene Ansagen: benannte Aufnahmen für Warteschlangen, Menüs, Anrufabläufe und Feiertage.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx announcements --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx announcements create

Add an announcement; upload its recording next.

Its key, announcement.&lt;id>, goes where queues, menus, call flows and holidays name a prompt.

```text quoted
neopbx announcements create --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the announcement's name, unique in its department (required) |
| `--department-id DEPARTMENT_ID` | its department; default the default department |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `POST /api/announcements`.

```bash quoted
neopbx announcements create --name "Stocktaking"
```

## neopbx announcements delete

Delete an announcement and its recordings.

Refused while a queue, a menu, a published call flow or a holiday plays it.

```text quoted
neopbx announcements delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the announcement's id, from neopbx announcements list |

Needs the permission prompt.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/announcements/{id}`.

```bash quoted
neopbx announcements delete 1 --yes
```

## neopbx announcements list

List the announcements with their recordings and what plays them.

```text quoted
neopbx announcements list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission prompt.view; only reads. Calls `GET /api/announcements`.

```bash quoted
neopbx announcements list
```

## neopbx announcements listen

Save a recording of an announcement as a WAV file to listen to.

```text quoted
neopbx announcements listen <id> <language> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the announcement's id, from neopbx announcements list |
| `<language>` | a language code such as de, or default for the recording of every language |

Needs the permission prompt.view; only reads. Calls `GET /api/announcements/{id}/recordings/{language}`.

```bash quoted
neopbx announcements listen 1 default -o stocktaking.wav
```

## neopbx announcements remove-recording

Remove a recording of an announcement.

```text quoted
neopbx announcements remove-recording <id> <language> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the announcement's id, from neopbx announcements list |
| `<language>` | a language code such as de, or default for the recording of every language |

Needs the permission prompt.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/announcements/{id}/recordings/{language}`.

```bash quoted
neopbx announcements remove-recording 1 de --yes
```

## neopbx announcements rename

Rename an announcement; what plays it keeps it.

```text quoted
neopbx announcements rename <id> --name NAME [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the announcement's id, from neopbx announcements list |

| Flag | What it is |
|---|---|
| `--name NAME` | the new name (required) |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `PATCH /api/announcements/{id}`.

```bash quoted
neopbx announcements rename 1 --name "Summer holidays"
```

## neopbx announcements show

Show one announcement.

```text quoted
neopbx announcements show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the announcement's id, from neopbx announcements list |

Needs the permission prompt.view; only reads. Calls `GET /api/announcements/{id}`.

```bash quoted
neopbx announcements show 1
```

## neopbx announcements upload

Upload a WAV or MP3 recording of an announcement.

The server trims the silence at both ends and levels it to the prompts' loudness. It replaces an earlier recording of the language.

```text quoted
neopbx announcements upload <id> <language> --file PATH [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the announcement's id, from neopbx announcements list |
| `<language>` | a language code such as de, or default for the recording of every language |

| Flag | What it is |
|---|---|
| `--file PATH` | the file to upload |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `PUT /api/announcements/{id}/recordings/{language}`.

```bash quoted
neopbx announcements upload 1 default --file stocktaking.mp3
```
