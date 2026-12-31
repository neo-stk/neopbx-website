---
title: Call flow editor
seoTitle: Build call flows on one map - NeoPBX docs
description: Build what happens to a call step by step on a map, play the caller to try a draft, and publish a version for callers.
order: 24
icon: flowchart
howto: build-a-flow, try-it-before-it-is-live, publish-for-callers
related: /docs/phone-system/inbound, /docs/phone-system/office-hours, /docs/command-line/reference/call-flows
---

Use a call flow when a caller's path depends on several decisions, such as opening hours, a key press and an answer from another system. A flow has an internal number. Extensions can dial it, and incoming numbers, inbound rules, voice menus and other flows can send calls to it.

The editor shows a flow as a map that reads from top to bottom, with every step you can add beside it. Each step says what it does in words, such as "Ask for 4 to 10 digits and keep them in order" or "Put the call through to 200". The example on this page is the order line of the sample company Fernhill IT: callers enter their order number, the flow asks the shop's system and tells them where the order is.

![The Fernhill IT order line on the map](shot:docs-flows)

## Read a flow {alias=the-map}

- A line says when it is taken: "Entry fits", "No key", "Presses 1", "Closed". Lines that lead to the same step join above it.
- A way back to an earlier step ends in a mark that names it, such as "Back to: Ask for a key". Select the mark to go there.
- A way that leads nowhere ends in **Add step**. The call would end there, so the flow can't be published until something follows. Steps no call reaches stand beside the flow under their own heading.
- A problem shows as a mark on the step, and in words at the setting when you open the step. The count in the bar takes you from one problem to the next.
- Turn the wheel to zoom and drag the background to move the map. The buttons in the corner zoom and show the whole flow.
- **More** → **Search in this flow** finds steps by their words, names and settings.

The button next to **More** shows the same flow as a list. The steps are numbered, and a line down the side shows which ways belong to which step. A way that goes on at a step further down names it by its number, such as "Otherwise → 8 Put the call through to 200". Select it to go there. A way with steps of its own folds.

![The same flow as a list](shot:docs-flows-outline)

A phone opens with the list. You build, change and try a flow the same way in both. Only placing steps by hand needs the map.

![The list on a phone](shot:docs-flows-list)

## Build a flow {#build-a-flow}

1. Open **Incoming calls** → **Call flows** and choose **Add call flow**. Give the flow a department, a name and a free internal number. Under **Start from**, choose a ready-made flow, a file or **An empty flow**. The ready-made flows include closed hours, a menu, a queue with callback, known callers first, holidays, a survey after the call, asking before recording, an order status and messages after hours. What only you can know, such as a destination or a mail address, is left empty, and the check names it at the step.
2. Drag a step from the side of the window onto a **+**, or onto a row of the list. The new step is connected at once, and what came after it follows on. Type under **Find a step** to narrow the steps down. The button in front of the flow's name hides them and brings them back. Windows narrower than 1024 px leave them out.

   You can also select a **+** on a line, or **Add step** where a way ends. The list **What should happen?** opens right there, with the same steps.

   ![The list of steps, open at a line](shot:docs-flows-add)

3. Select a step to change it. Its settings open at the side: the ones the step needs first, the rest under **More settings**. The map changes while you type. Drag the edge of the panel to make it wider.

   ![The settings of the step that asks for digits](shot:docs-flows-step)

4. To move a step to another line, drag it onto a **+** there. To send a way to a step that is already there, drag its line onto the step, or select the **+** and choose **Go on at another step**.
5. Right-click a step, or open its menu, to copy, cut, paste, duplicate, move or remove it. When you remove a step in the middle, what is left is joined. The editor asks first when other steps would go with it.

### Place steps by hand {#place-steps-by-hand}

The map arranges the steps by itself. To put one somewhere else, drag it onto free room. It stays there, and what follows it comes along. While you drag, the step lines up with others nearby.

![Two steps placed by hand](shot:docs-flows-placed)

A step keeps its distance from its own place, so the rest of the flow goes on arranging itself when you add or remove something. **Back to its place** in a step's menu puts one step back, **Tidy up** puts back all of them. Where a step stands changes nothing for callers and doesn't have to be published.

A step you drag from the side onto free room stands there unconnected, under **Steps no call reaches**. Drag a line onto it when you are ready.

### Numbers filled in during the call {#numbers-filled-in}

**Put the call through** and **Call someone** also take a number that is only known during the call, such as `{{digits}}`, the digits the caller entered. **May reach** then says how far it goes: **Internal numbers only** or **Outside numbers too**.

A step whose number comes from the caller reaches internal numbers until you choose, and **Admin** → **Home** names the flow. With outside numbers allowed, the call goes to countries whose number plan NeoPBX has. For any other country, name it under **Allowed countries** in **Limits of outside calls**. Premium, shared-cost and personal numbers stay closed to callers.

### Words, conditions and copies

**What it says** takes the words the caller should hear. While you type, the editor offers the prompts the server has recordings of. Other words are spoken by [text to speech](/docs/server/prompts).

A condition is built from a value, a comparison and what to compare with, for example "the caller's number", "starts with" and "+4930". Choose **Write as expression** for anything beyond that.

A copy is also written to the clipboard, so it pastes into another flow and into another server. Pasted steps get free ids and bring the variables they use.

