---
title: Discord voice channels
seoTitle: Discord voice channels for callers - NeoPBX docs
description: Let people with an ordinary phone talk in a Discord voice channel, and answer, mute and pass on their calls from Discord.
order: 25
icon: forum
related: /docs/phone-system/inbound, /docs/phone-system/call-flows, /docs/server/prompts, /docs/command-line/reference/discord
---

Someone with an ordinary phone dials a number and talks with the people in a Discord voice channel. NeoPBX's Discord bot joins the channel when the first caller is through and leaves when the last one hangs up. Several callers share one channel. Callers from inside, callers from outside, a key menu and a call flow all reach it.

The bot can write a message about each call into the channel's chat. People there answer, mute and pass on the call with the buttons under it.

Nothing runs until an admin saves a bot's token. Without one, the server opens no connection to Discord. Traffic leaves the server only to Discord, so no port has to be opened inbound.

## What you need

- A bot of your organisation's own Discord application. A person's account token is refused, and so is a token that belongs to a user that is not a bot.
- The bot in your Discord server, with these permissions in the voice channel: View Channel, Connect, Speak and Send Messages, and Change Nickname on the server. The invitation link asks for exactly these.
- An empty field **Interactions Endpoint URL** in the application's settings in Discord's developer portal. With an address in it, Discord sends the presses on the message's buttons there and not to NeoPBX.
- Permission in NeoPBX to connect a bot (`integration.edit`, with a fresh sign-in) and to set up channels (`discord.edit`).

The bot shows "Phone connected", or the caller's name when you allow it, as its nickname while a phone is in the channel, so nobody talks to a phone without seeing it. A bot that may not change its nickname does not join. One that may not send messages joins, but writes none.

A bot holds one voice connection per Discord server. While it is busy in one channel, a call for another channel of the same server can't get in and [goes on](#when-nobody-takes-the-call). A second bot in the same server can serve another channel at the same time.

## Set up the bot

Open **Settings** → **Integrations and API** and find the **Discord** part.

1. In Discord's developer portal, make an application and add a bot to it.
2. Copy the bot's token and paste it with **Connect a bot**. NeoPBX checks it with Discord and stores it sealed. It does not show the token again.
3. Open the bot's menu, choose **Copy invitation link** and open the link to add the bot to your Discord server.

::: note
Did you add the bot before version 1.4.0? Then it can't write messages yet. Copy its invitation link again, open it and add the bot to the same server once more. Until then calls work without a message.
:::

The bot's line shows its connection: **Connected**, **Connecting**, **Token refused** or **Not connected**, and the servers it is in. Choose **Test a channel…** to let the bot join a voice channel for a moment. The result says in words what failed: the token, a bot that is not in the server, a missing channel, a missing permission, a full channel or a voice connection that did not come up. It also says when the bot joins but can't write messages there. Replacing a token or removing a bot ends its calls.

## Add a channel

Open **Messaging** → **Discord** and choose **Add a channel**. Pick the bot, the Discord server and the voice channel, then set:

- **Number**: the internal number people dial. It comes from the department's number range, like every other number.
- **Name**: what the call log and the live board show.
- **From inside**: who may dial the channel from an extension. People of the channel's department (the default), people of listed departments, or everyone. They also need the permission `discord.use`, which the built-in roles User and up have.
- **From outside**: who may call the channel on a line's number. Nobody can, until you allow one of these: **People's own mobile numbers** (the number a person set for forwarding, when that person may use the channel from inside), **Other numbers** (a list, one number per line) or **Anyone who calls**, which lets in every caller whose number is shown. A withheld number never gets in.
- **PIN**: 4 to 12 digits that callers from outside enter after their number matched. It cannot be all the same digit or a run such as 1234.
- **If nobody takes the call**: where the call goes then, and how long a caller waits alone. See [When nobody takes the call](#when-nobody-takes-the-call).
- **Longest call in minutes**: 180 by default, 0 for no limit.
- **What the caller hears**: see [What callers hear and press](#what-callers-hear-and-press).
- **What happens in Discord**: [the message](#the-message-about-a-call), who may press its buttons, and [the sounds](#sounds-in-discord).

A caller's number can be forged. The PIN is what keeps strangers out, so set one whenever you allow callers from outside. Five wrong PINs from one number within 15 minutes end that number's calls until the window has passed. Twenty wrong PINs from all numbers hold the channel's PIN prompt for everyone.

To reach a channel from a line, choose **Discord channel** as the destination of an incoming number, or as a key in a voice menu. See [Inbound calls](/docs/phone-system/inbound). In a call flow, use [the step for Discord](#send-a-call-from-a-call-flow).

The page **Discord** shows how many callers are in each channel, wait for it or ring there. **End the calls** ends all of them, and the bot leaves.

A call is never recorded while it is in a Discord channel, whatever the recording rules of the caller's extension or line say, because the people in Discord did not agree to it. When the call goes on to a person or a queue, the recording rules count for that part. The call log keeps who called which channel and for how long.

## When nobody takes the call

By default the caller hears why and the call ends. Under **If nobody takes the call** you give it a place to go:

- **The call goes to** takes a destination, such as a queue or a person. The call goes there when the bot can't join, the channel is full, nobody is there, or the connection to Discord breaks, also in the middle of the call.
- **Seconds a caller waits alone** says how long a caller stays in an empty channel. With 0, the default, they wait without end.

A caller the channel does not let in never gets there. They hear why, and the call ends. A call the people in Discord took is over when they leave.

## The message about a call

With **Write a message about each call** the bot writes one message per call into the voice channel's own chat. It edits the message as the call goes on: the call rings, the caller waits or talks since when, who answered and how it ended. New channels write messages. Channels from before version 1.4.0 write none until you turn it on.

- **Notify a role** picks a role of the Discord server that gets a notification when the message appears. Discord notifies a role only when **Allow anyone to @mention this role** is on in the role's settings. The list says which roles the bot can't notify.
- **Show the caller's name in Discord** names a caller in the message and in the bot's nickname, as "Phone: Alice Example". It takes the name of a person of the phone system or the entry in the company phonebook. A name the caller's provider sends is never shown. Without a name the message says "A caller".
- **Show the caller's number in the message** is off by default. A withheld number stays withheld.

### The buttons

**Who may answer, mute, hang up and send on** picks the role whose people may press the buttons, or everyone in the server. With **Nobody**, the default, the message has no buttons.

- **Answer** and **Decline** are there while a call [rings first](#ring-first).
- **Mute** silences the caller until somebody presses **Unmute**. The caller can't undo that with key 1. A caller who muted themselves stays muted until they press 1 again.
- **Send on** passes the call on. It is there only when the call has somewhere to go: the way **Sent on from Discord** in a call flow, or the destination under **If nobody takes the call**.
- **Hang up** ends the call. In a call flow it goes on at **Conversation over** when that leads somewhere.

NeoPBX checks the role on every press. Somebody without it, or somebody who comes too late, gets an answer only they can see. The audit log keeps every press that counted.

## Send a call from a call flow

The step **Connect to Discord** in a [call flow](/docs/phone-system/call-flows) sends the caller into a channel. The channel's own rules say who gets in, and its PIN is asked there too.

![The step that connects a call to Discord and lets it ring first](shot:docs-discord-step)

Under **Where it goes on** each end has a way of its own:

| Way | When |
|---|---|
| Nobody there | Nobody was in the channel within **Seconds the caller waits alone** (60 by default), or nobody answered a call that rang |
| Not reachable | The bot can't join, the channel is full, or the connection breaks |
| Not let in | The channel's rules or its PIN keep the caller out. Left open, the call takes **Not reachable** |
| Conversation over | The people in Discord left, or somebody pressed **Hang up** |
| Time is up | The longest call is over |
| Declined | Somebody pressed **Decline**. Left open, the call takes **Nobody there** |
| Sent on from Discord | Somebody pressed **Send on** |

**Nobody there** and **Not reachable** have to lead somewhere. Left open, **Conversation over** and **Time is up** end the call. The destination under **If nobody takes the call** does not count in a flow.

Under **More settings** the step can say something else than the channel about what the caller hears, the message and the sounds.

### Ring first

Under **When a call comes**, **Join at once** lets the caller into the channel right away. **Ring first** writes the message with **Answer** and **Decline** and lets the caller hear ringing. The bot joins when somebody answers. After **Seconds it rings**, 30 by default, the call goes on at **Nobody there**.

This needs a role that may answer and a bot that may write. The editor warns when one of them is missing. Such a call goes on at **Not reachable**.

## Sounds in Discord

The people in the voice channel hear a soft sound when a caller joins and when one leaves. You can also have one while a call rings first. The bot is then in the channel as long as the call rings. Callers don't hear these sounds.

Each of the three can be the standard sound, no sound, or an [announcement](/docs/server/prompts#add-your-own-announcement) of your own, of which the first 5 seconds play. The button next to the list plays it. New channels start with the sounds for joining and leaving. Channels from before version 1.4.0 stay silent until you turn them on.

![What happens in Discord: the message, the roles and the sounds](shot:docs-discord-channel)

## What callers hear and press

1. The caller dials the channel's number, the line's number or the menu key.
2. A caller from outside enters the PIN and the hash key when asked.
3. The caller hears "One moment, please. You are being connected to the Discord channel." and then "You are now in the Discord channel. To mute or unmute yourself, press 1." When nobody else is there yet, the caller hears "Nobody else is in the channel right now."
4. Key **1** mutes and unmutes, with a short tone.
5. Hanging up leaves the channel. The bot leaves with the last caller.

Change what they hear under **What the caller hears**:

- **Welcome**: the standard announcement, nothing, or an [announcement](/docs/server/prompts#add-your-own-announcement) of your own. Your own plays to its end before the caller enters.
- **While waiting**: music, ringing or nothing until the bot is there. For music you pick the class.
- **Say how to mute**: whether callers hear about key 1. The key works either way.

A call that goes on somewhere else does so without a word. One that has nowhere to go ends with a spoken sentence when the time is up, an admin ended it, the bot was removed from the channel or the connection to Discord was lost. When the bot has to join the channel again to repair the connection and that takes more than three seconds, the callers hear that the connection is being restored. A caller who waits for the bot also hears a sentence when it cannot join or the audio does not connect.

## Permissions and command line

Use `discord.view` to see the channels of a department and `discord.edit` to change them. Connecting a bot needs `integration.edit` and a fresh sign-in. With [several companies on one server](/docs/administration/departments#multi-company-mode), a company's first channel in a Discord server needs `integration.edit` too. After that the company's own admins see its voice channels and roles there and add more. A person without `discord.view` still sees the channels they may dial from their own extension, with number and name only. The phone app and the car use that list.

Set up a bot and a channel from the command line. Put the bot's token in a file and read it from standard input, so it stays out of the command line and the shell history:

```bash
neopbx discord connect --name "Fernhill bot" --bot-token-stdin < token.txt
```

Then list the bot's servers and voice channels, add a channel and test it. Put the bot's id in place of `<bot-id>`, the Discord server's id in place of `<server-id>` and the voice channel's id in place of `<channel-id>`. The listings print them:

```bash
neopbx discord bots
neopbx discord voice-channels <bot-id> <server-id>
neopbx discord add --bot <bot-id> --server <server-id> --voice-channel <channel-id> --number 850 --name Support --inside-everyone --outside-people=false
neopbx discord test <bot-id> --server <server-id> --voice-channel <channel-id>
```

To let a role answer calls and get notified, list the server's roles. Put in `<bot-id>` and `<server-id>` as before, the role's id in place of `<role-id>` and the id that `neopbx discord channels` prints in place of `<phone-channel-id>`:

```bash
neopbx discord roles <bot-id> <server-id>
neopbx discord change <phone-channel-id> --message --ping-role <role-id> --control-role <role-id>
```

All commands are in the [Discord command reference](/docs/command-line/reference/discord).
