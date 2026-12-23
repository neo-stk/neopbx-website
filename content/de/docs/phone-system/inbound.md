---
title: Rufnummern und eingehende Regeln
description: Weise Anbieternummern Ziele zu und leite Anrufe anhand der Nummer des Anrufers weiter.
order: 3
---

Jede externe Rufnummer, auch DID genannt, gehört zu einem Trunk und einer Abteilung. Ihr Ziel bestimmt, wohin eingehende Anrufe normalerweise gehen.

![Rufnummern der Anbieter mit ihren Trunks und Zielen](shot:calling-numbers)

## Rufnummern hinzufügen und ein Ziel setzen {#add-numbers-and-set-a-destination}

Öffne **Rufnummern** und wähle **Nummern hinzufügen**. Wähle Trunk und Abteilung. Du kannst eine Nummer oder einen zusammenhängenden Bereich mit bis zu 1.000 Nummern hinzufügen. Lege ein Ziel fest, etwa eine Nebenstelle, Ringgruppe, Warteschlange oder die digitale Rezeption.

Eine Liste deines Anbieters fügst du unter **Mehr** mit **CSV importieren…** hinzu. Die erste Zeile nennt die Spalten: `number`, `name`, `trunk`, `department` und `destination`. Trunk und Abteilung stehen dort mit Namen, das Ziel ist eine interne Nummer. Zeilen ohne Trunk oder Abteilung bekommen die, die du in der Seitenleiste wählst. Die Vorschau zeigt für jede Zeile, was passiert, bevor etwas hinzugefügt wird.

![Die Vorschau eines Imports, bei dem zwei Zeilen außen vor bleiben](shot:import-numbers-de)

Wenn für die Rufnummer [Geschäftszeiten](/docs/phone-system/office-hours) gelten, kann der Zeitplan Anrufe außerhalb der Öffnungszeiten, während einer Pause oder an einem Feiertag umleiten.

## Anrufe nach Anrufer weiterleiten {#route-by-caller}

Öffne **Anrufregeln**, wähle **Eingehend** und dann **Eingehende Regel hinzufügen**. Wähle die angerufene Rufnummer, ein Anrufermuster und ein Ziel. Verwende `anonymous` für Anrufer ohne sichtbare Nummer, `*` für alle oder setze `*` vor oder hinter eine Ziffernfolge, um ein Nummernende oder einen Nummernanfang abzugleichen.

Wer seine Rufnummer unterdrückt, ist in NeoPBX überall anonym, auch wenn dein Anbieter die Nummer mitschickt: auf klingelnden Telefonen, in Konferenzräumen, in der Anrufliste und ihren Exporten, im Web-Telefon und in den Apps, für Webhooks und Lookup-Anbieter. Auch später kann niemand die Nummer nachsehen, denn NeoPBX speichert sie nicht. Anrufe aus der Zeit vor dem Update auf diese Version behalten, was sie zeigen. Ein Fax zeigt weiterhin die Kennung, die das Gerät des Absenders sendet, und das ist oft seine Nummer.

Regeln und Sperren für `anonymous` gelten für einen solchen Anruf. Eine gesperrte Nummer bleibt auch gesperrt, wenn die Person sie unterdrückt, und die Anrufliste zeigt dann einen gesperrten anonymen Anruf. Eine Regel für die Nummer gilt nicht. In der Stunde nach einem Notruf hält weder eine Regel noch eine Sperre einen Anrufer ohne Nummer auf, denn [die Leitstelle könnte zurückrufen](/docs/phone-system/statuses#after-an-emergency-call).

NeoPBX prüft die Regeln für die angerufene Nummer der Reihe nach. Eine Regel kann Geschäftszeiten folgen und das Ziel für den aktuellen Zustand verwenden. Greift keine Regel, verwendet NeoPBX das Ziel der Rufnummer. Gibt es dort ebenfalls kein passendes Ziel, kann der Anruf an das Standardziel des Trunks gehen. Ein Trunk kann keinen Anruf an eine DID weitergeben, die einem anderen Trunk zugeordnet ist.
