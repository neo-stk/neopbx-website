---
title: Lookup providers
description: Let NeoPBX ask your CRM or NeoDesk who is calling, sign in there with a key or OAuth 2, and search its contacts in the web caller.
order: 14
icon: search
---

A lookup provider is another system that knows your customers: a CRM, a ticket system or NeoDesk. NeoPBX asks it who a phone number belongs to. The name shows on the ringing phone, in the call log and in the web caller. A call never waits for the answer.

## Add a provider

1. Open **Admin**, **Settings**, **Integrations and API** and select **Add provider** under **Lookup providers**.
2. Pick a template. **NeoDesk** is ready to use. **Contact API with JSON (example)** shows the requests a typical CRM needs, which you change under **Advanced**.
3. Enter a name and the address. Every lookup goes to this host.
4. Choose **How the server signs in** and enter the key, token or password.
5. Select **Add provider**, then **Test with a number…** in the row menu.

If you write your own mapping, name the paths of a contact's phone numbers in `numbers` under `contact`. Without them people find the contact in the web caller but cannot call it. The provider's row tells you when they are missing.

If the provider is in your own network, add that network under **Advanced**. Without it the server connects to public addresses only.

## Sign in with OAuth 2

Pick **OAuth 2** when the provider wants a sign-in instead of a fixed key.

![The form of a lookup provider with OAuth 2, its redirect URI and the client ID](shot:lookup-oauth)

1. Under **Who signs in**, choose **You, in the browser** if the provider asks a person to agree. Choose **The server by itself** if it gives out a client for servers (client credentials).
2. For a sign-in in the browser, register the **Redirect URI** the form shows at the provider. Every provider has one of its own.
3. Copy the client ID, the client secret, the endpoints and the scopes from the provider into the form and save.
4. Select **Sign in** in the provider's row and agree at the provider. It sends you back to this page.

NeoPBX renews the sign-in by itself before it runs out. The client secret and the tokens are stored encrypted, and nothing shows them again. When you change the provider's address or the token endpoint to another host, the form asks for the client secret again, and you sign in anew.

If the console has an address of its own under **Settings**, the sign-in works only from there. The page tells you the address when you have the console open at another one.

NeoPBX counts a sign-in only when its answer comes from the provider you started it at. If the provider names an issuer URL, enter it under **Advanced** as **Issuer URL**. An answer that names another issuer is then refused.

## When the provider refuses the sign-in

The row then says **Sign-in refused** with the reason, and **Home** lists the provider under **Needs attention**. Calls go on as before, without names from there. Select **Sign in** in the row to sign in again.

## Sign out

**Sign out** in the row menu makes NeoPBX forget the sign-in and tells the provider to end it. The same happens when you delete the provider or change how the server signs in there.

For that the provider needs a revocation endpoint (RFC 7009). Enter it under **Advanced** as **Revocation endpoint**, on the same host as the token endpoint. With an **Issuer URL** NeoPBX finds it by itself if the provider publishes it. When there is none, or the provider does not confirm, a message tells you to remove the access at the provider yourself. NeoPBX has forgotten the sign-in in any case.

## Search the provider in the web caller

People with the permissions `lookup.search` and `phonebook.view` find the provider's contacts when they type a name into the field at the top of the web caller. They need the same two permissions to add a contact there. See [contacts and phonebooks](/docs/web-caller/contacts).

The provider sees one account, the one the server signs in with. Everybody who may search it therefore finds every contact that account can read, also contacts the provider would hide from them there. Give the server an account that sees only what all of them may see. You can also limit a provider to departments. In multi-company mode a provider serves only the departments you choose.

One person can search a provider 200 times an hour, and at most 30 times a minute. After that the web caller says when to try again. You change the number in the provider's form under **Searches per person and hour**, from 10 to 5000, for example because your CRM allows fewer requests. Somebody who keeps searching over the limit appears in the audit log. The names of callers do not count and are never limited.

Managers, group admins and receptionists have both permissions from the start. You change that under [roles](/docs/administration/roles).

## Show who a chat visitor is

A visitor of the [live chat](/docs/web-caller/live-chat) may give an email address. When an agent opens **About the visitor**, NeoPBX asks the providers of the widget's department who has it, and shows the contact below. The contact API template does this from the start. In a mapping of your own, add a `lookup_email` request with `{email}` in its path, and the path of the address as `email` under `contact`. The template for NeoDesk does not look up addresses.

The visitor typed the address. It tells you which customer has it, not that the visitor is that customer.

## Send the mood of a call to your CRM

![Send the mood of calls in the form of a lookup provider](shot:lookup-mood)

With **Log calls there** on, you can also turn on **Send the mood of calls**. The logged call of a recorded call then carries its [mood score](/docs/phone-system/recording#see-the-mood-of-a-call) from 1 to 5. This is personal data that leaves your server, so it is off until you turn it on. You need the right to see the recordings of every department the provider serves. While it is on, changing the address, the departments, the mapping or the sign-in needs that right too.

Name `{call.sentiment}` in the `journal` request of the mapping first, in quotes, because it is empty for a call without a score. The score is made after the call, so a recorded call is logged up to 15 minutes later. Emergency calls, calls to help lines and calls from outside in the hour after an emergency call never have a score.

## Command line

List the providers and test one with the [lookup commands](/docs/command-line/reference/lookup):

```bash
neopbx lookup list
```
