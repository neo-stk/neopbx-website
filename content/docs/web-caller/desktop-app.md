---
title: Desktop app
description: Keep the web caller in your desktop tray and dial from phone links or a shortcut.
order: 7
icon: desktop_windows
---

The desktop app runs the web caller in its own window on Linux, macOS or Windows. It also opens phone links and can show a small incoming call window while you work in another app.

## Connect the app

1. Use the installer for your platform. Development builds are available as artifacts from the [desktop build workflow](https://github.com/neodeskapp/neopbx/actions). The app uses the same server and account as the web caller.
2. On first start, enter the console address, for example https://pbx.example.com. The app opens the web caller. Sign in and allow microphone access.
3. Open **Settings…** in the tray menu to choose whether the app starts at sign-in, opens phone links or launches a web page when a call rings.

You need an extension and a working web caller to place or receive calls. Closing the window keeps the app in the tray. Choose **Quit** to stop it. A phone link fills the dial field. Press Enter to dial. The shortcut Ctrl+Shift+D, or Command+Shift+D on macOS, dials the selected number on Linux or the copied number on Windows and macOS.

## Print to fax

The new NeoPBX desktop app for Windows, macOS and Linux includes **NeoPBX Fax**. You can also use this printer with the older app that shows the web caller.

1. Print and pick the printer **NeoPBX Fax**. Choose the paper as for a letter.
2. NeoPBX comes to the front and opens **New fax** with your printed pages. A call stays connected.
3. Check the preview.
4. Type the fax number or a contact's name, and add a cover page if you want one.
5. Select **Send 2 pages**; the button counts the pages.

A notification says when the fax went out, or why it failed and what to do. Select it to open the fax in the **Fax** tab. The sender works as in [Send a fax](/docs/web-caller/fax#send-a-fax).

### When the sender did not open

NeoPBX never sends a printout until you choose **Send**.

- A second printout while the sender is open waits. The sender says "1 more printout waiting" and offers **Add its pages to this fax**, for a document printed in parts.
- Closing **New fax** in the new app discards the pages in that fax. Print them again if you need them. In the older app, closing puts them back among the waiting printouts.
- If you printed while the app was closed or you were signed out, open NeoPBX and sign in. The app offers those printouts instead of opening them. The tray menu also shows how many are waiting.
- The **Fax** tab shows a row such as "2 printouts waiting since 08:15" with **Open** and **Discard**. **Discard** asks first.
- Quitting NeoPBX while printouts wait asks first: **Go back** keeps them, **Quit and discard** deletes them.
- Printouts kept when you signed out are offered at the next sign-in to this computer account, also when someone else signs in to NeoPBX there.

Waiting printouts are kept only while the app runs. A crash, or shutting down or signing out of the computer on Windows or Linux, loses them without a message.

### Set up the printer

Sign in to a phone system where you have an extension and a fax box you can send from. Open **Settings → Fax → Fax printer** in the new app to see whether the printer is ready or turn it off. It is on by default. If you cannot change the switch, your administrator may have fixed it on or off.

On Windows, choose **Set up the printer** if Settings asks for an administrator. If Windows cannot remove it, choose **Remove the printer** there. On Linux and macOS the new app sets up the printer if your account can already add printers. Otherwise, ask your administrator for help. You do not need to install a driver.

## Start from a terminal

Pass `--hidden` to an installed executable to start in the tray. For example, from a directory containing the Linux AppImage, replace the example filename with the name you downloaded.


```bash
./NeoPBX.AppImage --hidden
```

The development installers are unsigned. The app has no automatic updates or MSI installer. Some Wayland desktops do not support the global shortcut. The incoming call web page can open when ringing starts.
