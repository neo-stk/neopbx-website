---
title: Befehlsreferenz
description: Alle Befehle der Kommandozeile neopbx nach Gruppen, die Flags, die jeder Befehl kennt, ihre Umgebungsvariablen und ihre Exit-Codes.
order: 9
fold: true
quoted: true
---

Schlage 808 Befehle in 81 Gruppen nach. Jede Gruppe listet Argumente, Flags, nötige Berechtigungen und API-Routen. Unter [Installieren und anmelden](/docs/command-line/use-the-cli) findest du den Einstieg.

Die Befehlsbeschreibungen stehen auf Englisch, so wie die Kommandozeile sie mit `--help` zeigt.

## Gruppen {#groups}

| Gruppe | Zweck | Befehle |
|---|---|---|
| [account](/docs/command-line/reference/account) | Das Konto, mit dem dein Token arbeitet. | 5 |
| [api-tokens](/docs/command-line/reference/api-tokens) | API-Token für Skripte und die Kommandozeile. | 3 |
| [audit](/docs/command-line/reference/audit) | Wer wann, wo und wie etwas geändert hat. | 1 |
| [call-flows](/docs/command-line/reference/call-flows) | Anrufabläufe entwerfen, veröffentlichen und testen. | 24 |
| [certificates](/docs/command-line/reference/certificates) | Zertifikate für HTTPS und SIP über TLS auswählen, hochladen und über Let's Encrypt bestellen. | 7 |
| [departments](/docs/command-line/reference/departments) | Abteilungen, ihre Mitglieder und deren Rollen. | 10 |
| [ldap](/docs/command-line/reference/ldap) | Anmeldung über LDAP oder Active Directory und Test der Verbindung. | 4 |
| [notifications](/docs/command-line/reference/notifications) | Benachrichtigungen für das Konto deines Tokens. | 3 |
| [oidc](/docs/command-line/reference/oidc) | Anmeldung über OpenID-Connect-Anbieter und ihre Einstellungen. | 11 |
| [panel-access](/docs/command-line/reference/panel-access) | Lesen und Ändern in einzelnen Bereichen der Konsole. | 4 |
| [pbx](/docs/command-line/reference/pbx) | Die Verbindung zu Asterisk, ihre Konfiguration und der Neustart. | 4 |
| [roles](/docs/command-line/reference/roles) | Vorgegebene und eigene Rollen mit ihren Berechtigungen. | 7 |
| [server](/docs/command-line/reference/server) | Der Server selbst: ob er läuft, seine Version, die Beschreibung seiner API, seine Sprachen und seine Metriken. | 8 |
| [sessions](/docs/command-line/reference/sessions) | Die Browser, in denen ein Konto angemeldet ist. | 4 |
| [settings](/docs/command-line/reference/settings) | Allgemeine Einstellungen, Netzwerk, Darstellung, Anmeldung und Mail. | 18 |
| [users](/docs/command-line/reference/users) | Konten anlegen, bearbeiten, deaktivieren und löschen sowie Systemrollen ändern. | 31 |
| [backups](/docs/command-line/reference/backups) | Sicherungen erstellen, herunterladen und wiederherstellen sowie Zeitplan und Ziele verwalten. | 16 |
| [phones](/docs/command-line/reference/phones) | Tischtelefone provisionieren, Konfiguration und Abrufe prüfen, Telefone neu starten und Modelle nachschlagen. | 26 |
| [announcements](/docs/command-line/reference/announcements) | Eigene Ansagen: benannte Aufnahmen für Warteschlangen, Menüs, Anrufabläufe und Feiertage. | 8 |
| [prompt-sets](/docs/command-line/reference/prompt-sets) | Ansagensätze für eigene Aufnahmen anlegen und verwalten. | 5 |
| [prompts](/docs/command-line/reference/prompts) | Ansagen und Soundpakete finden, abspielen und mit Aufnahmen ersetzen. | 12 |
| [extensions](/docs/command-line/reference/extensions) | Nebenstellen mit ihren internen Nummern, Abteilungen und Konten. | 9 |
| [devices](/docs/command-line/reference/devices) | Telefone, Web-Clients und Apps einer Nebenstelle, jeweils mit eigener SIP-Anmeldung. | 12 |
| [numbers](/docs/command-line/reference/numbers) | Freie und belegte interne Nummern. | 4 |
| [trunks](/docs/command-line/reference/trunks) | SIP-Trunks, Anbietervorlagen und die Freigabe von Trunks für Abteilungen. | 14 |
| [dids](/docs/command-line/reference/dids) | Rufnummern (DIDs) der Anbieter und die Ziele ihrer eingehenden Anrufe. | 9 |
| [call-rules](/docs/command-line/reference/call-rules) | Regeln für eingehende und ausgehende Anrufe, gesperrte Nummern und Bereiche sowie Testläufe für Rufnummern. | 19 |
| [emergency](/docs/command-line/reference/emergency) | Der Notrufweg und die Telefonie-Einstellungen für Land, Ortsvorwahl und Aufbewahrung der Anrufliste. | 12 |
| [calls](/docs/command-line/reference/calls) | Die Anrufliste, laufende Anrufe und Befehle zum Starten und Beenden von Anrufen. | 25 |
| [queues](/docs/command-line/reference/queues) | Warteschlangen mit ihren Einstellungen, Agenten und aktuellen Anrufen. | 18 |
| [security](/docs/command-line/reference/security) | Adressen sperren oder erlauben, automatische Sperren und Grenzen für externe Anrufe einstellen. | 23 |
| [ring-groups](/docs/command-line/reference/ring-groups) | Interne Nummern, die mehrere Nebenstellen nach einer Strategie klingeln lassen. | 5 |
| [paging-groups](/docs/command-line/reference/paging-groups) | Nummern, die Durchsagen über die Telefone einer Gruppe abspielen. | 5 |
| [intercom](/docs/command-line/reference/intercom) | Wahlcode und erlaubte Anrufer für Intercom. | 2 |
| [statuses](/docs/command-line/reference/statuses) | Status von Nebenstellen mit Nachricht und optionaler Dauer. | 6 |
| [forwarding](/docs/command-line/reference/forwarding) | Weiterleitungen je Status für unbeantwortete und besetzte Anrufe sowie nicht registrierte Geräte, Ausnahmen und Zeitpläne. | 11 |
| [dial-codes](/docs/command-line/reference/dial-codes) | Wahlcodes, mit denen Telefone Funktionen aufrufen. | 2 |
| [presence](/docs/command-line/reference/presence) | Besetztlampen und Präsenz der Nebenstellen. | 2 |
| [office-hours](/docs/command-line/reference/office-hours) | Bürozeiten, Pausen und Feiertage verwalten und den aktuellen Zustand von Hand ändern. | 10 |
| [ivr-menus](/docs/command-line/reference/ivr-menus) | Sprachmenüs der digitalen Rezeption mit Begrüßungen, Tasten und Bürozeiten. | 8 |
| [parking](/docs/command-line/reference/parking) | Parkplätze und Wahlcodes verwalten, Anrufe parken und zurückholen. | 10 |
| [conferences](/docs/command-line/reference/conferences) | Telefonkonferenzen und ihre Teilnehmer verwalten. | 16 |
| [doors](/docs/command-line/reference/doors) | Türstationen: wer die Tür im Gespräch öffnen darf, der Code zum Öffnen und die Kamera. | 5 |
| [hot-desking](/docs/command-line/reference/hot-desking) | Tischtelefone teilen und Nebenstellen dort an- und abmelden. | 10 |
| [phonebook](/docs/command-line/reference/phonebook) | Einträge im persönlichen Telefonbuch und im Firmentelefonbuch, Import und Export. | 11 |
| [webcaller](/docs/command-line/reference/webcaller) | Das Web-Telefon, die für Push registrierten Browser und die Push-Einstellungen. | 7 |
| [my-devices](/docs/command-line/reference/my-devices) | Deine eigenen Geräte: die Browser, Desktop-Apps und Telefon-Apps, mit denen du telefonierst, und die Tischtelefone deiner Nebenstelle. | 3 |
| [my-calls](/docs/command-line/reference/my-calls) | Deine laufenden Anrufe auf all deinen Geräten und das Verschieben eines Anrufs auf ein anderes deiner Geräte. | 8 |
| [queue-missed](/docs/command-line/reference/queue-missed) | Verpasste Anrufe von Warteschlangen nachverfolgen und als erledigt markieren. | 2 |
| [recordings](/docs/command-line/reference/recordings) | Gesprächsaufzeichnungen abspielen, herunterladen und löschen. | 9 |
| [recording-rules](/docs/command-line/reference/recording-rules) | Aufzeichnungsregeln mit Hinweisen und Aufbewahrung festlegen. | 5 |
| [speech](/docs/command-line/reference/speech) | Transkripte, Zusammenfassungen und die Sprach-Engines: die lokale Engine und ein OpenAI-kompatibler Dienst. | 15 |
| [voicemail](/docs/command-line/reference/voicemail) | Mailboxen, Nachrichten, Ansagen und Abhöreinstellungen verwalten. | 23 |
| [meetings](/docs/command-line/reference/meetings) | Videokonferenzen, persönliche Räume und Aufnahmen verwalten. | 20 |
| [webhooks](/docs/command-line/reference/webhooks) | Webhooks und ihre Zustellungen verwalten. | 10 |
| [events](/docs/command-line/reference/events) | Ereignisse für Webhooks und den Ereignis-Socket nachschlagen. | 1 |
| [route-points](/docs/command-line/reference/route-points) | Routingpunkte verwalten und wartende Anrufe weiterleiten. | 8 |
| [monitor](/docs/command-line/reference/monitor) | Gespräche mithören, flüstern und sich zuschalten. | 6 |
| [supervisor](/docs/command-line/reference/supervisor) | Warteschlangen, Agenten und wartende Anrufer im Monitor sehen. | 5 |
| [wallboards](/docs/command-line/reference/wallboards) | Wallboards und ihre Kiosk-Links verwalten. | 8 |
| [switchboard](/docs/command-line/reference/switchboard) | Nebenstellen und wartende Anrufe in der Vermittlung sehen. | 1 |
| [bridges](/docs/command-line/reference/bridges) | Telefonanlagen verbinden und Rufnummernbereiche freigeben. | 9 |
| [sites](/docs/command-line/reference/sites) | Standorte und ihre Gateway-Verbindungen verwalten. | 16 |
| [media](/docs/command-line/reference/media) | Codecs, Medienverschlüsselung, NAT und Ländertöne einstellen. | 8 |
| [music](/docs/command-line/reference/music) | Wartemusik und ihre Zuordnung zu Abteilungen verwalten. | 11 |
| [fax](/docs/command-line/reference/fax) | Faxpostfächer verwalten, Faxe senden und empfangen und die Faxerkennung einstellen. | 41 |
| [reports](/docs/command-line/reference/reports) | Berichte zu Anrufen, Warteschlangen, Gruppen und Agenten anzeigen und exportieren. | 4 |
| [report-schedules](/docs/command-line/reference/report-schedules) | Berichte nach Zeitplan per Mail verschicken. | 7 |
| [event-log](/docs/command-line/reference/event-log) | Ereignisse nachschlagen und die Aufbewahrung der Protokolle einstellen. | 4 |
| [call-records](/docs/command-line/reference/call-records) | Datensätze beendeter Anrufe in eine Datei oder an eine TCP-Adresse ausgeben. | 4 |
| [chat](/docs/command-line/reference/chat) | Team-Chats, SMS, Schnellantworten und Chat-Einstellungen verwalten. | 41 |
| [lookup](/docs/command-line/reference/lookup) | Anbieter für die Nummernsuche: die Systeme, die der Server fragt, wem eine Nummer gehört, NeoDesk zuerst. | 13 |
| [live-chat](/docs/command-line/reference/live-chat) | Das Live-Chat-Widget auf Websites: Widgets, ihr Einbettungscode, Besucher und Besuchersperren je Abteilung. | 17 |
| [updates](/docs/command-line/reference/updates) | Updates des Servers: was verfügbar ist, eine signierte Version installieren, der Kanal. | 7 |
| [ssh](/docs/command-line/reference/ssh) | SSH am VM-Image: ob es an ist, mit Schlüsseln ein- und wieder ausschalten. | 2 |
| [os](/docs/command-line/reference/os) | Das System des VM-Images: ausstehende Updates von Debian, Neustart, Uhr und Update-Fenster. | 2 |
| [storage](/docs/command-line/reference/storage) | Was der Server auf der Festplatte behält, wie lange und wie voll die Festplatten sind. | 4 |
| [alerts](/docs/command-line/reference/alerts) | Systembenachrichtigungen: welche Ereignisse des Ereignisprotokolls an die Admins gemailt werden. | 3 |
| [mail-templates](/docs/command-line/reference/mail-templates) | Die Texte der Mails, die der Server sendet, je Mail und Sprache. | 5 |
| [standby](/docs/command-line/reference/standby) | Der Standby-Server: die Rolle, die Einstellungen, ein Abgleich und eine Übernahme. | 2 |
| [discord](/docs/command-line/reference/discord) | Discord-Sprachkanäle, die Anrufer wählen können: die Bots, die Kanäle und wer sich einwählen darf. | 18 |

