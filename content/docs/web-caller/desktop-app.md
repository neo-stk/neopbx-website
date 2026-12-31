---
title: Desktop app
description: Make and take calls on Windows and Linux, from the tray, phone links and shortcuts, and print to fax.
order: 7
icon: desktop_windows
---

The desktop app is your phone on a Windows or Linux computer: calls, team, contacts, voicemail, faxes and chat in one window, and it rings from the tray while you work in other programs.

## Connect the app

1. Install the app for your system from the [download page](/download/): an installer or MSI for Windows, a deb, rpm or AppImage for Linux. It runs on Debian 12, Ubuntu 22.04, openSUSE Leap 15.6 and newer.
2. On first start, enter the address of your phone system, for example https://pbx.example.com, and sign in with your account. If you were given a setup file, choose **Import setup file** instead. When your organisation signs in through an identity provider, its page opens in your browser and leads back to the app.
3. Make a call. On Windows the app tells you if the microphone is switched off for apps in the privacy settings.

You need an extension to place or receive calls. You can add several phone systems and choose which one a call goes out on. On Linux the app keeps your sign-in in the keyring (GNOME Keyring or KWallet), so one of them has to run.

If the app does not connect because of the server's certificate, it says why: the certificate has expired or is not valid yet, it belongs to another server, or this computer does not trust the authority that issued it. The app trusts what the computer trusts, so an organisation's own authority works once it is installed in the system's certificate store. See [Certificates](/docs/server/certificates).

## Calls while you work in other programs

- **Tray:** closing the window keeps the app running in the tray. The first time it asks whether you want that; **Keep running when closed** in **Settings** changes it later. The menu shows whether you are ready to call, sets your status, calls one of the last three people back and has **Show NeoPBX**, **Settings…** and **Quit**. On GNOME the tray needs the AppIndicator extension. Without a tray, closing the window ends the app. During an emergency call the app doesn't quit until you hang up.
- **Incoming calls:** while the app is in the tray, a small window at the edge of the screen shows who calls, with **Decline** and **Answer**. While its window is open behind others, Linux shows a notification with the same two buttons, and on Windows the button in the taskbar flashes.
- **Start at sign-in** in **Settings** starts the app in the tray when you sign in to the computer.
- **Dock to the screen edge** keeps a narrow strip with your favourites at the edge of the screen, on Windows and on Linux with X11.
- **Page for incoming calls** opens a web address with the caller's number in your browser, such as a search in your customer system, when it rings or when you answer.

## When the computer changes its network

A call goes on when the computer changes its network, for example when you unplug the cable and go on over Wi-Fi. You may hear nothing for a moment.

## Phone links

Turn on **Open phone links with NeoPBX** in **Settings**. A click on a number on a web page (`tel:`, `callto:` or `sip:`) then opens a sheet with the number, **Call** and **Put in dial pad**. A link never calls by itself.

## Keyboard shortcuts

These work while another program is in front. Change or remove them in **Settings**, **Keyboard shortcuts**.

| Shortcut | What it does |
| --- | --- |
| Ctrl+Shift+Space | Shows NeoPBX, ready for a name or number |
| Ctrl+Shift+D | Calls the number you selected on Linux, or copied on Windows |
| Ctrl+Shift+A | Answers |
| Ctrl+Shift+E | Hangs up, or declines a call that rings |

Linux desktops with Wayland give no app shortcuts while another program is in front. **Settings** says so there.

## Print to fax

The desktop app brings the printer **NeoPBX Fax**, so any program that can print can send a fax.

1. Print and pick the printer **NeoPBX Fax**. Choose the paper as for a letter.
2. A small fax window opens in front with the first page, also when NeoPBX is in the tray. A call stays connected.
3. Turn the pages with the arrows. Type the fax number in **To**, or type a name and choose a contact's fax number or a recent recipient. **From** shows when you can send from more than one fax line.
4. Choose **Send fax** or press Enter. The window stays and shows the page, about how long the fax still takes, and **Stop fax**; it closes once the fax is out. If the fax failed, it says why and offers **Send again**. You can close it at any time: the fax goes on, and the app shows it. A missing or wrong number is explained under **To**.

