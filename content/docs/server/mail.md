---
title: Mail delivery
description: Connect an SMTP server, send a test message and check the outbox for password links and security notices.
order: 5
icon: mail
related: /docs/administration/users, /docs/administration/sign-in
---

NeoPBX can email password links and account security notices. Open **Settings** → **Mail and fax** to connect an SMTP server. Set **Console address** under **Settings** → **Server** to the address people should open from an email. Use the HTTPS URL with its hostname and without a path.

## Set up the SMTP server

Under **Mail server**, enter the **Host name** and choose the **Connection**. With the port left empty, NeoPBX uses 587 for STARTTLS, 465 for TLS, and 25 for an unencrypted local relay. Use the username and password from your SMTP server if it requires them. SMTP authentication requires an encrypted connection.

Under **Sender**, set the **Sender address** and optionally the **Sender name**. Save the settings. Only an owner can change the mail server; system admins can send test mails. NeoPBX keeps the stored password when you leave it blank. If you change the host, port or username, enter the new password again or remove the old one.

![The mail server and sender settings on the seeded test server](shot:mail-settings)

## Send a test mail

Under **Test mail**, enter an address in **Send to** and select **Send test mail**. The server sends it immediately and reports the result on the page. Use a mailbox you can check.

## Password links and notices

When sending mail is available, a new local account with an email address can receive its password link by email. A person with an active local account and an email address can also request a one-hour reset link using **Forgot your password?**. That option needs both mail and a console address.

Under **Security notices**, choose whether to notify people after a sign-in from a new browser, a password change, a change to the second factor or the creation of an API token. The first sign-in of an account sends no new-browser notice. You can turn each notice off separately.

## Check the outbox

The **Outbox** shows who received each queued message, its type and its status. The server retries a failed delivery up to eight attempts in total. The queue survives restarts, and entries are kept for 30 days. Messages are sent in the recipient's account language or the server default.
