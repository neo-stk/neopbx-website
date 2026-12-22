---
title: Brücken zwischen Telefonanlagen
description: Verbinde zwei Telefonanlagen und lege fest, welche internen Nummern auf der anderen Seite erreichbar sind.
order: 21
---

Eine Brücke verbindet die internen Rufnummernpläne zweier Telefonanlagen. Wer auf der anderen Anlage anrufen will, wählt eine Vorwahl und danach die interne Nummer.

## Zwei Anlagen verbinden {#connect-two-systems}

1. Hinterlege unter **Einstellungen** und **Netzwerk** einen öffentlichen Hostnamen oder eine externe Adresse. Öffne auf dem ersten Server **Brücken** und wähle **Brücke hinzufügen**.
2. Soll die Gegenseite die Verbindung aufbauen, wähle unter **Wie sich die Server finden** die Option **Der andere Server registriert sich hier**. Bei festen Adressen auf beiden Seiten wählst du **Über die Adresse** und trägst die Adresse der Gegenseite ein.
3. Lege die Vorwahl fest und gib die Rufnummern frei, die der andere Server erreichen darf. Speichere und kopiere den Kopplungscode. Gib ihn nur an die zuständige Person weiter, denn er kann ein Passwort enthalten.
4. Öffne auf dem zweiten Server **Brücken** und wähle **Mit Code koppeln…**. Füge den Code ein, lege die Vorwahl dieses Servers fest und gib die gewünschten Rufnummern frei. Speichere und prüfe den Zustand der Verbindung, bevor du über die Brücke anrufst.

NeoPBX behandelt Anrufe bei Nummern der anderen Seite als interne Gespräche. Eingehende Anrufe erreichen nur freigegebene Nummern in der erlaubten Abteilung. Eine Brücke ohne freigegebene Nummern erreicht nur Nebenstellen, Ringgruppen, Warteschlangen, Sprachmenüs und Anrufabläufe. Jede andere Art von Nummer, etwa Durchsagegruppen, gemeinsame Mailboxen oder Konferenzräume, erreicht die Gegenseite nur, wenn die Nummer in der Liste steht. Du kannst gleichzeitige Anrufe begrenzen. Notrufe nehmen den Notrufweg. Rufschleifen weist die Brücke ab.

## Anrufe nach außen über eine Brücke senden {#send-outside-calls-over-a-bridge}

Eine [ausgehende Regel](/docs/phone-system/outbound) kann neben deinen Trunks auch eine Brücke nennen, zum Beispiel als letzten Weg, wenn dein eigener Anbieter ausfällt. Der andere Server führt den Anruf dann und zeigt eine seiner eigenen Nummern. Kann er den Anruf nicht nehmen, versucht NeoPBX den nächsten Trunk der Regel.

Der andere Server muss das erlauben. Wer ihn verwaltet, bearbeitet dort die Brücke und schaltet **Die andere Seite darf über die Trunks dieses Servers nach außen telefonieren** ein. Ab Werk ist das aus, weil diese Anrufe dort abgerechnet werden. Für sie gelten die ausgehenden Regeln, gesperrten Nummern und Anrufgrenzen jenes Servers, und die ganze Brücke zählt für die Grenzen als ein Anrufer.

Notrufe und Anrufe bei Hilfetelefonen gehen nie über eine Brücke. Sie brauchen einen Trunk auf dem Server, an dem angerufen wird.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `trunk.view` siehst du die Brücken in deinem Bereich. Zum Verwalten brauchst du `trunk.edit` für alle Abteilungen. Bevor dir die Konsole den Kopplungscode zeigt, musst du deine Identität bestätigen.

Prüfe die Brücken mit den [Brückenbefehlen](/docs/command-line/reference/bridges).


```bash
neopbx bridges list
```
