---
title: Outbound rules and blocked numbers
description: Choose which trunks carry outbound calls, check a number and block unwanted calls.
order: 4
icon: alt_route
---

Outbound rules match the number someone dialled and choose a trunk. The order of the rules matters.

![Outbound rules in the order NeoPBX checks them](shot:calling-outbound)

## Add an outbound rule

Open **Call rules**, choose **Outbound** and select **Add outbound rule**. Match by prefix, number length, originating extension or department. You can remove digits from the beginning of the dialled number and add a prefix before sending it. Choose up to five trunks or [bridges](/docs/phone-system/bridges) in the order NeoPBX should try them.

NeoPBX uses the first matching rule with an eligible trunk. It can skip a trunk that is off, has outbound calling switched off or is unavailable to the department. If every trunk on a rule is skipped, it checks the next rule. At call time NeoPBX also checks registration and call limits. A provider failure can move a call to the next trunk. When a provider's server sends nothing back at all, that takes 4 seconds, or 8 over TCP and TLS. A busy number or a refusal ends the attempt.

## Choose the number people see

**Number shown** in a rule decides what its calls show: the extension's own number, the main number of the trunk that takes the call, or one of the numbers on the rule's trunks. A trunk that doesn't have the chosen number shows its main number. A rule never shows a number your trunks don't have. The rule wins over a number someone picks in the web caller. Emergency calls and calls to help lines never follow it. A forwarded call can show the caller's number instead: see [Choose the number a forwarded call shows](/docs/phone-system/statuses#choose-the-number-a-forwarded-call-shows).

![An outbound rule with its trunks and the number it shows](shot:calling-outbound-rule)

## Try a number

In **Try a number**, choose a source extension and enter the digits as you would dial them, without spaces or dashes. The result shows the decision, matching rule, outgoing number and caller ID for each trunk, or why the trunk was skipped. The check places no call.

## Block calls and refuse ranges

Under **Blocked numbers**, add a number or pattern and choose whether it applies to incoming calls, outgoing calls or both. A block can apply to one department or to the whole server. You can also block callers who hide their number.

**Refused ranges** apply server-wide. For outgoing calls NeoPBX checks the public number after any rewrite, so adding or stripping a dialling prefix cannot bypass a refused range. [Emergency calls](/docs/phone-system/emergency) use their own routing.
