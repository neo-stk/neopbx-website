---
title: Per Klick im Browser anrufen
description: Kopple die Browser-Erweiterung mit deinem Konto und wähle Rufnummern direkt von einer Webseite.
order: 8
---

Die Browser-Erweiterung macht Rufnummern auf freigegebenen Webseiten zu Links. Klickst du auf eine Nummer, klingelt zuerst dein NeoPBX-Telefon. Wenn du abhebst, ruft es die Zielnummer an.

## Erweiterung installieren und koppeln {#install-and-pair-the-extension}

1. Verwende den Chromium- oder Firefox-Build aus dem [Build der Erweiterung](https://github.com/neo-stk/neopbx/actions). Lade ihn über die Entwickleroptionen deines Browsers. Für Firefox brauchst du mindestens Version 128. Die Veröffentlichung in den Browser-Stores steht noch aus.
2. Öffne die Einstellungen der Erweiterung, gib die Adresse deiner Konsole ein und erlaube dem Browser den Zugriff. Die Erweiterung zeigt einen Code aus acht Buchstaben und öffnet **Klicken zum Anrufen**.
3. Melde dich mit einem Konto an, das eine Nebenstelle hat. Gib den **Code** ein und wähle **Weiter**. Kontrolliere Browser und Absenderadresse und wähle **Erlauben**. Die Kopplungsanfrage gilt zehn Minuten.
4. Schalte in der Erweiterung eine Webseite frei und erlaube den Zugriff im Browser. Dort kannst du auf eine verlinkte Rufnummer klicken oder eine Nummer markieren und über das Kontextmenü der Erweiterung anrufen. In der Erweiterung findest du auch ein Wählfeld und die letzten Anrufe.

Die Erweiterung erkennt Nummern in internationaler Schreibweise und in der nationalen Schreibweise des Landes, in dem dein Server steht. In Ländern ohne Vorwahl-Null wie Italien und Luxemburg verlinkt sie Nummern wie 06 1234 5678 oder 333 123 4567 von selbst. Was auch etwas anderes sein könnte, wird nur nach einem Wort wie „Tel.“ zum Link. Notrufnummern und Hilfetelefone in dieser Schreibweise bleiben Text.

Die Erweiterung ruft über deine Nebenstelle nach deren ausgehenden Regeln an. Nach der Kopplung kann sie Anrufe starten und deine letzten Anrufe anzeigen. Unter **Gekoppelte Browser** löst du die Kopplung mit **Zugriff beenden…**. Das geht auch in der Erweiterung. Die Kopplung selbst findet im Browser statt.

## Per Kommandozeile anrufen {#dial-from-the-command-line}

Für Anrufe aus dem Terminal brauchst du die Kommandozeile und ein [API-Token](/docs/administration/api-tokens). Mit deiner Nebenstelle kannst du über den [Anrufbefehl](/docs/command-line/reference/calls) eine Nummer wählen.


```bash
neopbx calls make --number +493023125017
```
