---
title: Certificates and HTTPS
description: Choose a certificate source for HTTPS and SIP over TLS and configure direct HTTPS or a proxy.
order: 9
icon: verified_user
---

NeoPBX uses its certificate for the built-in HTTPS listener and for SIP over TLS in Asterisk. Open **Settings** → **Certificates** to see which certificate is in use, its names and when it expires.

![Certificate source settings in the console](shot:server-certificates)

## Choose a source

| Source | When to use it |
|---|---|
| Self-signed | The server signs this certificate itself, for a first start or a test. Browsers warn about it. Desk phones can get [the server's authority](/docs/server/provisioning#let-phones-check-the-servers-certificate) with their settings. |
| ACME | NeoPBX gets and renews a certificate from Let's Encrypt or another ACME directory. |
| Upload | Upload a matching certificate chain and private key. Upload their replacements before expiry. |
| Files on the server | Point NeoPBX to the certificate and key files another tool maintains. NeoPBX rereads changed files. |

If the selected source cannot supply a valid certificate for the public host, NeoPBX keeps the previous certificate while it is valid or uses the self-signed one. Check the warning and the active certificate after changing a source.

## Enable direct HTTPS

Point DNS for your public name, such as pbx.example.com, at the server. The Docker installer enables HTTPS. For a native install, set `NEOPBX_HTTPS=on` and restart the server. Enter the matching public host and use the same host for the public console URL. The default HTTPS port is 443. Port 80 can redirect to HTTPS and answer ACME HTTP-01 challenges.

For ACME, choose HTTP-01 or TLS-ALPN-01 and make the corresponding port reachable by the certificate authority. Use the staging directory to check setup before ordering from Let's Encrypt's live directory.

## Renewal and warnings

NeoPBX renews an ACME certificate by itself. If the directory says when to renew, as Let's Encrypt does, NeoPBX follows it, also when certificates must be replaced early. Otherwise it renews with a third of the time left.

A certificate that ends soon shows on **Admin** → **Home**. Owners and system admins also get a mail 21 days, 7 days and 1 day before the end, and once it has ended. Set the first warning in the certificate settings. NeoPBX watches the certificate authority of your directory connection the same way.

The server's own certificate is signed by an authority the server keeps in its data folder. Phones that have this authority go on trusting the server when the certificate is renewed. An encrypted backup holds it. After a restore without it, or a move to a new server without a backup, the server has a new authority, and **Admin** → **Home** counts the phones that need to be set up once more.

If your server already used its own certificate before this version, it keeps that certificate for at least 30 days after the update and asks the phones to fetch the authority in that time. Leave them switched on. Grandstream GRP2610 to GRP2670, GXV33xx and GAC2570 phones hold one authority at a time and need the new one by hand after that.

Before you change to another source, read [what your phones need first](/docs/server/provisioning#let-phones-check-the-servers-certificate). Some refuse the server after the change.

## Use a reverse proxy or SIP over TLS

If a proxy terminates HTTPS, set `NEOPBX_HTTPS=off`, point the proxy at the plain HTTP listener, and pass WebSocket upgrades for the web caller. Configure trusted proxy addresses and set the public console address to the HTTPS address people use.

SIP over TLS uses the server's certificate even when a proxy handles HTTPS. Changing the SIP TLS listener requires an Asterisk restart. Renewing the certificate reloads the files for new connections.
