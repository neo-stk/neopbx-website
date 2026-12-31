---
title: Certificates and HTTPS
description: Choose a certificate source for HTTPS and SIP over TLS and configure direct HTTPS or a proxy.
order: 9
icon: verified_user
---

NeoPBX uses its certificate for the built-in HTTPS listener and for SIP over TLS in Asterisk. Open **Settings** → **Network and certificates** to see which certificate is in use, its names and when it expires.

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

Point DNS for your public name, such as pbx.example.com, at the server. The Docker installer enables HTTPS. For a native install, set `NEOPBX_HTTPS=on` and restart the server. Enter the matching public host and use the same host for the public console URL. The default HTTPS port is 443. Port 80 can redirect to HTTPS and answer ACME HTTP-01 challenges. Only an owner changes the certificate's host name.

Once the console address starts with https, open the console and the web caller only there. On a page opened over plain HTTP at the same name, live updates and calls don't connect.

For ACME, choose HTTP-01 or TLS-ALPN-01 and make the corresponding port reachable by the certificate authority. Use the staging directory to check setup before ordering from Let's Encrypt's live directory.

## Renewal and warnings

NeoPBX renews an ACME certificate by itself. If the directory says when to renew, as Let's Encrypt does, NeoPBX follows it, also when certificates must be replaced early. Otherwise it renews with a third of the time left.

A certificate that ends soon shows on **Admin** → **Home**. Owners and system admins also get a mail 21 days, 7 days and 1 day before the end, and once it has ended. Set the first warning in the certificate settings. NeoPBX watches the certificate authority of your directory connection the same way.

The server's own certificate is signed by an authority the server keeps in its data folder. Phones that have this authority go on trusting the server when the certificate is renewed. An encrypted backup holds it. After a restore without it, or a move to a new server without a backup, the server has a new authority, and **Admin** → **Home** counts the phones that need to be set up once more.

## When desk phones need time for a new certificate

A desk phone refuses a server whose certificate it cannot check. So a certificate from another authority, or one without the host name your phones use, waits after you choose, upload or order it. NeoPBX goes on with the old one, also for browsers and apps, hands the phones what they need for the new one and asks them to fetch it. As soon as every phone is ready, the new certificate comes into use by itself. Leave the phones switched on during that time. An ordinary renewal does not wait.

**Settings** → **Network and certificates** lists the phones that are not ready, the reason and when each last fetched its settings, and says on which day the new certificate comes into use at the latest. **Admin** → **Home** counts them.

| Reason | What to do |
|---|---|
| Has not fetched the new authority yet | Switch the phone on, or restart it. NeoPBX asks it once a day. |
| Holds only one authority | Go ahead, then load the new authority on the phone by hand. This applies to Panasonic, Snom C520 and Grandstream GAC2570. |
| Cannot get the authority from NeoPBX | Load it on the phone by hand, then go ahead. |
| Still uses a host name the new certificate does not name | Order or upload a certificate that names both host names. NeoPBX does this by itself for its own certificate and for ACME, as long as the old name still leads to the server. |

**Use it now** puts the new certificate into use without waiting. The phones on the list then refuse the server until you load the authority on them. Without it, the new certificate takes over an hour before the old one ends, whether the phones are ready or not.

## Use a reverse proxy or SIP over TLS

If a proxy terminates HTTPS, set `NEOPBX_HTTPS=off`, point the proxy at the plain HTTP listener, and pass WebSocket upgrades for the web caller. Configure trusted proxy addresses and set the public console address to the HTTPS address people use.

SIP over TLS uses the server's certificate even when a proxy handles HTTPS. Changing the SIP TLS listener requires an Asterisk restart. Renewing the certificate reloads the files for new connections.
