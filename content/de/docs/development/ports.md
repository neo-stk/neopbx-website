---
title: Ports
description: Die Standardports für Konsole, Reverse Proxy und Asterisk in einer Docker-Installation.
order: 2
---

Die Docker-Container nutzen das Netz des Hosts. Konsole, API und Web-Telefon verwenden dieselben HTTP- und HTTPS-Listener. Asterisk hat eigene Ports für SIP, Medien und die lokale Verbindung zum Server.

| Port | Protokoll | Was darüber läuft | Einstellung |
|---|---|---|---|
| 3376 | TCP | Konsole und HTTP-API. Verwaltete Docker- und native Installationen setzen `NEOPBX_PLAIN_HOST=127.0.0.1`, sodass der Port nur lokal auf Loopback antwortet. Für einen Reverse Proxy auf einem anderen Rechner setze `NEOPBX_PLAIN_HOST` auf die erreichbare lokale Adresse. Nur wenn `NEOPBX_PLAIN_HOST` leer ist (wie im reinen Image), folgt er `NEOPBX_HOST`. | `NEOPBX_PORT`, `NEOPBX_PLAIN_HOST` und `NEOPBX_HOST` |
| 3377 | TCP | HTTPS für Tischtelefone mit Gerätezertifikat. Die Installationsskripte setzen diesen Port. | `NEOPBX_PROVISIONING_PORT` |
| 443 | TCP | HTTPS für Konsole, API, Web-Telefon und Provisionierung. | `NEOPBX_HTTPS_PORT`, wenn NeoPBX HTTPS bereitstellt. |
| 443 | UDP | QUIC-Tunnel für Gateways entfernter Standorte (0 schaltet ihn aus; Gateways nutzen dann WebSocket). | `NEOPBX_SITES_TUNNEL_PORT` |
| 80 | TCP | HTTP-01-Anfragen und Weiterleitung auf HTTPS, wenn NeoPBX HTTPS bereitstellt. | `NEOPBX_HTTP_PORT` |
| 5060 | UDP und TCP | SIP-Port von Asterisk. | `NEOPBX_SIP_PORT` |
| 5061 | TCP | SIP über TLS, wenn eingeschaltet. | `NEOPBX_SIP_TLS_PORT` |
| 10082 bis 10999 | UDP | RTP-Bereich von Asterisk für Audio und Video. Port 10080 darf nicht enthalten sein, da Browser ihn sperren und das Installationsskript ihn ablehnt. | `NEOPBX_RTP_PORT_START` und `NEOPBX_RTP_PORT_END` |
| 4000 bis 4999 | UDP | Eingestellter Bereich für T.38-Fax in Asterisk. | Fest. |
| 8088 | TCP | HTTP und Asterisk REST Interface (ARI) auf der Loopback-Adresse. | `NEOPBX_ASTERISK_ARI_URL` |
| 5038 | TCP | Asterisk Manager Interface (AMI) auf dem ARI-Host, das SIP-Angriffe an den Server meldet (0 schaltet es aus). | `NEOPBX_ASTERISK_AMI_PORT` |
| 50000 bis 50999 | UDP | Audio und Video für Video-Meetings im Browser, wenn Meetings eingeschaltet sind. | `NEOPBX_MEETINGS_RTC_PORT_START` und `NEOPBX_MEETINGS_RTC_PORT_END` |
| 7881 | TCP | Medien-Fallback für Video-Meetings im Browser bei gesperrtem UDP, wenn Meetings eingeschaltet sind. | `NEOPBX_MEETINGS_RTC_TCP_PORT` |
| 7880 | TCP | HTTP-API des Meeting-SFU auf Loopback, wenn Meetings eingeschaltet sind. | `NEOPBX_MEETINGS_SFU_URL` |
| 3378 | TCP | Ereignis-Listener des Meeting-SFU auf Loopback, wenn Meetings eingeschaltet sind. | `NEOPBX_MEETINGS_EVENTS_PORT` |

## Was drinnen bleibt {#what-stays-inside}

Der Server schreibt die Loopback-Adresse in die Asterisk-Konfiguration, damit er ARI (`8088`) und AMI (`5038`) auf demselben Host erreicht. Belasse ARI und AMI lokal. Wenn [Video-Meetings](/docs/web-caller/meetings#enable-the-meeting-service) eingeschaltet sind, öffne für Browser nur die öffentlichen Medienports (UDP 50000 bis 50999 und TCP 7881). Belasse die SFU-HTTP-API (`7880`), den Ereignisport (`3378`) sowie die optionalen Ports für Telefoneinwahl (`NEOPBX_MEETINGS_SIP_PORT`, Standard `5070`) und Valkey (`NEOPBX_MEETINGS_BUS_ADDRESS`, Standard `6390`, für Einwahl und Aufzeichnung) lokal. Wenn du [HTTPS für die Konsole einrichtest](/docs/getting-started/install#put-https-in-front-of-the-console), beschränke auch den direkten Zugriff auf den HTTP-Port der Konsole.
