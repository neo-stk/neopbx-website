---
title: Routen ohne Befehl
description: Die Routen der API, die die Kommandozeile auslässt, und der Grund für jede.
order: 100
quoted: true
---

Die Gründe stehen hier auf Englisch, wie der Generator der Kommandozeile sie schreibt.

Every route of the server has a command, or is here with the reason. `neopbx api` still sends any request.

"Forgot password" on the sign-in page, for a person who cannot sign in; the command line signs in with a token. neopbx users password-link --send-mail sends a link for someone else.

- `POST /api/auth/password-reset`

A browser subscribes itself with the keys of its push service; only the web caller in that browser can do it, with its session.

- `POST /api/webcaller/push/subscriptions`

A person removes their own picture on their profile page in a browser session; with a token, neopbx users remove-avatar removes it.

- `DELETE /api/me/avatar`

A person sets their own picture on their profile page in a browser session; with a token, neopbx users set-avatar sets it.

- `PUT /api/me/avatar`

A restore replaces every account and setting, so an API token cannot start one: restore in the console (Settings, Backup) or with neopbx-server restore on the server.

- `POST /api/backup-targets/{id}/backups/{backup}/restore`
- `POST /api/backups/{id}/restore`

A route of the widget on a website, for a visitor's browser on a site the widget lists; nobody calls it from a shell.

- `GET /widget/v1/w/{key}/config`
- `POST /widget/v1/w/{key}/call`
- `POST /widget/v1/w/{key}/challenge`
- `POST /widget/v1/w/{key}/end`
- `POST /widget/v1/w/{key}/files`
- `POST /widget/v1/w/{key}/messages`
- `POST /widget/v1/w/{key}/offline`
- `POST /widget/v1/w/{key}/poll`
- `POST /widget/v1/w/{key}/rating`
- `POST /widget/v1/w/{key}/sessions`
- `POST /widget/v1/w/{key}/transcript`

A script of the web console: open the console in a browser.

- `GET /console-boot.js`

A standby with automatic takeover restores the newest backup by itself, so an API token cannot change the standby's settings: change them in the console (Settings, Backup).

- `PUT /api/system/standby`

A takeover restores the newest backup, so an API token cannot start one: take over in the console (Settings, Backup).

- `POST /api/system/standby/take-over`

An app uses its install key and a new sign-in proof to confirm a sensitive action.

- `POST /api/app/step-up`

Approving a pairing needs a browser session; the command line signs in with a token, which may not approve one.

- `POST /api/clicktocall/pairings/approve`

Changing the sign-in settings needs a step-up in the browser; API tokens cannot use it. neopbx settings accounts shows them; on the server, neopbx local console-allow-from clear empties the allow list.

- `PATCH /api/settings/accounts`

Clears the unseen missed-call badge across a person's caller devices; only the caller apps track read state.

- `POST /api/me/missed-calls/seen`

Deleting every message needs a step-up in the browser, so an API token cannot do it: delete them in the console (Admin, Incoming calls, Shared voicemail, Settings).

- `POST /api/voicemail/purge`

Denying a pairing is part of the approval page of a browser session; a pairing nobody approves ends after ten minutes.

- `POST /api/clicktocall/pairings/deny`

First-run setup makes the owner once and signs that browser in with a cookie, which the command line does not keep. Make a token in the console afterwards and run neopbx login.

- `POST /api/setup`

For the desktop app of a computer: it reports the computer's printers and prints on them (docs/fax.md, Through a computer). Turn it on in the app; neopbx fax printer-list shows the printers and printer-remove takes one out.

- `DELETE /api/fax/computers/{computer}`
- `GET /api/fax/computers/{computer}/jobs/{job}/document`
- `PUT /api/fax/computers/{computer}`

It decides which of two servers may remove backups and copies, so an API token cannot do it: say it in the console (Settings, Backup).

- `POST /api/backup-targets/{id}/take-over`

It gives people messages, faxes and recordings back after a restore, so an API token cannot do it: take them back in the console (Settings, Backup).

- `POST /api/backups/found-files/adopt`

Letting a disabled directory account's entry go needs a step-up in the browser (the person's page, Let the directory entry go); API tokens cannot use it. On the server: neopbx-server forget-directory-entry USERNAME --release.

- `POST /api/users/{id}/directory-entry/release`

Lists configured break reasons for the signed-in agent's own department in the caller apps; admins manage break reasons with neopbx queues break-reasons.

- `GET /api/me/agent/break-reasons`

