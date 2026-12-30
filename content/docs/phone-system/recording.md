---
title: Call recording
description: Choose which calls to record, set a notice and control how long audio is kept.
order: 16
icon: video_library
---

Use recording rules to capture calls automatically or let the people on a call start a recording when needed.

![The recording rules list with scope, direction and notice](shot:docs-recording-rules)

## Choose which calls to record

1. Open **Recording rules** and select **Add rule**. Under **Applies to**, pick an extension, queue, trunk, department, [conference room](/docs/phone-system/conference-rooms#record-a-conference) or the whole server. Choose a direction under **Calls**.
2. Set **Recording** to **Always**, **On demand** or **Never**. Under **Before the recording**, choose **Notice** or **Notice with objection** if callers should hear a prompt. With objection enabled, set **Key to object**.
3. Set how long the rule keeps recordings and whether **The parties may pause and stop it**. Select **Save rule**.

A rule for a specific extension takes precedence over one for a queue, trunk, department or server. Emergency calls need a rule for emergency calls. A change of the rules after which some call is kept for less time than before needs a signed-in person who confirms their password; an API token can't make it. That holds for fewer days in a rule, for a rule you delete, move or switch on or off, and for a new rule that takes calls from one that keeps them longer, such as one for a department without days of its own. Recordings already made keep their time. When a caller objects, the conversation can continue without an automatic recording. What you stop or pause stays so when the server restarts, and nobody who objected is asked again.

Moving an extension, a queue or a number to another department can keep its calls for less time, or stop recording them, because the rules there differ. That also needs a signed-in person who confirms their password. So does moving a number to another trunk whose rule keeps its calls for less time, or that has no rule. The rule of an extension or a queue moves with it to the new department.

A pause leaves silence in the recording, and what is said then is not recorded. NeoPBX says that a recording is paused only once it is silent. If it can't pause the recording, it stops it and says that instead. The same goes for a recording that can't go on after a pause.

## Play and keep recordings

Open **Recordings** and select a call to play or download its audio. To act on several, tick them: **Download** puts them into one ZIP file (up to about 2 GB) and **Delete…** deletes them after asking. With every row of a page ticked, **Delete all matching…** counts what your search and filters match, asks, and deletes exactly the recordings it counted. Open **Settings** → **Recording and speech** to set the server retention, free disk space, encryption for new files and an archive target. By default the server keeps recordings for 90 days, and messages callers leave in a [call flow](/docs/phone-system/call-flows#take-messages) for 30 days. Deleting a recording deletes its copy in the archive too; if the copy can't be removed, the recording stays and NeoPBX says so. If storage is full or below its free-space reserve, new recordings stop.

If the server stops before it saved who talked in a recording, it finds the audio again at the next start and adds it to its call. When it can't tell the call, **Admin** → **Home** says so: listen to these recordings and delete what you don't need.

### In the apps {#in-the-apps}

In the phone app and the desktop app, open **Recent** and choose **Recordings**. The row is there once there is a recording you may hear: of a call of yours, or of your department if you have that right. Select a recording to play it. **Delete** shows only if you may delete recordings in that department. If the server could not delete a recording, it stays in the list with the reason. The app plays recordings from memory and saves no audio on the device.

![The list of recordings in the desktop app with the player open, in light and dark](https://img.rath.li/neo-stk/neopbx/pr-2809/recordings-6952e2d1.png "852x720")

### When a recording can't be deleted

NeoPBX plays a recording from the archive only when the copy is the file it archived. If somebody changed the copy on the target, you read that instead.

A recording goes together with its copy in the archive. If the archive target doesn't let the copy be removed, the recording stays and shows **Not deleted** in the list. The server tries again every hour until it's gone, and Admin home counts the ones that wait. Choose **Not deleted** as the state to list them.

If the copy can never be removed, someone who may delete recordings on the whole server, by default the owner, deletes the recording again and chooses **Delete and leave the copy**. The question names the backup target and the place where the copy is, also when the target points somewhere else by now. The audit log keeps both, so you can show later what stayed where.

If the archive's target doesn't hold the copies, for example because its drive is away or the target now points to another server, NeoPBX deletes no copy and writes no new one. See [When a target doesn't hold its copies](/docs/server/backup#when-a-target-doesnt-hold-its-copies). If only single recordings can't be archived, Admin home says how many, how old the oldest is and why.

### When the archive's target is switched off {#when-the-archives-target-is-switched-off}

If you switch the archive's backup target off under **Settings** → **Backup and updates**, the archive stops, and Admin home says **Recordings are not being archived**. Recordings that would move to the target stay on the server for that time. The ones already on the target still play and can be deleted.

Switch the target on again, or choose another one in **Archive to** under **Settings** → **Recording and speech**. You can only choose a target that is on. If scheduled backups are copied to the target too, they also start again when you switch it on.

### When the drive with the recordings is away {#when-the-drive-with-the-recordings-is-away}

If the recordings are on a drive of their own and it isn't mounted, Admin home says **The files of call recordings are missing**. NeoPBX then deletes no recording, neither for its age nor when you delete one: that one goes once the drive is back. To tell the two apart, the server keeps a file named `.neopbx-files` in the folder `recordings` of the media folder. Leave it there.

If the files are lost for good, for example after you restored a backup without the recordings, create an empty file named `.neopbx-files` in that folder. Then recordings are deleted at their time again.

New recordings made while the drive is away wait on the server's own disk. You can play them as usual, Admin home says how many there are, and the server moves them to the drive within a minute after it is back. If one can't be moved, it stays and Admin home says why. The free disk space you set to keep counts for the server's disk in the meantime: when it runs low, new recordings stop.

Voicemail messages, faxes and meeting recordings that arrive while their drive is away wait on the server's own disk in the same way. You open them in the console as usual; on the phone, a voicemail message plays once the drive is back. Until then the menu says that it can't be played now, and it stays new. When the server's own disk is nearly full, callers hear that the mailbox is full, a fax waits until there is room, and no meeting recording starts.

A greeting you speak on the phone while the drive with the greetings is away waits in the same way. Callers hear the standard greeting until the drive is back. Greetings of mailboxes and menus, prompts, music on hold and chat files you upload in the meantime are refused with the reason: upload them again once the drive is back. Admin home names the folder.

### After an update from an earlier version

Earlier versions gave a recording no deletion date if the server stopped during the call. After the update each of these gets the date its rule or the setting gave it when it was made, but at least a week from the update. If you want to keep one, download it in that week. Recordings made while you kept them for ever stay.

## Get a mail about new recordings

Open **Admin**, **People**, edit the extension and turn on **Mail about new recordings**. Its person then gets a mail about each new recording of their calls, with who talked, when and for how long. The link leads to the recording in the console, after the sign-in. The mail never carries the audio. It needs [mail](/docs/server/mail) to be set up, and is off by default.

## Turn recordings into text

Under **Settings** → **Recording and speech**, go to **Transcripts** and turn on **Transcribe recordings**. New recordings then get a transcript, which stands under the player of the call. Transcripts are off by default, and with the local engine the audio stays on your server.

A queue and an extension can differ from the server. Edit one and set **Recording transcripts** to **As on the server**, **On** or **Off**. If a call touches several, one **Off** wins over every **On**. Turning it on also needs `server.config`. Turning it off stops new transcripts; the ones you have stay until their recordings are deleted.

Emergency calls, calls to help lines and calls on which someone objected to being recorded never get a transcript, whatever you set. After an emergency call from a department, the emergency service may call back, so for an hour no call from outside to that department gets one either. A transcript is made once its call is over.

## See the mood of a call

![A transcript with its summary and the mood of the call](shot:call-mood)

In the same settings, under **Summaries**, turn on **Score the mood of calls**. Each new transcript of a recording then gets a score from 1 (very negative) to 5 (very positive). It needs text generation and covers the departments you tick there. The transcripts of these departments go to the service you entered.

Whoever may read the transcript sees the score. The report **Mood of the calls per day** shows the average of each queue only for finished days, in the server's time zone, with at least 5 scored calls taken by at least two agents. Hourly reports show no average. NeoPBX shows no scores per agent. Voicemail and the messages callers leave in a call flow get no score.

## Permissions and command line

Each extension can play and download its own call recordings. Use `recording.view` and `recording.delete` for access and deletion in the departments they cover. Changing rules needs `recording.edit`. Trunk and server rules require that permission from a system role. Server defaults need `server.config`.

List extension rules with the [recording rule commands](/docs/command-line/reference/recording-rules). See [recordings](/docs/command-line/reference/recordings) for audio and retention commands.


```bash
neopbx recording-rules list --applies-to extension
```
