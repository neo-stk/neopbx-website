---
title: Build a plugin
description: Package WebAssembly code and sandboxed UI pages into a signed NeoPBX plugin.
order: 7
icon: extension
related: /docs/development/themes, /docs/administration/plugins-and-themes, /docs/development/api-reference
---

A NeoPBX plugin is a ZIP archive with the `.neopkg` extension. It contains a manifest, an optional WebAssembly module for backend logic, optional static files for console pages and web caller panels, and an optional Ed25519 signature.

Plugins run inside isolated helper processes with no direct access to the database, the file system, the network or server secrets. Every server operation goes through an explicit host call checked against the permissions the administrator granted.

## Package layout

A plugin package has `manifest.json` at its root, optional static files under `ui/`, an optional compiled WebAssembly module such as `plugin.wasm` and an optional `SIGNATURE.json` added when you sign the archive.

```text
my-plugin/
  manifest.json
  plugin.wasm
  ui/
    index.html
    caller.html
    app.js
```

Scaffold a starter package directory with the server binary:

```bash
neopbx-server pkg init --kind plugin --id <package-id> --name "<display-name>" <directory>
```

Replace `<package-id>` with a reverse-DNS identifier such as `net.acme.crm-sync`, `<display-name>` with the title shown in the console and `<directory>` with the target folder. The `org.neopbx.` prefix is reserved for officially signed NeoPBX packages.

## Manifest format

`manifest.json` declares the package metadata, requested permissions, runtime mode, optional UI slots and any outbound hosts the plugin calls. Duplicate keys or unknown fields fail validation.

```json
{
  "schema_version": 1,
  "id": "<package-id>",
  "kind": "plugin",
  "name": "<display-name>",
  "version": "1.0.0",
  "description": "Show CRM contact details and enrich incoming calls.",
  "author": "<author-name>",
  "license": "MIT",
  "products": ["neopbx"],
  "permissions": ["call.view", "lookup.provide", "storage.kv", "network.outbound"],
  "plugin": {
    "runtime": "wasm",
    "entry": "plugin.wasm",
    "lookup_provider": true,
    "allowed_hosts": ["<api-host>"],
    "ui": [
      {
        "surface": "console",
        "slot": "contacts",
        "title": "CRM contacts",
        "entry": "ui/index.html"
      },
      {
        "surface": "caller",
        "slot": "context",
        "title": "Caller context",
        "entry": "ui/caller.html"
      }
    ]
  }
}
```

Replace `<package-id>`, `<display-name>`, `<author-name>` and `<api-host>` with your own identifier, title, author and HTTPS host name.

Set `plugin.runtime` to `ui_only` if the plugin only serves sandboxed UI pages and has no WebAssembly module. Set `plugin.runtime` to `wasm` when bundling a `.wasm` file referenced by `plugin.entry`.

## WebAssembly ABI

You can compile `plugin.wasm` from Rust, TinyGo, AssemblyScript, C or WebAssembly Text. NeoPBX validates the module imports and only allows one host import: `neopbx.host_call`. Modules must export linear memory, an allocator and the entry functions they serve.

| Export or import | Signature | Purpose |
|---|---|---|
| Export `memory` | Linear memory | Shared buffer for input, output and host calls. |
| Export `alloc` | `(len i32) -> i32` | Allocates `len` bytes inside linear memory and returns the offset. |
| Export entry function | `(ptr i32, len i32) -> i64` | Reads UTF-8 JSON at `ptr..ptr+len` and returns `(out_ptr << 32) \| out_len`. |
| Import `neopbx.host_call` | `(op_ptr i32, op_len i32, req_ptr i32, req_len i32) -> i64` | Calls a permitted NeoPBX host operation and returns `(resp_ptr << 32) \| resp_len`. |

The host allocates the response buffer in linear memory through `alloc` and writes UTF-8 JSON: `{"ok":true,"result":...}` on success or `{"ok":false,"error":"<code>","message":"<reason>"}` on failure.

### Caller lookup

Set `plugin.lookup_provider` to `true`, request `lookup.provide` and export `lookup_caller(ptr i32, len i32) -> i64`. NeoPBX invokes caller lookup plugins asynchronously when a call arrives so ringing never waits on a plugin.

