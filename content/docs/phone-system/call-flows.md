---
title: Call flow designer
seoTitle: Call flows, written as a story - NeoPBX docs
description: Write what happens to a call as a story, try a draft without calling and publish a version for callers.
order: 24
icon: flowchart
howto: build-a-flow, try-it-before-it-is-live, publish-for-callers
related: /docs/phone-system/inbound, /docs/phone-system/office-hours, /docs/command-line/reference/call-flows
---

Use a call flow when a caller's path depends on several decisions, such as opening hours, a key press and an answer from another system. A flow has an internal number. Extensions can dial it, and incoming numbers, inbound rules, voice menus and other flows can send calls to it.

The designer shows a flow as a story that reads from top to bottom. Each step is one sentence, such as "Ask for 4 to 10 digits and keep them in order" or "Put the call through to 200". The example on this page is the order line of the sample company Fernhill IT: callers enter their order number, the flow asks the shop's system and tells them where the order is.

![The story of the Fernhill IT order line](shot:docs-flows)

## Read a flow

- A step with one way on is followed by the next sentence at the same depth.
- A step with several ways on shows each way as an indented branch, headed by when it is taken: "If the entry fits", "If a wrong key comes", "If no key comes", "If it fails". Click a heading's arrow to fold the branch.
- Ways that lead to the same step are written once, where a call meets that step first with the least indentation. Every other way to it is a row "Go on at: …". Select it to jump to the step.
- A way that leads nowhere shows "Nothing set here yet". The call would end there. Steps no call reaches come last, under their own heading.
- Findings from the check show at the step they are about. Findings about the whole flow show above the story.
- **Changes not published** above the story lists, step by step, what the draft changes against the published version.
- **Search in this flow** finds sentences, prompts, labels and step ids. Enter goes to the next match.

## Build a flow {#build-a-flow}

1. Open **Incoming calls** → **Call flows** and choose **Add call flow**. Give the flow a department, a name and a free internal number. Under **Start from**, choose a ready-made flow, a file or **A short welcome**. The ready-made flows include closed hours, a menu, a queue with callback, known callers first, holidays, a survey after the call, asking before recording, an order status and messages after hours. What only you can know, such as a destination or a mail address, is left empty, and the check names it at the step.
2. Select a sentence to change the step. Its settings open under it: the ones the step needs first, the rest under **More settings**. A variable you name in a setting is made when the flow lacks it.

   ![The settings of the step that asks for digits, open under its sentence](shot:docs-flows-step)

3. To add a step, select the **+** at the end of a row. The sheet **What should happen?** lists the steps in plain words, such as **Say something**, **Ask for a key**, **Put the call through**, **Check the office hours** and **Ask another system**. It also has a search and **Go on at another step**. A new step takes the place where you added it, and each of its ways goes on to what came after it, so the flow still works.

   ![The sheet that asks what should happen](shot:docs-flows-add)

4. To remove a step, select it and press Delete. A step with one way on is taken out and the ways around it are joined. A step with branches asks first, because what follows only from it goes with it.

Copy, cut and paste take a step with everything that follows only from it. The copy is also written to the clipboard, so it pastes into another flow and into another server. Pasted steps get free ids and bring the variables they use. Undo and redo are above the story.

The story works with the keyboard: Up and Down move from row to row, Left folds a branch, Right unfolds it, Enter opens a step, Insert adds one, Delete removes one, Ctrl+C, Ctrl+X and Ctrl+V copy, cut and paste, Ctrl+Z and Ctrl+Y undo and redo, and Ctrl+F searches.

A menu's key goes into the call's record. When the keys mean more than a choice, such as a short code, open the menu's **More settings** and tick **Do not keep the key**. The record, the webhook and the exports then leave it out. They still name the steps that follow, so send the keys to the same step if nobody should tell them apart.

## Take messages and send them by mail {#take-messages}

The step **Record a message** keeps what the caller says after the tone. The message is a recording of the flow's department: whoever may see its recordings finds it under **Recordings**, and it is encrypted and archived like every other [recording](/docs/phone-system/recording). Messages are kept for 30 days; to change that, open **Settings** → **Recordings** and set **Keep messages from call flows for (days)**. The change holds for new messages; an update or a new setting never deletes one that is there any earlier. A recording rule with a notice plays it before the message. Nothing is recorded when the caller objects, when nobody may record their extension, or when the storage is full.

When a message can't be recorded, the step goes on at **If the message could not be recorded**. Send the caller to a person there, for example. If you leave it open, the caller hears that the service is not available, and the flow goes on as if nothing was recorded. When messages are lost because the storage is full, the notice doesn't play or the file can't be saved, Admin home shows how many and the [event log](/docs/administration/event-log) says why.

To send the message itself, open the step that sends a mail and choose the message under **Attach the recording**.

![The mail step with the message attached](shot:docs-flows-mail)

- The audio leaves your server with the mail. The recipient is one address you type out, never a variable.
- You need the permission to see recordings (`recording.view`) in the flow's department, besides changing call flows.
- A file larger than the limit for voicemail mails stays on the server, and the mail says so.

## Try it before it is live {#try-it-before-it-is-live}

Select **Save draft**, then **Try it**. The server plays the call against a simulated phone system. Nothing reaches a phone, a provider or a mail server.

1. Choose **The saved draft** or **The published version**.
2. Under **Keys the caller presses**, enter one line each time the flow waits for keys.
3. Set the caller's number and the time of the call if the flow depends on them. For a step that asks another system, enter the status and body of the answer to test with. Select **Send the requests for real** only when the real system should be asked.
4. Select **Run**.

The result lists what the caller hears and presses, the path through the flow and the variables at the end, and lets you step through the path. The story and the map mark the path.

![A test run with the keys 4711 and the answer "shipped"](shot:docs-flows-try)

To hear the draft on a real phone, open **More** and choose **Call my phone with the draft**. Your phone rings, and answering runs the saved draft. Callers from outside still get the published version.

## Publish for callers {#publish-for-callers}

Select **Publish…** to make the checked draft live. Callers use the published version. Draft changes stay in the designer until you publish them. **Versions** under **More** lists the versions, so you can publish an older one or bring it back into the draft.

Use the flow as the destination of an incoming number, a rule or a voice menu key, or dial its internal number.

With a published flow, the **Calls** list above the story can show how many real calls of the last 7 or 30 days came through each step and way. A draft you try from your own phone does not count.

## The map

The second tab, **Map**, shows the same flow as boxes and wires. It is useful when many ways meet in one step, which the story writes as several "Go on at" rows. Both views edit the same flow.

![The map of the order line](shot:docs-flows-map)

## Turn a voice menu into a flow

Open a voice menu under **Menus** and choose **Turn into a call flow**. NeoPBX makes a flow that does what the menu does, on a number of its own. The sheet lists first what the flow leaves out, such as an uploaded greeting or dialling an extension during the menu. You can move the numbers that send calls to the menu over to the flow.

## Secrets, import and export

Keep credentials in the flow's secrets: open **More** and choose **Secrets**. **Export file** saves the flow as a file, and **Import file…** puts a file from this or another server into the draft.

If a published flow refers to a destination you delete, a later transfer fails and the flow takes its fallback. Parallel branches and predictive dialing are not available in the designer.

## Permissions and command line

Use `callflow.view` to see flows in the departments it covers. Use `callflow.edit` to create, test and publish. The server-wide rules for HTTP requests need `server.config`.

List published and draft flows with the [call flow commands](/docs/command-line/reference/call-flows).

```bash
neopbx call-flows list
```