## Befehle der Kommandozeile {#commands-of-the-command-line-itself}

| Command | What it does |
|---|---|
| `neopbx api` | Send any request to the server's API: neopbx api GET /api/health |
| `neopbx completion` | Print a shell completion script: bash, zsh or fish |
| `neopbx config` | Show where the settings come from (never the token) |
| `neopbx describe` | Print every command with its arguments and permissions, as JSON or Markdown |
| `neopbx help` | Show help for a group or command: neopbx help server health |
| `neopbx local` | Run a command of the server binary on this machine (migrate, config check, ...) |
| `neopbx login` | Save the server's address and an API token for the next commands |
| `neopbx logout` | Forget the saved token (--revoke also revokes it on the server) |
| `neopbx mcp` | Serve the commands as tools to an AI agent over MCP (stdio); read only unless --allow-writes |
| `neopbx version` | Print this command line's version (the server's: neopbx server health) |
| `neopbx whoami` | Show the account and the token the commands use |

## Flags für alle Befehle {#flags-for-every-command}

| Flag | What it does |
|---|---|
| `--url URL` | the server's address (or NEOPBX_URL) |
| `--token-file FILE` | read the API token from a file (or NEOPBX_TOKEN) |
| `--token TOKEN` | the API token; it shows in the process list, so prefer NEOPBX_TOKEN or the config file |
| `--config FILE` | the config file (or NEOPBX_CONFIG); default neopbx/config.json in the user's config folder |
| `--json` | print the server's answer as JSON |
| `--value FIELD` | print only this field of the answer, one line per row, for scripts; repeat for more fields, separated by a tab |
| `-o, --output FILE` | save the answer to a file (downloads) |
| `--limit N` | for a list: how many rows one page holds |
| `--offset N` | for a list: how many rows to skip |
| `--all` | for a list: read every page from --offset on |
| `-q key=value` | add a query parameter; repeat for more |
| `-f key=value` | add a text field to the request body |
| `-F key=json` | add a JSON value to the request body: a number, true or false, a list |
| `--data JSON` | the whole request body, or @file.json |
| `--file PATH` | the file to upload, for commands that take one; repeat it where a command takes several |
| `-y, --yes` | do not ask before deleting or ending something |
| `--follow` | for a command that can (neopbx fax show): print the record each time it changes, until it ended |
| `--insecure` | do not check the server's certificate |
| `--ca-cert FILE` | trust this CA certificate for the server (or NEOPBX_CA_CERT) |
| `--allow-http` | allow plain HTTP to another machine (or NEOPBX_ALLOW_HTTP=1); the token is not encrypted then |
| `--timeout 60s` | how long to wait for an answer; for a download, how long the server may send nothing |
| `-v, --verbose` | print each request's method, address and status to standard error |
| `-h, --help` | help for the command |

