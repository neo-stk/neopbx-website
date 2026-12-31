---
title: Shared desk phones
description: Share a desk phone so colleagues can sign in with their own extensions.
order: 19
icon: devices
---

Hot desking lets several people use the same physical phone. While someone is signed in, the phone rings for them, calls as their extension and shows their name and keys.

![Shared desk phones and who is signed in to them](shot:docs-hot-desking)

## Share a phone

1. Open **Hot desking** and select **Share a phone**. Choose a desk phone, analogue adapter or SIP device. Set a daily logout time if needed.
2. Select **Who may log in…**. Turn on **May log in at shared phones** for the extensions that should use shared phones. Ask each person to set a **PIN for shared phones** on **Status and forwarding**.
3. At the phone, dial the hot desking code and the extension, for example `*77*201`. Enter the PIN followed by the pound key. To log out, dial `*77*` by itself while signed in.

You can also log a colleague in from the console, without their PIN: choose **Log someone in…** in the phone's menu on the **Hot desking** page. That needs `device.edit` in the phone's department and in the colleague's.

A login at a second phone ends the first. Emergency calls keep the phone's own emergency caller ID. Web and app devices cannot be shared.

## While nobody is signed in

A phone nobody is signed in to rings for its home extension and calls emergency numbers only. To let it call what its home extension may call, open the phone's **Settings…** on the **Hot desking** page and change **While nobody is logged in**. Phones you shared before the update that brought this setting can still call: set each of them to **Emergency calls only** there.

## What a phone shows after a login

This needs a phone that [NeoPBX sets up](/docs/server/provisioning). It fetches its new settings a few seconds after each login and logout.

- The line shows the person's extension and name, in their language.
- The keys are those of the person's own desk phone. Without one, they are the favourites from the web caller.
- One key says **Log out**. While nobody is signed in it says **Log in**.
- Nothing of the previous person stays on the keys.

Yealink and Grandstream phones keep no list of calls while they are shared. Other phones keep theirs, and the phone's page warns you about it: clear the list on the phone.

The phone signs in to NeoPBX with its own login, so it never holds a person's password.

## Permissions and command line

Sharing devices needs `device.edit`. Allowing an extension to sign in needs `extension.edit`. People can set their own PIN once allowed. In multi-company mode they can sign in only on phones in their company.

List shared phones with the [hot desking commands](/docs/command-line/reference/hot-desking).


```bash
neopbx hot-desking list
```
