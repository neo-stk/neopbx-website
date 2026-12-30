---
title: Plugins and themes
description: Install signed packages, review plugin permissions, assign department themes and stop plugins when needed.
order: 15
icon: package_2
related: /docs/server/appearance, /docs/development/plugins, /docs/development/themes, /docs/administration/audit-log
---

NeoPBX supports installable theme packages and WebAssembly plugins using the `.neopkg` archive format. Every install, update, permission change, trust-key change and reset writes an entry to the [audit log](/docs/administration/audit-log).

## Package trust and signed directories

Open **Settings**, then **Appearance**, to manage trusted publisher keys and package directories, or manage them through the command line.

- **Owner-only trust controls:** only the signed-in owner (not an API token) can disable the signed-packages policy, add or remove trusted publisher keys, add or remove package directories, lift a remembered signer or confirm switching a package to a different signer or to an unsigned build.
- **Signer pinning and downgrade checks:** NeoPBX remembers the publisher key that signed each package ID even after deletion. Installing an older version requires confirmation from an administrator with theme or plugin management rights; changing the signer or replacing a signed package with an unsigned archive requires confirmation from the signed-in owner.
- **Directory rollback protection:** signed directory indexes are verified with Ed25519 and refused if their timestamp is older than the last index seen. Confirming an install from a URL or directory binds the confirmation to the exact SHA-256 digest shown in the dialog.

## Install and assign themes

Upload a `.neopkg` archive, install from an HTTPS URL or pick one from a trusted directory under **Settings**, then **Appearance**.

- Set a theme server-wide to style the console, sign-in page, web caller, outgoing emails, live-chat widget, desktop app and browser extension.
- Assign a theme per department for themes marked `department_configurable`. Department themes take effect after sign-in and never change the public sign-in page.
- Built-in themes cannot be overwritten by an upload or deleted.

To return immediately to the default NeoPBX look, select **Reset to standard theme** in Settings, or run the recovery command on the server:

```bash
neopbx-server theme reset
```

Add `--all` to clear department theme assignments as well, or check active assignments with:

```bash
neopbx-server theme status
```

## Install plugins and review permissions

Open **Settings**, then **Plugins**, to upload or install a plugin package. Before enabling a plugin, NeoPBX lists every requested permission in plain language with sensitive permissions first:

- Sensitive permissions (`call.control`, `call.dial`, `call.listen`, `recording.view`, `recording.delete`, `transcript.view`, `network.outbound`, `fax.send`, `chat.edit`) require step-up sign-in confirmation before they can be granted.
- Plugins that request `network.outbound` show their exact allowed host list during approval. Each host is approved with its port (port 443 by default unless you enter another). Outbound secrets are stored encrypted on the server and are injected only on requests to the exact host and port they were configured for.
- Dial, transfer and hang-up actions requested by a plugin never run automatically; the signed-in person must confirm each one-time request in a console dialog, while hold and resume apply only to the signed-in person's own non-emergency, non-help-line call.
- When a plugin update asks for any new permission or new outbound host, the plugin stays switched off until an administrator reviews and approves the new scope.
- A plugin acting for a signed-in user never receives more access than the intersection of that person's own role and the plugin's granted permissions.

## Isolation and resource limits

A server with no enabled plugins runs no plugin helper process. When a plugin is enabled and invoked, NeoPBX starts a dedicated helper process for that plugin from the `neopbx-server` binary:

- **Per-plugin sandbox:** each helper runs with its own socket folder, host-call bridge, memory ceiling and fault counter. Before executing WebAssembly, it drops capabilities on all threads, sets `no_new_privs` and installs Landlock and seccomp filters. It has no database handle, no server secrets, no network access and no filesystem access.
- **Memory and concurrency budget:** helpers shut down automatically after 5 minutes without calls or open UI leases. Total active helpers are bounded by machine memory (for example 2 helpers on a 1 GB server, 4 on 2 GB and up to 8 on larger hosts) so plugins cannot starve phone calls. When every slot is busy, the longest-idle unheld helper stops first; if all helpers are actively held, new requests return `helper_capacity` with instructions to close another plugin page or disable an unused plugin.
- **Automatic fault containment:** if a plugin crashes, hangs, exceeds its memory ceiling or floods the host-call bridge, only that plugin's helper stops. Three faults within 1 hour switch that single plugin off and record the reason in status while every other plugin and all phone calls keep running.
- **Systemd requirement:** the shipped systemd service includes `@sandbox` in `SystemCallFilter` so helpers can enable seccomp and Landlock. On an older unit without `@sandbox`, plugins stay cleanly disabled in status while the phone system operates normally.

## Emergency stop and status

Check running plugin helpers, memory usage and any disabled latches from the server:

```bash
neopbx-server plugins status
```

To stop every running plugin helper immediately and keep plugins switched off across restarts, even if the web console does not load:

```bash
neopbx-server plugins disable
```

Re-enable plugins once you have removed or fixed the problem:

```bash
neopbx-server plugins enable
```

You can also keep plugins off permanently in configuration by setting `NEOPBX_PLUGINS=0` in the server environment file.

## Backups and restores

NeoPBX backups include installed themes, installed plugins, plugin settings, key-value storage and sealed secrets. After restoring a backup onto another server, plugins start switched off so you can review active hosts, secrets and permissions before turning them back on.
