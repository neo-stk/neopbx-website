---
title: Team chat and SMS
description: Message colleagues in team chats and answer SMS sent to numbers your department uses.
order: 5
icon: chat
---

Use chat for direct, group or department conversations. Add an SMS provider to let a team respond to messages from people outside the company.

![A conversation in Fernhill IT's team chat](shot:docs-chat)

## Message colleagues

1. Open **Chat** in the console or the web caller. Select **New conversation**, then **One person** or **A group**. Pick the people and start the conversation. Your department chat appears when you open the list.
2. Write a message and choose **Send**. Use **Attach files** to include documents or images. Type an at sign followed by a username to notify a participant, even if they muted the conversation.
3. To add standard replies for outside conversations, open **Chat settings**, then **Quick replies**.

Only participants can read team chats. A message can have up to 4,000 characters and ten attachments. The maximum file size comes from **General** under **Chat settings**. In the desktop app, pictures, PDF, text, CSV, Office and OpenDocument files open with a click. Every other file can be saved. The server can close inactive outside conversations or delete old messages and files on a schedule.

## Connect SMS

1. Set a publicly reachable [console address](/docs/server/settings#listener-storage-and-console). Open **Chat settings**, then **SMS**. Choose **seven.io** under **SMS provider**. Enter the **API key** and **Signing key** from the provider, then select **Save provider**.
2. Copy the **Webhook address** to seven.io for incoming SMS and delivery reports. Select the seven.io events `sms_mo` and `dlr`.
3. Select **Add a number** under the SMS numbers, choose a number and set its destination to an extension, ring group or queue. If you leave the destination empty, only supervisors see incoming messages. A queue offers them to logged-in agents who are off break.
4. In **Chat**, open a waiting conversation and select **Take** or reply to claim it. You can hand it to another agent or mark it dealt with. If the sender writes again after closure, a new conversation starts.

A conversation belongs to whoever took it while they may see the shared chats of its department. When they move to another department, lose the permission or their account is disabled, it goes back to the others. If nobody else can take it, the supervisors get a notification.

SMS supports text only up to 1,530 characters. Conversation offers do not join the call queue's order or affect its counts. SMS routing does not follow office hours. The test provider stays on the server and sends no text messages to real phones.

## Permissions and command line

Team conversation access comes from membership. To handle outside conversations, agents need `chat.view` in the department. Supervisors use `chat.edit` there to manage conversations, quick replies and numbers. Changing the SMS provider needs `chat.edit` from a system role and fresh authentication in the console.

To check files for malware, enter the address of a running clamd under **General** in **Chat settings**. That needs `server.config` as well. A file clamd can't check is refused, and Admin home says since when and why the check fails.

List waiting conversations with the [chat commands](/docs/command-line/reference/chat).


```bash
neopbx chat list --show waiting
```
