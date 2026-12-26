---
title: neopbx fax
description: 41 Befehle. Faxpostfächer verwalten, Faxe senden und empfangen und die Faxerkennung einstellen.
order: 66
quoted: true
---

Faxpostfächer verwalten, Faxe senden und empfangen und die Faxerkennung einstellen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx fax --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx fax box-create

Add a fax box.

Only a name and who reads it are needed: a user's box needs the extension of its owner and goes into its department. Every person with an extension and every department has a box of their own already. The internal number is reserved in the number space; point a DID at the box with neopbx dids update --destination '{"kind":"fax","id":"&lt;box>"}'.

```text quoted
neopbx fax box-create --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the box's name (required) |
| `--kind user\|department\|shared` | who reads it |
| `--department DEPARTMENT` | the department it belongs to |
| `--extension EXTENSION` | the owner's extension, for a user's box |
| `--number NUMBER` | its internal number, empty for none |
| `--fax-number FAX_NUMBER` | its outside number in E.164, the caller ID of faxes sent from it |
| `--station-id STATION_ID` | the number sent as its own, up to 20 of digits, + and spaces |
| `--header HEADER` | the line at the top of each page sent |
| `--mail-to A,B` | addresses that get every received fax as a PDF, comma separated |
| `--mail-members` | mail received faxes to the people who read the box too |
| `--members A,B` | the accounts that read a shared box, comma separated ids |
| `--printer PRINTER` | the printer received faxes are printed on, its id from neopbx fax printer-list; empty for none |

Needs the permission fax.edit; changes something, so the token needs read and write access. Calls `POST /api/fax/boxes`.

```bash quoted
neopbx fax box-create --name Office --kind department --number 888 --fax-number +493023125088 --mail-to office@example.com
```

## neopbx fax box-delete

Delete a fax box with its faxes.

```text quoted
neopbx fax box-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the box's id, from neopbx fax box-list |

Needs the permission fax.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/fax/boxes/{id}`.

```bash quoted
neopbx fax box-delete 3 --yes
```

## neopbx fax box-list

List the fax boxes you see.

```text quoted
neopbx fax box-list [flags]
```

| Flag | What it is |
|---|---|
| `--mine` | only the boxes you read yourself, without what fax.view and fax.edit reach |
| `--kind user\|department\|shared` | only boxes of this kind |
| `--department DEPARTMENT` | only this department's boxes |
| `--sendable` | only the boxes you may send from |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/fax/boxes`.

```bash quoted
neopbx fax box-list
neopbx fax box-list --kind shared
neopbx fax box-list --sendable
```

## neopbx fax box-show

Show one fax box.

```text quoted
neopbx fax box-show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the box's id, from neopbx fax box-list |

Needs a signed-in account; only reads. Calls `GET /api/fax/boxes/{id}`.

```bash quoted
neopbx fax box-show 3
```

## neopbx fax box-update

Change a fax box. Give only what changes.

```text quoted
neopbx fax box-update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the box's id, from neopbx fax box-list |

| Flag | What it is |
|---|---|
| `--name NAME` | the box's name |
| `--kind user\|department\|shared` | who reads it |
| `--department DEPARTMENT` | the department it belongs to |
| `--extension EXTENSION` | the owner's extension, for a user's box |
| `--number NUMBER` | its internal number, empty for none |
| `--fax-number FAX_NUMBER` | its outside number in E.164, the caller ID of faxes sent from it |
| `--station-id STATION_ID` | the number sent as its own, up to 20 of digits, + and spaces |
| `--header HEADER` | the line at the top of each page sent |
| `--mail-to A,B` | addresses that get every received fax as a PDF, comma separated |
| `--mail-members` | mail received faxes to the people who read the box too |
| `--members A,B` | the accounts that read a shared box, comma separated ids |
| `--printer PRINTER` | the printer received faxes are printed on, its id from neopbx fax printer-list; empty for none |

Needs the permission fax.edit; changes something, so the token needs read and write access. Calls `PATCH /api/fax/boxes/{id}`.

```bash quoted
neopbx fax box-update 3 --header "Fernhill IT"
```

## neopbx fax cancel

Stop a fax before its last page is out: in the queue, while it dials or mid-page.

```text quoted
neopbx fax cancel <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/faxes/{id}/cancel`.

```bash quoted
neopbx fax cancel 18 --yes
```

## neopbx fax delete

Delete a fax with its PDF.

