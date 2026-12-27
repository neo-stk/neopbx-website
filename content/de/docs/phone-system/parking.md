---
title: Anrufe parken
description: Parke ein Gespräch auf einem gemeinsamen Parkplatz und hol es an einem anderen Telefon ab.
order: 17
---

Parke ein Gespräch, wenn es jemand an einem anderen Telefon fortsetzen soll. Währenddessen hört der Anrufer Wartemusik.

![Parkplätze mit ihren Rückrufzeiten](shot:docs-parking)

## Parkplatz einrichten {#add-a-slot}

1. Öffne **Parken** und wähle **Parkplatz hinzufügen**. Vergib eine freie interne Nummer und einen Namen. Wähle die Abteilung.
2. Lege fest, wie viele Anrufe der Parkplatz hält und wie lange sie warten. Wähle bei Bedarf Wartemusik und ein Rückrufziel. Ohne Rückrufziel klingelt die Nebenstelle, die den Anruf geparkt hat.
3. Wähle **Speichern**. Unter **Wählcodes und Grenze** kannst du mit **Wählcodes ändern…** die Codes und die Grenze für den ganzen Server festlegen.

## Anruf parken und abholen {#park-and-retrieve-a-call}

Vermittle das Gespräch ohne Rückfrage an den Parkplatz, etwa an `770`. Wähle die Nummer an einem anderen Telefon, um das Gespräch abzuholen, das dort am längsten wartet. Ist der Parkplatz voll, schlägt die Vermittlung fehl und du behältst den Anruf. In der Konsole wählst du beim geparkten Gespräch **Übernehmen**. Deine Nebenstelle klingelt.

Mit dem voreingestellten Code `*00*` vermittelst du ohne Rückfrage an den ersten freien Parkplatz. Wähle `*10*`, um aus allen verfügbaren Parkplätzen den Anruf abzuholen, der am längsten wartet. Im Mehrfirmenbetrieb können nur Nebenstellen der jeweiligen Abteilung einen Parkplatz nutzen.

Ist die Zeit um und keines der Telefone erreichbar, zu denen der Anruf zurückkommt, bleibt der Anrufer mit Musik auf dem Parkplatz. Der Anruf kommt jede Minute zurück, zehn Minuten lang, und endet dann.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `parking.view` siehst du die Parkplätze. Mit `parking.edit` verwaltest du sie. Für serverweite Einstellungen brauchst du `server.config`. Wenn du über die API für eine andere Nebenstelle handelst, brauchst du `call.control`.

Rufe die Parkplätze mit den [Parkbefehlen](/docs/command-line/reference/parking) ab.


```bash
neopbx parking list
```
