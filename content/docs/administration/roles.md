---
title: Roles and panel access
description: Read the built-in role defaults, create your own roles and limit access to console sections.
order: 4
icon: admin_panel_settings
related: /docs/administration/departments, /docs/administration/users
---

Open **People**, then **Roles**, and select a role to see its permissions. A system role applies across the server. A department role applies where you assigned it. An account can have one system role plus roles from its memberships.

![The built-in roles and their ranks in the console](shot:roles)

## Built-in roles

The table describes defaults for the parts you can use today. The role editor also lists permissions for areas still in development.

| Role | Scope | What it can do by default |
|---|---|---|
| Owner | Server | Uses every permission, assigns system roles and can manage other owners. |
| System admin | Server | Manages the server, accounts, departments, roles and audit log. Its default permissions exclude recordings, reports, listening in, `backup.restore` and `server.ssh`. |
| Manager | Department | Has all the rights of a group admin. Can also see recordings and reports and listen in on calls. |
| Group admin | Department | Manages accounts, members and their roles, department settings, numbers and call rules. Can pick up, transfer and end calls of others, set their status and switch office hours by hand. Can create API tokens and read the audit log in scope. |
| Receptionist | Department | Can see accounts and departments in scope. The role also carries permissions for tasks such as setting other people's status. Changing their forwarding takes **Change the forwarding of others**, which this role does not have by default. |
| User | Department | Uses their own account. The role also carries permissions for areas such as the shared phonebook. |

An administrator can give a department role below their own rank and manage accounts below them in every department the other account belongs to. A system-wide permission can reach accounts with a lower top rank. The owner can assign any role. You cannot change your own membership.

In a department, you can give a role only when you hold all its rights there yourself. The rights every user has don't count. If somebody can't give one of your own roles, add the missing rights to theirs, or let an owner or system admin give it.

## Make a custom role

Select **New role**, give it a name and choose **Based on**. The base determines the new role's rank, scope and maximum set of permissions. Select the permissions to grant in the role's details. Department roles can only grant department permissions. To delete a custom role, first move every account that holds it to another role.

You can also change the permissions of built-in roles within their limits. The owner role is fixed. A right you take from a role holds for that role only: the roles above it keep it until you take it there too.

## People who open doors

For a person whose extension opens a door, or who may set up doors, these actions also take **Set up doors and who may open them**: a password link, an app invitation, another email address, another sign-in source, turning off the second factor and **Sign in as**. Managers do not have it by default. An owner or system admin helps these people, or gives managers the permission. An admin who is [signed in as somebody](/docs/administration/sign-in#sign-in-as-another-account) needs this permission too to change where a door's extension leads.

## Panel access

Open **Panel access** in a role or account to limit individual sections. Choose **No access**, **Read**, or **Read and change**. The cap can reduce access the account already has. It cannot grant a permission.

An account's own setting wins. Otherwise, a section is capped only when every role the account holds sets a cap there. The highest of those levels applies. Owners always keep full access.

## Access to recordings, reports and supervision

The built-in **Manager** can see call recordings and reports in their departments and listen in on eligible calls. **System admin** has server administration rights without those three grants by default. People can listen to recordings of their own calls. Assigning a person as a [queue supervisor](/docs/phone-system/supervision) lets them manage that queue's agents and listen to its calls within the queue rules.
