---
title: Desktop app
description: Keep the web caller in your desktop tray and dial from phone links or a shortcut.
order: 7
icon: desktop_windows
---

The desktop app runs the web caller in its own window on Linux, macOS or Windows. It also opens phone links and can show a small incoming call window while you work in another app.

## Connect the app

1. Install the app for your system from the [download page](/download/): an installer or MSI for Windows, a deb, rpm or AppImage for Linux. The app uses the same server and account as the web caller.
2. On first start, enter the console address, for example https://pbx.example.com. The app opens the web caller. Sign in and allow microphone access.
3. Open **Settings…** in the tray menu to choose whether the app starts at sign-in, opens phone links or launches a web page when a call rings.

If the app does not connect because of the server's certificate, it says why: the certificate has expired or is not valid yet, it belongs to another server, or this computer does not trust the authority that issued it. The app trusts what the computer trusts, so an organisation's own authority works once it is installed in the system's certificate store. See [Certificates](/docs/server/certificates).

You need an extension and a working web caller to place or receive calls. Closing the window keeps the app in the tray. Choose **Quit** to stop it. A phone link fills the dial field. Press Enter to dial. The shortcut Ctrl+Shift+D, or Command+Shift+D on macOS, dials the selected number on Linux or the copied number on Windows and macOS.

## Print to fax

The new NeoPBX desktop app for Windows, macOS and Linux includes the printer **NeoPBX Fax**. You can also use this printer with the older app that shows the web caller.

1. Print and pick the printer **NeoPBX Fax**. Choose the paper as for a letter.
2. A small fax window opens in front with the first page, also when NeoPBX is in the tray. A call stays connected.
3. Turn the pages with the arrows. Type the fax number in **To**, or type a name and choose a contact's fax number or a recent recipient. **From** shows when you can send from more than one fax line.
4. Choose **Send fax** or press Enter. The window stays and shows the page, about how long the fax still takes, and **Stop fax**; it closes once the fax is out. If the fax failed, it says why and offers **Send again**. You can close it at any time: the fax goes on, and the app shows it. A missing or wrong number is explained under **To**.

![The fax window with the first printed page, To and From, in light and dark](https://img.rath.li/neodeskapp/neopbx/pr-1681/popup-4b0d9161.png "820x776")

**More options** opens **New fax** in the main window with the pages, the recipient and the line, where you can also add a cover page. **Discard** deletes the printout. In the older app, NeoPBX comes to the front with **New fax** and the printed pages instead of the fax window.

A notification says when the fax went out, or why it failed and what to do. Select it to open the fax in the **Fax** tab. **New fax** works as in [Send a fax](/docs/web-caller/fax#send-a-fax).

### When the fax window did not open {#when-the-sender-did-not-open}

NeoPBX never sends a printout until you choose **Send fax**. Printouts waiting to be sent stay in **Fax**.

- Closing the fax window or pressing Esc keeps the printout in **Fax**. **Open** there brings the window back.
- A second printout while the window is open waits. The window says "Another printout arrived" and offers **Add pages**, for a document printed in parts. **New fax** says "1 more printout waiting" and offers **Add its pages to this fax**.
- Closing **New fax** without sending also keeps the printout in **Fax**, in the new and the older app. Only **Discard** or a sent fax removes it.
- If you printed while the app was closed or you were signed out, open NeoPBX and sign in. The app offers those printouts instead of opening them. The tray menu also shows how many are waiting.
- The **Fax** tab shows a row such as "2 printouts waiting since 08:15" with **Open** and **Discard**. **Discard** asks first.
- Quitting NeoPBX while printouts wait asks first: **Go back** keeps them, **Quit and discard** deletes them.
- Printouts kept when you signed out are offered at the next sign-in to this computer account, also when someone else signs in to NeoPBX there.

![The fax window saying Another printout arrived, with Add pages, in light and dark](https://img.rath.li/neodeskapp/neopbx/pr-1681/another-8926cc40.png "820x776")

Printouts that NeoPBX has taken are kept only while the app runs. A crash, or shutting down or signing out of the computer on Windows or Linux, loses them without a message. A printout made while NeoPBX is closed waits in the computer's print queue until the app runs.

### Set up the printer

Sign in to a phone system where you have an extension and a fax box you can send from. In the new app, open **Settings** in the app or with **Settings…** in the tray menu, then choose **Fax**, or type "printer" in **Search settings**. **Fax printer** shows whether the printer is ready and turns it off. It is on by default. If you cannot change the switch, your administrator may have fixed it on or off. **Notifications** under it turns fax notifications on or off.

The new app sets up the printer by itself if your account can already add printers. Otherwise **Fax printer** says so and offers **Set up the printer**: an administrator confirms it once. If the printer cannot be removed later, choose **Remove the printer** there. You do not need to install a driver.

## Start from a terminal

Pass `--hidden` to an installed executable to start in the tray. For example, from a directory containing the Linux AppImage, replace the example filename with the name you downloaded.


```bash
./NeoPBX.AppImage --hidden
```

Some Wayland desktops do not support the global shortcut. The incoming call web page can open when ringing starts.

## Updates {#updates}

The app looks for a new release a minute after it starts and every six hours, and checks its files with the NeoPBX release key. It installs the update when you quit from the tray or choose **Install version …** in **Settings**, never during a call or while a fax is being handed over.

A release candidate, such as 1.0.0-rc.1, updates to its release, here 1.0.0, once that is out. Only the update channel `prerelease` also offers newer candidates. An administrator sets it, or switches updates off, in the policy file for every person on the computer:

| System | Policy file |
| --- | --- |
| Windows | `%ProgramData%\NeoPBX\policy.json` |
| Linux | `/etc/neopbx/policy.json` |

```json
{ "update_channel": "prerelease" }
```

`"update_channel": "stable"` takes releases only, and `"updates": false` turns updates off. The app reads the file only when an administrator owns it.
