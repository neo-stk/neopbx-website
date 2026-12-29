---
title: Call notifications and web push
description: Get a notification for calls in a background tab or when the web caller is closed.
order: 3
icon: notifications_active
---

Open **Settings** in the web caller, choose **Notifications** and select **Allow notifications**. The browser asks for permission. If you also turn on **Show a notification for incoming calls while this tab is in the background**, a phone tab you aren't looking at tells you who is calling.

## Get calls with no tab open

On the same page, turn on **Get calls on this browser when no tab is open**. Use **Send a test notification** to check delivery. After a call notification, opening it starts the web caller and picks up the call if it is still ringing. If the call has ended or someone took it, the phone tells you.

Under **Browsers that get your calls**, you can remove a browser you no longer use. If you administer the server, **Push on this server** controls whether it sends push at all and whether it includes the caller's name and number. The default notification omits that information. The server needs internet access to reach the browser's push service.

## Check what your browser supports

| Browser | With no phone tab open |
|---|---|
| Chrome, Edge and other Chromium browsers on desktop | Push works while the browser is running, including in the background. |
| Chrome on Android | Push can arrive when Chrome is closed. |
| Firefox on desktop or Android | Push is available. On desktop, Firefox must be running. |
| Safari on macOS Ventura or later | Push can arrive while Safari is closed. Safari asks for permission after you click. |
| Browsers on iOS and iPadOS 16.4 or later | Open the installed Home Screen web app and enable push there. An ordinary browser tab cannot subscribe. |

Push uses the system notification sound. Open the notification to bring up the phone.
