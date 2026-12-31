---
title: Mail to fax
description: Let people send a fax by writing a mail with the document attached, and decide how NeoPBX proves who sent it.
order: 4
icon: forward_to_inbox
---

With mail to fax, a person sends a fax by mailing the document to an address of the phone system. NeoPBX reads that mailbox over IMAP and sends each mail from a person it knows as a fax from their own box. It is off until an admin turns it on.

## Set it up

1. Create a mailbox for faxes at your mail server, for example `fax@` your domain. If the mail server can deliver `fax+<anything>@` to it, people can put the number in the address.
2. In the console, open **Settings**, **Mail and fax** and fill in the mailbox under **Mail to fax**: host, port, security, user name, password and folder. Check it, then turn it on.
3. Decide how NeoPBX proves the sender (below), and where the number goes: in the address (`fax+03023125417@` your domain) or as the whole subject.
4. Each person finds their address, with their secret if secrets are on, in the form to send a fax, or with:

   ```bash
   neopbx fax mail-address
   ```

## Proving the sender

A From line proves nothing, so a mail becomes a fax only when one of these holds:

- **Your mail server's checks.** Enter the name your mail server writes into `Authentication-Results`. A mail is taken when that header says that DKIM or SPF passed for the sender's domain. A DMARC pass alone is not enough: have the mail server write its DKIM and SPF results into the same header. When it writes one header per filter, set `NEOPBX_FAX_MAIL_ALL_AUTH_HEADERS=on`, but only if it removes headers with its own name from incoming mail. These checks prove the domain, not the person: anyone who may send mail for the domain can send a fax in a colleague's name. Use it only for domains whose mail you run or trust.
- **A secret in the address.** Each person's address carries a secret of their own. It proves the mail by itself, but everyone who sees the address in a mail sees the secret. `neopbx fax mail-new-secret` makes a new one and ends the old.

Mail to fax cannot be turned on without one of the two.

## What gets sent

- Every attachment, in order: PDF, PNG, JPEG, GIF, WebP, BMP and TIFF. A mail with an attachment of any other type is refused whole.
- With the cover page on, the mail's text becomes the note on the cover page and the subject its subject.
- The sender's outbound rules apply, as for a fax from the console.
- A person sends at most `max_per_hour` faxes by mail in an hour (20 by default).

When the server is busy turning other files into faxes, a mail waits, for up to an hour. If the server is still busy then, the sender gets an answer. If no answer can go out, the mail stays in the mailbox, marked as read. Mark it as unread to have it tried again.

When something on the server fails while it makes the fax, it tries the mail again for an hour. After that it sets the mail aside: the mail stays in the mailbox, marked as read, also with `delete` on. The sender gets a mail if the server can send one, and the audit log has an entry.

Automatic mails, mailing lists and bounces are ignored. Every other refusal is answered by mail with the reason, at most once an hour per sender. The fax shows in the person's sent faxes, and the delivery report goes to their address.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `enabled` | off | Read the mailbox |
| `host`, `port`, `security`, `username`, `password`, `folder` | 993, `tls`, `INBOX` | The mailbox |
| `address` | | The mailbox's address, without a `+` part |
| `number_in` | `address` | Where the number is: `address` or `subject` |
| `authserv_id` | empty | Your mail server's name in `Authentication-Results`; empty trusts no header |
| `secrets` | on | A person's secret in the address proves their mails |
| `cover` | on | The mail's text becomes the cover page |
| `max_per_hour` | 20 | Faxes per person and hour by mail, 1 to 500 |
| `poll_seconds` | 60 | Seconds between readings, 15 to 3600 |
| `delete` | on | Delete handled mails; off only marks them read |

The same settings are in `neopbx fax mail` and `neopbx fax mail-set`. The password is stored sealed and never shown again.
