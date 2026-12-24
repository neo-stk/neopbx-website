---
title: Paging and intercom
description: Send a one-way announcement to a group or start a two-way intercom call.
order: 8
icon: cell_tower
---

Dial a paging group's internal number to speak through the phones that answer. The called phones listen only. Intercom lets the caller and one answering device speak to each other.

![Paging groups and the intercom settings](shot:calling-paging)

## Set up a paging group

Open **Paging groups** and select **Add paging group**. Choose the members and who can make a page. You can allow the group's department, a list of extensions or everyone. If you also route an external number there, choosing everyone allows outside callers to page the group.

Set a maximum duration and decide whether to include devices already on a call. NeoPBX always skips extensions in emergency calls. The announcement starts by itself on phones that answer automatically. Every other phone rings.

## Which phones answer by themselves

NeoPBX sets up these desk phones so that they answer pages and intercom calls by themselves, and only when the call comes from your server: Yealink desk phones on firmware 83, 84 or 86, Snom desk phones, Mitel phones and Panasonic KX-HDV phones. During a call they ring instead. This follows the makers' manuals and has not been confirmed on real phones yet.

NeoPBX does not set up other phones for this, because their makers do not document a way to answer only calls from the server that works with NeoPBX. They ring, unless answering is switched on on the phone itself. Nobody outside can make a phone answer: a call from a line, a bridge or another phone that asks for it rings like any other call.

If you start a call in the console, an app or your browser and choose such a desk phone for it, the phone answers by itself so you can talk right away. For emergency numbers and help lines, and while intercom is off, it rings.

## Use intercom

Under **Intercom** on the paging groups page, set the dial code and who can use it. It defaults to `*90` (`*9` on older installations) and callers in the same department. Dial the code followed by the extension number. The first free device that answers connects the two sides. An outside caller cannot use this feature. The code followed by a paging group number starts a one-way page.
