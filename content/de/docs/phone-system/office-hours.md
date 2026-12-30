---
title: Bürozeiten und Feiertage
description: Leite Anrufe nach Wochenzeiten, Pausen, Feiertagen, Sonderöffnungen und vorübergehenden Änderungen weiter.
order: 10
---

Ein Zeitplan bestimmt, wohin eine Rufnummer, eine eingehende Regel oder die digitale Rezeption Anrufe außerhalb der Öffnungszeiten, während einer Pause oder an einem Feiertag schickt.

![Die Zeitpläne für Bürozeiten mit ihrem aktuellen Zustand](shot:calling-office-hours)

## Wochenzeiten und Feiertage festlegen {#set-weekly-hours-and-holidays}

Öffne **Bürozeiten** und wähle **Geschäftszeiten hinzufügen**. Wähle eine Abteilung und bei Bedarf eine Zeitzone. Bleibt die Zeitzone leer, gilt die der Abteilung oder des Servers. Trage auf der Seite des Zeitplans die Arbeitszeiten und Pausen je Wochentag ein. Teile Zeiten, die über Mitternacht reichen, in zwei Bereiche auf.

Ergänze eigene Feiertage, auch für mehrere Tage am Stück oder jedes Jahr, oder wähle gesetzliche Feiertage aus. In einem Jahr ohne 29. Februar beginnt ein jährlicher Feiertag, der an diesem Tag anfängt, am 1. März, und einer, der an ihm endet, endet am 28. Februar. Der Katalog hat eine Auswahl für jedes Land, in dem ein Server stehen kann, und neue Geschäftszeiten beginnen mit der deines Landes. Für Deutschland gibt es zusätzlich eine je Bundesland, für das Vereinigte Königreich je eine für England und Wales, Schottland und Nordirland: wähle deine aus. Die Auswahl für das ganze Vereinigte Königreich enthält nur die Tage, die überall gelten, die für Spanien nur die Tage aller autonomen Gemeinschaften. Ergänze lokale Feiertage, die in deiner Auswahl fehlen. Ein eigener Feiertag kann eine [Ansage](/docs/server/prompts#add-your-own-announcement) haben, die die digitale Rezeption abspielt, bevor der Anruf weitergeht.

## An einem einzelnen Tag öffnen {#open-on-a-single-day}

Für einen einzelnen Samstag vor Weihnachten wählst du auf der Seite des Zeitplans **Sonderöffnung hinzufügen**. Gib dem Tag einen Namen, ein Datum und eigene Zeiten und speichere. Vorgeschlagen sind der nächste Samstag und die Zeiten eines normalen Wochentags. Mit einem letzten Tag werden es mehrere Tage am Stück, und mit **Jedes Jahr an diesen Tagen** kommt die Sonderöffnung jedes Jahr wieder.

An so einem Tag gelten nur seine eigenen Zeiten: nicht die Wochenzeiten, nicht die Pausen und auch kein Feiertag am selben Datum. Außerhalb seiner Zeiten ist geschlossen. Pro Datum geht eine Sonderöffnung.

## Anrufe nach Zeitplan weiterleiten {#send-calls-by-the-schedule}

Wähle den Zeitplan bei einer Rufnummer, einer eingehenden Regel oder der [digitalen Rezeption](/docs/phone-system/receptionists). Lege das Ziel für geschlossene Zeiten fest und bei Bedarf eigene Ziele für Pausen und Feiertage. Bleiben sie leer, gilt das Ziel für geschlossene Zeiten. Fehlt bei einer eingehenden Regel außerhalb der Öffnungszeiten ein passendes Ziel, wird sie übersprungen. Eine digitale Rezeption spielt in diesem Fall ihr Menü ab.

Ist ein Zeitplan als der ihrer Abteilung markiert, richten sich auf Wunsch auch [Ausnahmen und Status](/docs/phone-system/statuses#follow-the-office-hours) der Nebenstellen danach.

## Von Hand öffnen oder schließen {#open-or-close-by-hand}

Wähle im Zeitplan **Jetzt öffnen…** oder **Jetzt schließen…**. Setze ein Ende oder lass die Änderung gelten, bis du sie zurücknimmst. Eine aktive Änderung von Hand hat Vorrang. Danach folgen Sonderöffnungen, Feiertage, Pausen und reguläre Öffnungszeiten.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `officehours.view` siehst du die Zeitpläne der jeweiligen Abteilungen. Mit `officehours.edit` verwaltest du sie. Zum Öffnen und Schließen von Hand brauchst du `officehours.override`. Rufe die Liste mit den [Bürozeiten-Befehlen](/docs/command-line/reference/office-hours) ab.


```bash
neopbx office-hours list
```
