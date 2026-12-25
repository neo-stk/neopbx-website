---
title: API reference
description: The NeoPBX HTTP API, with routes, permissions, sign-in for browsers and tokens for scripts.
order: 3
icon: api
fold: true
---

This reference describes {{API_OPERATIONS}} routes on the NeoPBX server.
The areas below cover account access, call routing, live calls, the web caller, provisioning and server operations.

## Base address

The API uses the same address as the web console. For example, the health route on pbx.example.com is `https://pbx.example.com/api/health`. Use the scheme, host and port of your own server. Most routes start with `/api`. The route tables show
the full paths, including routes such as `/metrics` outside that prefix.
The [command line](/docs/command-line/reference) can call many of these routes.

## JSON responses

On success, the server wraps the result as `{"success": true, "data": ...}`.
It leaves out `data` when there is nothing to return.

An error has the form `{"success": false, "error": "...", "code": "..."}`.
The server writes `error` in the request language. When it sends a `code`,
use that stable value in your program.

The [OpenAPI document](/docs/development/api-reference/system#get-api-openapi-json)
and the console's translation strings come back as plain JSON.

## Lists, times and IDs

On a paginated route, set `limit` to the most records to return and `offset`
to the number to skip. Start at offset 0. In `data`, `items` holds the
current page and `total` counts all matching records you can see, before
paging. Paginated responses also return the applied `limit` and `offset`.

Times use RFC 3339 in UTC, with milliseconds and a final `Z`, as in
`2026-12-05T14:03:05.123Z`. A time field that allows an empty value can
return `null`. Record IDs are JSON strings. Keep them as strings even
when they contain only digits.

## Sign in from a browser

1. Read `csrf_token` from `GET /api/auth/state`. Keep the cookies the server
   sets, and send the token in the `X-CSRF-Token` header.
2. Send your username and password to `POST /api/auth/login`. If it asks
   for a second factor, send the challenge and your code to
   `POST /api/auth/login/second-factor`.
3. After sign-in, the browser sends the `neopbx.sid` session cookie.
   Read the session's `csrf_token` from `GET /api/console/bootstrap`
   and send it as `X-CSRF-Token` with every write.

For OpenID Connect, start with the routes in [Identity providers and directory](/docs/development/api-reference/identity). The provider sends the browser back to NeoPBX after sign-in.

## Use an API token in a script

Send the token in the `Authorization: Bearer npt_...` header. Replace
`npt_...` with your full token, including the prefix. This uses the token
alone, with no session cookie or CSRF token.

A full token follows its creator's current permissions. A scoped token only
has the permissions you selected that its creator still holds. Permissions
apply in the departments they reach. You can make either kind read-only.
A read-only token can revoke itself. [Creating tokens](/docs/administration/api-tokens) requires a browser session.

## Status codes

| Status | When you get it |
|---|---|
| 401 | A protected route needs a sign-in. `session_required` means there is no session. `session_idle`, `session_expired` and `session_signed_out` say why it ended. A rejected API token can return `token_invalid`. |
| 403 | The server refuses the request, for example when you lack the route's permission (`permission_denied`), send an invalid CSRF token (`csrf_invalid`) or write with a read-only token (`token_read_only`). |
| 404 | The record is missing or falls outside the scope of your permission. |
| 429 | You hit a request or sign-in limit. Use the `Retry-After` header to find out when to try again. |

<!-- api-areas -->
