---
title: Single sign-on and directory sign-in
description: Connect an OpenID Connect provider or LDAP directory, set up accounts and assign roles from groups.
order: 8
icon: hub
related: /docs/administration/sign-in, /docs/administration/roles, /docs/development/api-reference/identity
---

Open **Settings** → **Sign-in and security** to connect an OpenID Connect provider under **Single sign-on**, or an LDAP directory or Active Directory under **Directory**. You need permission to change integrations. Only an owner changes where sign-ins go: the addresses of a provider, the connection to the directory and, while a group gives a system role, how groups are read. System admins see these settings and test them. Local accounts still use their NeoPBX passwords.

## Connect an OpenID Connect provider

1. Under **Single sign-on**, select **Add provider**. Copy the **Redirect URI** shown in the form. Register it with your identity provider, using the console address people actually open.
2. Enter the name to show on the sign-in button, the **Issuer URL** and **Client ID**, and the **Client secret** if your provider gives you one. NeoPBX uses the issuer's discovery document by default. If you enter an endpoint under **Advanced**, it takes precedence over that endpoint from discovery.
3. Select **Test discovery** to check that the server can reach the issuer and read its signing keys. If your provider is on a private network, add its address or CIDR range under **Allowed private networks**. For Microsoft Entra ID, also [add the optional claim `auth_time`](/docs/administration/provider-check#microsoft-entra-id) to the ID token of the app registration, or nobody can confirm protected changes through it.
4. Choose how NeoPBX should handle [accounts and roles](#accounts-and-roles). Turn on **Show on the sign-in page** and save. Use the provider's button on the sign-in page to check the whole flow.

![The single sign-on settings with the Fernhill Login example provider](shot:single-sign-on)

You can connect more than one provider. Each enabled provider has its own button. To have sign-out continue at the provider, enable **Sign out at the provider too** when the provider supports it. A provider with accounts still linked to it cannot be removed.

## End sign-ins when people sign out at the provider

A saved provider shows its **Back-channel logout URI**. Register it at your identity provider as the client's back-channel logout address. When a person signs out there, or an administrator ends their sessions there, the provider tells NeoPBX, and the browsers and apps that person signed in through it are signed out here too. NeoPBX checks the provider's signature on every such message and ignores anything else. A console that only certain networks may open still hears the provider.

Keycloak and authentik send these messages. Microsoft Entra ID does not.

Two settings cover people who leave without signing out:

- **Ask the provider about each person every (hours)**: NeoPBX asks the provider this often whether each person may still sign in, and signs out whoever may not. It works for everyone who signs in after you set it, and the provider has to allow offline access (`offline_access`) for this client. Their account stays, so someone whose access at the provider only ran out signs in again. Until then their passkeys, apps and API tokens stop too, and so does a script that runs with such a token. The last owner who can sign in is not stopped.
- **Sign in at the provider again after (days)**: passkeys, sessions, apps and API tokens of an account stop until the person signs in at the provider again. This needs nothing from the provider.

Both are off at 0. A sign-out at the provider also stops passkeys and API tokens only when the second one is set.

## Let an owner back in who cannot sign in at the provider

Run this on the server. The account then signs in with a password here, and the command prints a new one:

```bash
sudo neopbx local reset-password USERNAME --sign-in-here
```

With Docker:

```bash
docker exec -it -u neopbx neopbx-server neopbx-server reset-password USERNAME --sign-in-here
```

The account's sessions, app sign-ins, passkeys and API tokens end. Its role, extension and phones stay. On the VM image, **New password for an account** on the VM's screen offers the same.

## Add an icon to a sign-in button

Open a saved provider under **Single sign-on**. Choose a PNG, WebP or SVG file next to the button name. The limit is 131,072 bytes. The preview and sign-in button update immediately. To clear it, select **Remove icon…** and confirm.

Use [identity commands](/docs/command-line/reference/oidc) to upload an icon. Replace the example provider ID and filename with your own.


```bash
neopbx oidc set-icon 1 --file icon.svg
```

## Connect an LDAP directory

1. Under **Directory**, enter the **Host**, **Port** and **Security** setting. Use **StartTLS** or **LDAPS** to encrypt the connection. Open **More directory settings** to enter a private authority's PEM certificate under **CA certificate** or a private network address or range under **Allowed private networks**.
2. Under **Search** in **More directory settings**, set the **Base DN** and **User filter** so a username finds one entry. Use `{username}` for the entered name. Set the **Service account DN** and **Service account password** if the directory requires authentication for the search. If the username alone determines the user's DN, you can configure a **Direct bind DN** instead.
3. Select **Test connection**. Fill in **Username to look up** to check that the search also finds the person and their groups. Set the default account role and department, then turn on **Sign in with the directory** and save.

![The connection settings for the Fernhill IT example directory](shot:directory)

People enter their directory username and password in the regular sign-in form. The same lockout rules and NeoPBX authenticator codes apply as with local sign-in. People who use a provider button follow the provider's second-factor rules instead. When a change needs fresh proof of identity, a provider account can reauthenticate with that provider.

## Keep directory accounts up to date

Without a sync, a person's name, mail address and roles follow the directory only when that person signs in. Under **Directory** → **More directory settings** → **Accounts and roles**, set **Update accounts from the directory every (hours)** to update everyone on a schedule. Turn on **Create accounts ahead of the first sign-in** if people should be in NeoPBX before they sign in, for example to give them an extension. The sync then makes an account for every person the **User filter** finds.

The sync searches the directory with the service account, so it needs a **Base DN** and doesn't work with a **Direct bind DN**. The service account must be able to read the groups.

When you change the server, port, security or certificate check, enter the **Service account password** again. The same goes for a provider's **Client secret** when you change its **Issuer URL** or **Token endpoint**.

![The settings of the directory sync, with Sync now below them](shot:directory-sync)

**Sync now…** first shows how many accounts would change, and starts once you confirm. The sync never disables or deletes an account, and never changes a local account. It changes nothing at all when:

- the directory doesn't answer or refuses the search
- the directory finds nobody, or misses as many linked accounts as **Hold back from (%)** says
- the roles of that many accounts would change at once. If you changed the group map on purpose, use **Sync now…** and confirm.

The settings say what the last sync did or why it held back, and administrators get a notification when it holds back.

People who leave the directory are found by a check of their own every 15 minutes, which disables their accounts.

## Confirm protected changes

Some changes, such as **Settings > Server** or the sign-in settings, ask people to confirm it is them first. People with a password type it again. People who sign in through a provider confirm there: **Continue** opens a window where the provider signs them in, and the change is saved once the provider confirms. The change stays on the page meanwhile. When the confirmation fails, the dialog says why and offers **Try again**.

NeoPBX accepts the confirmation only when the provider's answer says the person signed in at most five minutes ago. It asks the provider for exactly that: a new sign-in (`prompt=login`) no older than five minutes (`max_age=300`). How providers answer:

- Most providers ask for the password each time.
- authentik asks once per authentik session for `prompt=login`, and again whenever its own sign-in is older than five minutes. Within five minutes of signing in at authentik, a confirmation goes through without a new password.
- A provider that ignores both cannot confirm. People then read that the provider did not ask them to sign in again. Signing out at the provider and in again lets them confirm for the next five minutes.

[Check your sign-in provider](/docs/administration/provider-check) says how to test this, what Microsoft Entra ID needs, and where authentik, Keycloak and Entra ID show each confirmation.

A person can also add a [passkey](/docs/administration/passkeys) and confirm with it, without the provider. Adding the first one needs a confirmation through the provider.

## Accounts and roles

Turn on **Create accounts at sign-in** if you want to add new accounts from the provider or directory. An existing account with the same username keeps its own sign-in method. To move local accounts to an OpenID Connect provider, **Link accounts by e-mail address** can link a verified address to a single matching local account. This ends its local password. Accounts with system roles are exempt.

To move one account by hand, open the person and choose **Change sign-in method…**. The account can sign in at a provider, with the directory's password, or with a password in NeoPBX again. For a provider, enter its ID of the person, the `sub` claim. If your provider doesn't show it, let the person try to sign in once: the **Audit log** then has the ID in the entry of the refused sign-in. The person is signed out everywhere, their password, passkeys, second factor and API tokens stop working, and they get a mail. You need the permission to edit accounts in every department. One active owner always keeps a password in NeoPBX, so someone can sign in when the provider or the directory is down.

Set a default department and role for people whose groups don't match a rule. In the **Group map**, pick the group and the role it gives. Department roles also need a department. Provider rules use group names from the configured **Groups claim**. LDAP rules can match by group name, CN or full DN.

With group rules in place, each sign-in recalculates those roles and removes memberships that no longer match. NeoPBX uses the highest matching role in each department. In [multi-company mode](/docs/administration/departments#multi-company-mode) it keeps only one department. The owner can configure system role rules. The owner role itself is never assigned by a group.

Microsoft Entra ID doesn't name the groups of somebody who is in more than 200. That person keeps the roles they have, also when they left a group, and the audit log names them (`account.roles_kept`). Change their roles by hand then. When a provider suddenly sends no groups for a person and their roles would change, NeoPBX refuses the sign-in. Check the provider's scopes. If the person is in no group there on purpose, take their roles away under **People**. An owner always gets in.
