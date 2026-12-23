---
title: Desk phone provisioning
description: Create a phone profile, give the phone its HTTPS URL and check model and firmware support.
order: 7
icon: devices
---

Provisioning gives a phone its SIP account and supported settings over HTTPS. Manage its profiles with the [phones commands](/docs/command-line/reference/phones) or the [API](/docs/development/api-reference). Start with an enabled desk phone device on an extension.

## Assign a phone and get its URL

1. Open **Phones** and select **Add phone**. Choose the vendor and model. Enter the phone's MAC address, select an extension and select one of its desk phone devices or create one.
2. Open the saved phone. Select **Show URL and QR code** and confirm your identity. Enter the provisioning URL in the phone's settings. The URL gives access to the SIP configuration. Keep it private and update the phone if you create a new URL.
3. Under **Fetch log**, check the phone's requests and look on the extension's page for registration. Use **Supported phones** to check model features. Use **Provisioning settings** to set the server address for phones, first-contact rules, certificates and supported discovery options.

![The four supported vendors on the sample company's phones list](shot:docs-phones)

The console needs `device.view` to show phones and `device.edit` to add or change them. Server defaults need `server.config`. Supported phones can discover the URL using DHCP option 66, SIP Plug and Play or Yealink RPS. A scanner that types a MAC address can fill the field. The console has no camera scanner.

Use the [phones commands](/docs/command-line/reference/phones) to list supported models and find the exact model and hardware revision.


```bash
neopbx phones models
```

Check the configuration preview for settings a model omits. Use resync or reboot when the phone supports it.

## Add a phone found on the network

With **Answer SIP PnP** on in the **Provisioning settings**, **Found on the network** lists the phones that asked for their address in the last 24 hours. **Add phone** fills in the model and MAC address. A phone gets nothing before you add it, since anyone on the network can announce one. The tab needs a role for every department.

![Phones found on the network, one of them added already](shot:docs-phones-found)

SIP PnP cannot listen while Asterisk runs on the same host and holds UDP port 5060, as in the standard installation. The page tells you so. Use DHCP option 66 there.

## Set firmware, phone book and log server

Open a phone and select **Edit**, then **More settings**. It shows what NeoPBX can write for the model.

| Setting | What to know |
|---|---|
| Extension key pressed during a call | Transfers at once, or calls first. The provisioning settings hold the choice for every phone. |
| Phone book address | Leave it empty for NeoPBX's own phonebook ([below](#phonebook-on-the-phones)), or enter the address of another one in the vendor's format. |
| Firmware address | On this server, or over https at the phone's maker or a host under **Firmware hosts** in the provisioning settings. The phone installs what it finds there. |
| Log server | Has to be in the server's networks, because a phone's log holds the numbers it calls. **Allow log servers outside the network** in the provisioning settings lifts that. |
| Paging groups | One multicast address with its port per line, then a name. |

A phone NeoPBX sets up fetches new keys as soon as you save them.

## Phonebook on the phones

Yealink and Grandstream phones can load the phonebook by themselves. **Phones load the phonebook** under **Devices**, **Desk phones**, **Provisioning settings** turns it on and off for all phones. It is on for a new server, and off on one you updated from a version without it. A phone shows what its person sees in the web caller: colleagues, the company phonebooks and their personal contacts. A [shared phone](/docs/phone-system/hot-desking) shows the colleagues and company contacts of whoever is logged in, never personal contacts, and nothing while nobody is logged in. A phone whose extension has no account, or a DECT base with several handsets, shows the extensions and the company phonebook of its department.

Extensions hidden in the phonebook stay out, and so do fax numbers. A phone gets at most 2000 contacts and asks for them again every six hours, a shared Yealink phone every hour and a shared Grandstream phone every five minutes (GXV33xx: every two hours). When somebody logs in or out, or an extension gets another person, the server tells the phone to load its settings again. A Yealink phone then has another phonebook, or none. A Grandstream phone may show the list from before until it asks again.

Only the phone itself can load its phonebook, over https and with the same checks as for its settings.

## Set up a DECT system with several bases

Add the DECT manager as the phone: Yealink W75DM, W80DM or W90DM. The bases belong to the manager and get no entry of their own.

1. On the manager's page, under **Handsets**, select **Give an extension** for each handset.
2. Enter the handset's **IPUI**, the 10 letters and digits of its DECT hardware. You find them on the handset under **OK**, **Status**, **Handset**.
3. Put the manager into registration mode, or register the handset on the manager under the same number if you left the IPUI out.

The manager then accepts exactly these handsets, and each one rings for its extension wherever it is in range of a base. A handset you remove, or whose IPUI you clear, is dropped the next time the manager fetches its settings.

![A handset of a DECT manager with its extension and IPUI](shot:dect-handset)

## Check the vendor and firmware

| Vendor | What to check on your phone |
|---|---|
| Yealink | Confirm how the phone sends its MAC address and whether it fetches the new URL after the bootstrap reboot. Signing for RPS was checked against the vendor examples. Responses from a real RPS account still need confirmation. NeoPBX has no Yealink factory CA to verify device certificates. |
| Snom | Confirm the User-Agent, MAC substitution, optional SRTP and the programmable key types you use. The driver omits remote phonebook and multicast paging settings. NeoPBX checks supported Snom device certificates, but older SHA-1 chains fail validation. |
| Fanvil | The per-MAC account file is implemented. Confirm exact User-Agent and file requests for the hardware revision. Parameter mappings for XML, automatic relocation and resync or reboot events still need confirmation. |
| Grandstream | Confirm User-Agent, first-contact switching, codec settings, NOTIFY authentication, paging and expansion keys on the intended firmware. File probes vary by firmware and the catalog covers only listed models and revisions. |

Use the phone's own settings for features the preview lists as omitted. Other vendor redirect services are outside the current implementation.
