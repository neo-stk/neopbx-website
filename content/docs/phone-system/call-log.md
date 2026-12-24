---
title: Call log and live calls
description: Find past calls, read their timelines, export a CSV and see calls in progress.
order: 14
icon: history
---

Open **Call log** to see your own calls. With call viewing permission, you can also see calls for the departments it covers.

A call someone hands on to you is in your own calls too.

Your own calls and recordings stay yours when you get another extension. Whoever has your old extension next doesn't see them, and you don't see theirs. For an extension that changed hands before your server kept track of this, only the person who had it at the time of that update keeps the calls. A call you're on at a desk phone while your extension goes to someone else stays yours until it ends. The next person neither sees nor controls it, and you can't move it to another device any more. A call in your web caller or app ends when the extension changes. An [emergency call](/docs/phone-system/emergency) goes on.

![The call log shows callers, directions and outcomes](shot:calling-log)

## Find a past call

Filter by number, date, direction or outcome. Depending on your access, you can also filter by extension, department or trunk. Open a row to see when the call started, rang, connected and ended. The timeline shows the devices and trunks involved, along with steps such as a queue, hold or transfer.

Select **Export CSV** to save the filtered list. The export can contain up to 100,000 calls.

Calls stay in the log for 365 days. To change that, open **Settings**, **Calling**, **More calling settings** and set **Keep calls for days**; 0 keeps every call. Fewer days delete older calls for good, so NeoPBX asks for your password. An API token can only raise them.

## When the other side is gone

A provider can lose a call without ending it, for example when its server restarts. When NeoPBX has heard nothing on a line for a minute, it asks the other side whether the call is still there. Any answer keeps the call, so a call on hold, a muted person in a conference, a fax or a long silence never ends because of this. Without an answer the call ends by itself after about two minutes. The timeline then shows "the other side was gone" at the trunk.

NeoPBX never ends an [emergency call](/docs/phone-system/emergency) because the line is silent, nor a possible call back from the emergency service while the server is running. Hang up yourself if you're sure the line is dead.

## See why a call went where it went

Open a call and select **Technical details**. **Why it went there** lists what NeoPBX decided, from the start of the call: the inbound or outbound rule that matched, the office hours, where the call was sent, each trunk it tried and why a trunk didn't take it. On the command line, use `neopbx calls trace` with the call's ID.

![The technical details of a call list the rule and the two trunks it tried](shot:call-trace)

You need call viewing permission for the call's department. A rule, trunk or destination you can't open yourself shows as "not visible to you". The list never holds a phone number, a PIN or a code. For a [help line](/docs/phone-system/countries) it leaves out the name of the outbound rule. It's deleted together with the call, and calls from before the server kept it have none.

## See calls in progress

Open **Live calls** if your account has access. You can see who's calling, who's answering and whether the call is connecting, ringing, in progress or on hold. The list updates as calls change. If live updates are paused, the list stays still until you load the new entries or resume updates.

With call control, open a row's menu and select **End call…**. Confirming ends the call for all parties and records the action in the audit log.

For recorded audio see [Call recording](/docs/phone-system/recording). For totals across calls, queues or agents, open [Reports](/docs/administration/reports).
