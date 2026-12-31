---
title: Send and read faxes
description: Read the faxes that reach you, send a PDF or pictures as a fax, follow how far it got, and take a call as a fax.
order: 5
icon: receipt_long
related: /docs/phone-system/fax, /docs/phone-system/fax/problems
---

You have a fax box of your own as soon as you have an extension. It is yours alone. You also read the fax box of your department. Everything is under **Fax** in the web caller's menu, on a phone under **More**.

![The faxes in the web caller with a received fax open](shot:docs-fax-tab)

## Read a fax

The list holds received and sent faxes, newest first. Unread faxes are bold, and the menu counts them. If you read more than one box, choose a box above the list to see only its faxes.

Select a fax to open it. It shows one page large and the other pages beside it; the arrow keys turn the pages. From there:

- **Answer by fax** opens a new fax to the sender's number.
- **Call** calls the number.
- **PDF** downloads the fax.
- Under **More**: **Forward by mail…**, **Mark unread** and **Delete…**. Deleting removes the fax for everyone who reads the box.

**Select** above the list lets you pick several faxes and delete them at once. When a fax arrives, the page tells you. The browser shows "New fax" while the tab is in the background, and also when no NeoPBX tab is open if **Get calls on this browser when no tab is open** is on in **Settings**. A page that could not be drawn says "This page could not be shown." with **Try again**.

## Send a fax

1. Select **Send fax**. You can also start one with **Fax** on the page of a person who has a fax number.
2. Under **To**, type a fax number or a contact's name.
3. Drop a PDF or pictures on the window, or choose them. Several files become one fax, in the order shown.
4. Turn on **Cover page** if you want one, and add a subject and a note for the recipient.
5. Check the pages as the recipient gets them. Select a page to read it large; **Back to the fax** returns with nothing lost.
6. Select **Send 2 pages**; the button counts the pages.

![The sender with a PDF and the number filled in](shot:docs-fax-sender)

![A page of the preview opened large](shot:docs-fax-viewer)

If you may send from more than one box, **From** lets you choose. Your own box is the default. Your extension's outbound rules apply, so the sender refuses a number you may not call before anything is dialled; [Fax problems](/docs/phone-system/fax/problems#before-a-fax-is-sent) lists every message. A fax to the internal number of another fax box arrives there at once, without a call.

You need an extension of your own to send. Without one you can still read your box.

## Follow a fax

A fax on its way says where it stands in the list and in the opened fax: "Waiting to be sent", "Dialling", "Connected", "Sending page 3 of 7, about 2 minutes left". The bar under it moves while a page goes over. The opened fax ticks the pages that are over. A fax that is coming in shows each page once it has arrived; nobody knows how many follow, so it names no time. If the line was busy or nobody answered, NeoPBX tries again by itself and says when: "Busy, trying again at 14:05 (2 of 3)".

![A fax being sent, page by page](shot:docs-fax-progress)

- **Cancel** stops it at any step before its last page. Pages that went out stay with the recipient.
- A fax that was not sent says why, for example "Not sent. The line dropped at page 2." [Fax problems](/docs/phone-system/fax/problems) says what each reason means.
- **Send again** sends a failed or stopped fax whole.

![A fax that was not sent, with its reason](shot:docs-fax-failed)

## Forward a fax by mail

Open the fax, choose **More** and **Forward by mail…**, and enter the addresses, up to five by default. The fax goes out as a PDF with your name. Your administrator decides where faxes may go: any address, only some domains, or nowhere. The form says which addresses it takes.

## Send a fax by mail

If your administrator turned on [mail to fax](/docs/phone-system/fax/mail-to-fax), the sender says **You can also send by mail**. Your address is under **Settings** → **Fax**, with your fax number and any other boxes you read. Write to it with the fax number in place of `<number>` and attach the document. **Copy** copies the address. **Make a new address** ends the old one at once, if someone else has learned it.

![The Fax part of the settings](shot:docs-fax-settings-caller)

## Take a call as a fax

When you answer a call and hear a fax machine, open the large view of the call and select **Take as fax**. The fax goes into your own fax box and your side of the call ends. Do it within about 30 seconds; most fax machines give up after 35.

![A call on a phone with Take as fax among its keys](shot:web-caller-take-fax "390x844")

A call that only sounded like a fax machine shows in **Calls** as "Missed call, sounded like a fax machine". Call back: someone wanted to reach you.

During a fax call, the call shows "Incoming fax" or "Outgoing fax" with the box and the page. You can only hang up.

## In the phone and desktop app

The phone app has the same faxes under the **Voicemail** tab: switch between **Voicemail** and **Fax** at the top. The count on the tab adds new voicemails and unread faxes. On a tablet and in the desktop app, **Fax** is an entry of its own next to Voicemail.

- **New fax** opens the sender. Add PDFs from **Files**, pictures from **Photos**, or **Scan** pages with the camera. On iPhone the system's document camera takes them. On Android the phone's camera app takes the photo; then drag the corners to the edges of the page and choose **Use page**. Scanned pages turn black and white.
- The first scan on Android asks for the camera. If you refuse, the app says "The camera is off for NeoPBX" and offers **Open phone settings**, where you turn on Camera for NeoPBX.
- An opened fax has **Answer by fax**, **Call** and **Share PDF**, which opens the phone's share sheet. Under the menu are **Download as PDF**, **Forward by mail…**, **Mark unread** and **Delete**. **Forward by mail…** follows your administrator's forwarding setting, as in the web caller.
- A fax on its way shows its page, about how long it still takes, and **Stop fax**. It stays in sight above the other pages of the app. In the desktop app a line under **Fax** and the tray menu show it too. On Android a notification shows it while you use another app; on iPhone you are notified when it ends.
- The app notifies you when a fax arrives, and when a fax you sent went out or why it did not. In the phone app, **Settings**, **Notifications**, **Faxes** turns this off. In the desktop app it is **Settings**, **Fax**, **Notifications**.

![A received fax in the phone app](https://img.rath.li/neodeskapp/neopbx-website/fax/phone-reader-3cc2699c.png "390x844")

![A fax being sent from the phone app, with Stop fax](https://img.rath.li/neodeskapp/neopbx-website/fax/phone-progress-fab48ac9.png "390x844")

![The phone app's sender with a PDF and a scanned page](https://img.rath.li/neodeskapp/neopbx-website/fax/phone-sender-d886956c.png "390x844")

![Placing the corners of a scanned page on Android](https://img.rath.li/neodeskapp/neopbx-website/fax/phone-scan-a18d075a.png "390x844")

With the desktop app you can also print to fax from any program; see [Print to fax](/docs/web-caller/desktop-app#print-to-fax).
