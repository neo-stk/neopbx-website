---
title: Desk phone provisioning
description: Create a phone profile, give the phone its HTTPS URL and check model and firmware support.
order: 7
icon: devices
---

Provisioning gives a phone its SIP account and supported settings over HTTPS. Manage its profiles with the [phones commands](/docs/command-line/reference/phones) or the [API](/docs/development/api-reference). Start with an enabled desk phone device on an extension.

## Assign a phone and get its URL

1. Open **Devices** → **Desk phones** and select **Add phone**. Choose the vendor and model. Enter the phone's MAC address, select an extension and select one of its desk phone devices or create one.
2. Open the saved phone. Select **Show URL and QR code** and confirm your identity. Enter the provisioning URL in the phone's settings. The URL gives access to the SIP configuration. Keep it private and update the phone if you create a new URL.
3. Under **Fetch log**, check the phone's requests and look on the extension's page for registration. Use **Supported phones** to check model features. Use **Provisioning settings** to set the server address for phones, first-contact rules, certificates and supported discovery options.

![The four supported vendors on the sample company's phones list](shot:docs-phones)

The console needs `device.view` to show phones and `device.edit` to add or change them. Server defaults need `server.config`. Sending a phone through the redirect service asks for your password, and so does changing the MAC address of a phone that is at the service. Supported phones can discover the URL using DHCP option 66, SIP Plug and Play or Yealink RPS. A scanner that types a MAC address can fill the field. The console has no camera scanner.

Use the [phones commands](/docs/command-line/reference/phones) to list supported models and find the exact model and hardware revision.


```bash
neopbx phones models
```

Check the configuration preview for settings a model omits. Use resync or reboot when the phone supports it.

## When a phone asks for its URL again

A phone set up over DHCP or SIP PnP gets its URL only while its window is open. The window opens for a day when you add the phone. Phones that have their URL go on working and fetch their settings from it.

Open the phone and select **Open the window**:

- after a factory reset
- after **Get a new URL**
- after you move the phone to another device
- after you change the phone's MAC address

A phone that waits for its window is on **Home** under **Needs attention**. After a new URL most phones look for it only after a factory reset. You can also enter the new URL on the phone.

After the update from 1.1.0, restart Avaya phones once, because they fetch their settings only at a start. Give a phone a new URL only when its **Fetch log** has said "The phone got its configuration." since the update.

To move a phone to another phone system, reset it to factory settings. Yealink, Avaya and Mitel phones and the Snom C520 and C620 keep to NeoPBX once they are set up, whatever DHCP or SIP PnP names.

## Add a phone found on the network

With **Answer SIP PnP** on in the **Provisioning settings**, **Found on the network** lists the phones that asked for their address in the last 24 hours. **Add phone** fills in the model and MAC address. A phone gets nothing before you add it, since anyone on the network can announce one. You see the list only with a role for every department.

![Phones found on the network, one of them added already](shot:docs-phones-found)

SIP PnP cannot listen while Asterisk runs on the same host and holds UDP port 5060, as in the standard installation. The page tells you so. Use DHCP option 66 there.

## Set firmware, phone book and log server

Open a phone and select **Edit**, then **More settings**. It shows what NeoPBX can write for the model.

| Setting | What to know |
|---|---|
| Extension key pressed during a call | Transfers at once, or calls first. The provisioning settings hold the choice for every phone. |
| Phone book address | On supported Yealink, Grandstream, Snom, Mitel and AudioCodes models, leave it empty for NeoPBX's own phonebook ([below](#phonebook-on-the-phones)), or enter the address of another one in the vendor's format. |
| Firmware address | On this server, or over https at the phone's maker or a host under **Firmware hosts** in the provisioning settings. The phone installs what it finds there. |
| Log server | Has to be in the server's networks, because a phone's log holds the numbers it calls. **Allow log servers outside the network** in the provisioning settings lifts that. |
| Paging groups | One multicast address with its port per line, then a name. |

When you save new keys, NeoPBX requests a refresh on phones whose vendor supports resync notifications. On other models, wait for the next fetch or restart the phone (for example Avaya), or start provisioning on the phone itself (for example Fanvil).

## The do not disturb button

On Yealink, Grandstream, Snom and ALE desk phones, the phone's own do not disturb button sets the person's [status](/docs/phone-system/statuses): do not disturb when it is turned on, available when it is turned off. When the status changes elsewhere, the button stays as it is. If an administrator switched off the dial code of one of the two statuses, the button changes only the phone. NeoPBX follows the makers' guides here; nobody has tried it on real phones yet.

On Grandstream phones, star codes such as `*72` then go to NeoPBX, and a call forward somebody set in the phone's own menu may stop. Set it in NeoPBX instead, under **Forwarding** or with the [dial codes](/docs/phone-system/statuses#forward-your-calls-by-dial-code).

## Phonebook on the phones

These phones load the phonebook by themselves:

| Phones | Contacts at most | They ask again |
|---|---|---|
| Yealink | 2,000 | every six hours, a shared phone every hour |
| Grandstream, not GHP61x and GHP62x | 2,000 | every six hours, a shared phone every five minutes (GXV33xx: every two hours) |
| Snom desk phones with firmware 10.1.178.0 or newer, not D120, D305, D345, D375, D725, D745 and D765 | 1,000 | every six hours, a shared phone every hour |
| Mitel 6800 and 6900 | 2,000 | at a start and once a day |
| AudioCodes 400HD, not as a shared phone | 700 | at a start, and as often as the phone checks its settings |

Snom, Mitel and AudioCodes follow the makers' guides and have not been tried on real phones yet. On a Snom phone the list replaces the phone's own directory, and entries somebody typed in at the phone are deleted. To keep them, give that phone a **Phone book address** of its own under **More settings**.

**Phones load the phonebook** under **Devices**, **Desk phones**, **Provisioning settings** turns it on and off for all phones. It is on for a new server, and off on one you updated from a version without it. A phone shows what its person sees in the web caller: colleagues, the company phonebooks and their personal contacts. A [shared phone](/docs/phone-system/hot-desking) shows the colleagues and company contacts of whoever is logged in, never personal contacts, and nothing while nobody is logged in. A phone whose extension has no account, or a DECT base with several handsets, shows the extensions and the company phonebook of its department.

Extensions hidden in the phonebook stay out, and so do fax numbers. If there are more contacts than a phone takes, the extensions come first. When somebody logs in or out, or an extension gets another person, the server tells the phone to load its settings again. A Yealink or Mitel phone then has another phonebook, or none. A Grandstream or Snom phone may show the list from before until it asks again.

Only the phone itself can load its phonebook, over https and with the same checks as for its settings.

## Set up a DECT system with several bases

Add the DECT manager as the phone: Yealink W75DM, W80DM or W90DM. The bases belong to the manager and get no entry of their own.

1. On the manager's page, under **Handsets**, select **Give an extension** for each handset.
2. Enter the handset's **IPUI**, the 10 letters and digits of its DECT hardware. You find them on the handset under **OK**, **Status**, **Handset**.
3. Put the manager into registration mode, or register the handset on the manager under the same number if you left the IPUI out.

The manager then accepts exactly these handsets, and each one rings for its extension wherever it is in range of a base. A handset you remove, or whose IPUI you clear, is dropped the next time the manager fetches its settings.

![A handset of a DECT manager with its extension and IPUI](shot:dect-handset)

## Let phones check the server's certificate

A phone checks the server's certificate when it fetches its settings and when it registers over TLS. With a certificate from a public authority, such as Let's Encrypt, most phones know the authority already, and NeoPBX hands it to the ones that do not. With the server's own certificate or one from your company's authority, NeoPBX hands the authority to the phones with their settings, so the check stays on.

| Phones | What happens |
|---|---|
| Yealink, Snom desk phones, Mitel, AudioCodes, Cisco ATA | They get the authority with their settings, but refuse the server at the very first fetch. Load the authority on the phone once by hand: copy `neopbx-ca.pem` from the preview of the phone's files. |
| Grandstream (other than the models below), Panasonic, Snom C520 and C620 | They take the authority at their first fetch, without checking the server that one time. Set them up in a network you trust. |
| Avaya, Auerswald | They get the authority with their settings. Their manuals do not say how the first fetch behaves. |
| Grandstream GXP21xx, GXP17xx, GHP63x, WP810, WP822, WP825 and WP856 | They cannot be given an authority. NeoPBX turns their check off as long as the certificate is not from a public authority. |
| Algo | They load the authority after a restart. |
| Fanvil, Snom DECT bases, Alcatel-Lucent, Mediatrix | Load the authority on the phone by hand. |

Mitel phones and Cisco ATA also refuse a certificate from Let's Encrypt at the very first fetch, because it is not in their own list.

The check of Panasonic, Snom C520 and C620 and Algo is off from the factory. NeoPBX turns it on once the phone has the authority, also with a certificate from a public authority.

This follows the makers' manuals and has not been confirmed on real phones yet. The phone's page says when a phone cannot check the server, and **Admin** → **Home** counts these phones. For a company certificate, upload the whole chain including the authority's own certificate, or NeoPBX has nothing to hand out.

When you change the certificate, NeoPBX hands the phones the new authority first and [waits until they have it](/docs/server/certificates#when-desk-phones-need-time-for-a-new-certificate).

## Let phones prove who they are

Snom and Algo put a certificate with the device's MAC address into their devices at the factory. When such a device fetches its settings from the phones' own HTTPS port, NeoPBX checks that the certificate comes from the maker and names this device. A request with the maker's certificate of another device, or with an expired one, gets no settings. Once a device has proved itself, it needs its certificate from then on, until you choose **Reset certificate requirement** on its page.

| Maker | What NeoPBX checks | Left out |
|---|---|---|
| Snom | The phone's certificate from Snom's authority | Old models without a certificate, and phones whose certificate is signed with SHA-1 |
| Algo 8301, 8305 and 8373 | The device's certificate from Algo's authority | Devices made before 2019. **System** → **About** on the device shows whether it has a **Manufacturer Certificate** |
| Yealink, Panasonic, Grandstream, Fanvil, Cisco ATA, Mitel, Alcatel-Lucent, AudioCodes, Auerswald, Mediatrix, Avaya | Nothing | All models. The makers do not publish everything the check needs |

A device that is left out gets its settings by the other rules: its own URL, the time window after you add it, and the addresses it is known from. With **Device certificates** set to **Require** in the provisioning settings, a Snom or Algo device without the maker's certificate gets no settings. The other makers' phones are not affected.

A certificate of your own on a device counts as no certificate. The device gets its settings by the same rules as one that is left out. If it has already proved itself, it gets none until it sends the maker's certificate again or you reset the requirement. To let an Algo device prove itself again, delete `sipclient.pem` in its `certs` folder, and it uses Algo's certificate. The fetch log shows what each certificate was.

A maker's authority ends one day, Algo's on 14 December 2028 and Snom's on 31 December 2037. Admin home reminds you from a year before. If your NeoPBX does not have the maker's next authority by then, the certificates count as none. A device that has already proved itself still gets its settings by the other rules, as long as it sends its certificate. With **Require**, these devices get no settings until you update to a NeoPBX that has the next authority.

The check of Algo devices follows Algo's manual and has not been confirmed on a real device yet.

## When a DECT base has not fetched its settings

A change of one handset needs a new file for the whole base. The base's page says when its settings changed and the base has not fetched them yet, and since when. Until it does, its handsets work with the old settings. **Ask the base to fetch now** tells it again. The note goes away once the base has fetched everything.

## Check the vendor and firmware

| Vendor | What to check on your phone |
|---|---|
| Yealink | Confirm how the phone sends its MAC address and whether it fetches the new URL after the bootstrap reboot. Signing for RPS was checked against the vendor examples. Responses from a real RPS account still need confirmation. NeoPBX cannot check Yealink's device certificates yet. |
| Snom | Confirm the User-Agent, MAC substitution, optional SRTP, remote phonebook and the programmable key types you use. The driver omits multicast paging settings. NeoPBX checks supported Snom device certificates, but older SHA-1 chains fail validation. |
| Fanvil | The per-MAC account file is implemented. Confirm exact User-Agent and file requests for the hardware revision. Parameter mappings for XML, automatic relocation and resync or reboot events still need confirmation. |
| Grandstream | Confirm User-Agent, first-contact switching, codec settings, NOTIFY authentication, paging and expansion keys on the intended firmware. File probes vary by firmware and the catalog covers only listed models and revisions. |

Use the phone's own settings for features the preview lists as omitted. Other vendor redirect services are outside the current implementation.
