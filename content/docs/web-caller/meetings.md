---
title: Video meetings
description: Set up browser meetings, invite guests and decide who can join from the lobby or by phone.
order: 6
icon: video_settings
---

Use a meeting link to talk with colleagues or guests in the browser. People can share their screen, use the room chat or dial in if your server has telephone access set up.

![The new meeting form in the NeoPBX console](shot:docs-meetings)

## Enable the meeting service

For Docker, set `NEOPBX_MEETINGS=on` and set `COMPOSE_PROFILES=meetings`. NeoPBX uses LiveKit for browser media, LiveKit SIP for dial-in and dial-out, and LiveKit Egress for recording. Enable telephone access with `NEOPBX_MEETINGS_DIAL_IN=on` or recording with `NEOPBX_MEETINGS_RECORDING=on` along with the corresponding Compose profiles `meetings-dial-in` or `meetings-recording`. The [meeting installation settings](https://github.com/neo-stk/neopbx/blob/main/docs/meetings.md#the-compose-install) list the services and ports.

With the meeting service off, you can schedule a meeting, but people cannot join. Open the LiveKit media ports for browsers, usually UDP 50000 to 50999 and TCP 7881. For invitations by email, configure [mail](/docs/server/mail) and the console's public address.

## Schedule and run a meeting

1. Open **Meetings** and choose **New meeting**. Enter a title and time, add invitees and choose whether guests need a passcode or wait in the lobby. Select **Create meeting** to save. You can also start from **Your personal room**.
2. Share the link and passcode or send invitations from the meeting. Participants open the link, check their camera and microphone and select **Join**. If the lobby is on, the organiser admits them.
3. In the room, use the people panel to admit, mute or remove someone. The organiser can lock the room or end it for everyone. Recording, if available, shows a **Recording** indicator to participants. A meeting takes 100 people by default, phones included.

For phone access, point a number or inbound rule at the department's meeting dial-in destination and set the dial-in number for invitations. A caller enters the meeting number, then the passcode if required, and waits in the lobby if it is enabled. Meeting recording makes an MP4 file. It has its own retention setting and cannot use call recording archives. While the drive with the meeting recordings is away, NeoPBX deletes none of them and Admin home says that the files are missing. A recording that runs while its drive goes or comes back is kept. When recordings are on the same disk as the server, NeoPBX ends a running one before that disk is full; it plays up to there. If the recording service cannot write a recording, whoever runs the meeting reads in the room that it is no longer being recorded and why: the disk is full, the service may not write into the folder, or the drive is not there. Admin home counts recordings that ended early, failed or have no file for a week. Backups hold meeting recordings unless you leave them out. Emergency numbers and help lines cannot be called into a meeting.

## Permissions and command line

Any signed-in account can run its own meetings. Use `meeting.view` and `meeting.edit` for access and management in the departments they cover. The organiser can manage their own recordings. Department access to recordings needs the relevant recording permission and access to the meeting. Server settings need `server.config`. Browsers that cannot reach the media ports over UDP or TCP cannot use TURN as a fallback today.

List upcoming meetings with the [meeting commands](/docs/command-line/reference/meetings).


```bash
neopbx meetings list --upcoming true
```
