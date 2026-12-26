---
title: neopbx phonebook
description: 11 Befehle. Einträge im persönlichen Telefonbuch und im Firmentelefonbuch, Import und Export.
order: 45
quoted: true
---

Einträge im persönlichen Telefonbuch und im Firmentelefonbuch, Import und Export.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx phonebook --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx phonebook add

Add an entry to your own or the company phonebook.

Numbers may be written as you dial them; the server stores them in E.164. The company book needs phonebook.edit in the department.

```text quoted
neopbx phonebook add --scope personal|company --numbers JSON [flags]
```

| Flag | What it is |
|---|---|
| `--scope personal\|company` | the book (required) |
| `--department DEPARTMENT` | the department of a company entry |
| `--first-name FIRST_NAME` | the first name |
| `--last-name LAST_NAME` | the last name |
| `--company COMPANY` | the company |
| `--email EMAIL` | the mail address |
| `--numbers JSON` | the numbers, as JSON: [{"kind":"work","number":"030 23125000"}] (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/phonebook`.

```bash quoted
neopbx phonebook add --scope company --company "Fernhill Supplies" --numbers '[{"kind":"work","number":"030 23125200"}]'
```

## neopbx phonebook delete

Delete a phonebook entry.

```text quoted
neopbx phonebook delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the entry's id, from neopbx phonebook list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/phonebook/{id}`.

```bash quoted
neopbx phonebook delete 12 --yes
```

## neopbx phonebook delete-many

Delete several phonebook entries at once, all or none.

```text quoted
neopbx phonebook delete-many --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the entries' ids, comma separated (required) |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/phonebook/delete`.

```bash quoted
neopbx phonebook delete-many --ids 12,13,14 --yes
```

## neopbx phonebook export

Save a phonebook as CSV or vCard (use --output).

```text quoted
neopbx phonebook export [flags]
```

| Flag | What it is |
|---|---|
| `--scope personal\|company` | the book (default personal) |
| `--department DEPARTMENT` | only the company entries of this department |
| `--format csv\|vcard` | csv (default) or vcard |

Needs a signed-in account; only reads. Calls `GET /api/phonebook/export`.

```bash quoted
neopbx phonebook export --scope company --format vcard -o phonebook.vcf
```

## neopbx phonebook import

Import a CSV or vCard file into a phonebook.

Up to 1000 entries. Entries that do not check out, or whose number the book has already, are listed with their line and left out.

```text quoted
neopbx phonebook import --file PATH [flags]
```

| Flag | What it is |
|---|---|
| `--scope personal\|company` | the book (default personal) |
| `--department DEPARTMENT` | the department of the company book |
| `--format csv\|vcard` | the file's format, read from its content without it |
| `--file PATH` | the file to upload |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/phonebook/import`.

```bash quoted
neopbx phonebook import --scope company --file contacts.csv
neopbx phonebook import --file contacts.vcf
```

## neopbx phonebook list

List the phonebook entries you see.

Your own entries and the company entries of the departments you see.

```text quoted
neopbx phonebook list [flags]
```

| Flag | What it is |
|---|---|
| `--scope personal\|company` | only this book |
| `--search SEARCH` | part of a name, the company or digits of a number |
| `--department DEPARTMENT` | only the company entries of this department |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/phonebook`.

```bash quoted
neopbx phonebook list --scope company
neopbx phonebook list --search 030 2312
```

## neopbx phonebook lookup

Look up a number from one of your live or recent calls.

```text quoted
neopbx phonebook lookup --number NUMBER [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | an internal number, E.164 or a national number (required) |

Needs a signed-in account; only reads. Calls `GET /api/phonebook/lookup`.

```bash quoted
neopbx phonebook lookup --number 030 23125200
```

## neopbx phonebook settings

Show how a caller's number is matched and how the lists are sorted.

```text quoted
neopbx phonebook settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/phonebook/settings`.

## neopbx phonebook settings-set

Change how a caller's number is matched and how the lists are sorted. Give only what changes.

With --match-digits 8 a caller whose whole number is in no phonebook gets the name of the entry whose number ends in the same 8 digits.

```text quoted
neopbx phonebook settings-set [flags]
```

| Flag | What it is |
|---|---|
| `--match-digits N` | how many last digits name a caller, 5 to 15; 0 for the whole number only |
| `--sort last_name\|first_name\|company` | the order of the lists |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/phonebook/settings`.

```bash quoted
neopbx phonebook settings-set --match-digits 8 --sort company
```

## neopbx phonebook show

Show one phonebook entry.

```text quoted
neopbx phonebook show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the entry's id, from neopbx phonebook list |

Needs a signed-in account; only reads. Calls `GET /api/phonebook/{id}`.

## neopbx phonebook update

Change a phonebook entry. Give only what changes.

--numbers replaces all numbers of the entry.

```text quoted
neopbx phonebook update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the entry's id, from neopbx phonebook list |

| Flag | What it is |
|---|---|
| `--first-name FIRST_NAME` | the first name |
| `--last-name LAST_NAME` | the last name |
| `--company COMPANY` | the company |
| `--email EMAIL` | the mail address |
| `--numbers JSON` | all numbers, as JSON: [{"kind":"mobile","number":"+493023125501"}] |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `PATCH /api/phonebook/{id}`.

```bash quoted
neopbx phonebook update 12 --email info@fernhill.example
```
