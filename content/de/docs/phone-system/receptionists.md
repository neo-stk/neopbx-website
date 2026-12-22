---
title: Digitale Rezeption
description: Spiele eine Begrüßung ab und leite Anrufe nach Tasteneingabe und Bürozeiten weiter.
order: 11
---

Die digitale Rezeption nimmt Anrufe an und spielt ein Sprachmenü ab. Anrufer drücken eine Taste und wählen damit das nächste Ziel.

![Die Sprachmenüs der digitalen Rezeption mit ihren Nummern](shot:calling-reception)

## Ein Menü einrichten {#set-up-a-menu}

Öffne **Digitale Rezeption** und wähle **Menü hinzufügen**. Gib dem Menü eine interne Nummer und wähle die Abteilung. Öffne das Menü und füge eine Begrüßung hinzu. Pro Sprache kannst du eine mitgelieferte oder [eigene Ansage](/docs/server/prompts#add-your-own-announcement) auswählen oder eine Aufnahme als WAV oder MP3 hochladen.

Lege für jede Taste fest, was sie auslöst. Eine Taste kann an ein Ziel weiterleiten, das Menü wiederholen, den Anruf beenden, zurückgehen, eine Sprache wählen oder nach Namen wählen lassen. Du kannst auch erlauben, während der Begrüßung direkt eine Nebenstelle zu wählen. Mit Sprachregeln kannst du die Sprache anhand der Nummer des Anrufers auswählen.

## Anrufer nach Namen wählen lassen {#let-callers-dial-by-name}

Gib einer Taste die Aktion **Nach Namen wählen** und lass das Menü die passende Ansage dazu sprechen. Der Anrufer buchstabiert den Vor- oder Nachnamen auf den Zifferntasten, mindestens drei Buchstaben. Passt eine Person, klingelt ihre Nebenstelle. Passen mehrere, hört der Anrufer sie nacheinander, lässt sich mit 1 verbinden und hört mit 2 die nächste. `*` führt zurück ins Menü. Ein Anrufer kann pro Anruf nach zehn Namen suchen. Ein Menü mit dieser Aktion verrät jedem Anrufer, wer bei euch arbeitet: Schalte **Im Telefonbuch verbergen** für alle ein, die nicht gefunden werden sollen. Kolleginnen und Kollegen, die das Menü anrufen, hören keine Feiertagsansage.

Zu hören ist der Name, den die Person für ihre [Mailbox](/docs/phone-system/voicemail) aufgenommen hat, sonst die Nummer der Nebenstelle. Wer im Telefonbuch ausgeblendet ist, wird nie gefunden.

## Anrufe an das Menü leiten {#route-calls-to-the-menu}

Lege fest, wie lange das Menü auf eine Taste wartet, wie oft es sich wiederholt und was bei falscher oder fehlender Eingabe passiert. Wähle das Menü als Ziel einer Rufnummer oder eingehenden Regel. Folgt das Menü [Bürozeiten](/docs/phone-system/office-hours) und gibt es für den aktuellen Zustand ein Ziel, leitet es den Anruf vor der Begrüßung dorthin weiter. Hat ein Feiertag eine eigene Ansage, hören Anrufer sie zuerst.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `ivr.view` siehst du die Menüs der jeweiligen Abteilungen und mit `ivr.edit` änderst du sie. Rufe die Menüs mit den [IVR-Befehlen](/docs/command-line/reference/ivr-menus) ab.


```bash
neopbx ivr-menus list
```
