---
title: Emergency calls
description: Configure the emergency trunk and caller ID, check routing without dialling and understand the Asterisk failsafe.
order: 5
icon: warning
---

With Germany selected under **Settings** → **Calling**, NeoPBX recognises 110 and 112, including the forms with an outside-line zero. It sends the emergency number itself. [Countries](/docs/phone-system/countries) lists the emergency numbers of every other country a server can be in. Emergency calls bypass ordinary outbound rules, block lists, refused ranges, call limits, registration checks and extension call restrictions.

## Set the emergency route

Open **Call rules** → **Emergency calls**. Under **The server's emergency route**, select an **Emergency trunk** and enter an **Emergency caller ID** in international form. Use a trunk whose provider supports emergency calling for the location served and a number the provider can present and emergency services can call back. Under **Departments**, you can set a different trunk or caller ID for a department.

NeoPBX tries the department's selected trunk first, then the server's selected trunk, then other enabled trunks. Among the remaining trunks, it tries those that can carry the configured caller ID first. A failed attempt can move the call to the next trunk, even if the previous one returned busy or refused the call.

An emergency call also leaves a trunk that only rings. After 30 seconds without an answer, NeoPBX tries the next trunk. Change the time with **Ring time per line in seconds** on the Emergency calls page, from 15 to 120 seconds. An answer is never cut off, also one that arrives as the time runs out. The call does not end while a trunk that only rang is left: once every trunk has been tried, it goes back to the ones it left, in their order, and the last of them rings without the 30-second limit. A trunk that refused the call or failed is not tried again. The failsafe below works the same way.

The first caller ID set at device, extension, department or server level takes precedence, in that order. If none is set, NeoPBX uses each attempted trunk's main number. A fallback trunk that cannot carry the configured caller ID can present its own number.

For an hour after an emergency call, outside calls ring through do not disturb, because the emergency service may be calling back. [Statuses and forwarding](/docs/phone-system/statuses#after-an-emergency-call) says for whom.

An emergency call in the web caller or an app goes on until you or the emergency service hang up, even if someone removes the device, gives your extension to another person or ends your session meanwhile. If the device or the extension goes, a call back still rings that device for an hour, also after the server restarted. Until then it can call emergency numbers and nothing else, and a phone's keys show nobody's state any more.

If you have another extension by then, the call back also rings every device you have there, even if your old extension was deleted or switched off. Whoever has your old extension now can decline the call for themselves only. If you signed out in the app or browser you called from, or your account was switched off, that app or browser no longer rings.

## Tell people on site

When someone dials an emergency number, NeoPBX can tell colleagues who are there, so they can meet the ambulance and open the door. Under **Where the phones are and who is told** on the Emergency calls page, choose the main office or a site and enter its address, the people to tell and mail addresses.

The people are called and get a message in the app, and the mail addresses get a mail. The notice says who called, from which extension and phone, which number they dialled, when, where the phone is and which number to call back. The emergency call never waits for the notice, and each emergency call gives one, even when the caller hangs up at once. If the same person dials again within two minutes, the message and the mail come again, but nobody's phone rings a second time. Help lines such as 988 give no notice.

A phone on another floor or in a room of its own can have its floor and room under **Phones with a place of their own**. An app or the web caller moves with its person, so it has a place only when you enter an address for it there.

## Send the address with the call

Some providers pass the caller's address, floor and room on to the emergency service when the call brings them. On the trunk's page, turn on **Send the place with emergency calls**, after you asked your provider and with a test you arranged with them. It is off until you do, and it needs TCP or TLS: over UDP the call does not fit into one packet and may not arrive.

If the provider refuses such a call, or nothing comes back from it within four seconds, NeoPBX places the call again at once over the same trunk without the address. The next trunk is not reached any later than before. If a silent provider takes the first call after all, NeoPBX ends it at once, and the emergency service may see that call beside the one that is up. Help lines get no address.

## In the United States

Rules for multi-line phone systems ([47 CFR 9.16](https://www.ecfr.gov/current/title-47/section-9.16)) ask that somebody on site is told about a 911 call and that the call carries a dispatchable location: the street address and what it takes to find the caller, such as floor and room. To set up both:

1. Enter the address, people and mail addresses of the main office and of each site. The Emergency calls page names each place in the United States that lacks one of them.
2. Enter the floor and room of phones that are not where the address says.
3. Ask your provider whether it takes a location in the call. If so, set the trunk to TCP or TLS, turn on **Send the place with emergency calls** and try it together with the provider. [Telnyx](https://developers.telnyx.com/docs/voice/sip-trunking/emergency-calling-dynamic-e911) and [Twilio](https://www.twilio.com/docs/sip-trunking/emergency-calling) describe what they need. If not, register the address of your number with the provider.

Calls to 933, which some providers offer to read back the address of your number, are ordinary calls for NeoPBX. They tell nobody and carry no address, so they check only what the provider has on file.

## Check the route without calling

Use **Try an emergency call** with the source extension and emergency number. The result shows the trunks and caller IDs NeoPBX would use. It places no call and cannot check whether a provider would accept it.

The **Emergency calls cannot go out** warning appears when the console sees no enabled trunk marked for outgoing calls. The page also warns when the preferred server trunk is missing or unavailable by that same check. These are configuration checks. Confirm the provider's emergency service and caller ID support separately.

![The emergency call settings and a warning about the preferred trunk](shot:calling-emergency)

## What works while NeoPBX is down

When the NeoPBX process is down and Asterisk is still running, Asterisk can use the emergency dialplan NeoPBX last applied. A configured SIP device that can still reach Asterisk can use that route. Asterisk tries its configured trunks in order and can move on after a failure. The dialplan can hold up to 16 trunks per route.

The failsafe needs running Asterisk, a working path from the phone to it and a reachable provider that accepts the call. The browser phone connects through the NeoPBX process, so this path does not keep the browser phone working if that process stops. If Asterisk has no emergency route or no trunk takes the call, the call fails. While the NeoPBX process is down, nobody on site is told, and the call goes out without the address.