![The fax window with the first printed page, To and From, in light and dark](https://img.rath.li/neodeskapp/neopbx/pr-1681/popup-4b0d9161.png "820x776")

**More options** opens **New fax** in the main window with the pages, the recipient and the line, where you can also add a cover page. **Discard** deletes the printout.

A notification says when the fax went out, or why it failed and what to do. Select it to open the fax under **Fax**. **New fax** works as in [Send a fax](/docs/web-caller/fax#send-a-fax).

### When the fax window did not open {#when-the-sender-did-not-open}

NeoPBX never sends a printout until you choose **Send fax**. Printouts waiting to be sent stay in **Fax**.

- Closing the fax window or pressing Esc keeps the printout in **Fax**. **Open** there brings the window back.
- A second printout while the window is open waits. The window says "Another printout arrived" and offers **Add pages**, for a document printed in parts. **New fax** says "1 more printout waiting" and offers **Add its pages to this fax**.
- Closing **New fax** without sending also keeps the printout in **Fax**. Only **Discard** or a sent fax removes it.
- If you printed while the app was closed or you were signed out, open NeoPBX and sign in. The app offers those printouts instead of opening them. The tray menu also shows how many are waiting.
- **Fax** shows a row such as "2 printouts waiting since 08:15" with **Open** and **Discard**. **Discard** asks first.
- Quitting NeoPBX while printouts wait asks first: **Go back** keeps them, **Quit and discard** deletes them.
- Printouts kept when you signed out are offered at the next sign-in to this computer account, also when someone else signs in to NeoPBX there.

![The fax window saying Another printout arrived, with Add pages, in light and dark](https://img.rath.li/neodeskapp/neopbx/pr-1681/another-8926cc40.png "820x776")

Printouts that NeoPBX has taken are kept only while the app runs. A crash, or shutting down or signing out of the computer on Windows or Linux, loses them without a message. A printout made while NeoPBX is closed waits in the computer's print queue until the app runs.

### Set up the printer

Sign in to a phone system where you have an extension and a fax box you can send from. Open **Settings** in the app or with **Settings…** in the tray menu, then choose **Fax**, or type "printer" in **Search settings**. **Fax printer** shows whether the printer is ready and turns it off. It is on by default. If you cannot change the switch, your administrator may have fixed it on or off. **Notifications** under it turns fax notifications on or off.

The app sets up the printer by itself if your account can already add printers. Otherwise **Fax printer** says so and offers **Set up the printer**: an administrator confirms it once. If the printer cannot be removed later, choose **Remove the printer** there. You do not need to install a driver.

## Start from a terminal

Pass `--hidden` to an installed executable to start in the tray. For example, from a directory containing the Linux AppImage, replace the example filename with the name you downloaded.


```bash
./NeoPBX.AppImage --hidden
```

## Updates {#updates}

The app looks for a new release soon after it starts and about every six hours, and checks its files with the NeoPBX release key. How it is installed depends on the package:

- **Windows installer and AppImage:** the app installs the update by itself when nobody uses it: after ten minutes without a call, a fax, a key or a click, and not in the hour after an emergency call. It comes back as it was, in the tray or with its window. **Restart now** installs it at once, and so does quitting from the tray, never during a call. The AppImage has to be in a folder you can change.
- **MSI:** an administrator of the computer chooses **Install version …** and confirms the system's prompt. For everyone else, **Settings** says that the version is out.
- **deb and rpm:** choose **Install version …** in **Settings** and enter an administrator's password. The app comes back when it is done. Where this is not possible, for example in a remote session, **Settings** says that the version is out, and an administrator installs the new package from the [download page](/download/).

Turn off **Install updates while NeoPBX is not in use** in **Settings** if the app should wait until you quit it or choose **Restart now**.

A release candidate, such as 1.0.0-rc.1, updates to its release, here 1.0.0, once that is out. Only the update channel `prerelease` also offers newer candidates. An administrator sets it, or switches updates off, in the policy file for every person on the computer:

| System | Policy file |
| --- | --- |
| Windows | `%ProgramData%\NeoPBX\policy.json` |
| Linux | `/etc/neopbx/policy.json` |

```json
{ "update_channel": "prerelease" }
```

`"update_channel": "stable"` takes releases only, and `"updates": false` turns updates off. `"update_install": "on_quit"` keeps the app from installing updates by itself, for everyone on the computer. The app reads the file only when an administrator owns it.
