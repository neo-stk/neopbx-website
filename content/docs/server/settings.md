---
title: Server settings and environment
description: Set server defaults in the console and look up the variables that control the server at startup.
order: 3
icon: settings
related: /docs/server/docker-maintenance, /docs/administration/sign-in
---

Open **Settings** → **Server** to change the server name, language, time zone and default formats and public console address. Only an owner changes the console address. The same page controls [multi-company mode](/docs/administration/departments#multi-company-mode).

Use [Appearance](/docs/server/appearance) for the look of the console, [Network](/docs/server/asterisk#change-the-call-network) for calls and [Sign-in](/docs/administration/sign-in) for sessions, lockout, the second factor and access to the console by address.

Use [Single sign-on and Directory](/docs/administration/identity) to configure sign-in through a provider or directory. Set up [Mail](/docs/server/mail) for password links and security notices.

## Where settings come from

The Docker setup passes `/opt/neopbx/.env` to the server. You can also give the server an env file with `NEOPBX_ENV_FILE`. Variables already set take precedence over that file, and server flags take precedence over the environment. Where a setting has a saved value in the database, that value wins over the startup default. That applies to items such as language, time zone, session limits and the Asterisk ports. A setting that only comes from the environment takes effect at the next start.

For a fresh env file, run the following command using the server binary.

```bash
neopbx-server env template
```

## Server environment variables

The table shows server defaults. For true and false settings, you can use `on` and `off` or `1` and `0`. The [command line](/docs/command-line/reference#environment) uses a separate set of variables for its connections.

### Listener, storage and console {#listener-storage-and-console}

| Variable | Default | What it does |
|---|---|---|
| `NEOPBX_ENV_FILE` | Empty | Loads a file of KEY=value lines. Already-set variables take precedence. |
| `NEOPBX_HOST` | `127.0.0.1` | Server bind address. The Docker image and installers default to 0.0.0.0. |
| `NEOPBX_PLAIN_HOST` | Empty | Bind address for plain HTTP on `NEOPBX_PORT`; follows `NEOPBX_HOST` when empty. Managed Docker and native installs set `127.0.0.1`. |
| `NEOPBX_PORT` | `3376` | Console and API plain HTTP port. |
| `NEOPBX_SITES_TUNNEL_PORT` | `443` | UDP port for the remote site gateways' QUIC tunnel (0 disables it; gateways fall back to WebSocket). |
| `NEOPBX_DATA_DIR` | `/var/lib/neopbx` | Data directory. When running as a regular user, the default is $XDG_DATA_HOME/neopbx or ~/.local/share/neopbx. |
| `NEOPBX_DATABASE_URL` | Empty | A PostgreSQL URL or a SQLite path. With no value, uses neopbx.db in the data directory. |
| `NEOPBX_LOG_FORMAT` | `text` | Log format. Set text or json. |
| `NEOPBX_LOG_LEVEL` | `info` | Minimum log level. Set error, warn, info or debug. |
| `NEOPBX_TRUST_PROXY` | `off` | Which reverse proxies may report the client address and scheme. Accepts on for one hop, a hop count, or named ranges such as loopback, IP addresses and CIDR ranges. |
| `NEOPBX_HSTS` | `off` | Send the Strict-Transport-Security header for requests identified as HTTPS. |
| `NEOPBX_CORS_ORIGINS` | Empty | Comma-separated origins that may call the API without cookies from another site. |
| `NEOPBX_WS_ALLOWED_ORIGINS` | Empty | Comma-separated origins that may open WebSockets in addition to the server's own origin. |
| `NEOPBX_BODY_LIMIT_BYTES` | `1048576` | Maximum JSON request body in bytes. A route can set its own limit. |
| `NEOPBX_SECRET` | Empty | Server secret. By default the server reads or creates the secret file in the data directory. |
| `NEOPBX_PUBLIC_URL` | Empty | Public console address used for mail links. It also sets the hostname for passkeys. |
| `NEOPBX_MAIL_SINK_DIR` | Empty | Write test mail to files in this folder instead of sending it. |
| `NEOPBX_WEB_UI_DIR` | Empty | Use a web app build on disk in place of the embedded console. |
| `NEOPBX_STATIC_DIR` | Empty | Use language and theme files on disk in place of the embedded files. |

### Language, time and metrics {#language-time-and-metrics}

| Variable | Default | What it does |
|---|---|---|
| `NEOPBX_DEFAULT_LANGUAGE` | `en` | Fallback console language. |
| `NEOPBX_TIMEZONE` | `UTC` | Server time zone as an IANA name. |
| `NEOPBX_TIMESYNC` | `on` | Check the clock against NTP. |
| `NEOPBX_NTP_SERVERS` | `pool.ntp.org, time.google.com, time.cloudflare.com` | Comma-separated NTP servers. |
| `NEOPBX_NTP_MAX_SKEW_MS` | `2000` | Maximum clock offset in milliseconds that counts as synced. |
| `NEOPBX_METRICS` | `on` | Serve Prometheus metrics at /metrics. |
| `NEOPBX_METRICS_PUBLIC` | `off` | Allow unauthenticated access to metrics. |
| `NEOPBX_METRICS_IP_ALLOWLIST` | Empty | Comma-separated addresses and networks allowed to read metrics without signing in. |
| `NEOPBX_METRICS_TOKEN` | Empty | Bearer token for the metrics endpoint. |
| `NEOPBX_METRICS_RUNTIME` | `on` | Include process and Go runtime metrics. |
| `NEOPBX_METRICS_HTTP` | `on` | Include HTTP request metrics. |
| `NEOPBX_METRICS_DB` | `on` | Include database connection metrics. |
| `NEOPBX_METRICS_AUTH` | `on` | Include sign-in metrics. |
| `NEOPBX_METRICS_EVENTS` | `on` | Include server event metrics. |
| `NEOPBX_METRICS_JOBS` | `on` | Include background job metrics. |
| `NEOPBX_METRICS_ASTERISK` | `on` | Include metrics for the Asterisk connection. |

### Sign-in and request limits {#sign-in-and-request-limits}

| Variable | Default | What it does |
|---|---|---|
| `NEOPBX_RATE_LIMIT_API` | `300` | API requests per minute and address without a sign-in. |
| `NEOPBX_RATE_LIMIT_READ` | `600` | Reads per minute per signed-in account. |
| `NEOPBX_RATE_LIMIT_WRITE` | `120` | Writes per minute per signed-in account. |
| `NEOPBX_RATE_LIMIT_LOGIN` | `10` | Sign-in attempts per 15 minutes and address. |
| `NEOPBX_SESSION_IDLE_SECONDS` | `1800` | Ordinary session idle limit in seconds. Zero disables it. |
| `NEOPBX_SESSION_MAX_SECONDS` | `43200` | Maximum age in seconds of an ordinary session. Zero disables it. |
| `NEOPBX_REMEMBER_ME_SECONDS` | `2592000` | Maximum age in seconds with Remember me. |
| `NEOPBX_SESSIONS_PER_ACCOUNT` | `10` | Maximum simultaneous sessions per account. |
| `NEOPBX_LOGIN_MAX_FAILURES` | `10` | Failed attempts before an account is locked for the source address. |
| `NEOPBX_LOGIN_LOCKOUT_SECONDS` | `900` | Lockout length and window for counting failures, in seconds. |
| `NEOPBX_ADDRESS_MAX_FAILURES` | `30` | Failed attempts before the source address is blocked for all accounts. |

### Asterisk and media {#asterisk-and-media}

| Variable | Default | What it does |
|---|---|---|
| `NEOPBX_ASTERISK` | `on` | Connect to Asterisk. Use off for a console-only test server. |
| `NEOPBX_ASTERISK_CONFIG_DIR` | `/etc/asterisk` | Configuration directory that the server writes and Asterisk reads. |
| `NEOPBX_ASTERISK_ARI_URL` | `http://127.0.0.1:8088` | Loopback HTTP address of Asterisk's ARI listener. |
| `NEOPBX_ASTERISK_AMI_PORT` | `5038` | TCP port of Asterisk's manager interface (AMI) on the ARI host (0 disables it). |
| `NEOPBX_ASTERISK_SPOOL_DIR` | `/var/spool/asterisk` | Spool directory shared with Asterisk. |
| `NEOPBX_ASTERISK_CONTROL` | `/run/asterisk/asterisk.ctl` | Control socket for reloading and restarting Asterisk. |
| `NEOPBX_SIP_PORT` | `5060` | UDP and TCP port for SIP. |
| `NEOPBX_SIP_TLS_PORT` | `5061` | Port reserved for SIP over TLS. |
| `NEOPBX_RTP_PORT_START` | `10082` | First UDP port for RTP (must not include 10080). |
| `NEOPBX_RTP_PORT_END` | `10999` | Last UDP port for RTP. The default range is enough for about 229 calls at once. A higher last port allows more. |
| `NEOPBX_EXTERNAL_ADDRESS` | Empty | Public address or hostname for phones outside the local networks. |
| `NEOPBX_LOCAL_NETWORKS` | Empty | Comma-separated CIDR networks for phones that reach Asterisk directly. |

## The clock

Call records, certificates and sign-in codes need the right time. NeoPBX compares the server's clock with a time server every hour. A clock that is more than two seconds off shows on **Admin** → **Home** and is mailed to owners and system admins. Under **Settings** → **Backup and updates** → **More system settings** you see the last check. When no time server answers, NeoPBX takes the operating system's word that the clock is right.
