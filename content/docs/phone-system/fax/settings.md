---
title: Fax settings and limits
description: The server's fax settings with their defaults, the limits on files and sending, and who may read, send and manage faxes.
order: 3
icon: tune
---

The fax settings are under **Settings**, **Mail and fax** in the console, or `neopbx fax settings` and `neopbx fax settings-set`. Changing them needs `server.config`.

On top are what admins change: **New numbers take faxes**, **Forwarding by mail**, **Keep faxes for days**, **Cover page text** and the [archive](#copy-faxes-to-a-backup-target). **Mail to fax** and **Advanced** are closed; the head of **Advanced** names every setting in it that is not at its default.

![The fax settings](shot:docs-fax-settings)

## Settings

| In the console | Setting | Default | What it does |
|---|---|---|---|
| New numbers take faxes | `detect_new_numbers` | **Every new number** (`all`) on a new install, **None** (`off`) on an updated one | Which numbers listen for fax machines from the moment they are entered. **Only a person's direct number** (`direct`) lets only numbers that lead straight to a person listen. Numbers entered before keep what they have. |
| Keep faxes for days | `retention_days` | 365 | Faxes older than this are deleted with their files once an hour; 0 keeps them. |
| Cover page text | `cover_template` | empty | The cover page text. Empty uses the built-in text in the sender's language. |
| Listening time in seconds | `detect_seconds` | 5 | How long a number or line listens after the answer, 2 to 15 seconds. A person's answer ends it earlier. |
| Error correction | `ecm` | on | Error correction. |
| Use T.38 where the trunk offers it | `t38` | on | Off sends every fax as audio. |
| T.38 for fax machines on analogue adapters | `adapter_t38` | on | Fax machines behind analogue adapters use T.38. |
| Highest speed | `max_rate_bps` | 14400 | 4800, 9600 or 14400 bit/s. A lower one helps on lines that drop faxes. |
| Resolution | `resolution` | Fine | Fine (204 by 196 dots per inch) or Normal (204 by 98) for faxes sent. |
| Tries per fax, Minutes between tries | `attempts`, `retry_minutes` | 3, 5 | Tries of a fax whose reason may pass, and the minutes between them. |
| Largest file in MB, Most pages of a file | `max_upload_bytes`, `max_pages` | 20 MB, 50 | The largest file and the most pages a fax to send may have, 1 to 50 MB and 1 to 200 pages. |
| Faxes per person in 10 minutes | `max_faxes_per_10_minutes` | 30 | Faxes a person may send from the console or the API in 10 minutes. |

Everything from **Listening time in seconds** down is under **Advanced**, together with the two forwarding limits below.

The cover page template takes `{to_name}`, `{to_number}`, `{from_name}`, `{from_extension}`, `{company}`, `{from_fax}`, `{date}`, `{pages}`, `{subject}` and `{note}`. A line whose placeholders are all empty is left out.

Turn on listening for new numbers only for direct numbers, for example:

```bash
neopbx fax settings-set --detect-new-numbers direct
```

## Forwarding by mail

Whoever reads a fax can mail it on as a PDF. **Forwarding by mail** decides where it may go: **To any address**, **Only to these domains** with the list of **Domains**, one per line, or **Off**. A domain may be written with non-ASCII letters, such as `bücher.example`; an address matches it in either form. The two limits are under **Advanced**.

| In the console | Setting | Default | What it does |
|---|---|---|---|
| Forwarding by mail | `forward` | `any` | `any` address, only addresses of the `domains` listed, or `off` |
| Domains | `forward_domains` | empty | The domains for `domains`, at most 50 |
| Addresses per forward | `forward_addresses` | 5 | Addresses per forward, 1 to 20 |
| Forwards per person and hour | `forwards_per_hour` | 20 | Forwards per person and hour, 1 to 1000 |

The same with the command line, for example only to your own domain:

```bash
neopbx fax settings-set --forward domains --forward-domains fernhill.example
```

A fax larger than about 10 MB does not go by mail. An admin signed in as another person cannot forward in their name.

## Copy faxes to a backup target

NeoPBX can copy the PDF of every fax received or sent to a folder, an SFTP server or S3 storage. Add a target under [Backup](/docs/server/backup) first.

1. Open **Settings**, **Mail and fax**. Under **Archive**, pick the target in **Archive to**.
2. Set **Archive after (days)**. With 0, each fax is copied within the hour.
3. Decide whether to **Keep the copies when faxes get too old**. When it is off, a copy is deleted with its fax once **Keep faxes for days** is over. When it is on, the copy stays, and a fax waits on the server until it has its copy. A fax somebody deletes always takes its copy with it.

![The fax archive in the console](shot:fax-archive)

If a fax's document is missing on the server, for example after you restored a backup without the faxes, NeoPBX opens it from its copy and puts it back. This works for copies made after the update to this version.

The copies are plain PDF files, so give only people who may read every fax access to the target. With several companies on one server, the faxes of all of them go to the one target. Copies stay on a target you delete. Their names tell the time, the direction and the fax box, not the numbers. The faxes stay on the server. A fax that failed is not copied. When a copy fails, NeoPBX tries again every hour, and Admin home and this page show the error.

Changing the archive needs `server.config`; picking the target also needs `backup.view`. Once an archive is set, only a signed-in person can move it to another target or turn it off. Without the archive, faxes that have no copy yet never get one; the console tells you how many before you confirm. To set the archive with the command line, `3` being the target's id:

```bash
neopbx fax settings-set --archive-target-id 3 --archive-after-days 7 --archive-keep true
```

## Limits

- Files to send: PDF, PNG, JPEG, GIF, WebP, BMP and TIFF. Several files become one fax, at most 20, in the order you add them. The size and page limits count them together.
- PDFs need Poppler (`pdfinfo` and `pdftoppm`) on the server. The Docker image and the native installer bring it. Without it the console offers only pictures.
- One recipient per fax.
- The server turns two uploads into pages at a time. A third waits up to 30 seconds and is then refused; try again a moment later.
- Turning a file into pages may take two minutes, plus 15 seconds for each page **Most pages of a file** allows: 14.5 minutes for 50 pages. One picture or one page of a PDF may take a minute. After that the file is refused.
- nginx in front of NeoPBX gives up after 60 seconds by default, and then the fax isn't sent. Raise `proxy_read_timeout` there if you send very large files.
- Received faxes: at most 200 pages and about 67 MB. A received fax is mailed with the PDF attached up to about 10 MB; a larger one says to open it in the console.
- A fax may run one hour.

## Who may do what

Every person with an extension has a fax box of their own, and every department has one. NeoPBX makes them by itself.

| Box | Read by | Sent from by |
|---|---|---|
| A person's own box | The person, and `fax.edit` in its department | The person only |
| A department's box or a shared box | Its members, and `fax.view` or `fax.edit` in its department | Its members, and `fax.send` together with `fax.view` or `fax.edit` in its department |

- `fax.edit` manages boxes and helps with a person's box when a fax fails: it sends a failed fax again or stops one in the queue. `fax.view` and `fax.send` never reach a person's own box.
- An assistant who reads someone's faxes uses a shared box, or the box's mail addresses.
- A person's box belongs to the person, not the extension. When an extension changes hands, the next person starts with an empty box and the previous person keeps theirs while their account exists. They can read it without an extension, but not send from it.
- Sending needs an extension of your own, whose outbound rules decide which numbers you may fax.
- Letting a number take faxes needs `number.edit` in the number's department. For a line, it needs `number.edit` in every department that may use the line.
- An API token with chosen permissions needs `fax.view`, `fax.send` or `fax.edit` to read the boxes its account reads. An API token also needs `fax.send` to send, forward or delete faxes, even from a box its account reads.
