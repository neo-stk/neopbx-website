---
title: Voicemail
description: Send unanswered calls to personal or shared mailboxes, record greetings and listen to messages.
order: 15
icon: mail
---

Each extension has a mailbox. Use a shared mailbox when several people need to listen to messages for the same number.

![The shared Fernhill IT support mailbox in the console](shot:docs-mailboxes)

## Set up a mailbox

1. Open **Voicemail** and select your **Mailbox**. In **Settings**, turn on **Callers can leave messages**. Turn on **Take calls nobody answers** to use the mailbox as the fallback for unanswered calls.
2. Open **Greetings**. For **Not available** or **On a call**, choose **Upload…**, **Record with the microphone…** or **Record by phone**. The microphone needs a console opened over HTTPS: select **Start recording**, speak, select **Stop**, listen to it and select **Save**. To replace both greetings for a holiday, record **For a while**, then turn on **Play the temporary greeting** in **Settings**. Once its end time has passed, turning it on again or recording it anew makes it play until you turn it off, unless you set a new end.
3. For a shared mailbox, open **Mailboxes** and select **Add shared mailbox**. Set a free **Number**, choose the **Department** and add extensions under **Who listens to it**. Pick the mailbox as the **Voicemail** destination on a number, inbound rule, menu or forwarding rule.

## Listen to messages

In **Voicemail**, open **Messages** and select a row to play it. Playing marks it as heard. **Forward…** sends a copy to another mailbox. Use `*97` for this phone's own mailbox. To choose another box, call a number routed to the voicemail menu, then enter the mailbox number and PIN, each followed by the pound key. Set the PIN in **Settings**. A desk phone with a message lamp can signal new messages.

Callers hear the greeting and record after the tone. They can skip the greeting with the pound key or use the star key to reach the configured operator. A full mailbox stops accepting messages. If [mail](/docs/server/mail) is configured, **Mail about new messages** can send a link or the audio. When the recording is too large or cannot be read, the mail has a link instead, and the message stays in the mailbox, also with **A mail with the recording, then delete it**.

## Transcripts of messages

![Voicemail transcripts in the settings of a mailbox](shot:voicemail-transcripts)

When [transcripts](/docs/phone-system/recording) are set up on the server, new messages get one, and the mail about the message carries it. A mailbox can differ from the server: set **Voicemail transcripts** to **As on the server**, **On** or **Off** in the extension or in the **Settings** of the mailbox. A shared mailbox has its own setting there.

You can turn transcripts off for your own mailbox yourself. Only an administrator can turn them on again. Turning them on also needs `server.config`. Transcripts you already have stay until their messages are deleted.

A message from a help line never gets a transcript. After an emergency call from a department, the emergency service may call back, so for an hour no message from outside gets one there. The messages themselves arrive as usual.

## Change your status by phone

Dial `*97` on your own phone and press 5. The menu says your status. Press 1 for available, 2 for away, 3 for do not disturb, 4 or 5 for your two own statuses. The next call follows the new status. The menu offers this only on your own phone, so nobody who knows your PIN can change your status from elsewhere.

## Call out from the voicemail menu

An administrator can let the menu of a mailbox call any number. Open the mailbox's **Settings** and turn on **Call any number from the dial-in menu**. It is off by default and not available for shared mailboxes. Press 6 in the menu, enter the number and press the pound key.

The call uses the extension's rights, outbound rules, limits and caller ID, and counts for the extension. A caller from outside needs a PIN of at least six digits. Whoever knows the PIN can call any number at your cost, and the person called sees the extension's number. After wrong PINs the mailbox is locked; each further lockout lasts twice as long, up to a day.

From outside, the menu calls no emergency numbers and no help lines. Hang up and dial the emergency number directly. On a phone of your NeoPBX, an emergency number entered in the menu goes out as an emergency call.

## Copy messages to a backup target

NeoPBX can copy messages to a folder, an SFTP server or S3 storage. Set up a target under [Backup](/docs/server/backup) first.

1. Open **Admin**, **Incoming calls**, **Shared voicemail**, **Settings**. Under **Archive**, pick the target in **Archive to**.
2. Set **Archive after (days)**. With 0, each message is copied within the hour.
3. Decide whether to **Keep the copies when messages get too old**. When it is off, a copy is deleted with its message. A message somebody deletes always takes its copy with it.

![The voicemail archive in the console](shot:voicemail-archive)

The copies are plain WAV files. The messages stay on the server. When a copy fails, NeoPBX tries again every hour, and Admin home and this page show the error.

If a message's file is missing on the server, for example after you restored a backup without the voicemail, NeoPBX plays the message from its copy and puts the file back. This works for copies made after the update to this version, and also when you forward the message.

If you move a message to another mailbox, its copy moves along: after a restore the message goes back to the mailbox you moved it to.

## Delete every message

In the same settings, select **Delete all messages…**, tick **Delete them for good** and confirm with your password. It works only in the console, not from the command line or with an API token. This deletes every message in every mailbox you manage, with its copy in the archive. Greetings and settings stay.

## Permissions and command line

Owners and the extensions assigned to shared boxes can listen to their messages. The `voicemail.view` permission opens **Mailboxes** for the departments it covers. Use `voicemail.edit` to manage shared boxes and `server.config` to change retention, quotas, PIN requirements and the archive. Picking the archive target also needs `backup.view`. Once an archive is set, only a signed-in person can move it to another target or turn it off. Without the archive, messages that have no copy yet never get one; the console tells you how many before you confirm.

List the mailboxes your token can use with the [voicemail commands](/docs/command-line/reference/voicemail).


```bash
neopbx voicemail mine
```
