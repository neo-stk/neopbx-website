---
title: Install and sign in
description: Run the neopbx command line, sign in with an API token, choose output formats and connect an MCP client.
order: 1
icon: terminal
related: /docs/command-line/reference, /docs/administration/api-tokens
---

The `neopbx` command line uses the same API as the console. Use it with an [API token](/docs/administration/api-tokens). The command help is in English. Messages from the server follow the language of your account.

## Install the command line

The Docker server image includes `neopbx`. To install it on the Linux host, copy the server binary from your container and install it under the name neopbx. Use a binary built for the host's architecture.

```bash
sudo docker cp neopbx-server:/usr/local/bin/neopbx-server ./neopbx
```

```bash
sudo install -m 755 ./neopbx /usr/local/bin/neopbx
```

If you already have the server binary on your machine, it also accepts the CLI through its `cli` subcommand.

## Sign in

Create a token in the console. In the command below, replace `<console-url>` including the brackets with the HTTPS address of your console. Paste the token when prompted.

```bash
neopbx login --url '<console-url>'
```

The CLI checks the token with the server and saves it with the address under `$XDG_CONFIG_HOME/neopbx/config.json` or `~/.config/neopbx/config.json` on Linux. Keep that file readable and writable only by your user. The saved token is tied to the saved address. For a one-off command with a separate token file, set both `--url` and `--token-file`.

Check which account and token the CLI is using.

```bash
neopbx whoami
```

Forget the saved token with the logout command. Add `--revoke` to end it on the server as well.

```bash
neopbx logout
```

## Read output and list pages

The CLI prints lists as tables and individual results as fields with their values. Add `--json` to get the complete API response as JSON.

```bash
neopbx server health --json
```

Use `--value` to print one field per row. Repeat it for tab-separated columns. Use `--output` to save a response to a file. On paginated list commands, select a page with `--limit` and `--offset` or fetch all pages with `--all`. The [command reference](/docs/command-line/reference#exit-codes) lists the exit codes for scripts.

## Serve MCP tools

Configure your MCP client to start `neopbx` with `mcp` as its first argument. It communicates over standard input and output and uses the same connection settings as other commands. Give the client a token of its own with the permissions it needs.

By default, the server offers read commands whose responses contain no secrets. `--groups` limits the groups the client sees, and `--compact` offers a command list and one tool that runs the selected command. `--allow-writes` adds write commands. Commands that run an action on the server also need `--allow-exec`. Commands that return secrets need `--allow-secrets`. Uploads are unavailable through MCP.

Commands that delete, run an action or change access ask the person to approve when the client supports it. Without that support these commands are unavailable by default. The API still checks what the token may do.

To connect to the server over HTTP instead, use the [MCP endpoint in the console](/docs/development/call-control#connect-a-client-over-http).
