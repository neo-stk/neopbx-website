---
title: First sign-in
description: Sign in as the installer’s owner or create the first owner in the console.
order: 2
icon: login
related: /docs/administration/console, /docs/administration/users
---

Open the console address the installer printed. Your first sign-in gives you an owner account, which has every permission on the server.

![The NeoPBX sign-in page with username and password fields](shot:sign-in)

## Use the account made by the installer

The default username is `owner`. On a Docker installation, read the initial password on the host.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh owner-password
```

On a [native install](/docs/server/native-install), read the password from `/var/lib/neopbx/first-owner-password`.

Enter the username and password and select **Sign in**. Open your account menu and select **Your account**. Under **Password**, enter the current password and the new one twice, then select **Change password**.

After the password change, NeoPBX deletes the installer's password file automatically on both Docker and native installs. Delete it by hand only if automatic removal failed (for example because of file permissions): on Docker at `/opt/neopbx/data/neopbx/first-owner-password`, or on a native install at `/var/lib/neopbx/first-owner-password`.

```bash
sudo rm /opt/neopbx/data/neopbx/first-owner-password
```

## Set up the first owner in the browser

If you installed with `--no-setup`, the setup form asks for the setup code the installer wrote. Restrict access to the host until you finish this step.

Read the setup code on the host first (on the VM image, it appears on the VM console screen):

```bash
# Default Docker install
sudo cat /opt/neopbx/data/neopbx/setup-code

# Native install
sudo cat /etc/neopbx/setup-code
```

Open the console to reach **Set up your phone system**. Enter the setup code, company name, username and password. First name, last name and email are optional. Select **Create the owner and sign in**. The company name becomes the name of the default department, and the server removes the setup code file once the owner exists.

## Set the defaults

Open **Settings** → **Server** to choose the server name, default language, time zone and formats. Open **People** → **Users** to [add the next account](/docs/administration/users#add-an-account). Set up your [second factor](/docs/administration/sign-in#second-factor) before requiring it for everyone.
