---
title: Users
description: Add accounts, give them a role, manage their sign-in and disable or delete accounts.
order: 2
icon: badge
related: /docs/administration/departments, /docs/administration/roles
---

Open **People**, then **Users**. Search by name, username or email, or filter by status or department. Open a row to see the account, its departments, its roles and the actions you can take.

![The users list for the Fernhill IT sample company](shot:users)

## Add an account

Select **Add account**. Enter a username and choose the department and role. Under **First sign-in**, choose **Make a password link** or **Set a password now**.

A password link works once and expires after 72 hours. If [mail is set up](/docs/server/mail) and the account has an email address, NeoPBX can send the link. You can also copy it when the console shows it and pass it to the person yourself. They open it and choose a password. If the link expires, open the account's menu and choose **Password link…** to make a new one.

For accounts that sign in through an [identity provider or directory](/docs/administration/identity), see **Signs in with** in the account details. Change their passwords at the provider or in the directory.

## Import and export accounts

In **People**, open **More** and choose **Import CSV…**. The first row names the columns: `username`, `email`, `first_name`, `last_name`, `department` and `role`. A user export from 3CX works too. Import the people first, then [the extensions from the same file](/docs/phone-system/extensions#import-extensions-from-a-csv-file), and each extension finds its person by email address.

Everyone gets a password link. NeoPBX sends it by mail when mail is set up. Turn off **Mail everyone their password link** to pass the links on yourself: the console shows every link that was not mailed once after the import. These mails go out behind all others, so a password reset doesn't wait for them. If the console address is missing, the preview says so, because the links in the mails need it. You can only give roles below your own, and an import never gives a system role.

If rows are left out, **Save the rows left out** gives you a file with them and the reason for each. Correct it and import it.

**Export CSV** saves the people of the current search and department in the same columns.

## Change several people at once

Select people in the list and choose **Change…** to disable or enable them, or to put them into a department with a role. Select **Take them out of their other departments** to move them. If one person can't take the change, NeoPBX changes nobody. Your own account and accounts with a system role can't be selected.

![Two people selected and the sheet that changes them together](shot:change-people)

## Change access

In an account's details, use **Add to department** or the department row's **Change role…** action. Only an owner can grant or remove a **System role**. With its first system role an account loses the API tokens it had, and so does a system admin who becomes an owner. Make new ones for its scripts. The account's [panel access](/docs/administration/roles#panel-access) can narrow what its roles allow.

Use **Disable…** to stop sign-ins and dismiss the account's existing sessions immediately. Its API tokens stop working while the account is disabled. Its desk phones and SIP phones still ring, but can only call emergency numbers. Its PINs for shared phones and voicemail stop working, and its forwards go on. If a phone of somebody who left should call as before, take the account off its extension. Use **Delete…** to remove the account and its sessions and tokens permanently. The server protects the last active owner.