Lists enabled voicemail boxes a user without voicemail.view can forward messages to in the caller apps; admins list boxes with neopbx voicemail boxes.

- `GET /api/voicemail/forward-targets`

Making API tokens needs a browser session: a token never makes another token. Make one in [API tokens](/docs/administration/api-tokens) in the console.

- `POST /api/tokens`

New recovery codes need a step-up in the browser and are shown once there; API tokens cannot use it.

- `POST /api/me/second-factor/recovery-codes`

Only a signed-in person empties the event log, in the console.

- `DELETE /api/event-log`

Only a signed-in phone with its SIP credential can ask for a test call to itself.

- `POST /api/me/devices/{id}/push/test`

Only a signed-in phone with its SIP credential can register a push token.

- `PUT /api/me/devices/{id}/push`

Only a signed-in phone with its SIP credential can remove a push registration.

- `DELETE /api/me/devices/{id}/push`

Only the phone app removes its own account push registration.

- `DELETE /api/me/push`

Only the phone app, signed in without a calling device, registers its push token for the account.

- `PUT /api/me/push`

Pictures of a fax's pages for the web caller's reader; neopbx fax download saves the whole fax as PDF.

- `GET /api/faxes/{id}/pages/{page}`

Removing another account's passkey needs a step-up in the browser (the person's page, Passkeys); API tokens cannot use it.

- `DELETE /api/users/{id}/passkeys/{passkey_id}`

Saves the signed-in person's favourites from the caller apps; admins edit a device's keys with neopbx devices set-keys.

- `PUT /api/me/favourites`

Second-factor enrolment shows a QR code for an authenticator app and needs a browser session; API tokens cannot use it.

- `POST /api/me/second-factor/totp`
- `POST /api/me/second-factor/totp/confirm`

Sent by a web caller or phone app when one of its calls ends, with numbers only the device measures; the call log shows them (neopbx calls show).

- `POST /api/webcaller/quality`

Sign in as happens in a browser after a step-up: API tokens and the command line cannot view NeoPBX as another account.

- `POST /api/impersonation/extend`
- `POST /api/impersonation/start`
- `POST /api/impersonation/stop`

Signing in and out, second factors, passwords and step-up happen in the browser; API tokens cannot use them.

- `GET /api/auth/oidc/step-up`
- `POST /api/auth/login`
- `POST /api/auth/login/second-factor`
- `POST /api/auth/passkey`
- `POST /api/auth/passkey/options`
- `POST /api/auth/step-up`
- `POST /api/auth/step-up/passkey`

Signing in and out, second factors, passwords and step-up happen in the browser; API tokens cannot use them. neopbx logout forgets the token, --revoke also revokes it.

- `POST /api/auth/logout`

Signing in and out, second factors, passwords and step-up happen in the browser; API tokens cannot use them. neopbx sessions end-all signs another account out everywhere.

- `POST /api/auth/logout-everywhere`

Starts a sign-in at a lookup provider that the browser's session finishes: Sign in on Lookup providers in the console. A provider with client credentials needs none.

- `POST /api/lookup/providers/{id}/sign-in`

Starts a sign-in through a provider in the browser; neopbx oidc options lists the providers.

- `GET /api/auth/oidc/{id}/start`

Switching SSH on on the VM image gives root on the machine, so an API token cannot do it: switch it on in the console (Settings, Backup and updates, Updates, SSH). neopbx ssh off switches it off.

- `PUT /api/system/ssh`

Takes a backup file as the raw body. On the server, neopbx-server restore FILE takes it directly; a script sends it with curl --data-binary @FILE -H 'Content-Type: application/x-tar'.

- `POST /api/backups/upload`

Takes an update file of the VM image (up to 2.1 GB) as the raw body; a script sends it with curl --data-binary @FILE -H 'Content-Type: application/x-tar'. The console's System page uploads it too.

- `POST /api/system/updates/upload`

Tells the other readers that someone types right now; only the chat apps show it.

- `POST /api/chat/conversations/{id}/typing`

The MCP endpoint for AI agents: an MCP client talks to it, and neopbx mcp offers the same tools on standard input and output.

- `POST /api/mcp`

The SMS provider calls it with incoming messages and delivery reports; nobody calls it by hand.

- `POST /api/chat/sms/webhook/{token}`

The app calls it before choosing a sign-in method.

- `GET /api/app/discovery`

The approval page of a browser session; the command line signs in with a token, which may not approve a pairing.

- `POST /api/clicktocall/pairings/check`