The input JSON holds the caller number and department ID. Return UTF-8 JSON with `name` and optional `company` fields within the 750 ms lookup deadline.

```wasm
(module
  (memory (export "memory") 1 2)
  (data (i32.const 0) "{\"name\":\"Ada Lovelace\",\"company\":\"Analytical Engines\"}")
  (func (export "alloc") (param $n i32) (result i32)
    i32.const 1024)
  (func (export "lookup_caller") (param $ptr i32) (param $len i32) (result i64)
    i64.const 54))
```

## Host operations and permissions

Every permission a plugin requests must come from the built-in allowlist. Unknown permissions are refused on install, and sensitive permissions such as `call.control`, `call.dial`, `recording.view`, `network.outbound` and `chat.edit` require step-up sign-in when an administrator grants them.

A plugin can never request or touch emergency calls, emergency call-backs, help-line calls, server secrets, sign-in credentials, roles, firewall settings, raw Asterisk access or audit log deletion.

| Operation | Required permission | Notes |
|---|---|---|
| `kv.get`, `kv.set`, `kv.delete`, `kv.list` | `storage.kv` | Private per-plugin key-value store with bounded entry count, size and 20 writes per second per plugin. |
| `http.request` | `network.outbound` | Restricted to administrator-approved host and port pairs (default port 443) and optional sealed secrets. |
| `departments.list` | `department.view` | Lists departments the plugin is assigned to. |
| `extensions.list`, `extensions.get` | `extension.view` | Extension names and numbers without sign-in data, IP addresses or emergency locations. |
| `phonebook.search`, `phonebook.get` | `phonebook.view` | Company phonebook only, never personal contacts. |
| `phonebook.upsert`, `phonebook.delete` | `phonebook.edit` | Modifies company phonebook entries. |
| `calls.list`, `calls.get` | `call.view` | Same scope as the call log API, excluding hidden numbers and emergency calls. |
| `calls.dial` | `call.dial` | Signed-in person only; returns a one-time confirmation request carried out only after the person confirms in the console dialog, checked against ASCII-only digits, country, site, outside-line prefix and help-line rules. |
| `calls.hold` | `call.control` | Hold or resume without a dialog, only on the signed-in person's own non-emergency, non-help-line call. |
| `calls.transfer`, `calls.hangup` | `call.control` | Signed-in person only; returns a one-time confirmation request carried out only after the person confirms in the console dialog, never on or to an emergency or help-line call. |
| `recordings.list` | `recording.view` | Signed-in person only, limited to recordings that person may hear. |
| `voicemail.list` | `voicemail.view` | Signed-in person only, limited to voicemails that person may access. |
| `chat.send` | `chat.edit` | Posts to internal NeoPBX team chats under the plugin's own name, marked as a plugin. |
| `log.emit` | None | Writes sanitized single-line log entries subject to a per-minute rate limit. |

Outbound HTTP requests inject sealed secrets only into requests targeting the exact host and port they were configured for, never follow a secret across a redirect and blank the secret value from the response body before the plugin reads it. Help-line calls, emergency calls and emergency call-backs never emit plugin events.

## Console pages and web caller panels

Declare UI slots under `plugin.ui` with `surface: "console"` or `surface: "caller"`. Console pages open under `/plugins/<package-id>/<slot>` inside the console shell. Web caller panels appear in the web caller's plugin panel area.

Include `/plugin-ui/base.css` and `/plugin-ui/sdk.js` in each HTML entry file. The console pushes the active light or dark theme variables into the frame so your page matches NeoPBX's flat layout and typography without copying stylesheets.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>CRM contacts</title>
  <link rel="stylesheet" href="/plugin-ui/base.css">
</head>
<body>
  <main class="np-page">
    <h1>CRM contacts</h1>
    <p class="np-muted" id="status">Loading...</p>
  </main>
  <script src="/plugin-ui/sdk.js"></script>
  <script src="./app.js"></script>
</body>
</html>
```

Use `window.neopbx` from `app.js` to talk to the console over the bridge:

```js
window.neopbx.ready((info) => {
  document.getElementById('status').textContent = 'Connected to ' + info.pluginName;
});

