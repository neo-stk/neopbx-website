---
title: Webhooks
description: Send signed phone system events to another service and check whether it received them.
order: 5
icon: link
---

A webhook sends selected NeoPBX events to an HTTP endpoint. Use one to tell another system when a call, device or queue changes.

![The console lists configured webhooks and their last delivery](shot:docs-integrations)

## Add a webhook

1. Open **Admin** → **Settings** → **Integrations and API** and select **Add webhook**. Set a name and a receiver URL, such as https://example.com/pbx/events. Choose a department or leave it empty for server-wide events.
2. Select the event types and enable the webhook. If your receiver is on a private network, add its address range to the allowed networks.
3. Select **Add** and copy the signing secret to the receiver. The console shows it once. In the row menu choose **Send test**, then inspect the delivery log. Find event payload examples under **API** → **Events** on the same page.

Your receiver should verify the signature against the raw request, process each event ID once and return a successful HTTP status promptly. The [webhook protocol](/docs/development/api-reference/webhooks) lists the API routes. The [signature instructions](https://github.com/neo-stk/neopbx/blob/main/docs/webhooks.md#checking-the-signature) show the headers and signed bytes.

## When a recording is ready

`recording.ready` tells your system that a recording can be played. It goes to the webhooks of the department the recording belongs to and to server-wide ones. The event names the recording, the call and its two sides, and never holds the audio or a link to it: fetch the audio with an API token through the [recordings API](/docs/development/api-reference/recordings). For a call to a help line it holds no outside number.

## The mood of a call

Turn on **Send the mood of calls** in a webhook with `call.record`, and the event of a recorded call has `sentiment_score`, its [mood](/docs/phone-system/recording#see-the-mood-of-a-call) from 1 to 5. This is personal data that leaves your server, so it is off until you turn it on. You need the right to see the recordings of the webhook's department, or of all departments for a server-wide webhook.

The score is made after the call. The event waits for it for this webhook, 15 minutes at most. A call without a score has no `sentiment_score`, and emergency calls, calls to help lines and calls from outside in the hour after an emergency call never have one. The delivery log shows the body without the score and without its signature.

## Check failed deliveries

The delivery log shows the receiver's status, attempts and next retry. After 12 failed attempts a delivery stops retrying. You can send it again by hand. Deliveries can arrive out of order. Completed attempts stay in the log for 30 days. The receiver cannot use custom webhook headers or mutual TLS.

## Permissions and command line

Viewing needs `integration.view` and changing needs `integration.edit` from a system role. A settings change from the console asks you to verify your identity.

List configured webhooks with the [webhook commands](/docs/command-line/reference/webhooks). Use the [events commands](/docs/command-line/reference/events) to see event types.


```bash
neopbx webhooks list
```
