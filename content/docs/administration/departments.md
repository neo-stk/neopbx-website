---
title: Departments
seoTitle: Manage departments - NeoPBX docs
description: Set up departments, assign members and see what changes in multi-company mode.
order: 3
icon: apartment
related: /docs/administration/users, /docs/administration/roles
---

Open **People**, then **Departments**. The first-run setup names the default department. To create another, select **Add department** and enter its name. You can set a language, a time zone and a number range. **Show in other departments' directories** marks the department as published.

![Departments in the Fernhill IT sample company](shot:departments)

## Members

Open a department and select **Add member**. Choose an existing account and its role in the department. To change the role or remove the membership, use the member row's menu. In single-company mode, the same person can have different roles in different departments.

## Multi-company mode

Open **Settings** → **Server** and find **Multi-company mode**. When it is on, each department represents a company. An account can belong to at most one department, and department number ranges cannot overlap. Resolve existing multiple memberships and overlapping ranges before turning it on.

The server stores number ranges and checks them for overlap. Account search still follows your permissions. Company phonebooks and limits on extension and trunk configuration come with the calling features.