## Umgebung {#environment}

| Variable | What it is |
|---|---|
| `NEOPBX_URL` | the server's address |
| `NEOPBX_TOKEN` | the API token |
| `NEOPBX_CONFIG` | the config file |
| `NEOPBX_CA_CERT` | a CA certificate to trust for the server |
| `NEOPBX_ALLOW_HTTP` | 1 allows plain HTTP to another machine |

## Exit-Codes {#exit-codes}

| Code | Meaning |
|---|---|
| 0 | done |
| 1 | the server said no for another reason, or something unexpected went wrong |
| 2 | wrong command, argument or flag |
| 3 | no token, or the token was refused (HTTP 401) |
| 4 | the account or the token may not do this (HTTP 403) |
| 5 | nothing has that id or address (HTTP 404) |
| 6 | the server refused the input or it clashes with what is there (HTTP 400, 409, 413, 422) |
| 7 | too many requests, try again later (HTTP 429) |
| 8 | the server failed (HTTP 5xx) |
| 9 | the server could not be reached, or its certificate was refused |
| 10 | the config file cannot be used |

## KI-Agenten {#ai-agents}

`neopbx mcp` serves the commands as MCP tools over standard input and output. It offers only the commands that read, without those that show secrets or run something, unless you allow more. Commands that delete, run something or change who may do what wait for your yes. Give the agent a token of its own with only the permissions it needs.

The routes the command line leaves out are in [Routes without a command](/docs/command-line/reference/routes-left-out).