```text quoted
neopbx fax delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/faxes/{id}`.

```bash quoted
neopbx fax delete 17 --yes
```

## neopbx fax delete-many

Delete several faxes at once, all or none.

```text quoted
neopbx fax delete-many --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the faxes' ids, comma separated (required) |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/faxes/delete`.

```bash quoted
neopbx fax delete-many --ids 17,18,19 --yes
```

## neopbx fax detection-line-remove

Stop a line listening for fax machines.

```text quoted
neopbx fax detection-line-remove <trunk> [flags]
```

| Argument | What it is |
|---|---|
| `<trunk>` | the line's id, from neopbx trunks list |

Needs the permission number.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/fax/detection/lines/{trunk}`.

```bash quoted
neopbx fax detection-line-remove 2 --yes
```

## neopbx fax detection-line-set

Let a line listen for fax machines on calls that match no entered number.

Such calls are answered at once and go to the line's default destination without delay, while the server listens for a fax machine's calling tone. Needs number.edit in every department that uses the line.

```text quoted
neopbx fax detection-line-set <trunk> --box BOX [flags]
```

| Argument | What it is |
|---|---|
| `<trunk>` | the line's id, from neopbx trunks list |

| Flag | What it is |
|---|---|
| `--box BOX` | the box faxes go to (required) |

Needs the permission number.edit; changes something, so the token needs read and write access. Calls `PUT /api/fax/detection/lines/{trunk}`.

```bash quoted
neopbx fax detection-line-set 2 --box 3
```

## neopbx fax detection-lines

List the lines that listen for fax machines on calls for no entered number.

```text quoted
neopbx fax detection-lines [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission number.view; only reads. Calls `GET /api/fax/detection/lines`.

```bash quoted
neopbx fax detection-lines
```

## neopbx fax detection-list

List the numbers that also take faxes, with the box each sends them to.

```text quoted
neopbx fax detection-list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission number.view; only reads. Calls `GET /api/fax/detection`.

```bash quoted
neopbx fax detection-list
```

## neopbx fax detection-remove

Stop a number taking faxes; its calls stay as they are.

```text quoted
neopbx fax detection-remove <did> [flags]
```

| Argument | What it is |
|---|---|
| `<did>` | the DID's id, from neopbx dids list |

Needs the permission number.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/fax/detection/{did}`.

```bash quoted
neopbx fax detection-remove 4 --yes
```

## neopbx fax detection-set

Let a number also take faxes: it listens for fax machines while its calls ring as usual.

Calls to the number are answered at once and go to its own destination without delay, so the caller pays from the first second. While nobody has answered, the server listens for a fax machine's calling tone for up to the fax setting detect_seconds; a tone takes the call into the box. Without --box the faxes go to the person's own box when the number leads straight to one, else to the box of the number's department.

```text quoted
neopbx fax detection-set <did> [flags]
```

| Argument | What it is |
|---|---|
| `<did>` | the DID's id, from neopbx dids list |

| Flag | What it is |
|---|---|
| `--box BOX` | the box faxes go to; picked by the server when left out |

Needs the permission number.edit; changes something, so the token needs read and write access. Calls `PUT /api/fax/detection/{did}`.

```bash quoted
neopbx fax detection-set 4
neopbx fax detection-set 4 --box 3
```

## neopbx fax download

Save a fax as PDF.

Opening a received fax marks it read for the people who read its box. Write it to a file with -o.

```text quoted
neopbx fax download <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

| Flag | What it is |
|---|---|
| `--download DOWNLOAD` | 1 asks for the file as an attachment |

Needs a signed-in account; only reads. Calls `GET /api/faxes/{id}/document`.

```bash quoted
neopbx fax download 17 -o fax-17.pdf
```

## neopbx fax forward

Mail a fax as PDF to up to five addresses.

Any address may get it. You forward at most 20 faxes an hour, and a fax larger than 10.5 MB does not go by mail. The server needs its mail settings.

```text quoted
neopbx fax forward <id> --to A,B [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

| Flag | What it is |
|---|---|
| `--to A,B` | the addresses, 1 to 5, separated by commas (required) |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes/{id}/forward`.

```bash quoted
neopbx fax forward 17 --to orders@supplies.fernhill.example
neopbx fax forward 17 --to a@fernhill.example,b@fernhill.example
```

## neopbx fax limits

Show what a file to send may be.

```text quoted
neopbx fax limits [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/fax/limits`.

```bash quoted
neopbx fax limits
```

## neopbx fax list

List the faxes of the boxes you see, newest first, with how far each got.

```text quoted
neopbx fax list [flags]
```

| Flag | What it is |
|---|---|
| `--mine` | only the faxes of the boxes you read yourself |
| `--box BOX` | only this box's faxes |
| `--direction in\|out` | received or sent faxes |
| `--status receiving\|received\|queued\|sending\|sent\|failed\|cancelled` | only faxes in this state |
| `--unread` | only received faxes nobody opened |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/faxes`.

```bash quoted
neopbx fax list --box 3 --direction in
neopbx fax list --status failed --all
```

## neopbx fax mail

Show the settings of mail to fax and the last reading of the mailbox.

```text quoted
neopbx fax mail [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/fax/mail-to-fax`.

```bash quoted
neopbx fax mail
```

## neopbx fax mail-address

Show the address you send faxes by mail to, with your secret.

```text quoted
neopbx fax mail-address [flags]
```

Needs a signed-in account; only reads; the answer holds secrets. Calls `GET /api/fax/mail-to-fax/me`.

```bash quoted
neopbx fax mail-address
```

## neopbx fax mail-check

Sign in to the fax mailbox with the stored settings and open its folder.

```text quoted
neopbx fax mail-check [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/fax/mail-to-fax/check`.

```bash quoted
neopbx fax mail-check
```

## neopbx fax mail-new-secret

Make a new secret for your faxes by mail; the old one stops working.

```text quoted
neopbx fax mail-new-secret [flags]
```

Needs a signed-in account; changes something, so the token needs read and write access; the answer holds secrets. Calls `POST /api/fax/mail-to-fax/me/secret`.

```bash quoted
neopbx fax mail-new-secret
```

## neopbx fax mail-set

Change the settings of mail to fax. Give only what changes.

A mail becomes a fax only when it comes from the address of an account that reads a fax box and has an extension, and when the receiving mail server's checks (--authserv-id) or the person's secret prove the address. A new host, port, security or user name needs the password again.

```text quoted
neopbx fax mail-set [flags]
```

| Flag | What it is |
|---|---|
| `--enabled` | read the mailbox and send its mails as faxes |
| `--host HOST` | the IMAP server |
| `--port N` | the IMAP port: 993 for TLS, 143 for STARTTLS |
| `--security tls\|starttls` | how the connection is encrypted |
| `--username USERNAME` | the mailbox's user name |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | the mailbox's password; prefer --password-stdin |
| `--folder FOLDER` | the folder to read, INBOX by default |
| `--address ADDRESS` | the mailbox's address, such as fax@example.com |
| `--number-in address\|subject` | where the fax number is |
| `--authserv-id AUTHSERV_ID` | the receiving server's name in its Authentication-Results header; empty trusts none |
| `--secrets` | a person's secret in the address proves their mails |
| `--cover` | the mail's text becomes the cover page |
| `--max-per-hour N` | the most mails a person sends to the fax mailbox in an hour, refused ones included |
| `--poll-seconds N` | how often the mailbox is read |
| `--delete` | delete handled mails; false only marks them read |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/fax/mail-to-fax`.

```bash quoted
neopbx fax mail-set --host imap.example.com --username fax@example.com --password-stdin --address fax@example.com --authserv-id mx.example.com --enabled
neopbx fax mail-set --enabled=false
```

## neopbx fax mark-read

Mark a received fax read.

```text quoted
neopbx fax mark-read <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes/{id}/read`.

```bash quoted
neopbx fax mark-read 17
```

## neopbx fax mark-unread

Mark a received fax unread again.

It is unread again for everyone who reads its box.

```text quoted
neopbx fax mark-unread <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes/{id}/unread`.

```bash quoted
neopbx fax mark-unread 17
```

## neopbx fax preview

Check a fax before sending it: its pages and whether the number is allowed.

Takes what fax send takes, refuses what fax send would refuse and sends nothing. The answer has the page count and each page as a PNG picture in a data URL; --value data.pages prints the count. Repeat --file for several documents.

```text quoted
neopbx fax preview --number NUMBER --file PATH [flags]
```

| Flag | What it is |
|---|---|
| `--box BOX` | the box it would go out from; your own when left out |
| `--number NUMBER` | the recipient's number, or the internal number of a fax box (required) |
| `--recipient-name RECIPIENT_NAME` | the recipient's name, for the cover page |
| `--subject SUBJECT` | the subject |
| `--note NOTE` | a note on the cover page |
| `--cover` | put a cover page first |
| `--width WIDTH` | the pictures' width in pixels, 120 to 1728 |
| `--file PATH` | the file to upload |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes/preview`.

```bash quoted
neopbx fax preview --box 3 --number 030 23125950 --file contract.pdf --file note.png --value data.pages
```

## neopbx fax print

Print a fax on its box's printer, or on another one.

One that waits for the printer or is being printed is not printed twice. With --printer a fax that waits moves there, and one on a computer that has been off for more than a day is printed there again; look first whether it came out. A token needs fax.send. You print at most 20 faxes in five minutes.

```text quoted
neopbx fax print <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

| Flag | What it is |
|---|---|
| `--printer PRINTER` | another printer's id, from neopbx fax printers |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes/{id}/print`.

```bash quoted
neopbx fax print 17
neopbx fax print 17 --printer 2
```

## neopbx fax printer-add

Add a printer. The server finds its port and path itself.

```text quoted
neopbx fax printer-add --address ADDRESS [flags]
```

| Flag | What it is |
|---|---|
| `--address ADDRESS` | its name or IP address, or a whole address such as ipps://printer.example.com/ipp/print (required) |
| `--name NAME` | its name; a new printer takes the one it gives itself |
| `--username USERNAME` | the login the printer asks for |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | its password |
| `--department DEPARTMENT` | the department whose boxes may print on it; empty for all |
| `--two-sided` | print on both sides |
| `--copies N` | copies of each fax, 1 to 10 |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/fax/printers`.

```bash quoted
neopbx fax printer-add --address printer.example.com
neopbx fax printer-add --address 192.0.2.20 --name Office --two-sided
```

## neopbx fax printer-find

Look for printers in the server's network.

```text quoted
neopbx fax printer-find [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/fax/printers/found`.

```bash quoted
neopbx fax printer-find
```

## neopbx fax printer-list

List the printers for faxes with what keeps them from printing.

```text quoted
neopbx fax printer-list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/fax/printers`.

```bash quoted
neopbx fax printer-list
```

## neopbx fax printer-remove

Delete a printer. Its boxes print no more.

```text quoted
neopbx fax printer-remove <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the printer's id, from neopbx fax printer-list |

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/fax/printers/{id}`.

```bash quoted
neopbx fax printer-remove 2 --yes
```

## neopbx fax printer-show

Show a printer.

```text quoted
neopbx fax printer-show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the printer's id, from neopbx fax printer-list |

Needs the permission server.config; only reads. Calls `GET /api/fax/printers/{id}`.

```bash quoted
neopbx fax printer-show 2
```

## neopbx fax printer-test

Print a test page and show what the printer answers.

```text quoted
neopbx fax printer-test <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the printer's id, from neopbx fax printer-list |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/fax/printers/{id}/test`.

```bash quoted
neopbx fax printer-test 2
```

## neopbx fax printer-trust

Trust the new certificate of a printer.

Only when you changed or reset the printer.

```text quoted
neopbx fax printer-trust <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the printer's id, from neopbx fax printer-list |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/fax/printers/{id}/trust`.

```bash quoted
neopbx fax printer-trust 2
```

## neopbx fax printer-update

Change a printer. Give only what changes.

```text quoted
neopbx fax printer-update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the printer's id, from neopbx fax printer-list |

| Flag | What it is |
|---|---|
| `--address ADDRESS` | its name or IP address, or a whole address such as ipps://printer.example.com/ipp/print |
| `--name NAME` | its name; a new printer takes the one it gives itself |
| `--username USERNAME` | the login the printer asks for |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | its password |
| `--department DEPARTMENT` | the department whose boxes may print on it; empty for all |
| `--two-sided` | print on both sides |
| `--copies N` | copies of each fax, 1 to 10 |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/fax/printers/{id}`.

```bash quoted
neopbx fax printer-update 2 --copies 2
```

## neopbx fax printers

List the printers a fax can go to instead of its box's.

```text quoted
neopbx fax printers <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; only reads. Calls `GET /api/faxes/{id}/printers`.

```bash quoted
neopbx fax printers 17
```

## neopbx fax retry

Send a fax that failed or was cancelled again.

```text quoted
neopbx fax retry <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes/{id}/retry`.

```bash quoted
neopbx fax retry 18
```

## neopbx fax send

Send a PDF or an image as a fax.

The files become fax pages on the server before anything is stored; repeat --file for several documents, which become one fax in that order. Without --box it goes out from your own box. A number your outbound rules refuse is refused before anything is dialled. The fax goes out through the outbound rules with your extension's rights and the box's number, else the number its faxes arrive on or your own, and is tried again as the fax settings say; to a fax box of this server it arrives at once.

```text quoted
neopbx fax send --number NUMBER --file PATH [flags]
```

| Flag | What it is |
|---|---|
| `--box BOX` | the box it goes out from; your own when left out |
| `--number NUMBER` | the recipient's number, or the internal number of a fax box (required) |
| `--recipient-name RECIPIENT_NAME` | the recipient's name, for the cover page |
| `--subject SUBJECT` | the subject |
| `--note NOTE` | a note on the cover page |
| `--cover` | put a cover page first |
| `--file PATH` | the file to upload |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes`.

```bash quoted
neopbx fax send --number 030 23125950 --file invoice.pdf
neopbx fax send --box 3 --number 030 23125950 --file invoice.pdf
neopbx fax send --box 3 --number 030 23125950 --file contract.pdf --file signature.png
neopbx fax send --box 3 --number +493023125950 --cover --subject Offer --file offer.png
```

## neopbx fax settings

Show the fax settings.

```text quoted
neopbx fax settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/fax/settings`.

```bash quoted
neopbx fax settings
```

## neopbx fax settings-set

Change the fax settings. Give only what changes.

```text quoted
neopbx fax settings-set [flags]
```

| Flag | What it is |
|---|---|
| `--ecm` | error correction |
| `--max-rate 4800\|9600\|14400` | the highest speed in bit/s |
| `--t38` | use T.38 where the trunk and the other end offer it |
| `--adapter-t38` | T.38 on analogue adapters |
| `--resolution fine\|normal` | the resolution of pages sent |
| `--retention-days N` | delete faxes older than this, 0 keeps them; less only in the browser |
| `--max-upload-bytes N` | the largest file to send |
| `--max-pages N` | the most pages of a file to send |
| `--attempts N` | how often a fax is tried |
| `--retry-minutes N` | the pause between tries |
| `--detect-seconds N` | how long fax detection listens |
| `--max-faxes-per-10-minutes N` | how many faxes a person sends from the console or the API in 10 minutes |
| `--detect-new-numbers all\|direct\|off` | which newly entered numbers listen for fax machines; numbers entered before keep what they have |
| `--cover-template COVER_TEMPLATE` | the cover page's text with placeholders; empty for the built-in one |
| `--forward any\|domains\|off` | where a fax may be forwarded by mail: any address, only the listed domains, or not at all |
| `--forward-domains A,B` | the domains a fax may be forwarded to with --forward domains |
| `--forward-addresses N` | how many addresses one forward goes to |
| `--forwards-per-hour N` | how many faxes a person forwards in an hour |
| `--archive-target-id ARCHIVE_TARGET_ID` | the backup target faxes are copied to; empty for none (needs backup.view). Once set, only changed in the browser |
| `--archive-after-days N` | copy faxes this old; 0 at the next hourly run |
| `--archive-keep` | keep the copies when the faxes get too old for the server; off only in the browser |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/fax/settings`.

```bash quoted
neopbx fax settings-set --attempts 5 --retry-minutes 10
neopbx fax settings-set --t38=false
neopbx fax settings-set --detect-new-numbers direct
neopbx fax settings-set --forward domains --forward-domains fernhill.example,supplies.example
```

## neopbx fax show

Show one fax and how far it got; --follow watches it until it ended.

stage is queued, retry_wait, dialling, connected, sending, receiving, done, failed or cancelled. While it sends or receives, page is the page going over now and pages_done the pages that went over whole; with --json, page_elapsed_ms and page_estimate_ms say how far that page is and left_ms about how long a sent fax still takes. A fax that waits for its next try names the reason in error (its code) and error_text (in words), the time in next_attempt_at and its try as attempts + 1 of max_attempts. With --follow it prints a line at each change until the fax is done (exit 0), failed or cancelled (exit 1).

```text quoted
neopbx fax show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; only reads. Calls `GET /api/faxes/{id}`.

```bash quoted
neopbx fax show 17
neopbx fax show 17 --follow
```
