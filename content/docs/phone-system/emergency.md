---
title: Emergency calls
description: Configure the emergency trunk and caller ID, check routing without dialling and understand the Asterisk failsafe.
order: 5
icon: warning
---

With Germany selected under **Settings** → **Server** (under **Calling**), NeoPBX recognises 110 and 112, including the forms with an outside-line zero. It sends the emergency number itself. [Countries](/docs/phone-system/countries) lists the emergency numbers of every other country a server can be in. Emergency calls bypass ordinary outbound rules, block lists, refused ranges, call limits, registration checks and extension call restrictions.

## Set the emergency route

Open **Lines** → **Emergency calls**. Under **The server's emergency route**, select an **Emergency trunk** and enter an **Emergency caller ID** in international form. Use a trunk whose provider supports emergency calling for the location served and a number the provider can present and emergency services can call back. Under **Departments**, you can set a different trunk or caller ID for a department.

NeoPBX tries the department's selected trunk first, then the server's selected trunk, then other enabled trunks. Among the remaining trunks, it tries those that can carry the configured caller ID first. A failed attempt can move the call to the next trunk, even if the previous one returned busy or refused the call.

An emergency call also leaves a trunk that only rings. After 30 seconds without an answer, NeoPBX tries the next trunk. Change the time with **Ring time per line in seconds** on the Emergency calls page, from 15 to 120 seconds. An answer is never cut off, also one that arrives as the time runs out. When a provider's server sends nothing back at all, NeoPBX goes on after 4 seconds, or 8 over TCP and TLS. It goes on checking that trunk. Once it answers, it gets the call again after the trunk that rings at that moment had its time.

The call does not end while a trunk that only rang is left: once every trunk has been tried, it goes back to the ones it left, in their order. Before the call ends, the trunk that rang last rings for two more minutes, because the emergency service may answer late. Then the caller hears an announcement. A trunk that refused the call or failed is not tried again. The failsafe below also goes on to the next trunk after the ring time.

The first caller ID set at device, extension, department or server level takes precedence, in that order. If none is set, NeoPBX uses each attempted trunk's main number. A fallback trunk that cannot carry the configured caller ID can present its own number.

For an hour after an emergency call, outside calls ring through do not disturb, because the emergency service may be calling back. [Statuses and forwarding](/docs/phone-system/statuses#after-an-emergency-call) says for whom.

An emergency call in the web caller or an app goes on until you or the emergency service hang up, even if someone removes the device, gives your extension to another person or ends your session meanwhile. If the device or the extension goes, a call back still rings that device for an hour, also after the server restarted. Until then it can call emergency numbers and nothing else, and a phone's keys show nobody's state any more.

If you have another extension by then, the call back also rings every device you have there, even if your old extension was deleted or switched off. Whoever has your old extension now can decline the call for themselves only. If you signed out in the app or browser you called from, or your account was switched off, that app or browser no longer rings.

If the server restarts while an emergency call rings, the call stays up and still goes on to the next trunk when one fails.

When the phone app or the desktop app has no connection, an emergency call that goes through NeoPBX is on the screen at once. The app shows how long it still waits for the connection, up to 20 seconds, and that the call has not gone out yet. Use another phone if you can. **Hang up** ends the wait, and nothing goes out afterwards. If the server gives no answer to an emergency call, the app says after 5 seconds that it may not have gone out.

Phones, the web caller and the apps also reach emergency numbers from an address that is blocked, with some limits. See [Emergency calls from a blocked address](/docs/server/security#emergency-calls-from-a-blocked-address).

## Tell people on site

Open **Lines** → **Emergency calls** and go to **Where the phones are and who is told**. The main office and each site have an address there with floor and room, and people and mail addresses under **Who is told**.

When a phone there dials an emergency number, the people are called and get a message in the app, and the addresses get a mail. Each says who called, from which phone, where it is and the number to call back. The emergency call never waits for any of it. The caller gets no call and no message about their own call. Somebody who is on an emergency call themselves gets only the message, and someone already rung about the same caller is not rung again for two minutes. Help lines such as 988 tell nobody.

Under **Phones with a place of their own**, give a phone its floor and room, or an address if it is not at its site. An app or the web caller goes where its person goes. Without an address of its own here, it has no known place.

## Send the address with the call

A trunk can send the address, floor and room to the emergency service. Ask your provider whether it takes a location, then turn on **Send the place with emergency calls** on the trunk and try it together with them.

- The trunk needs TCP or TLS. Over UDP the setting does not apply.
- It needs the current Asterisk build. A native install gets it with [an update from the command line](/docs/server/updates#the-native-install-and-the-vm-image).
- If the provider refuses the call (other than busy or ringing with no answer) or sends no response within 4 seconds, the call goes out again over the same trunk without the address.
- Help lines such as 988 never carry the address.

In the United States, somebody on site has to learn about a 911 call, and the call has to carry the address. The page names each place there that has no address or nobody to tell.

## Check the route without calling

Use **Try an emergency call** with the source extension and emergency number. The result shows the trunks and caller IDs NeoPBX would use. It places no call and cannot check whether a provider would accept it.

The **Emergency calls cannot go out** warning appears when the console sees no enabled trunk marked for outgoing calls. The page also warns when the preferred server trunk is missing or unavailable by that same check. These are configuration checks. Confirm the provider's emergency service and caller ID support separately.

![The emergency call settings and a warning about the preferred trunk](shot:calling-emergency)

## What works while NeoPBX is down

When the NeoPBX process is down and Asterisk is still running, Asterisk can use the emergency dialplan NeoPBX last applied. A configured SIP device that can still reach Asterisk can use that route. Asterisk tries its configured trunks in order and can move on after a failure. The dialplan can hold up to 256 trunks per route.

The failsafe needs running Asterisk, a working path from the phone to it and a reachable provider that accepts the call. The browser phone connects through the NeoPBX process, so this path does not keep the browser phone working if that process stops. If Asterisk has no emergency route or no trunk takes the call, the call fails. A [remote site](/docs/server/remote-sites#emergency-calls-without-the-server) can have a line of its own for emergency calls. While the NeoPBX process is down, nobody on site is told, and the call goes out without the address.
