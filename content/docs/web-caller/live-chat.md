---
title: Live chat on your website
description: Put a chat button on your website, answer visitors in Chat and receive the files they send.
order: 5
icon: chat
---

A live chat widget puts a chat button on your company's website. Visitors chat with an extension, a ring group or a queue, leave a message when nobody is there, and can send files.

## Add a widget

1. Open **Admin**, then **Messaging**, then **Live chat**. Select **Add widget**.
2. Enter the websites the widget may run on, one address each, such as `https://www.fernhill.example`. Pick where chats go: an extension, a ring group or a queue of the department.
3. Set the look, the texts and the limits, then save. Select **Embed code** and paste the tag into your website's pages.

The widget follows the office hours you pick. Outside them, and while nobody is there, it shows a form for a message instead.

![The chat widget with a visitor's message and two attached files](https://img.rath.li/neodeskapp/neopbx-website/live-chat/widget-files-e8282092.png "344x644")

## Answer visitors

A visitor's chat appears in **Chat** for the agents of the widget's destination, like an SMS conversation. Take it, answer it and mark it dealt with when you are done. **Live chat** lists the widget's visitors with the page they are on. If a visitor gave an email address that your [lookup provider](/docs/administration/lookup-providers#show-who-a-chat-visitor-is) knows, **About the visitor** shows the contact.

## Files from visitors

Visitors can attach files to their messages, up to five a message:

- pictures (PNG, JPEG, GIF, WebP), PDF, plain text and CSV
- Word, Excel and PowerPoint files and their OpenDocument equivalents (.docx, .xlsx, .pptx, .odt, .ods, .odp)

Older Office formats, files with macros, archives, programs, scripts, HTML and SVG are refused. A file is accepted only when its content matches its name, and it can be no larger than the chat's largest file (**General** under **Chat settings**). With a virus scanner set there, every file is checked.

Agents open a visitor's files in the conversation in **Chat**, like any chat file. Visitors see their own files by name and size.

**Files from visitors per day** in the widget's limits caps how much all its visitors may upload in 24 hours together, 200 MB unless you change it. Set it to 0 to take no files. A visitor can upload ten files in a chat, at most five a minute, and the server stops taking visitors' files while its disk runs low.
