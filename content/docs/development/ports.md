---
title: Ports
description: The default ports for the console, reverse proxy and Asterisk in a Docker installation.
order: 2
icon: lan
related: /docs/server/asterisk, /docs/server/settings
---

The Docker containers use the host's network. The console, API and web caller use the same HTTP and HTTPS listeners. Asterisk uses its own ports for SIP, media and the local link to the server.

| Port | Protocol | What it carries | Setting |
|---|---|---|---|
| 3376 | TCP | Console and HTTP API. Managed Docker and native installs set `NEOPBX_PLAIN_HOST=127.0.0.1`, so it answers only on loopback. For a reverse proxy on another machine, set `NEOPBX_PLAIN_HOST` to the reachable local address. Only when `NEOPBX_PLAIN_HOST` is unset (as in the bare image) does it follow `NEOPBX_HOST`. | `NEOPBX_PORT`, `NEOPBX_PLAIN_HOST` and `NEOPBX_HOST` |
| 3377 | TCP | HTTPS for desk phones with device certificates. The installers set this port. | `NEOPBX_PROVISIONING_PORT` |
| 443 | TCP | HTTPS for the console, API, web caller and provisioning. | `NEOPBX_HTTPS_PORT` when NeoPBX serves HTTPS. |
| 443 | UDP | QUIC tunnel for remote site gateways (0 disables it; gateways fall back to WebSocket). | `NEOPBX_SITES_TUNNEL_PORT` |
| 80 | TCP | HTTP-01 challenges and redirection to HTTPS when NeoPBX serves HTTPS. | `NEOPBX_HTTP_PORT` |
| 5060 | UDP and TCP | SIP listener for Asterisk. | `NEOPBX_SIP_PORT` |
| 5061 | TCP | SIP over TLS, when enabled. | `NEOPBX_SIP_TLS_PORT` |
| 10082 to 10999 | UDP | Asterisk RTP range for audio and video. Do not include 10080, which browsers block and the installer rejects. | `NEOPBX_RTP_PORT_START` and `NEOPBX_RTP_PORT_END` |
| 4000 to 4999 | UDP | Asterisk's configured T.38 fax range. | Fixed. |
| 8088 | TCP | Asterisk HTTP and the Asterisk REST Interface (ARI) on loopback. | `NEOPBX_ASTERISK_ARI_URL` |
| 5038 | TCP | Asterisk manager interface (AMI) on the ARI host, reporting SIP attacks to the server (0 disables it). | `NEOPBX_ASTERISK_AMI_PORT` |
| 50000 to 50999 | UDP | Video meetings audio and video for browsers, when meetings are enabled. | `NEOPBX_MEETINGS_RTC_PORT_START` and `NEOPBX_MEETINGS_RTC_PORT_END` |
| 7881 | TCP | Video meetings media for browsers when UDP is blocked, when meetings are enabled. | `NEOPBX_MEETINGS_RTC_TCP_PORT` |
| 7880 | TCP | Meetings SFU HTTP API on loopback, when meetings are enabled. | `NEOPBX_MEETINGS_SFU_URL` |
| 3378 | TCP | Meetings SFU event listener on loopback, when meetings are enabled. | `NEOPBX_MEETINGS_EVENTS_PORT` |

## What stays inside

The server writes the loopback address into Asterisk's configuration so it can reach ARI (`8088`) and AMI (`5038`) on the same host. Keep ARI and AMI local. When [video meetings](/docs/web-caller/meetings#enable-the-meeting-service) are enabled, open only the public media ports (UDP 50000 to 50999 and TCP 7881) for browsers; keep the SFU HTTP (`7880`), event (`3378`), optional dial-in (`NEOPBX_MEETINGS_SIP_PORT`, default `5070`) and Valkey (`NEOPBX_MEETINGS_BUS_ADDRESS`, default `6390`, for dial-in and recording) listeners local. When you [put HTTPS in front of the console](/docs/getting-started/install#put-https-in-front-of-the-console), restrict direct access to the plain HTTP console port as well.
