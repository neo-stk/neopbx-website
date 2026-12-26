---
title: neopbx music
description: 11 commands. Music on hold: classes, their files, how they play, and the class of each department.
order: 65
quoted: true
icon: video_library
---

Music on hold: classes, their files, how they play, and the class of each department.

`neopbx music --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx music create

Make a class; it plays once it has a file.

```text quoted
neopbx music create --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | lowercase letters, digits, - and _ (required) |
| `--sort random\|alpha` | random or alpha (in order) |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `POST /api/music/classes`.

```bash quoted
neopbx music create --name lobby --sort alpha
```

## neopbx music delete

Delete a class nothing plays.

```text quoted
neopbx music delete <name> [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the class's name, from neopbx music list |

Needs the permission prompt.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/music/classes/{name}`.

```bash quoted
neopbx music delete lobby --yes
```

## neopbx music department-set

Set the class a department's extensions play; empty for the default.

```text quoted
neopbx music department-set <id> --class CLASS [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the department's id, from neopbx departments list |

| Flag | What it is |
|---|---|
| `--class CLASS` | a class's name; empty for the server's default (required) |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `PUT /api/music/departments/{id}`.

```bash quoted
neopbx music department-set 2 --class lobby
```

## neopbx music departments

List the departments with the class their extensions play.

```text quoted
neopbx music departments [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission prompt.view; only reads. Calls `GET /api/music/departments`.

```bash quoted
neopbx music departments
```

## neopbx music list

List the music on hold classes.

```text quoted
neopbx music list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission prompt.view; only reads. Calls `GET /api/music/classes`.

```bash quoted
neopbx music list
```

## neopbx music listen

Save a file as a WAV file to listen to.

```text quoted
neopbx music listen <name> <id> [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the class's name, from neopbx music list |
| `<id>` | the file's id, from neopbx music show |

Needs the permission prompt.view; only reads. Calls `GET /api/music/classes/{name}/files/{id}/audio`.

```bash quoted
neopbx music listen lobby 4 -o theme.wav
```

## neopbx music order

Put a class's files in order.

```text quoted
neopbx music order <name> --files A,B [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the class's name, from neopbx music list |

| Flag | What it is |
|---|---|
| `--files A,B` | every file's id in the new order (required) |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `PUT /api/music/classes/{name}/order`.

```bash quoted
neopbx music order lobby --files 4,2,3
```

## neopbx music remove

Remove a file from a class.

```text quoted
neopbx music remove <name> <id> [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the class's name, from neopbx music list |
| `<id>` | the file's id, from neopbx music show |

Needs the permission prompt.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/music/classes/{name}/files/{id}`.

```bash quoted
neopbx music remove lobby 4 --yes
```

## neopbx music show

Show a class with its files.

```text quoted
neopbx music show <name> [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the class's name, from neopbx music list |

Needs the permission prompt.view; only reads. Calls `GET /api/music/classes/{name}`.

```bash quoted
neopbx music show lobby
```

## neopbx music sort

Set whether a class plays shuffled or in order.

```text quoted
neopbx music sort <name> --sort random|alpha [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the class's name, from neopbx music list |

| Flag | What it is |
|---|---|
| `--sort random\|alpha` | random or alpha (required) |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `PATCH /api/music/classes/{name}`.

```bash quoted
neopbx music sort lobby --sort random
```

## neopbx music upload

Add a WAV or MP3 file to a class.

The server trims the silence at both ends and sets it to the music packs' loudness. The file's name is its name in the list.

```text quoted
neopbx music upload <name> --file PATH [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the class's name, from neopbx music list |

| Flag | What it is |
|---|---|
| `--file PATH` | the file to upload |

Needs the permission prompt.edit; changes something, so the token needs read and write access. Calls `POST /api/music/classes/{name}/files`.

```bash quoted
neopbx music upload lobby --file theme.mp3
```
