---
title: neopbx doors
description: 5 Befehle. Türstationen: wer die Tür im Gespräch öffnen darf, der Code zum Öffnen und die Kamera.
order: 43
quoted: true
---

Türstationen: wer die Tür im Gespräch öffnen darf, der Code zum Öffnen und die Kamera.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx doors --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx doors camera-certificate

Show the SHA-256 of the certificate a door's camera shows now.

```text quoted
neopbx doors camera-certificate <extension_id> --camera-url CAMERA_URL [flags]
```

| Argument | What it is |
|---|---|
| `<extension_id>` | the id of the door station's extension, from neopbx extensions list |

| Flag | What it is |
|---|---|
| `--camera-url CAMERA_URL` | the camera's https address (required) |

Needs the permission door.edit; changes something, so the token needs read and write access. Calls `POST /api/doors/{extension_id}/camera-certificate`.

```bash quoted
neopbx doors camera-certificate 21 --camera-url https://192.168.1.20/snapshot.jpg
```

## neopbx doors list

List the door stations and who may open them.

```text quoted
neopbx doors list [flags]
```

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | only this extension's id |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission extension.view; only reads. Calls `GET /api/doors`.

```bash quoted
neopbx doors list
```

## neopbx doors remove

Make a door station an ordinary extension again.

```text quoted
neopbx doors remove <extension_id> [flags]
```

| Argument | What it is |
|---|---|
| `<extension_id>` | the id of the door station's extension, from neopbx extensions list |

Needs the permission door.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/doors/{extension_id}`.

```bash quoted
neopbx doors remove 21 --yes
```

## neopbx doors set

Make an extension without a person a door station, or change one. Give only what changes.

```text quoted
neopbx doors set <extension_id> [flags]
```

| Argument | What it is |
|---|---|
| `<extension_id>` | the id of the door station's extension, from neopbx extensions list |

| Flag | What it is |
|---|---|
| `--code-stdin` | read the code from standard input (its first line), so it stays out of the command line |
| `--code-fd N` | read the code from the open file descriptor N, 3 or higher (its first line) |
| `--code CODE` | what the station opens on, 1 to 8 of 0-9, * and #; empty removes it |
| `--open-key OPEN_KEY` | the key people press in the call: 0-9, * or # |
| `--tones rfc4733\|info` | how the station gets the code: rfc4733 (telephone events, the default) or info (SIP INFO) |
| `--outside` | whether the phone number a listed person's call goes on to may open the door too |
| `--camera-url CAMERA_URL` | where the server fetches the camera's picture; empty for no camera |
| `--camera-user CAMERA_USER` | the camera's login |
| `--camera-password-stdin` | read the camera password from standard input (its first line), so it stays out of the command line |
| `--camera-password-fd N` | read the camera password from the open file descriptor N, 3 or higher (its first line) |
| `--camera-password CAMERA_PASSWORD` | the password of the camera's login; empty removes it |
| `--camera-certificate CAMERA_CERTIFICATE` | the SHA-256 of the only certificate the camera may show, from neopbx doors camera-certificate; empty for any |
| `--people A,B` | the ids of the extensions whose people may open the door |

Needs the permission door.edit; changes something, so the token needs read and write access. Calls `PUT /api/doors/{extension_id}`.

```bash quoted
neopbx doors set 21 --code-stdin < code.txt --people 4,7
neopbx doors set 21 --camera-url http://192.168.1.20/snapshot.jpg
```

## neopbx doors show

Show a door station.

```text quoted
neopbx doors show <extension_id> [flags]
```

| Argument | What it is |
|---|---|
| `<extension_id>` | the id of the door station's extension, from neopbx extensions list |

Needs the permission extension.view; only reads. Calls `GET /api/doors/{extension_id}`.

```bash quoted
neopbx doors show 21
```