The board of a kiosk link, for the kiosk screen in a browser; neopbx wallboards live shows the same numbers with an API token.

- `GET /api/kiosk/wallboard`

The browser extension asks for its own token with its poll secret; nothing on the command line pairs.

- `POST /api/clicktocall/pairings/{id}/token`

The browser extension starts its own pairing with a poll secret it makes; nothing on the command line pairs.

- `POST /api/clicktocall/pairings`

The browser extension's short list of the last calls; neopbx calls list shows the journal on the command line.

- `GET /api/clicktocall/calls`

The browser extension's view of the account; neopbx account show and neopbx extensions list show the same on the command line.

- `GET /api/clicktocall/me`

The browser extension's way to call; neopbx calls make places the same call on the command line.

- `POST /api/clicktocall/call`

The browser lands on this page after identity provider sign-in when an app uses an HTTPS return address.

- `GET /app/return`

The confirmation page in the system browser sends it during app sign-in.

- `POST /api/app/sign-in/provider/confirm`

The console's colours and icon, which every page of the web console loads in the browser.

- `GET /branding/favicon.svg`
- `GET /branding/logo`
- `GET /branding/logo-dark`
- `GET /css/branding.css`

The console's editor shows a path with settings that are not saved yet; neopbx dids path shows the saved one.

- `POST /api/incoming-paths/{did_id}/preview`

The console's idle warning reads its browser session here; a token has no session. neopbx whoami checks the token.

- `GET /api/auth/verify`

The console's texts in one language, which the web app loads for itself. Translators work in the language files; neopbx api GET /api/i18n/strings/&lt;code> still reads them.

- `GET /api/i18n/strings/{code}`

The gateway calls it with its one-time code (neopbx-sbc pair); people make codes with neopbx sites code.

- `POST /api/sites/pair`

The identity provider calls it during a browser sign-in; nobody calls it by hand.

- `GET /api/auth/oidc/callback`

The identity provider's server calls it with a signed logout token; nobody calls it by hand.

- `POST /api/auth/oidc/{id}/backchannel-logout`

The language picker of the sign-in page; it sets a cookie for the browser. neopbx account show names your account's language, neopbx users update changes it.

- `PUT /api/console/language`

The lookup provider sends the browser there during a sign-in; nobody calls it by hand.

- `GET /api/lookup/callback/{key}`

The meeting page in the browser calls it with the participant's key from its own join; the command line runs meetings through /api/meetings.

- `GET /api/meet/{link}`
- `GET /api/meet/{link}/invitation.ics`
- `GET /api/meet/{link}/me`
- `GET /api/meet/{link}/messages`
- `GET /api/meet/{link}/participants`
- `POST /api/meet/{link}/actions`
- `POST /api/meet/{link}/dial-out`
- `POST /api/meet/{link}/hand`
- `POST /api/meet/{link}/join`
- `POST /api/meet/{link}/leave`
- `POST /api/meet/{link}/messages`
- `POST /api/meet/{link}/participants/{pid}/actions`
- `POST /api/meet/{link}/token`

The native app calls it during sign-in with its install key.

- `POST /api/app/refresh`
- `POST /api/app/sign-in/enrolment`
- `POST /api/app/sign-in/passkey`
- `POST /api/app/sign-in/passkey/options`
- `POST /api/app/sign-in/password`
- `POST /api/app/sign-in/provider/exchange`
- `POST /api/app/sign-in/provider/start`
- `POST /api/app/sign-in/second-factor`
- `POST /api/app/sip-credentials`
- `POST /api/app/step-up/passkey/options`

The native app calls it while an invited person sets up their own sign-in.

- `GET /api/app/setup`
- `POST /api/app/setup/passkey`
- `POST /api/app/setup/passkey/options`
- `POST /api/app/setup/password`

The native app calls it with an enrolment code to show whose account it is; neopbx account enrol-app makes one.

- `POST /api/app/enrolment`

The native app calls it with an invitation; neopbx users app-invite makes one.

- `POST /api/app/invitation`
- `POST /api/app/sign-in/invitation`

The native app calls it with its install key to confirm a sensitive action at the identity provider.

- `POST /api/app/step-up/provider/start`

The operating system reads this association file for passkeys and app links.

- `GET /.well-known/apple-app-site-association`
- `GET /.well-known/assetlinks.json`

The personal favourites list of the caller apps; admins edit a device's keys with neopbx devices keys.

- `GET /api/me/favourites`

The phone a wake rang declines with its own device credential.

