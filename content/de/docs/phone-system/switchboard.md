---
title: Vermittlung
description: Sieh Nebenstellen, laufende und wartende Anrufe und übernimm oder vermittle ein Gespräch.
order: 23
---

In der Vermittlung siehst du den Status der Nebenstellen und die wartenden Anrufe auf einer Seite. Am Empfang kannst du wartende Gespräche annehmen oder an Kollegen weitergeben.

![Die Live-Seite mit laufenden und geparkten Anrufen, Warteschlangen und Agenten](shot:docs-switchboard)

## Anruf übernehmen oder vermitteln {#take-or-transfer-a-call}

1. Öffne **Vermittlung**. In der Liste stehen die Nebenstellen und ihr Status. Unter den Wartenden siehst du klingelnde Anrufe und Anrufer in Warteschlangen.
2. Zieh einen Anruf auf eine Nebenstelle. Mit der Tastatur wählst du am Gespräch **Auswählen** und dann **Senden an** bei der Zielnebenstelle. Mit Escape hebst du die Auswahl auf.
3. Mit **Annehmen** schickst du einen wartenden Anruf an deine eigene Nebenstelle. Deine Telefone klingeln. Wenn du abhebst, sprichst du mit dem Anrufer.

Ein wartender Anruf verlässt sein bisheriges Ziel. Ein laufendes Gespräch vermittelst du auf diese Weise ohne Rückfrage. Notrufe lassen sich nicht umleiten.

Mit **Parken** legst du die Gegenseite eines laufenden Gesprächs auf einen Parkplatz. Sie wartet dann unter **Geparkte Anrufe**, wo du sie zurückholst. Den Notruf oder den Anruf einer Kollegin oder eines Kollegen bei einem Hilfetelefon kannst du nicht parken.

## Status einer Person setzen {#set-someones-status}

Öffne unter **Live** das Menü neben einer Nebenstelle und wähle **Status setzen**. Wähle den Status, füge bei Bedarf eine Nachricht hinzu und lege fest, wie lange er gilt. Im Audit-Log steht, wer ihn gesetzt hat.

**Kompakt** zeigt eine Zeile pro Person. Das hilft bei vielen Nebenstellen. Der Browser merkt sich die Auswahl.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Für die Vermittlung brauchst du `presence.view`. Um Anrufe an einer anderen Nebenstelle oder in einer Warteschlange umzuleiten, brauchst du `call.control` für die Abteilung des Anrufs. Anrufe, die bei dir klingeln, kannst du selbst umleiten. Um das Gespräch einer anderen Person zu parken, brauchst du `call.control` auch in deren Abteilung. Ihren Status setzt du mit `status.edit` in ihrer Abteilung.

Rufe die Ansicht mit dem [Vermittlungsbefehl](/docs/command-line/reference/switchboard) ab.


```bash
neopbx switchboard show
```
