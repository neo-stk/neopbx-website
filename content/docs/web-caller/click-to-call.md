---
title: Click to call in your browser
description: Pair the browser extension with your account and dial phone numbers from web pages.
order: 8
icon: mouse
---

The browser extension turns phone numbers on allowed sites into links. Selecting a number rings your NeoPBX phone first. The destination rings after you answer.

## Install and pair the extension

1. Use the Chromium or Firefox build from the [extension build workflow](https://github.com/neo-stk/neopbx/actions). Load it through the browser's developer options. Firefox needs version 128 or later. Store releases are pending.
2. Open the extension's settings, enter your console address and allow the browser to reach it. The extension shows an eight-letter code and opens **Click to call**.
3. Sign in with an account that has an extension. Enter the **Code**, select **Continue**, check the browser and source address and choose **Approve**. A pairing request lasts ten minutes.
4. Enable an individual site in the extension and accept its browser permission. From that site you can select a phone number link or highlight a number and use the extension's context menu. The extension also has a number field and recent calls.

The extension finds numbers in international form and in the national form of your server's country. In countries without a leading 0 to dial first, such as Italy and Luxembourg, it links a number like 06 1234 5678 or 333 123 4567 by itself. A number that could be anything else becomes a link only after a word such as "Tel." Emergency numbers and help lines written this way stay text.

The extension places calls from your own extension using its outbound rules. The pairing grants access to start and see your recent calls. Choose **End access…** under **Paired browsers** to remove a pairing, or unpair in the extension. Pairing itself is done in the browser.

## Dial from the command line

To start a call without the browser extension, use the CLI and an [API token](/docs/administration/api-tokens). With your own extension, the [calls command](/docs/command-line/reference/calls) can dial a number from the terminal.


```bash
neopbx calls make --number +493023125017
```
