---
title: neopbx certificates
description: 7 Befehle. Zertifikate für HTTPS und SIP über TLS auswählen, hochladen und über Let's Encrypt bestellen.
order: 5
quoted: true
---

Zertifikate für HTTPS und SIP über TLS auswählen, hochladen und über Let's Encrypt bestellen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx certificates --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx certificates order

Order a certificate from Let's Encrypt or the ACME directory now.

The order runs in the background; certificates status shows when it is done. Without --force it starts only when the certificate is missing, names another host or is due for renewal. The server renews by itself a third of the certificate's time before the end.

```text quoted
neopbx certificates order [flags]
```

| Flag | What it is |
|---|---|
| `--force` | order also when the certificate is not due |

Needs the permission server.config; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/certificates/acme/order`.

```bash quoted
neopbx certificates order
neopbx certificates order --force
```

## neopbx certificates self-signed

Make a new self-signed certificate for the public host.

It is used when the source is self_signed, and while no other source has a usable certificate.

```text quoted
neopbx certificates self-signed [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/certificates/self-signed`.

```bash quoted
neopbx certificates self-signed
```

## neopbx certificates settings

Change the public host name, the ACME account and directory, the certificate files or SIP over TLS.

Only the flags given change. An empty value removes the saved one, so the server's environment applies again. A new public host makes a new self-signed certificate and, with Let's Encrypt as the source, a new order.

```text quoted
neopbx certificates settings [flags]
```

| Flag | What it is |
|---|---|
| `--public-host PUBLIC_HOST` | the host name phones and browsers use, such as pbx.example.com |
| `--acme-email ACME_EMAIL` | mail address of the ACME account |
| `--acme-directory ACME_DIRECTORY` | letsencrypt, letsencrypt-staging or an https:// address |
| `--acme-challenge auto\|http-01\|tls-alpn-01` | which challenge to answer |
| `--cert-file CERT_FILE` | certificate file of the source files (absolute path) |
| `--key-file KEY_FILE` | key file of the source files (absolute path) |
| `--warn-days N` | days before the end that the certificate raises a warning, 0 never |
| `--sip-tls` | SIP over TLS with the certificate |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/certificates/settings`.

```bash quoted
neopbx certificates settings --public-host pbx.example.com --acme-email admin@example.com
```

## neopbx certificates status

Show the certificate in use, where it comes from and when it ends.

Also shows each source's certificate or why it cannot be used, the ACME state (the last order, the next try, the renewal date), the HTTPS listener and SIP over TLS. No answer holds a private key.

```text quoted
neopbx certificates status [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/certificates`.

```bash quoted
neopbx certificates status
neopbx certificates status --value active
```

## neopbx certificates upload

Upload a certificate with its chain and its private key, and use it.

The server checks that the key belongs to the certificate, puts the chain in order, and refuses a certificate that is not valid now or does not name the public host. On the server itself, neopbx local cert import reads the files directly.

```text quoted
neopbx certificates upload --certificate CERTIFICATE [flags]
```

| Flag | What it is |
|---|---|
| `--certificate CERTIFICATE` | the certificate and its chain in PEM (required) |
| `--private-key-stdin` | read the private key from standard input (its first line), so it stays out of the command line |
| `--private-key-fd N` | read the private key from the open file descriptor N, 3 or higher (its first line) |
| `--private-key PRIVATE_KEY` | the private key in PEM; prefer --private-key-stdin |
| `--use` | switch to it (default true) |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/certificates/upload`.

```text quoted
neopbx certificates upload --certificate "$(cat fullchain.pem)" --private-key-stdin < privkey.pem
```

## neopbx certificates use

Choose where the certificate comes from: acme, uploaded, files or self_signed.

A source without a usable certificate is refused. acme starts an order when there is no certificate from it yet; the certificate in use stays until the order is done.

```text quoted
neopbx certificates use --source acme|uploaded|files|self_signed [flags]
```

| Flag | What it is |
|---|---|
| `--source acme\|uploaded\|files\|self_signed` | the source (required) |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/certificates/source`.

```bash quoted
neopbx certificates use --source acme
```

## neopbx certificates use-now

Use the certificate that waits for desk phones now.

The server keeps its old certificate until every desk phone can check the new one. This puts the new one into use anyway. Phones that are not ready refuse the server until its authority is loaded on them.

```text quoted
neopbx certificates use-now [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/certificates/use-now`.

```bash quoted
neopbx certificates use-now
```
