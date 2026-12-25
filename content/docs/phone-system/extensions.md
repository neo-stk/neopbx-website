---
title: Extensions and devices
description: Add an extension, connect a SIP device and find free internal numbers.
order: 1
icon: devices
---

An extension is an internal number in a department. It can belong to a person, a room or a shared phone. Each person can have one extension. Several devices on the same extension can ring together.

![The extension list shows people, departments and devices](shot:calling-extensions)

## Add an extension

Open **Extensions** and select **Add extension**. Pick a department and a free number. The form suggests the next free number. Use two to eight digits with no leading zero. NeoPBX keeps emergency numbers free.

Enter a name and, for a personal extension, select a **Person**. Under **Outside calls**, choose whether the extension can call all numbers, numbers in its own country or only internal numbers. You can also set the outbound caller ID and how long the devices ring before NeoPBX treats a call as unanswered.

## Add a device

Open the extension and select **Add device**. Choose a desk phone, web caller, phone app, analogue adapter or other SIP device. For a manually configured SIP softphone, use **Other SIP device**. Select the transport the phone supports. Desk phones can use UDP, TCP or TLS. The web caller uses WebSocket and signs in through your browser session.

For a SIP phone, copy the server, port, transport, username and password from the SIP login dialog into the phone. Use the same username as the authentication name if the phone asks for both. Some softphones can scan the QR code in the dialog. It contains the SIP password.

The dialog shows the password once when you create the device. Close it when you've finished. **Show password…** opens it again after confirmation of your console password and records the reveal in the audit log. **New password…** replaces the old password. Update the device when you do this.

Look at the registration state on the extension's page after signing in on the phone. NeoPBX shows an unknown state when it cannot read the state from Asterisk. For automatic desk phone setup, see [Desk phone provisioning](/docs/server/provisioning).

## Import extensions from a CSV file

Open **Devices**, then **Rooms and doors**. Under **More**, choose **Import CSV…** and pick the file. NeoPBX reads the columns of 3CX's user export: `Number`, `FirstName`, `LastName`, `EmailAddress`, `OutboundCallerID`, `DID`, `Department` and `Disabled`. An email address links the extension to the account with that address. A DID that is already set up here and leads nowhere yet then leads to the new extension. One that leads somewhere keeps its destination, and the preview names it.

The preview shows what will happen to each row and why a row is left out. Nothing is added until you select **Import**. **Save the rows left out** gives you a file with those rows and the reasons, to correct and import. A file can hold up to 1,000 rows, separated by commas or semicolons. Format phone numbers as text in the spreadsheet first. Otherwise it rounds them to something like `4.9E+11`, and the last digits are lost.

On the command line, this shows the same preview and asks before it imports:

```sh
neopbx extensions import --file users.csv
```

## Change several extensions at once

Select the extensions in the list and choose **Change…**. You can set the department, switch them on or off, and change outside calls, whether they show their number and the ring time. Fields left at **No change** stay as they are. If one extension can't take the change, NeoPBX names it and changes none of them.

To change where calls go, pick a status under **Forwarding of the status** and set what happens when nobody answers, when the person is busy or when no device is online. **Voicemail** means each extension's own mailbox. Under **Voicemail greeting**, give all of them a copy of the greeting one extension has, or go back to the default prompt. You need `voicemail.edit` for that.

![Two extensions selected and the sheet that changes them together](shot:change-extensions)

## Find a free number

In **Extensions**, open **More** and choose **Number plan**. The page shows free ranges, assigned numbers and numbers kept for emergency calls. The default range shown is 100 to 999. A department with its own range shows that range. Extensions, groups, queues and other numbered destinations share the same internal number space.
