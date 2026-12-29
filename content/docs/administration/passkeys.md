---
title: Use a passkey
description: Add a passkey or security key, use it to sign in and manage the keys registered to your account.
order: 10
icon: vpn_key
related: /docs/administration/sign-in, /docs/getting-started/install
---

Open the console at its hostname over HTTPS to use passkeys. A passkey belongs to that hostname. If the administrator set a **Console address** under **Settings** → **Server**, open the console at that address when adding or using a passkey.

## Add a passkey

Open **Your account** and find **Passkeys**. Select **Add a passkey…** and confirm your identity when asked. Give the key a name and follow your browser's prompt to save it to a device or use a security key.

![The passkeys section in Your account before adding a key](shot:passkeys)

If this is your first second factor, NeoPBX shows recovery codes. Save them before leaving the page. Each code works once and can help you sign in if you lose the key.

## Sign in with a passkey

On the sign-in page, choose **Sign in with a passkey**. Your device needs a passkey it can find without a username, and it must verify you, for example with your device PIN or fingerprint. If you start with a password, you can select **Use a passkey** at the second step. An authenticator code or recovery code is also an option when available.

An administrator can disable passwordless sign-in with **Sign in with a passkey alone** under **Settings** → **Sign-in and security**. A passkey can still be used after the password.

## Manage your keys

Use the menu in **Passkeys** to rename or remove a key. Removing an authenticator app leaves your passkeys in place. If the server requires a second factor, keep at least one sign-in factor on password-based accounts.

## Remove another person's passkey

When someone loses a phone or a security key, open the person under **People** and find **Passkeys**. The list shows each key with its kind and when it was last used. Select **Remove…** next to the lost one and confirm it is you. The other keys keep working, and browsers and apps that are signed in stay signed in; end those under **Signed-in browsers** if the device had one open.

If the key is the only way the person signs in, the dialog says so. Make them a password link afterwards. You need the permission to edit accounts in all of the person's departments.
