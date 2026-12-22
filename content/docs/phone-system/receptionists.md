---
title: Digital receptionists
description: Play a greeting and route calls by the keys callers press and by office hours.
order: 11
icon: smart_toy
---

A digital receptionist answers and plays a menu. Callers press a key to choose where they go next.

![The digital receptionist menus and their numbers](shot:calling-reception)

## Set up a menu

Open **Digital receptionists** and select **Add menu**. Give the menu an internal number and choose its department. Open the menu and add a greeting. Per language, you can choose a prompt or one of your [announcements](/docs/server/prompts#add-your-own-announcement), or upload a WAV or MP3 recording.

Under the keys, choose what each one does. A key can send the call to a destination, replay the menu, end the call, go back, select a language or dial by name. You can also allow callers to dial an extension during the greeting. Use language rules if you want the caller's number to select a language.

## Let callers dial by name

Give a key the action **Dial by name** and let the menu say **To find someone by name, press the key**. The caller spells the first or last name on the keypad, starting with three letters. If one person fits, their extension rings. If several fit, the caller hears them one after another, presses 1 to be connected and 2 for the next. `*` leads back to the menu. A caller can look for ten names per call. A menu with dial by name tells any caller who works there, so turn on **Hide in the phonebook** for people who should not be found. Colleagues who call the menu do not hear a holiday announcement.

Callers hear the name each person recorded for their [voicemail](/docs/phone-system/voicemail), or the extension number without one. People with **Hide in the phonebook** on their extension are never found.

## Route calls to the menu

Set how long the menu waits for a key, how often it repeats and what happens after an invalid choice or timeout. Choose the menu as a destination for a number or an inbound rule. If the menu follows [office hours](/docs/phone-system/office-hours) and has a destination for the current closed, break or holiday state, it sends the call there before playing any greeting. On a holiday with an announcement of its own, callers hear that first.

## Permissions and command line

Use `ivr.view` to see menus in the departments it covers and `ivr.edit` to change them. List the menus with the [IVR commands](/docs/command-line/reference/ivr-menus).


```bash
neopbx ivr-menus list
```
