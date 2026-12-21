---
title: Discord voice channels
seoTitle: Discord voice channels for callers - NeoPBX docs
description: Let people with an ordinary phone dial a number and talk in a Discord voice channel, from inside or from outside with a PIN.
order: 25
icon: forum
related: /docs/phone-system/inbound, /docs/phone-system/call-flows, /docs/command-line/reference/discord
---

Someone with an ordinary phone dials a number and talks with the people in a Discord voice channel. NeoPBX's Discord bot joins the channel when the first caller is through and leaves when the last one hangs up. Several callers share one channel. Callers from inside, callers from outside and a key menu all reach it the same way.

Nothing runs until an admin saves a bot's token. Without one, the server opens no connection to Discord. Traffic leaves the server only to Discord, so no port has to be opened inbound.

## What you need

- A bot of your organisation's own Discord application. A person's account token is refused, and so is a token that belongs to a user that is not a bot.
- The bot in your Discord server, with these permissions in the voice channel: View Channel, Connect and Speak, and Change Nickname on the server. The invitation link asks for exactly these.
- Permission in NeoPBX to connect a bot (`integration.edit`, with a fresh sign-in) and to set up channels (`discord.edit`).

The bot shows "Phone connected", or the caller's name when you allow it, as its nickname while a phone is in the channel, so nobody talks to a phone without seeing it. A bot that may not change its nickname does not join.

A bot holds one voice connection per Discord server. A second channel of the same server waits until the first is free. A second bot in the same server can serve another channel at the same time.

## Set up the bot

Open **Settings** → **Integrations and API** and find the **Discord** part.

1. In Discord's developer portal, make an application and add a bot to it.
2. Copy the bot's token and paste it with **Connect a bot**. NeoPBX checks it with Discord and stores it sealed. It does not show the token again.
3. Open the bot's menu, choose **Copy invitation link** and open the link to add the bot to your Discord server.

The bot's line shows its connection: **Connected**, **Connecting**, **Token refused** or **Not connected**, and the servers it is in. Choose **Test a channel…** to let the bot join a voice channel for a moment. The result says in words what failed: the token, a bot that is not in the server, a missing channel, a missing permission, a full channel or a voice connection that did not come up. Replacing a token or removing a bot ends its calls.

## Add a channel

Open **Messaging** → **Discord** and choose **Add a channel**. Pick the bot, the Discord server and the voice channel, then set:

- **Number**: the internal number people dial. It comes from the department's number range, like every other number.
- **Name**: what the call log and the live board show.
- **From inside**: who may dial the channel from an extension. People of the channel's department (the default), people of listed departments, or everyone. They also need the permission `discord.use`, which the built-in roles User and up have.
- **From outside**: who may call the channel on a line's number. Nobody can, until you allow one of these: **People's own mobile numbers** (the number a person set for forwarding, when that person may use the channel from inside), **Other numbers** (a list, one number per line) or **Anyone who calls**, which lets in every caller whose number is shown. A withheld number never gets in.
- **PIN**: 4 to 12 digits that callers from outside enter after their number matched. It cannot be all the same digit or a run such as 1234.
- **Show the caller's name in Discord**: the bot's nickname names a caller the phone system knows, as "Phone: Alice Example". A number is never shown.
- **Longest call in minutes**: 180 by default, 0 for no limit.

A caller's number can be forged. The PIN is what keeps strangers out, so set one whenever you allow callers from outside. Five wrong PINs from one number within 15 minutes end that number's calls until the window has passed. Twenty wrong PINs from all numbers hold the channel's PIN prompt for everyone.

To reach a channel from a line, choose **Discord channel** as the destination of an incoming number, or as a key in a voice menu. See [Inbound calls](/docs/phone-system/inbound).

The channel's page shows who is in each channel by phone. **End the calls** ends every call in the channel, and the bot leaves.

A call into a Discord channel is never recorded, whatever the recording rules of the caller's extension or line say, because the people in Discord did not agree to it. The call log keeps who called which channel and for how long.

## What callers hear and press

1. The caller dials the channel's number, the line's number or the menu key.
2. A caller from outside enters the PIN and the hash key when asked.
3. The caller hears "One moment, please. You are being connected to the Discord channel." and then "You are now in the Discord channel. To mute or unmute yourself, press 1." When nobody else is there yet, the caller hears "Nobody else is in the channel right now."
4. Key **1** mutes and unmutes, with a short tone.
5. Hanging up leaves the channel. The bot leaves with the last caller.

A call ends with a spoken sentence when the time is up, an admin ended it, the bot was removed from the channel or the connection to Discord was lost. When the bot has to join the channel again to repair the connection and that takes more than three seconds, the callers hear that the connection is being restored. A caller who waits for the bot also hears a sentence when it cannot join or the audio does not connect. Nothing retries, and the caller can call again.

## Permissions and command line

Use `discord.view` to see the channels of a department and `discord.edit` to change them. Connecting a bot needs `integration.edit` and a fresh sign-in. A person without `discord.view` still sees the channels they may dial from their own extension, with number and name only. The phone app and the car use that list.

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

All commands are in the [Discord command reference](/docs/command-line/reference/discord).
