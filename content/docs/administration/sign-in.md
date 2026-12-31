---
title: Sign-in and sessions
seoTitle: Manage sign-in and sessions - NeoPBX docs
description: Set password and second-factor requirements, manage sessions and restrict who can open the console.
order: 5
icon: lock
related: /docs/administration/console, /docs/administration/audit-log
---

Sign in with your NeoPBX username and password, a [passkey](/docs/administration/passkeys) or your [identity provider or directory](/docs/administration/identity). The options depend on the server settings. To set rules for the server, open **Settings** → **Sign-in and security**. For a change there, the console can ask you to prove your password and second factor again.

![The session, lockout and network settings for sign-in](shot:sign-in-settings)

## Passwords

Use 8 to 128 characters. The browser and server count characters the same way, so an emoji such as 😀 counts as two. NeoPBX only checks the length.

To change your password, open **Your account** and go to **Password**. Enter the current password and the new one twice, then select **Change password**. Your other sessions end. If you forget your local password, use **Forgot your password?** when [mail is set up](/docs/server/mail#password-links-and-notices).

## Second factor

In **Your account**, find **Second factor** and select **Set up**. Scan the QR code with an authenticator app or enter the key by hand. Enter the app's six-digit code, then save the eight one-use recovery codes somewhere you can reach if you lose the app. The console shows the codes once.

At sign-in, enter a code from the app or use a recovery code. A sign-in challenge lasts five minutes and accepts up to five attempts. A code can only be used once. If you have lost both the app and the recovery codes, ask an administrator who can manage your account to remove the factor.

Under **Settings** → **Sign-in and security**, turn on **Require a second factor** to require enrolment. Local and LDAP accounts without a factor have to set one up when they next sign in. A passkey counts as a second factor. Accounts that use OpenID Connect follow their provider’s second-factor rules.

## Lockout

Open **More** under **Settings** → **Sign-in and security**, then find **Lockout** to set the number of wrong passwords and the length of the lockout. By default, ten failures for the same account from the same address lock that pair for 15 minutes. Thirty failures from one address in the window block sign-in for all accounts from that address. IPv6 addresses count by their first 64 bits. The server also limits the rate of sign-in requests.

### Too many wrong codes {#too-many-wrong-codes}

After 20 wrong codes within an hour, each after the right password, codes from the authenticator app are refused for an hour from every address. Passkeys and recovery codes still work, and whoever is signed in stays signed in. The person, the owners and the system administrators get a mail. After 60 wrong codes within seven days, each further wrong one does the same.

Somebody then knows the password, so change it. If the person has neither a passkey nor a recovery code and cannot wait, reset the password on the server. For the default Docker installation, run the following command on the host.

```bash
sudo docker exec -it -u neopbx neopbx-server neopbx-server reset-password USERNAME
```

## Sessions

Under **Sessions** in **Your account**, see the browsers where you are signed in, end an individual session or choose **Sign out everywhere…**. That ends the current session too.

By default, ordinary sessions end after 30 minutes idle or 12 hours from sign-in, whichever comes first. **Keep me signed in** skips the idle timeout and lasts 30 days by default. An account can keep ten sessions by default. When you reach the limit, a new sign-in ends the oldest session. Change these values under **Sessions** in the server's sign-in settings.

## Network allow list

In **Settings** → **Sign-in and security**, open **More** and find **Console allowed from** under **Who may open the console**. Add individual IP addresses or CIDR networks. An empty list allows every address. The console checks that the new list includes your current address.

The list covers the console and API, including sign-in. The health check, OpenAPI document and metrics keep their own access rules. If a change to your network leaves you locked out, clear the list on the server. For the default Docker installation, run the following command on the host.

```bash
sudo docker exec -u neopbx neopbx-server neopbx-server console-allow-from clear
```

## Sign in as another account

In **Users**, open the action menu for an account you can manage and select **Sign in as…**. This action needs the system permission to impersonate an account. Enter a reason and confirm with your own password and second factor if you use one.

You have only the rights that both of you have. A system admin who may not listen to recordings doesn't hear them as a manager either. The banner names what is left out.

What belongs to the person alone stays closed:

- **Voicemail messages and chats:** you don't see them. You can still change greetings, the voicemail PIN, the status and forwarding, but not whether and where the mailbox mails its messages, and you can't delete a mailbox.
- **Calls:** none is placed for the person, whether from their phone, by click to call, by transferring or adding somebody, or into a conference room or meeting. Emergency numbers stay possible from the person's phones. The web caller makes no calls in this view, not even to an emergency number.

The console shows the other person's view, and the banner shows whose it is. The view lasts 30 minutes and you can extend it once by 15 minutes. Select **Stop** in the banner to go back to your own view. The audit log records who made the switch and why.
