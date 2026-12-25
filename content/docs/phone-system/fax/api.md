---
title: Fax in the API and command line
description: Send and follow faxes from scripts: the routes, the stages a fax goes through, live events, webhooks, the command line and MCP.
order: 5
icon: api
---

Everything the console does with faxes, scripts can do through the HTTP API, the `neopbx` command line and its MCP server. They share one model of how far a fax got.

## Send a fax and follow it

Send a PDF from your own box. Replace the number and the file with yours. The answer names the fax's ID.

```bash
neopbx fax send --number 03023125417 --file offer.pdf
```

Watch it until it ends, with that ID for `<fax-id>`:

```bash
neopbx fax show <fax-id> --follow
```

`--follow` prints a line at each change and exits with 0 when the fax went out, or 1 when it failed or was cancelled. `neopbx fax preview` shows the pages and checks the number without sending. `neopbx fax cancel` stops a fax at any step before its last page; `neopbx fax retry` sends a failed or cancelled fax again.

Let every number of a person take faxes into their own box. `<person-id>` is the ID that `neopbx users list` shows:

```bash
neopbx users fax-on <person-id>
```

Or let one number take faxes into the box the server picks. `<number-id>` is the ID that `neopbx dids list` shows:

```bash
neopbx fax detection-set <number-id>
```

The [fax commands](/docs/command-line/reference/fax) list every command and flag. The MCP server (`neopbx mcp`) offers the same commands as tools, except `fax send`, since no tool reads local files; see [Serve MCP tools](/docs/command-line/use-the-cli#serve-mcp-tools).

## Stages

Every fax, sent or received, carries the same members in the API, the live events, webhooks, the command line and MCP:

| `stage` | When |
|---|---|
| `queued` | A fax to send waits for its first try, or was sent again |
| `retry_wait` | A try failed for `error`; the next starts at `next_attempt_at` |
| `dialling` | Its call rings |
| `connected` | The fax machines agree on how to send |
| `sending`, `receiving` | Pages go over: `page` is the page now, `pages_done` the pages before |
| `done` | Sent or received whole; a received fax that lost pages has `error` `incomplete` |
| `failed` | It ended without the fax; `error` says why |
| `cancelled` | A person stopped it; `pages_done` went out before |

While a page goes over, `page_elapsed_ms` says how long it is under way as the answer is made, `page_estimate_ms` how long it takes in all, and `left_ms` about how long a sent fax still takes. These are estimates: a page is over only when `pages_done` counts it. Each is 0 when it is not known.

A fax also has `pages`, `rate_bps`, `t38`, `ecm`, `attempts`, `max_attempts` and `detail`, which holds Asterisk's own words for support. The codes of `error` and what to do about each are on [Fax problems](/docs/phone-system/fax/problems). A received fax shows only from its first page: a call that only sounded like a fax never becomes one.

## Live events and webhooks

The console's event socket sends `fax.changed` at each change of a fax: a new stage, a page, a retry, its end, and when it is read or deleted. A running fax sends at most one message a second. It reaches the people who read the fax's box and `fax.view` in its department. While the fax's call runs, `call.fax` carries the call with its page and speed.

[Webhooks](/docs/development/webhooks) get the fax as the API answers it:

| Event | When |
|---|---|
| `fax.progress` | At each change of stage |
| `fax.page` | At the start of each page, when you subscribe to it |
| `fax.received`, `fax.sent`, `fax.failed`, `fax.cancelled` | At the end |

## Fax calls

A call that became a fax has `kind` `fax` in the live calls, a person's own calls and the call log (`call.record`), with the box. The call reports count it in their column `faxes`, never as an answered or missed voice call. A call that only sounded like a fax has `kind` `voice` and `missed_as_fax: true`.

## Routes

| Route | What it does |
|---|---|
| `GET /api/faxes`, `GET /api/faxes/<id>` | Faxes with their stage; `mine=true` lists only the boxes you read yourself |
| `POST /api/faxes` | Send a fax: a multipart form with `number` and one or more `file` parts, `box_id` optional |
| `POST /api/faxes/preview` | The pages as the recipient gets them, with the same refusals as sending |
| `POST /api/faxes/<id>/cancel`, `/retry` | Stop a fax, or send it again |
| `GET /api/faxes/<id>/document`, `/pages/<page>` | The PDF, or one page as a PNG |
| `POST /api/faxes/<id>/read`, `/unread`, `/forward` | Mark read or unread, mail the fax as PDF |
| `GET/PUT/DELETE /api/fax/detection/<number-id>` | A number that takes faxes |
| `GET/PUT/DELETE /api/fax/detection/lines/<line-id>` | A line that takes faxes for numbers not entered |
| `GET/PUT/DELETE /api/users/<id>/fax` | All numbers of a person at once |
| `POST /api/calls/<id>/fax` | Take your own answered call as a fax |
| `GET/PATCH /api/fax/settings` | The [fax settings](/docs/phone-system/fax/settings) |

The [API reference](/docs/development/api-reference/fax) has every route with its fields.
