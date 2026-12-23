---
title: Telefonkonferenzräume
description: Gib Teilnehmern eine Nummer für Gruppengespräche und lass Moderatoren den Raum steuern.
order: 18
---

Ein Konferenzraum gibt einem Gruppengespräch eine interne Nummer. Du kannst auch eine eingehende Rufnummer, eine eingehende Regel oder eine Menütaste auf den Raum legen.

## Raum einrichten {#set-up-a-room}

1. Öffne **Konferenzräume** und wähle **Raum hinzufügen**. Wähle eine Abteilung und eine freie interne Nummer.
2. Lege eine PIN für Teilnehmer, für Moderatoren oder für beide fest. Füge Nebenstellen als Moderatoren hinzu, wenn sie den Raum ohne PIN moderieren sollen.
3. Lege fest, wann der Raum geöffnet ist, ob Teilnehmer auf die Moderation warten und was sie beim Kommen und Gehen anderer hören. Speichere den Raum.

Gib die Nummer und die Teilnehmer-PIN weiter. Wartet der Raum auf die Moderation, hören Anrufer bis dahin Musik. Außerhalb der Öffnungszeiten hören sie, dass der Raum geschlossen ist. Ein Raum fasst bis zu 200 Teilnehmer. Mit **Grenzen** auf der Seite der Räume senkst du das für alle Räume des Servers.

## Konferenz moderieren {#run-the-conference}

Öffne den Raum. Du siehst, wer gerade spricht. Als Moderator kannst du Teilnehmer stummschalten oder entfernen, den Raum sperren, Personen dazuholen, das Gespräch aufzeichnen oder es für alle beenden. Für Gespräche mit Video im Browser gibt es [Videokonferenzen](/docs/web-caller/meetings).

![Ein Konferenzraum mit drei Personen, einer weiteren, deren Telefon klingelt, und laufender Aufzeichnung](shot:conference-room-de)

In Android Auto zeigt die Telefon-App die Räume, die du moderierst, und tritt ihnen ohne PIN bei.

## Personen dazuholen {#call-people-into-the-room}

Wähle **Jemanden dazuholen** und dann eine Nebenstelle, oder gib eine Telefonnummer ein. Eine Nebenstelle ist dabei, sobald jemand abhebt. Wer unter einer Telefonnummer abhebt, drückt 1, um teilzunehmen. So landet nie eine Mailbox in der Konferenz.

Eine Telefonnummer wird angerufen, als hättest du sie selbst gewählt. Es gelten deine Regeln für ausgehende Anrufe und deine Anruflimits, deine Nummer wird angezeigt, und der Anruf steht in deiner Anrufliste. Dafür brauchst du eine eigene Nebenstelle. Notrufnummern und Hilfetelefone lassen sich nicht in einen Raum rufen.

Wer angerufen wurde und nicht im Raum ist, bleibt mit dem Grund in der Liste, zum Beispiel **Besetzt**. Mit **Erneut anrufen** versuchst du es noch einmal. Solange es klingelt, brichst du mit **Anruf abbrechen** ab.

## Personen beim Öffnen anrufen {#call-a-list-of-people-when-the-room-opens}

Öffne den Raum, wähle **Bearbeiten** und lege fest, wann er öffnet. Füge unter **Personen beim Öffnen anrufen** bis zu 50 Nebenstellen und Telefonnummern hinzu. Der Raum ruft sie zu dieser Zeit alle einmal an. Lege eine neue Öffnungszeit fest, um sie wieder anzurufen.

Hast du die Liste oder die Öffnungszeit zuletzt geändert, sind es deine Anrufe. Darfst du den Raum nicht mehr ändern, ist dein Konto gesperrt oder gehört deine Nebenstelle jemand anderem, wird niemand angerufen. Der Grund steht auf der Seite des Raums und im Audit-Log. Eine Nebenstelle kann anfangs drei externe Gespräche gleichzeitig führen. Erhöhe dieses Limit für eine längere Liste von Telefonnummern.

Mit **Grenzen** auf der Seite der Räume legst du fest, wie viele Personen Zeitpläne in 24 Stunden anrufen dürfen. Voreingestellt sind 100.

## Konferenz aufzeichnen {#record-a-conference}

Ein Raum wird nur aufgezeichnet, wenn eine Aufzeichnungsregel es vorgibt. Füge in den Einstellungen unter **Aufzeichnung und Sprache** eine Regel hinzu, wähle unter **Gilt für** den Eintrag **Ein Konferenzraum** und dann den Raum. Mit **Immer** läuft die Aufzeichnung, solange mindestens zwei Personen sprechen. Mit **Auf Wunsch** startet und beendet sie ein Moderator auf der Seite des Raums.

Alle hören die Ansage der Regel, bevor die Aufzeichnung beginnt. Wer später kommt, hört sie vor dem Eintreten. Erlaubt die Regel den Widerspruch per Taste und nutzt ihn jemand, wird nichts aufgezeichnet, solange diese Person im Raum ist. Das gilt auch für Personen, deren eigene Regel Aufzeichnungen durch andere verhindert.

Wer den Raum während der Ansage hält, hört sie beim Zurückkommen, bevor weiter aufgezeichnet wird. War der Server in dem Moment aus, wird alles, was in dieser Zeit aufgenommen wurde, aus der Datei geschnitten.

Kommt dieselbe Person zum zweiten Mal zurück, ohne die Ansage gehört zu haben, läuft die Aufzeichnung für den Rest der Konferenz ohne sie weiter, und keine Ansage beginnt neu. Die anderen hören sie weiterhin. Nur die ausgelassene Person hört einen kurzen Satz: „Diese Konferenz wird ohne Sie aufgezeichnet.“ Er kommt in diesem Moment und jedes Mal, wenn sie neu anruft, während der Raum aufgezeichnet wird. Die Seite des Raums nennt sie, und die Aufzeichnung sagt, dass jemand fehlt. Daran ändert sich nichts, wenn sie neu anruft. Anrufer ohne Rufnummer zählen als eine Person und fehlen deshalb gemeinsam. Wer von einer anderen Nummer anruft, zählt als neue Person.

Ist das in einer Konferenz sechsmal passiert, endet die Aufzeichnung. Alle im Raum hören, dass sie beendet ist, und die Seite des Raums nennt den Grund.

Danach kann ein Moderator auf der Seite des Raums **Aufzeichnung wieder erlauben** wählen. Alle hören dann die Ansage von vorn, und eine neue Aufzeichnung beginnt. Auch wer vorher ausgelassen wurde, wird dann wieder aufgezeichnet. Für den Rest der Konferenz hört jeder, der dazukommt, zuerst eine Ansage, auch wenn die Regel keine verlangt. Eine Aufzeichnung, die so gekürzt oder beendet wurde, zeigt unter **Endet früher**, von wann bis wann und warum.

Abspielen und herunterladen können die Aufzeichnung nur Personen mit `recording.view` in der Abteilung des Raums. An der Konferenz teilgenommen zu haben reicht nicht.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `conference.view` siehst du die Räume. Mit `conference.edit` richtest du sie ein. Zugewiesene Moderator-Nebenstellen und Personen mit `conference.moderate` in der jeweiligen Abteilung können den Raum in der Konsole steuern. Die Grenzen änderst du mit `server.config`.

Rufe die Räume mit den [Konferenzbefehlen](/docs/command-line/reference/conferences) ab.


```bash
neopbx conferences list
```
