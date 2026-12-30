---
title: Servereinstellungen und Umgebung
description: Ändere Standardwerte in der Konsole und schlage die Umgebungsvariablen für den Serverstart nach.
order: 3
---

Öffne **Einstellungen** → **Server**, um Servername, Sprache, Zeitzone, Standardformate und die öffentliche Konsolenadresse zu ändern. Die Konsolenadresse ändert nur ein Inhaber. Auf derselben Seite stellst du den [Mehrfirmenbetrieb](/docs/administration/departments#multi-company-mode) ein.

Unter [Darstellung](/docs/server/appearance) änderst du das Aussehen der Konsole, unter [Netzwerk](/docs/server/asterisk#change-the-call-network) die Einstellungen für Anrufe. Unter [Anmeldung](/docs/administration/sign-in) findest du Sitzungen, Sperre, zweiten Faktor und den Zugang zur Konsole nach Adresse.

Unter [Single Sign-on und Verzeichnisdienst](/docs/administration/identity) richtest du die Anmeldung über einen Anbieter oder Verzeichnisdienst ein. Richte [Mail](/docs/server/mail) für Passwortlinks und Sicherheitshinweise ein.

## Woher die Einstellungen kommen {#where-settings-come-from}

Die Docker-Installation gibt `/opt/neopbx/.env` an den Server weiter. Du kannst dem Server auch über `NEOPBX_ENV_FILE` eine Datei übergeben. Bereits gesetzte Variablen haben Vorrang vor dieser Datei. Die Flags des Servers haben Vorrang vor der Umgebung. Wo ein Wert in der Datenbank gespeichert ist, gilt dieser vor dem Standardwert beim Start. Das betrifft zum Beispiel Sprache, Zeitzone, Sitzungsgrenzen und die Asterisk-Ports. Eine Einstellung, die nur aus der Umgebung kommt, greift beim nächsten Start.

Für eine Vorlage für die Umgebungsdatei nutze den folgenden Befehl mit dem Serverprogramm.

```bash
neopbx-server env template
```

## Umgebungsvariablen des Servers {#server-environment-variables}

Die Tabelle zeigt die Standardwerte des Servers. Für Ein und Aus kannst du `on` und `off` oder `1` und `0` verwenden. Die [Kommandozeile](/docs/command-line/reference#environment) nutzt eigene Variablen für ihre Verbindungen.

### Adresse, Speicher und Konsole {#listener-storage-and-console}

| Variable | Standard | Wirkung |
|---|---|---|
| `NEOPBX_ENV_FILE` | Leer | Lädt eine Datei mit Zeilen der Form KEY=value. Bereits gesetzte Variablen haben Vorrang. |
| `NEOPBX_HOST` | `127.0.0.1` | Bind-Adresse des Servers. Im Docker-Image und in den Installationsskripten gilt standardmäßig 0.0.0.0. |
| `NEOPBX_PLAIN_HOST` | Leer | Bind-Adresse für einfaches HTTP auf `NEOPBX_PORT`; folgt ohne Wert `NEOPBX_HOST`. Verwaltete Docker- und native Installationen setzen `127.0.0.1`. |
| `NEOPBX_PORT` | `3376` | HTTP-Port für Konsole und API. |
| `NEOPBX_SITES_TUNNEL_PORT` | `443` | UDP-Port für den QUIC-Tunnel entfernter Standort-Gateways (0 schaltet ihn aus; Gateways nutzen dann WebSocket). |
| `NEOPBX_DATA_DIR` | `/var/lib/neopbx` | Datenverzeichnis. Für normale Benutzer gilt standardmäßig $XDG_DATA_HOME/neopbx oder ~/.local/share/neopbx. |
| `NEOPBX_DATABASE_URL` | Leer | Eine PostgreSQL-URL oder der Pfad zur SQLite-Datei. Ohne Wert nutzt der Server neopbx.db im Datenverzeichnis. |
| `NEOPBX_LOG_FORMAT` | `text` | Protokollformat. Verwende text oder json. |
| `NEOPBX_LOG_LEVEL` | `info` | Niedrigste Protokollstufe. Verwende error, warn, info oder debug. |
| `NEOPBX_TRUST_PROXY` | `off` | Welche Reverse Proxys Client-Adresse und Protokoll melden dürfen. Setze on für einen Proxy, eine Anzahl von Proxys oder Bereiche wie loopback, IP-Adressen und CIDR-Netze. |
| `NEOPBX_HSTS` | `off` | Sendet den Header Strict-Transport-Security für Anfragen, die als HTTPS erkannt wurden. |
| `NEOPBX_CORS_ORIGINS` | Leer | Kommagetrennte Origins, die die API von einer anderen Website ohne Cookies aufrufen dürfen. |
| `NEOPBX_WS_ALLOWED_ORIGINS` | Leer | Kommagetrennte Origins, die zusätzlich zum Server selbst WebSockets öffnen dürfen. |
| `NEOPBX_BODY_LIMIT_BYTES` | `1048576` | Größte JSON-Anfrage in Byte. Einzelne Routen können eigene Grenzen setzen. |
| `NEOPBX_SECRET` | Leer | Servergeheimnis. Standardmäßig liest oder erstellt der Server die Datei secret im Datenverzeichnis. |
| `NEOPBX_PUBLIC_URL` | Leer | Öffentliche Adresse der Konsole, an die Links in Mails führen. Sie legt auch den Hostnamen für Passkeys fest. |
| `NEOPBX_MAIL_SINK_DIR` | Leer | Schreibt Testmails in Dateien in diesem Ordner, statt sie zu verschicken. |
| `NEOPBX_WEB_UI_DIR` | Leer | Verwendet einen Build der Web-App auf der Festplatte anstelle der eingebetteten Konsole. |
| `NEOPBX_STATIC_DIR` | Leer | Verwendet Sprach- und Designdateien auf der Festplatte anstelle der eingebetteten Dateien. |

### Sprache, Uhrzeit und Metriken {#language-time-and-metrics}

| Variable | Standard | Wirkung |
|---|---|---|
| `NEOPBX_DEFAULT_LANGUAGE` | `en` | Ersatzsprache der Konsole. |
| `NEOPBX_TIMEZONE` | `UTC` | Zeitzone des Servers als IANA-Name. |
| `NEOPBX_TIMESYNC` | `on` | Prüft die Uhr per NTP. |
| `NEOPBX_NTP_SERVERS` | `pool.ntp.org, time.google.com, time.cloudflare.com` | Kommagetrennte NTP-Server. |
| `NEOPBX_NTP_MAX_SKEW_MS` | `2000` | Größte Abweichung in Millisekunden, bei der die Uhr noch als synchron gilt. |
| `NEOPBX_METRICS` | `on` | Stellt Prometheus-Metriken unter /metrics bereit. |
| `NEOPBX_METRICS_PUBLIC` | `off` | Erlaubt Zugriff auf Metriken ohne Anmeldung. |
| `NEOPBX_METRICS_IP_ALLOWLIST` | Leer | Kommagetrennte Adressen und Netze, die Metriken ohne Anmeldung lesen dürfen. |
| `NEOPBX_METRICS_TOKEN` | Leer | Bearer-Token für den Metrik-Endpunkt. |
| `NEOPBX_METRICS_RUNTIME` | `on` | Nimmt Metriken zum Prozess und zur Go-Laufzeit auf. |
| `NEOPBX_METRICS_HTTP` | `on` | Nimmt Metriken zu HTTP-Anfragen auf. |
| `NEOPBX_METRICS_DB` | `on` | Nimmt Metriken zu Datenbankverbindungen auf. |
| `NEOPBX_METRICS_AUTH` | `on` | Nimmt Metriken zur Anmeldung auf. |
| `NEOPBX_METRICS_EVENTS` | `on` | Nimmt Metriken zu Serverereignissen auf. |
| `NEOPBX_METRICS_JOBS` | `on` | Nimmt Metriken zu Hintergrundaufgaben auf. |
| `NEOPBX_METRICS_ASTERISK` | `on` | Nimmt Metriken zur Verbindung mit Asterisk auf. |

### Anmeldung und Anfragegrenzen {#sign-in-and-request-limits}

| Variable | Standard | Wirkung |
|---|---|---|
| `NEOPBX_RATE_LIMIT_API` | `300` | API-Anfragen pro Minute und Adresse ohne Anmeldung. |
| `NEOPBX_RATE_LIMIT_READ` | `600` | Leseanfragen pro Minute und angemeldetem Konto. |
| `NEOPBX_RATE_LIMIT_WRITE` | `120` | Schreibanfragen pro Minute und angemeldetem Konto. |
| `NEOPBX_RATE_LIMIT_LOGIN` | `10` | Anmeldeversuche pro 15 Minuten und Adresse. |
| `NEOPBX_SESSION_IDLE_SECONDS` | `1800` | Leerlaufgrenze normaler Sitzungen in Sekunden. Null schaltet sie aus. |
| `NEOPBX_SESSION_MAX_SECONDS` | `43200` | Höchstdauer einer normalen Sitzung in Sekunden. Null schaltet die Grenze aus. |
| `NEOPBX_REMEMBER_ME_SECONDS` | `2592000` | Höchstdauer der Sitzung in Sekunden bei Angemeldet bleiben. |
| `NEOPBX_SESSIONS_PER_ACCOUNT` | `10` | Höchste Zahl gleichzeitiger Sitzungen pro Konto. |
| `NEOPBX_LOGIN_MAX_FAILURES` | `10` | Fehlversuche bis zur Sperre eines Kontos für die Quelladresse. |
| `NEOPBX_LOGIN_LOCKOUT_SECONDS` | `900` | Dauer der Sperre und Zeitraum für die Zählung der Fehlversuche in Sekunden. |
| `NEOPBX_ADDRESS_MAX_FAILURES` | `30` | Fehlversuche bis zur Sperre der Quelladresse für alle Konten. |

### Asterisk und Medien {#asterisk-and-media}

| Variable | Standard | Wirkung |
|---|---|---|
| `NEOPBX_ASTERISK` | `on` | Verbindet den Server mit Asterisk. Verwende off für einen Testserver nur mit Konsole. |
| `NEOPBX_ASTERISK_CONFIG_DIR` | `/etc/asterisk` | Konfigurationsverzeichnis, das der Server schreibt und Asterisk liest. |
| `NEOPBX_ASTERISK_ARI_URL` | `http://127.0.0.1:8088` | Lokale HTTP-Adresse des ARI-Ports von Asterisk. |
| `NEOPBX_ASTERISK_AMI_PORT` | `5038` | TCP-Port des Asterisk Manager Interface (AMI) auf dem ARI-Host (0 schaltet es aus). |
| `NEOPBX_ASTERISK_SPOOL_DIR` | `/var/spool/asterisk` | Gemeinsamer Spool-Ordner mit Asterisk. |
| `NEOPBX_ASTERISK_CONTROL` | `/run/asterisk/asterisk.ctl` | Steuersocket zum Neuladen und Neustarten von Asterisk. |
| `NEOPBX_SIP_PORT` | `5060` | UDP- und TCP-Port für SIP. |
| `NEOPBX_SIP_TLS_PORT` | `5061` | Vorgesehener Port für SIP über TLS. |
| `NEOPBX_RTP_PORT_START` | `10082` | Erster UDP-Port für RTP (darf 10080 nicht enthalten). |
| `NEOPBX_RTP_PORT_END` | `10999` | Letzter UDP-Port für RTP. Der voreingestellte Bereich reicht für rund 229 Anrufe gleichzeitig. Mit einem höheren letzten Port gehen mehr. |
| `NEOPBX_EXTERNAL_ADDRESS` | Leer | Öffentliche Adresse oder Hostname für Telefone außerhalb der lokalen Netze. |
| `NEOPBX_LOCAL_NETWORKS` | Leer | Kommagetrennte CIDR-Netze für Telefone, die Asterisk direkt erreichen. |

## Die Uhr {#the-clock}

Anruflisten, Zertifikate und Anmeldecodes brauchen die richtige Zeit. NeoPBX vergleicht die Uhr des Servers jede Stunde mit einem Zeitserver. Weicht sie mehr als zwei Sekunden ab, steht das unter **Admin** → **Start**, und Inhaber und Systemadministratoren bekommen eine Mail. Die letzte Prüfung siehst du unter **Einstellungen** → **Sicherung und Updates** → **Weitere Systemeinstellungen**. Antwortet kein Zeitserver, verlässt sich NeoPBX darauf, dass das Betriebssystem die Uhr als richtig meldet.