async function loadContacts() {
  return window.neopbx.invoke('list_contacts', {});
}
```

Available SDK methods:

- `window.neopbx.ready(fn)` runs once the console finishes the bridge handshake and passes plugin metadata, surface and initial caller context.
- `window.neopbx.invoke(fn, input)` calls an exported WebAssembly function in your plugin on behalf of the signed-in user. The server attaches the plugin ID itself and enforces the intersection of the user's rights and the plugin's granted permissions.
- `window.neopbx.dial(number)` checks the number on the server against ASCII-only digits, country, site, outside-line prefix and help-line rules first, then opens a console confirmation dialog showing the sanitized number and your plugin's name. Emergency numbers and help lines are refused before the dialog opens and again when the call is placed, and confirmed calls carry the plugin mark in the audit log.
- `window.neopbx.notify(text)` shows a rate-limited plain-text notice tagged with your plugin's name without stealing focus.
- `window.neopbx.navigate(slot)` navigates to another console slot declared by your own plugin.

::: warning
Files under `ui/` are served from `/plugin-ui/` without a session cookie so the iframe can run with an opaque origin (`sandbox="allow-scripts"`). Never put secrets, tokens or tenant data inside static UI files. Fetch dynamic data through `window.neopbx.invoke`.
:::

### Frame isolation and browser limits

Plugin HTML, SVG and XML documents under `/plugin-ui/` carry `Content-Security-Policy` with `sandbox allow-scripts` (plus `script-src 'none'` on SVG and XML), `default-src 'none'`, `connect-src 'none'`, `form-action 'none'`, `base-uri 'none'`, `object-src 'none'`, `frame-src 'none'`, `webrtc 'block'`, `X-Content-Type-Options: nosniff` and `Origin-Agent-Cluster: ?1`. Opening a plugin document directly in a browser tab still keeps it on an opaque origin (`null`), unable to reach the console API or an opener window. The console itself sets `X-Frame-Options: DENY` and refuses to load inside a plugin frame.

In Chromium-based browsers, `Origin-Agent-Cluster: ?1` isolates a plugin panel into its own renderer process so an infinite loop in a plugin leaves the web caller's Hang up and emergency controls responsive. Because Firefox and Safari do not guarantee separate-thread isolation for sandboxed frames, web caller panels do not mount there, while console pages remain available. No plugin panel mounts or stays mounted during an emergency call, and panels are marked `inert` while a call is ringing.

HTTP security headers cannot suppress browser-level timing side channels or browser-specific speculative prefetch heuristics completely, so keep sensitive data behind server-side permission checks.

## Validate, sign and distribute

Generate an Ed25519 publisher key once and keep the private key file private:

```bash
neopbx-server pkg keygen --key-id <key-id> -o <key-file>
```

Replace `<key-id>` with a short publisher key name and `<key-file>` with the output path for the private PEM key (written with mode `0600`). Share only the printed public key and key ID with administrators.

Validate a plugin directory, pack and sign it, then verify the archive:

```bash
neopbx-server pkg validate <plugin-dir>
neopbx-server pkg pack --key <key-file> --key-id <key-id> -o <out-file> <plugin-dir>
neopbx-server pkg verify --pubkey <public-key> --key-id <key-id> <out-file>
```

Replace `<plugin-dir>` with your plugin folder, `<key-file>` and `<key-id>` with your signing key, `<out-file>` with the `.neopkg` output path and `<public-key>` with the base64 public key printed by `pkg keygen`.

To publish multiple packages in a signed directory that administrators can subscribe to over HTTPS, generate an index from a folder of `.neopkg` archives:

```bash
neopbx-server pkg index --base-url https://<directory-host>/<path> --name "<directory-name>" --key <key-file> --key-id <key-id> -o <index-file> <packages-dir>
```

Replace `<directory-host>` and `<path>` with the HTTPS location where the `.neopkg` files are served, `<directory-name>` with the title shown in the console, `<key-file>` and `<key-id>` with your signing key, `<index-file>` with the output JSON path and `<packages-dir>` with the folder holding the packed archives.
