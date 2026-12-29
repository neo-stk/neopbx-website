---
title: Command reference
description: Every command of the neopbx command line by group, the flags every command takes, its environment variables and its exit codes.
order: 9
fold: true
quoted: true
icon: menu_book
---

Look up 808 commands in 81 groups. Each group lists the arguments, flags, required permissions and API routes. See [Install and sign in](/docs/command-line/use-the-cli) to get started.

## Groups

| Group | What it is for | Commands |
|---|---|---|
| [account](/docs/command-line/reference/account) | You: the account the token acts as. | 5 |
| [api-tokens](/docs/command-line/reference/api-tokens) | API tokens for scripts, this command line and AI agents. | 3 |
| [audit](/docs/command-line/reference/audit) | The audit log: who changed what, when and from where. | 1 |
| [call-flows](/docs/command-line/reference/call-flows) | Call flows: voice applications built from components, with drafts, versions and test runs. | 24 |
| [certificates](/docs/command-line/reference/certificates) | The server's certificate for HTTPS and SIP over TLS: its source, uploads and Let's Encrypt. | 7 |
| [departments](/docs/command-line/reference/departments) | Departments and their members, with each member's role. | 10 |
| [ldap](/docs/command-line/reference/ldap) | Sign-in with the password of an LDAP directory or Active Directory: its settings and a connection test. | 4 |
| [notifications](/docs/command-line/reference/notifications) | The notifications of the account the token acts as. | 3 |
| [oidc](/docs/command-line/reference/oidc) | Sign-in through OpenID Connect identity providers: the providers and their settings. | 11 |
| [panel-access](/docs/command-line/reference/panel-access) | Which console sections a role or an account may read or change. | 4 |
| [pbx](/docs/command-line/reference/pbx) | Asterisk under the server: the link's state, writing its configuration and restarting it. | 4 |
| [roles](/docs/command-line/reference/roles) | Built-in and custom roles with their permissions. | 7 |
| [server](/docs/command-line/reference/server) | The server itself: whether it runs, its version, its API description, its languages and its metrics. | 8 |
| [sessions](/docs/command-line/reference/sessions) | Console sign-ins: the browsers an account is signed in on. | 4 |
| [settings](/docs/command-line/reference/settings) | Server settings: general, network for calls, appearance, sign-in. | 18 |
| [users](/docs/command-line/reference/users) | Accounts: create, change, disable, delete, and their system role. | 31 |
| [backups](/docs/command-line/reference/backups) | Backups of the whole server: make, download, restore and delete them, their schedule and the targets they are copied to. | 16 |
| [phones](/docs/command-line/reference/phones) | Desk phones: provisioning, keys, resync and reboot, the fetch log, models and vendors. | 26 |
| [announcements](/docs/command-line/reference/announcements) | Announcements of your own: recordings with a name, played by queues, menus, call flows and holidays. | 8 |
| [prompt-sets](/docs/command-line/reference/prompt-sets) | Prompt sets: recordings admins upload that take the place of the sound packs' prompts. | 5 |
| [prompts](/docs/command-line/reference/prompts) | What the phone system says: the prompt catalogue, the sound packs and the recordings of each prompt set. | 12 |
| [extensions](/docs/command-line/reference/extensions) | Extensions: the internal numbers of people, with their departments and accounts. | 9 |
| [devices](/docs/command-line/reference/devices) | Devices of extensions: phones, web callers and apps, each with its own SIP login. | 12 |
| [numbers](/docs/command-line/reference/numbers) | The number space: which internal numbers are taken and which are free. | 4 |
| [trunks](/docs/command-line/reference/trunks) | Trunks to providers, the provider templates they are made from, and the departments that may use them. | 14 |
| [dids](/docs/command-line/reference/dids) | DIDs: the providers' numbers that reach the server, and where their calls go. | 9 |
| [call-rules](/docs/command-line/reference/call-rules) | Inbound and outbound rules, blocked numbers and refused ranges, with the dry run of a number. | 19 |
| [emergency](/docs/command-line/reference/emergency) | The emergency route and the calling settings: country, area code, journal retention. | 12 |
| [calls](/docs/command-line/reference/calls) | The call journal, the calls up now, and making, holding, transferring, merging and ending calls. | 25 |
| [queues](/docs/command-line/reference/queues) | Call queues: callers wait with music while agents are offered their calls. | 18 |
| [security](/docs/command-line/reference/security) | Attack protection: blocked and allowed addresses, the thresholds of automatic blocks, address feeds, the security events, the password rules and the limits of outside calls. | 23 |
| [ring-groups](/docs/command-line/reference/ring-groups) | Ring groups: a number that rings its members by a strategy. | 5 |
| [paging-groups](/docs/command-line/reference/paging-groups) | Paging groups: a number that speaks through its members' phones, one way. | 5 |
| [intercom](/docs/command-line/reference/intercom) | Intercom: the code that calls an extension and lets it answer by itself. | 2 |
| [statuses](/docs/command-line/reference/statuses) | Statuses of extensions: available, away, do not disturb and two of your own, with a message and an end. | 6 |
| [forwarding](/docs/command-line/reference/forwarding) | Where an extension's calls go per status on no answer, busy and not registered, its exceptions and its status schedule. | 11 |
| [dial-codes](/docs/command-line/reference/dial-codes) | The dial codes phones use to start features, such as *32 for do not disturb. | 2 |
| [presence](/docs/command-line/reference/presence) | BLF and presence: what extensions are doing right now. | 2 |
| [office-hours](/docs/command-line/reference/office-hours) | Office hours: weekly hours, breaks, holidays, public holiday sets and single open days, opened or closed by hand. | 10 |
| [ivr-menus](/docs/command-line/reference/ivr-menus) | Digital receptionists: IVR menus with greetings, keys and office hours. | 8 |
| [parking](/docs/command-line/reference/parking) | Shared parking slots, the calls parked on them, and parking and retrieving calls. | 10 |
| [conferences](/docs/command-line/reference/conferences) | Audio conference rooms, who is in them, and the moderator's actions. | 16 |
| [doors](/docs/command-line/reference/doors) | Door stations: who may open the door from a call, the code it opens on, and its camera. | 5 |
| [hot-desking](/docs/command-line/reference/hot-desking) | Shared desk phones people log in at with a dial code and their PIN. | 10 |
| [phonebook](/docs/command-line/reference/phonebook) | The personal and the company phonebooks: people and companies outside the phone system. | 11 |
| [webcaller](/docs/command-line/reference/webcaller) | The web caller: what it offers you, the browsers that get your calls by push, and the push settings. | 7 |
| [my-devices](/docs/command-line/reference/my-devices) | Your own devices: the browsers, desktop apps and phone apps you call from, and the desk phones of your extension. | 3 |
| [my-calls](/docs/command-line/reference/my-calls) | Your live calls on all your devices, and moving one to another device of yours. | 8 |
| [queue-missed](/docs/command-line/reference/queue-missed) | Abandoned queue calls to follow up, and marking them handled. | 2 |
| [recordings](/docs/command-line/reference/recordings) | Call recordings: list, play, download and delete them, and the recording settings. | 9 |
| [recording-rules](/docs/command-line/reference/recording-rules) | Recording rules: which calls are recorded, with announcement, control and retention. | 5 |
| [speech](/docs/command-line/reference/speech) | Transcripts, summaries and the speech engines: the local engine and an OpenAI-compatible service. | 15 |
| [voicemail](/docs/command-line/reference/voicemail) | Voicemail: boxes, messages, greetings and the settings. | 23 |
| [meetings](/docs/command-line/reference/meetings) | Video meetings: your meetings and personal room, their participants, recordings and settings. | 20 |
| [webhooks](/docs/command-line/reference/webhooks) | Webhooks: signed HTTP deliveries of events to other systems, and their delivery log. | 10 |
| [events](/docs/command-line/reference/events) | The catalogue of events that webhooks and the API's events socket send. | 1 |
| [route-points](/docs/command-line/reference/route-points) | Route points: numbers whose calls an application decides through the call control API. | 8 |
| [monitor](/docs/command-line/reference/monitor) | Listen, whisper and barge: a supervisor joins a live call. | 6 |
| [supervisor](/docs/command-line/reference/supervisor) | The live queue monitor: queues, their agents and who waits. | 5 |
| [wallboards](/docs/command-line/reference/wallboards) | Wallboards of queues and their kiosk links. | 8 |
| [switchboard](/docs/command-line/reference/switchboard) | The receptionist's view: extensions, their calls and the calls that wait. | 1 |
| [bridges](/docs/command-line/reference/bridges) | Bridges to other phone systems: pairing codes, the prefix to dial, what calls from there reach, their state. | 9 |
| [sites](/docs/command-line/reference/sites) | Remote sites whose phones reach the server through a gateway: pairing codes, devices, the tunnel's state. | 16 |
| [media](/docs/command-line/reference/media) | Media settings: codecs, SRTP, TLS, DTMF and NAT per device kind, for trunks and per device or trunk; STUN, TURN and the tone zone. | 8 |
| [music](/docs/command-line/reference/music) | Music on hold: classes, their files, how they play, and the class of each department. | 11 |
| [fax](/docs/command-line/reference/fax) | Fax: boxes, faxes received and sent, fax detection and the settings. | 41 |
| [reports](/docs/command-line/reference/reports) | Reports over the calls, queues, agents, groups, trunks and the audit log, as tables, CSV and PDF. | 4 |
| [report-schedules](/docs/command-line/reference/report-schedules) | Reports mailed on a schedule as CSV or PDF, and their runs. | 7 |
| [event-log](/docs/command-line/reference/event-log) | The server's event log and how long the logs are kept. | 4 |
| [call-records](/docs/command-line/reference/call-records) | The call record output: a record of each ended call to a file or a TCP address. | 4 |
| [chat](/docs/command-line/reference/chat) | Team chat, conversations with people outside the company, SMS numbers, quick replies and the chat settings. | 41 |
| [lookup](/docs/command-line/reference/lookup) | Lookup providers: the systems the server asks who a number belongs to, NeoDesk first. | 13 |
| [live-chat](/docs/command-line/reference/live-chat) | The live chat widget on websites: widgets, their embed code, visitors and department visitor blocks. | 17 |
| [updates](/docs/command-line/reference/updates) | Updates of the server: what is available, installing a signed release, the channel. | 7 |
| [ssh](/docs/command-line/reference/ssh) | SSH on the VM image: whether it is on, switching it on with keys and off. | 2 |
| [os](/docs/command-line/reference/os) | The VM image's own system: Debian's waiting updates, a waiting restart, the clock, and the update window. | 2 |
| [storage](/docs/command-line/reference/storage) | What the server keeps on disk, how long, and how full the disks are. | 4 |
| [alerts](/docs/command-line/reference/alerts) | System notifications: which events of the event log are mailed to the admins. | 3 |
| [mail-templates](/docs/command-line/reference/mail-templates) | The texts of the mails the server sends, per mail and language. | 5 |
| [standby](/docs/command-line/reference/standby) | The standby server: its role, settings and state, and a sync. | 2 |
| [discord](/docs/command-line/reference/discord) | Discord voice channels callers can dial: the bots, the channels and who may call in. | 18 |

## Commands of the command line itself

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

## Flags for every command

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

## Environment

| Variable | What it is |
|---|---|
| `NEOPBX_URL` | the server's address |
| `NEOPBX_TOKEN` | the API token |
| `NEOPBX_CONFIG` | the config file |
| `NEOPBX_CA_CERT` | a CA certificate to trust for the server |
| `NEOPBX_ALLOW_HTTP` | 1 allows plain HTTP to another machine |

## Exit codes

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

## AI agents

`neopbx mcp` serves the commands as MCP tools over standard input and output. It offers only the commands that read, without those that show secrets or run something, unless you allow more. Commands that delete, run something or change who may do what wait for your yes. Give the agent a token of its own with only the permissions it needs.

The routes the command line leaves out are in [Routes without a command](/docs/command-line/reference/routes-left-out).