The editor works with the keyboard: the arrows go from step to step and to each **+**, Enter opens, + adds a step, M moves one, Shift with an arrow places one by hand, Delete removes one, Ctrl+C, Ctrl+X, Ctrl+V and Ctrl+D copy, cut, paste and duplicate, Ctrl+Z and Ctrl+Y undo and redo, Ctrl+S saves and Ctrl+F searches. **More** → **Keyboard** lists them.

A menu's key goes into the call's record. When the keys mean more than a choice, such as a short code, open the menu's **More settings** and tick **Do not keep the key**. The record, the webhook and the exports then leave it out. They still name the steps that follow, so send the keys to the same step if nobody should tell them apart.

## Take messages and send them by mail {#take-messages}

The step **Record a message** keeps what the caller says after the tone. The message is a recording of the flow's department: whoever may see its recordings finds it under **Recordings**, and it is encrypted and archived like every other [recording](/docs/phone-system/recording). Messages are kept for 30 days; to change that, open **Settings** → **Recordings** and set **Keep messages from call flows for (days)**. The change holds for new messages; an update or a new setting never deletes one that is there any earlier. A recording rule with a notice plays it before the message. Nothing is recorded when the caller objects, when nobody may record their extension, or when the storage is full.

When a message can't be recorded, the step goes on at **Could not be recorded**, which you set under **Where it goes on**. Send the caller to a person there, for example. If you leave it open, the caller hears that the service is not available, and the flow goes on as if nothing was recorded. When messages are lost because the storage is full, the notice doesn't play or the file can't be saved, Admin home shows how many and the [event log](/docs/administration/event-log) says why.

A mail step you add after a recording has the message attached. To change that, open the step and choose under **Attach the recording**.

![The mail step with the message attached](shot:docs-flows-mail)

- The audio leaves your server with the mail. The recipient is one address you type out, never a variable.
- You need the permission to see recordings (`recording.view`) in the flow's department, besides changing call flows.
- A file larger than the limit for voicemail mails stays on the server, and the mail says so.

## Send calls to Discord

The step **Connect to Discord** connects the caller with the people in a Discord voice channel. The call can join at once, or ring in Discord until somebody answers there. The flow goes on by how it ended: nobody there, not reachable, declined, sent on and more. [Discord voice channels](/docs/phone-system/discord#send-a-call-from-a-call-flow) describes every way.

## Try it before it is live {#try-it-before-it-is-live}

Select **Try it**. The editor saves the draft and starts a call against a simulated phone system. Nothing reaches a phone, a provider or a mail server. You are the caller:

1. Read what the caller hears, line by line. The map marks the way the call took and the step it is at.
2. Press keys on the keypad or on your keyboard, or choose **Press nothing**. At a recording, speak, stay silent or hang up.
3. When the call reaches office hours, a queue, a lookup or a request to another system, choose what it finds there. For a request, enter the answer to test with.
4. **Back** takes your last answer back. **Call again** starts over.

At the end you see how the call ended, the mails and messages it would have sent, and the variables.

![A call with the keys 4711 and the shop's answer "shipped"](shot:docs-flows-try)

While you play, no request leaves the server. At the end, **Send the requests for real** runs the same call once more with real requests to the other systems.

Under **Who calls and when**, set the caller's number, the number dialled and the time, or try the published version. **Call again** uses them.

To hear the draft on a real phone, open **More** and choose **Call my phone with the draft**. Your phone rings, and answering runs the saved draft. Callers from outside still get the published version.

## Publish for callers {#publish-for-callers}

Select **Publish…** to make the checked draft live. Callers use the published version. Draft changes stay in the editor until you publish them, and the dialog lists them step by step. **Versions** under **More** lists the versions, so you can publish an older one or bring it back into the draft.

Use the flow as the destination of an incoming number, a rule or a voice menu key, or dial its internal number.

With a published flow, **More** can show how many real calls of the last 7 or 30 days came through each step and line. A draft you try from your own phone does not count.

## Turn a voice menu into a flow

Open a voice menu under **Menus** and choose **Turn into a call flow**. NeoPBX makes a flow that does what the menu does, on a number of its own. The sheet lists first what the flow leaves out, such as an uploaded greeting or dialling an extension during the menu. You can move the numbers that send calls to the menu over to the flow.

## Flow settings, secrets, import and export {alias=secrets-import-and-export}

To set where a call goes when anything goes wrong, select **When someone calls**. The flow's variables, language, time zone and limits are under **More** → **Flow settings**.

Keep credentials in the flow's secrets: open **More** and choose **Secrets**. **Export file** saves the flow as a file, and **Import file…** puts a file from this or another server into the draft. A server older than 1.4.0 doesn't take a file with steps placed by hand: choose **Tidy up** before you export for one.

If a published flow refers to a destination you delete, a later transfer fails and the flow takes its fallback. Parallel branches and predictive dialing are not available in the editor.

## Permissions and command line

Use `callflow.view` to see flows in the departments it covers. Use `callflow.edit` to create, test and publish. The server-wide rules for HTTP requests need `server.config`.

List published and draft flows with the [call flow commands](/docs/command-line/reference/call-flows).

```bash
neopbx call-flows list
```
