---
title: Prompts and music on hold
description: See where NeoPBX gets its announcements, replace a prompt and understand the default hold music.
order: 6
icon: video_library
---

Sound packs supply the announcements NeoPBX plays in queues and receptionist menus. A prompt set can replace individual sounds with your own recordings.

## Use sound packs

NeoPBX installs packs at startup from the directory set by `NEOPBX_SOUND_PACKS_DIR`. The Docker image carries its packs. The native installer can download the packs for its pinned build or read them from the supplied sounds folder.

For a spoken message, NeoPBX looks for a language that has all the sounds it needs. It considers the call, extension, department and server languages as applicable, then English. A caller who selects a language in a menu can hear later prompts in that language.

## Add your own announcement

Open **Incoming calls**, **Announcements and music** and select **Add announcement**. Give it a name, such as Stocktaking, and upload a WAV or MP3 file of up to 20 MB or 10 minutes. The first recording plays for all languages. Open the announcement to add a recording for a single language.

![Announcements with their languages and what plays them](shot:announcements)

Pick the announcement by its name in a [queue](/docs/phone-system/queues), a [digital receptionist](/docs/phone-system/receptionists), a [call flow](/docs/phone-system/call-flows), a [Discord channel](/docs/phone-system/discord) or for a [holiday](/docs/phone-system/office-hours). You cannot delete an announcement while one of them plays it. An announcement belongs to a department. In multi-company mode only that company can use it.

On the command line, `neopbx announcements list` shows them.

## Replace a built-in prompt {#replace-an-announcement}

A prompt set holds your own recordings of what NeoPBX says. Whatever you do not record keeps the voice of the sound pack.

1. Open **Incoming calls**, **Announcements and music**. Under **Prompt sets**, select **Add prompt set** and give it a name, such as Evening voice.
2. Find a prompt by its words, its topic or its language and select it.
3. Select **Record** and choose the microphone or your phone, or choose a WAV or MP3 file. The recording plays from the next call on.

![A prompt set with its own recordings and the prompts that come from the sound pack](shot:prompt-set)

**Record by phone** rings your own extension. Speak after the tone, then press # or hang up. Listen to the recording on the page and select **Save**. Callers hear the old prompt until you do. **Cancel** ends the call. You need an extension with a phone that is online. Announcements and the greetings of a [digital receptionist](/docs/phone-system/receptionists) have the same **Record** button.

**Remove recording** goes back to the sound pack.

The [prompts commands](/docs/command-line/reference/prompts) and the [prompt set commands](/docs/command-line/reference/prompt-sets) do the same on the command line.

## Choose who speaks with a prompt set

Choose a **Prompt set** in the settings of a department, a queue, a digital receptionist or an extension. The first of these that has one decides what a caller hears:

1. the queue or receptionist menu
2. the extension, for its voicemail and what its person hears
3. the department
4. the set **Standard**

In multi-company mode, a set only speaks for the company it belongs to. A company that has not chosen a set uses the sound packs.

If you delete a set that is in use, the next one in the list speaks instead.

## Music on hold

The default hold class uses the installed music pack. Without it, NeoPBX writes a soft chime. Queues can choose a music class. Keep NeoPBX's media folder available to Asterisk at the same path so it can play the files.

Under **Announcements and music**, select **Add class**. Give the class a name and choose the play order. Open it, select **Add a file** and upload a WAV or MP3. You can listen to or reorder the files in the same sheet. Assign the class as the server default, to a department, or by name in a queue. When an extension puts a call on hold, its department's class takes precedence over the server default.

![Music classes and the department choices that use them](shot:docs-music)

Use `prompt.view` to see music and prompts. Changing a class takes `prompt.edit` over every department. Changing a department's choice needs it for that department. Changing the server default needs `server.config`. A class takes up to 50 files of up to 20 MB or 10 minutes each. You cannot edit classes from sound packs or delete a class while it is in use.

Backups hold the music you uploaded.

List classes with the [music commands](/docs/command-line/reference/music).


```bash
neopbx music list
```
