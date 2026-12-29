---
title: API tokens
seoTitle: Create and revoke API tokens - NeoPBX docs
description: Create a token for a script or the command line, choose its permissions and revoke it when you are done.
order: 6
icon: key
related: /docs/command-line/use-the-cli, /docs/development/api-reference
---

An API token lets a script or the command line use NeoPBX with your account's permissions. Open **Admin** → **Settings** → **Integrations and API** → **API tokens** to see your tokens. Seeing that list and creating a token in the console require a signed-in browser and `token.create`.

## Create a token

Select **New token** and enter a name that tells you where you use it.

![The new token form before a token has been created](shot:api-token)

Choose **All my permissions** to follow your account's current permissions, or **Chosen permissions** to limit the token to selected permissions you hold. A token stops being able to use any permission your account loses. Its access still follows your department scope and panel access.

A token with chosen permissions needs one of these to reach what is yours:

| What it reaches | Permissions, one is enough |
|---|---|
| The fax boxes you read | **See faxes of others**, **Send faxes** or **Change fax boxes** |
| Your personal phonebook | **See the phonebook** or **Change the phonebook** |
| Your chats | **See shared chats** or **Change chat, live chat and SMS settings** |

Without one of them, its lists of your faxes, personal contacts and chats are empty, and it can't write in a chat. If your role has none of the fax permissions, use a token with **All my permissions** for faxes. A token that is read only or may not send faxes gets your [mail to fax](/docs/phone-system/fax/mail-to-fax) address without its secret.

Set when it ends. Turn on **Read only** for tasks that only need to fetch data. Select **Create token**, confirm with your password and copy the token when it appears. The console shows the whole token once. Keep it where only the script or person using it can read it.

## Use or revoke a token

Send the token in the HTTP Authorization header as a Bearer token. Include the whole value with its `npt_` prefix. See [the API reference](/docs/development/api-reference#use-an-api-token-in-a-script) for authentication and [the command line guide](/docs/command-line/use-the-cli#sign-in) for saving a token locally.

To end a token early, open its row menu and choose **Revoke…**. The console hides the API tokens list without `token.create`; a normal signed-in session can still list and revoke its own tokens through the API. An API token without `token.create` can list and revoke only itself (a read-only token can revoke itself too). A system role with `token.manage` can also list and revoke other accounts' tokens.
