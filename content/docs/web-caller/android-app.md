---
title: Android app
description: Make and take calls on an Android phone, keep the app connected so that it rings, and install its updates.
order: 8
icon: smartphone
---

The Android app is your phone on the go: calls, team, contacts, voicemail, faxes and chat.

**The app is a preview. Don't make it your only phone.** Android or the battery saver of the phone's maker can stop it, and then calls don't ring. Keep a desk phone as well, or [forward the calls nobody answers](/docs/phone-system/statuses#forward-your-calls-by-dial-code) to your mobile number.

## Install the app

You need Android 9 or later and a 64-bit ARM processor. The app also runs on x86 devices that can run ARM apps, such as many Chromebooks.

1. Open the [download page](/download/) on the phone and download the APK. Android asks whether your browser may install apps.
2. Choose **Scan QR code** or **Import setup file** if you were given one. Otherwise enter the address of your phone system, for example https://pbx.example.com, and sign in with your account.
3. Allow the microphone and notifications when the app asks.

You need an extension to place or receive calls. Emergency numbers go to the phone's own dialer, so they don't depend on NeoPBX.

## Calls when the app is closed

The app has no push service yet. It stays connected to your phone system instead, which costs battery. A quiet notification says **Ready for calls**. When the connection is gone, it says **Calls do not ring now**.

- The app connects again by itself after an update, and after a restart of the phone once you have unlocked it.
- Open **Settings**, **Calls when the app is closed** and choose **Allow** there, so that battery saving is less likely to stop the app.
- If you stop the app in the phone's settings, it stays stopped until you open it. It then says since when calls have not rung.
- Turn off **Stay connected for calls** if the app should ring only while it is open.

## When the phone changes its network

A call goes on when the phone changes from Wi-Fi to mobile data or back. You may hear nothing for a moment.

If you were muted meanwhile and the other side doesn't hear you after you turn **Mute** off, the phone system still runs an older Asterisk. Put the call on hold and resume it, then they hear you again. An administrator [puts the new one in](/docs/server/updates#the-native-install-and-the-vm-image).

## Updates

The app looks for new versions itself and checks each one with the NeoPBX release key. It downloads over Wi-Fi only, unless you turn off **Download over Wi-Fi only** in **Settings**.

When a version is ready, a line at the top of the app says so. Choose **Update** to install it. The app closes for a moment, and calls ring again right after, also before you open it. It never installs during a call or while a fax is on its way.

Before the first update Android asks whether NeoPBX may install apps. Android 9 to 11 ask again at every update. If Android refuses a version because Google does not know its developer yet, the app says so and names the setting that allows it.

An administrator can switch the app's own updates off in the device management, with `app_updates` in the app's settings there.
