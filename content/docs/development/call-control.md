---
title: Call control, route points and MCP
description: Control calls from another application, decide where route point callers go and connect an MCP client.
order: 6
icon: api
---

Use the call control API to act on calls from another application. A route point gives the application a short time to decide where an incoming call should go.

## Set up a route point

1. Open **Admin** → **Settings** → **Integrations and API** → **API** and go to **Route points**. Select **Add route point** and enter a name, department and free internal number.
2. Set a timeout and fallback. Save, then select the route point as the destination of an inbound number, call rule, menu key or forwarding rule.
3. Give the application an [API token](/docs/administration/api-tokens). It can listen for `route_point.call_offered` on the events socket or receive it through a [webhook](/docs/development/webhooks), then route or reject the waiting call. The **API** section gives the server's endpoint addresses.

The caller hears ringing while the application decides. After 1 to 300 seconds, depending on the timeout, NeoPBX uses the fallback or ends an unanswered call. If the caller hangs up or the call already left the route point, another routing request returns HTTP 409.

## Connect a client over HTTP

Use the [call control reference](/docs/development/api-reference/call-control) for live state, calls and routing. Send the token in the Authorization header as a Bearer token. The events socket sends updates. Send changes through the HTTP API.

For a client that supports Model Context Protocol over HTTP, use the address under **API** for `POST /api/mcp` and send a Bearer token. The [MCP reference](/docs/development/api-reference/mcp) describes the endpoint. The token's permissions apply to its tool calls.

## Permissions and command line

Reading or editing route points requires `route.view` or `route.edit` in their departments. Listing their waiting calls needs `call.view`. Routing or rejecting needs `call.control`. On ordinary calls a token can act for its own extension or with the relevant scoped permission. In multi-company mode a route point routes within its own department. The events socket does not stream call audio.

List route points with the [route point commands](/docs/command-line/reference/route-points).


```bash
neopbx route-points list
```
