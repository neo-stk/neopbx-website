---
title: Office hours and holidays
description: Route calls by weekly hours, breaks, holidays, single open days and temporary overrides.
order: 10
icon: schedule
---

A schedule tells an incoming number, a call rule or a digital receptionist where to send calls when the office is closed, on a break or on holiday.

![The office hours schedules and their current state](shot:calling-office-hours)

## Set weekly hours and holidays

Open **Office hours** and select **Add office hours**. Pick a department and, if needed, a time zone. Leave the time zone blank to use the department's or the server's. On the schedule's page, add working hours and breaks for each weekday. Split an overnight range at midnight.

Add your own holidays, including consecutive or yearly dates, or choose public holiday sets. In a year without 29 February, a yearly holiday that starts on that day starts on 1 March, and one that ends on it ends on 28 February. The catalog has a set for every country a server can be in, and new office hours start with the one of your country. Germany also has one for each federal state, and the United Kingdom one each for England and Wales, Scotland and Northern Ireland: select yours. The United Kingdom's own set holds only the days all parts keep, and Spain's only the days all communities keep. Add local holidays that your chosen set does not include. A holiday of your own can name an [announcement](/docs/server/prompts#add-your-own-announcement), which a digital receptionist plays before the call goes on.

## Open on a single day

To open on one Saturday before Christmas, select **Add open day** on the schedule's page. Give the day a name, a date and its own hours, and save. It starts with the next Saturday and the hours of a normal weekday. A last day makes it several days in a row, and **Every year on these days** brings it back each year.

On an open day only its own hours count: not the weekly hours, not the breaks and not a holiday on the same date. Outside its hours the schedule is closed. A date takes one open day.

## Send calls by the schedule

Select the schedule on a number, inbound rule or [digital receptionist](/docs/phone-system/receptionists). Set the closed destination and optionally separate destinations for breaks and holidays. If those are empty, they use the closed destination. An inbound rule with no applicable destination outside hours is skipped. A receptionist with no applicable destination outside hours still plays its menu.

Mark a schedule as its department's own office hours and people can use it for their [forwarding exceptions and their status](/docs/phone-system/statuses#follow-the-office-hours).

## Open or close by hand

Use **Open now…** or **Close now…** on the schedule. Set an end time or leave the override in place until you clear it. An active override takes precedence over open days, then holidays, then breaks, then regular office hours.

## Permissions and command line

Use `officehours.view` to see the schedules in the departments it covers and `officehours.edit` to manage them. Opening or closing a schedule by hand needs `officehours.override`. List them with the [office hours commands](/docs/command-line/reference/office-hours).


```bash
neopbx office-hours list
```
