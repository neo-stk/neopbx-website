---
title: Use the console
description: Find pages, search for people or settings, and change your language, theme or account details.
order: 1
icon: dashboard
related: /docs/administration/sign-in, /docs/server/appearance
---

The sidebar groups pages by task. It shows the pages your account may open. On a phone, use the bottom bar or open **More** to see the rest of the sidebar.

![Your account with the sidebar, search and account menu button](shot:console)

## Search

Open **Search** in the top bar. You can also press Ctrl+K, Command+K on a Mac, or slash. Search finds pages and settings that your account can open, and people you may see by name, username or email. Use the arrow keys to move through results, Enter to open one and Esc to close search.

## Language and theme

Open the account menu at the top right. Under **Language**, choose the language of the console. Under **Theme**, choose **Light**, **Dark**, **As the system**, or **Console default** to use the server's choice. Your language and theme follow your account to other browsers.

## Your account

Select **Your account** from the account menu. Under **Profile** you can change your own name and email address. Under **Language and formats** you can choose the console language and how you see dates, numbers and times, including the time zone.

The same page lets you change your [password](/docs/administration/sign-in#passwords), set up a [second factor](/docs/administration/sign-in#second-factor), manage [passkeys](/docs/administration/passkeys) and see or end your [sessions](/docs/administration/sign-in#sessions).

## Find calling and server tools

In **Admin**, open **Devices** for [Desk phones](/docs/server/provisioning) and [Hot desking](/docs/phone-system/hot-desking), **Incoming calls** for [Call flows](/docs/phone-system/call-flows), [Voicemail](/docs/phone-system/voicemail) and [Announcements and music](/docs/server/prompts#music-on-hold), and **Lines** → **Sites and links** for [Bridges](/docs/phone-system/bridges). Under **Phone**, look for [Chat](/docs/web-caller/chat), [Meetings](/docs/web-caller/meetings) and [Fax](/docs/phone-system/fax). **Supervisor** holds live calls, [Recordings](/docs/phone-system/recording) and [Reports](/docs/administration/reports).

Under **Admin** → **Settings**, open **Sign-in and security** for [Security](/docs/server/security), **Integrations and API** for [Integrations](/docs/development/webhooks) and [API](/docs/development/call-control), and **Logs** for the [Audit log](/docs/administration/audit-log) and [Event log](/docs/administration/event-log).

## When calls run on older settings {#older-settings}

NeoPBX reads its settings again after each change. If the database can't be read then, calls go on with the last settings the server has, and **Home** says **Calls run on older settings since** with the time of the first change that is missing. A block you just added or a room's new PIN doesn't hold for calls until then.

You don't have to save the change again: the server keeps trying, and the message goes once it has read the settings. If it stays, look in the server's log for the database's error.