- `POST /api/me/devices/{id}/push/decline`

The phone authenticates with its own device credential.

- `GET /api/me/devices/{id}/push/pending`
- `GET /api/me/push/pending`

The public image on the sign-in page. neopbx oidc icon downloads the image from settings.

- `GET /api/auth/oidc/{id}/icon`

The search box of the web console, whose answers link to console pages; the list commands take --search.

- `GET /api/search`

The sign-in page's state and its CSRF token, for a browser before it signs in.

- `GET /api/auth/state`

The system browser opens the URL returned during app sign-in.

- `GET /api/app/sign-in/provider/browser`

The system browser opens the URL returned when an app confirms a sensitive action at the identity provider.

- `GET /api/app/step-up/provider/browser`

The unseen missed-call badge count of the caller apps; neopbx calls list shows the journal on the command line.

- `GET /api/me/missed-calls`

The web caller's own SIP login, for browser sessions only: the socket that uses it needs the session cookie, and an API token is refused.

- `POST /api/webcaller/credentials`

The widget's call script, which the widget loads when a visitor calls.

- `GET /widget/v1/call.js`

The widget's own texts, which the widget loads in the visitor's language.

- `GET /widget/v1/lang/{code}`

The widget's script, which a website's pages load.

- `GET /widget/v1/widget.js`

Turning another account's second factor off needs a step-up in the browser; API tokens cannot use it. On the server: neopbx local reset-password USERNAME --remove-second-factor.

- `DELETE /api/users/{id}/second-factor`

Turning your own second factor off needs a step-up in the browser; API tokens cannot use it.

- `DELETE /api/me/second-factor`

Used by the invited person in the browser page /invite, not by an admin. neopbx users app-invite makes the invitation.

- `POST /api/auth/invitation`
- `POST /api/auth/invitation/password`

Used by the person who got a password link, in the browser, not by an admin. neopbx users password-link makes the link.

- `GET /api/auth/password-links/{token}`
- `POST /api/auth/password-links/{token}`

Used by the person who got the mail that confirms a new address, in the browser. neopbx users update --email sets a confirmed address as an admin.

- `GET /api/auth/email-confirmations/{token}`
- `POST /api/auth/email-confirmations/{token}`

What Admin Home of the web console loads: attention items, setup steps, figures and recent activity.

- `GET /api/console/home`

What desk phones fetch through DHCP option 66 and SIP PnP; neopbx phones provisioning shows the address.

- `GET /provisioning/mac/{file}`

What desk phones fetch, with their own URL, user agent and certificate; neopbx phones config shows the files.

- `GET /provisioning/{id}/{token}/{file}`

What it deletes may be the last copy, so an API token cannot do it: delete the files in the console (Settings, Backup).

- `POST /api/backups/found-files/remove`

What the caller apps show on somebody's page; neopbx calls list, voicemail, fax and chat show each part on the command line.

- `GET /api/me/history`

What the web console loads for its own pages and layout.

- `GET /api/console/bootstrap`
- `GET /api/console/strings/{lang}`

Your own accessibility settings for the web console (motion, contrast): they only change how the console looks in a browser, and API tokens cannot change them.

- `PUT /api/accessibility`

Your own account's sign-in data: API tokens cannot change it (a stolen token must not lock its owner out). Change it under Your account in the console.

- `DELETE /api/me/email-confirmation`
- `PATCH /api/me`
- `POST /api/me/email-confirmation`
- `PUT /api/me/password`

Your own account's sign-in data: API tokens cannot change it (a stolen token must not lock its owner out). Change it under Your account in the console. neopbx sessions end ends another account's session.

- `DELETE /api/me/sessions/{id}`

Your own browsers' sign-ins: API tokens cannot read or end them. See them under Your account in the console. neopbx sessions list shows another account's sessions.

- `GET /api/me/sessions`

Your own passkeys are sign-in data: API tokens cannot read or change them, and adding one needs the browser's authenticator. Manage them under Your account in the console.

- `DELETE /api/me/passkeys/{id}`
- `GET /api/me/passkeys`
- `PATCH /api/me/passkeys/{id}`
- `POST /api/me/passkeys`
- `POST /api/me/passkeys/options`

Your own sign-ins and security changes: API tokens cannot read them. See them under Your account in the console. neopbx audit list shows the changes of the accounts you manage.

- `GET /api/me/security-events`

neopbx phones list lists every desk phone through GET /api/desk-phones; neopbx phones get shows a provisioned one in full.

- `GET /api/phones`
