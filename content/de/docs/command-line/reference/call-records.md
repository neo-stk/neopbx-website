---
title: neopbx call-records
description: 4 Befehle. Datensätze beendeter Anrufe in eine Datei oder an eine TCP-Adresse ausgeben.
order: 70
quoted: true
---

Datensätze beendeter Anrufe in eine Datei oder an eine TCP-Adresse ausgeben.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx call-records --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx call-records resend

Send the dropped records again.

```text quoted
neopbx call-records resend [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/settings/call-records/resend`.

```bash quoted
neopbx call-records resend
```

## neopbx call-records settings

Show the call record output, its settings and how it does.

```text quoted
neopbx call-records settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/settings/call-records`.

```bash quoted
neopbx call-records settings
```

## neopbx call-records test

Test whether the target answers, without sending a record.

An API token tests the saved target only.

```text quoted
neopbx call-records test [flags]
```

| Flag | What it is |
|---|---|
| `--mode file\|file_per_call\|socket` | where the records go |
| `--format csv\|json` | how a record is written |
| `--fields A,B` | the fields of a record in order, separated by commas; available_fields of neopbx call-records settings names them |
| `--department DEPARTMENT` | only this department's calls; empty for every department's |
| `--file-name FILE_NAME` | the file's name without its ending |
| `--max-file-mb N` | a new file begins at this size |
| `--max-total-mb N` | what all files may take; the oldest are deleted first |
| `--keep-days N` | days a record stays in the files; 0 for as long as the call journal keeps the call |
| `--host HOST` | the TCP address |
| `--port N` | the TCP port |
| `--tls` | encrypt the connection and check the certificate |
| `--ca-certificate CA_CERTIFICATE` | the certificate authority (PEM) of the target's certificate; empty for those the server trusts |
| `--allow-plain` | without TLS, send records to another machine too |

Needs the permission server.config; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/settings/call-records/test`.

```bash quoted
neopbx call-records test
```

## neopbx call-records update-settings

Change the call record output. Give only what changes.

It is off until you switch it on, and writes the calls that end from then on. An API token cannot change where the records go; an administrator sets a TCP address in the console.

```text quoted
neopbx call-records update-settings [flags]
```

| Flag | What it is |
|---|---|
| `--enabled` | write a record of every call that ends |
| `--mode file\|file_per_call\|socket` | where the records go |
| `--format csv\|json` | how a record is written |
| `--fields A,B` | the fields of a record in order, separated by commas; available_fields of neopbx call-records settings names them |
| `--department DEPARTMENT` | only this department's calls; empty for every department's |
| `--file-name FILE_NAME` | the file's name without its ending |
| `--max-file-mb N` | a new file begins at this size |
| `--max-total-mb N` | what all files may take; the oldest are deleted first |
| `--keep-days N` | days a record stays in the files; 0 for as long as the call journal keeps the call |
| `--host HOST` | the TCP address |
| `--port N` | the TCP port |
| `--tls` | encrypt the connection and check the certificate |
| `--ca-certificate CA_CERTIFICATE` | the certificate authority (PEM) of the target's certificate; empty for those the server trusts |
| `--allow-plain` | without TLS, send records to another machine too |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/settings/call-records`.

```bash quoted
neopbx call-records update-settings --mode file --format csv --enabled
```
