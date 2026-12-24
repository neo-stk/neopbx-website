---
title: SIP trunks
description: Connect a SIP provider from a template or enter its settings yourself, then check registration.
order: 2
icon: router
---

A SIP trunk connects NeoPBX to a provider for calls to and from the public phone network. You can assign departments and call limits on the trunk's page.

![The trunk list shows each provider and trunk state](shot:calling-trunks)

## Use a provider template

Open **Lines** and select **Add provider**. Choose the provider's country and product. Choose the variant that matches your contract, such as registration or connection by IP address. Enter the fields requested for that variant. Add your phone numbers one per line. The first is the trunk's main number.

The German catalog has templates for these products:

| Provider | Products |
|---|---|
| Plusnet | IPfonie Basic, IPfonie Extended, IPfonie Extended Connect |
| Deutsche Telekom | CompanyFlex SIP-Trunk, DeutschlandLAN SIP-Trunk, IP-based fixed line with email-based authentication |
| Vodafone | Anlagen-Anschluss Plus, IP Anlagen-Anschluss |
| 1&1 Versatel | 1&1 Voice SIP |
| sipgate | sipgate trunking, individual SIP device accounts for the cloud phone system |
| easybell | SIP-Trunk |
| Placetel | SIP-Trunking |
| fonial | SIP-Trunking |
| M-net | SIP-Trunk Basic and Premium |

## Add one line per number block

Plusnet IPfonie Extended gives each block of 10, 100 or 1000 numbers its own SIP login. Enter the SIP password once, then the first number, the last number and the SIP user name of each block. NeoPBX adds one line per block.

Put all of these lines into one outgoing rule. A call then goes out over the line its caller's number belongs to.

## Register a whole number block at once

Some providers take one registration for all numbers of a block, as RFC 6140 describes. For Telekom DeutschlandLAN, choose the variant **All numbers in one registration**. For a line you set up yourself, turn on **Register all numbers at once** when the provider asks for RFC 6140 or a `bnc` parameter. Leave it off otherwise, because other providers refuse such a registration.

Telekom lines you already have keep registering one number until you turn on **Register all numbers at once** on the line's page.

## Set up a generic trunk

Choose **My provider is not listed** if your product or variant has no template. Ask the provider for the registrar or peer address, transport, login and any outbound proxy. Use separate username and authentication fields if the provider supplies both. Enter the provider's requirements for caller ID, number formats, DTMF and codecs. Check where the provider sends the called number so NeoPBX can match it to an inbound number.

Check registration first if the trunk uses it. Then call one of your own numbers to check inbound routing. Use a call between numbers you control to check the outbound caller ID. The [real-network test](/docs/server/real-network-test) documents the test and probe commands.

## IPv4 or IPv6

Lines reach their provider over IPv4. When **SIP and audio over IPv6** is on in the [network settings](/docs/server/asterisk#change-the-call-network), a line whose provider's hostname has only an IPv6 address uses IPv6 by itself. If the hostname has both, the line stays on IPv4, so turning on IPv6 for phones does not move a line that works. SRV records of the hostname count first, unless the line has a port.

When your provider changes its DNS records, the line follows within about two minutes. Calls that are up go on where they are. A line reached by a hostname keeps working even while your name server is unreachable: NeoPBX remembers the last addresses, so a DNS outage, a restart or a start before the internet is up does not drop the line or its emergency calls.

If your provider serves your connection over IPv6 only, for example with DS-Lite, open the line and set **Internet protocol** to **IPv6**. The registration, the calls and their audio then use IPv6. The choice shows only while IPv6 is on.

## Check registration

Open the trunk and look under **State**. For a registration trunk, **Test registration** asks Asterisk to send the registration again. The page updates when the provider answers. A trunk reached by IP address does not register. For some of these the provider template turns the checks off: the page then says **Not checked**, because nothing tells whether the provider answers. The trunk still carries calls; make a test call to be sure. If Asterisk is off, the console cannot send a registration test.
