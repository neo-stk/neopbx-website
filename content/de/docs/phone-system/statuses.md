---
title: Status und Weiterleitung
description: Setze deinen Status und lege fest, wann Geräte klingeln und wohin NeoPBX Anrufe weiterleitet.
order: 6
---

Unter **Status und Weiterleitung** zeigst du anderen, ob du erreichbar, abwesend oder auf „Bitte nicht stören“ bist. Die beiden zusätzlichen Status heißen zunächst Mittagspause und Dienstreise. Du kannst sie umbenennen. Füge eine Nachricht oder ein Ende hinzu, wenn der Status automatisch zurückwechseln soll. Ein laufendes Gespräch ist ein eigener Leitungszustand.

![Der eigene Status mit Nachricht und Ende](shot:calling-status)

## Festlegen, was klingelt {#decide-what-rings}

Öffne unter **Status und Weiterleitung** die Einstellungen des Status, den du ändern möchtest. Du kannst die Klingeldauer festlegen, Anklopfen zulassen, dein Mobiltelefon zusätzlich klingeln lassen und Anrufe aus Ringgruppen oder die Anmeldung in Warteschlangen steuern. Bei „Bitte nicht stören“ greift sofort die Regel für unbeantwortete Anrufe. An vielen Tischtelefonen setzt auch die eigene [Taste „Bitte nicht stören“](/docs/server/provisioning#the-do-not-disturb-button) den Status.

**Die Apps über eingehende Anrufe benachrichtigen** legt fest, ob ein Anruf deine Telefon-App weckt oder einen Browser ohne offenen Telefon-Tab erreicht. Ist das aus, gilt es für Anrufe an dich, an eine Ringgruppe und an eine Warteschlange. Verbundene Geräte klingeln wie bisher.

## Nach einem Notruf {#after-an-emergency-call}

Die Leitstelle kann zurückrufen. Bis eine Stunde nach einem Notruf klingelt deshalb bei Anrufen von außen an die Abteilung des Anrufers jedes Gerät der angerufenen Person: Tischtelefon, Telefon-App und Browser. Das gilt auch bei „Bitte nicht stören“, in einem Status, der kein Gerät klingeln lässt, und für Mitglieder einer Ringgruppe. Die Anrufe kommen auch durch, wenn die Leitung ihre Anrufgrenze erreicht hat oder keine eingehenden Anrufe annimmt, aber nicht auf einer ausgeschalteten Leitung. Nimmt niemand ab, greift wie sonst die Regel für unbeantwortete Anrufe.

NeoPBX kann die Leitstelle nicht von anderen Anrufern unterscheiden. In dieser Stunde klingelt also **jeder** Anruf von außen an die Abteilung trotz „Bitte nicht stören“. Hat der Notruf die Notruf-Rufnummer des Servers oder die Hauptnummer eines Trunks gezeigt, gilt das für alle. Anrufe von Kollegen richten sich weiter nach deinem Status. Eine Warteschlange lässt es bei abgemeldeten Agenten nicht klingeln, und „Bitte nicht stören“ meldet dich normalerweise ab. Lass die bei Notrufen gezeigte Nummer deshalb nicht nur in eine Warteschlange führen.

Nach einem Neustart liest der Server die Notrufe der letzten Stunde nach. Solange die Datenbank darauf nicht antwortet, gilt jeder Anruf von außen als möglicher Rückruf.

Hast du in dieser Stunde eine andere Nebenstelle bekommen, klingelt es bei Anrufen an deine alte auch bei dir. Das Web-Telefon und die Apps zeigen dann „Eingehend über 201“, ein Tischtelefon „Für 201“ beim Anrufer. So weißt du, warum es klingelt. Deine Geräte klingeln auch, wenn die Person mit deiner alten Nebenstelle gerade selbst einen Notruf führt. Bei ihr klingelt es dann nicht.

## Weiterleitungen und Ausnahmen festlegen {#set-forwarding-and-exceptions}

Lege Ziele für unbeantwortete Anrufe, für besetzte Leitungen und für den Fall fest, dass kein Gerät registriert ist. Du kannst unterschiedliche Ziele für interne und externe Anrufer wählen. Für die Weiterleitung an eine externe Nummer gelten die [ausgehenden Regeln und Beschränkungen](/docs/phone-system/outbound). Eine Notrufnummer lässt sich nicht als Weiterleitungsziel einstellen. Anrufe können auch an eine Mailbox, eine Warteschlange, eine Ringgruppe, ein Menü, einen Call Flow oder eine Faxbox gehen.

Ausnahmen gelten vor den Regeln für den aktuellen Status. Nutze sie für ein bestimmtes Anrufermuster, die gewählte Rufnummer oder einen Zeitraum. Mit dem Status-Zeitplan wechselst du den Status zu festen Zeiten in der Woche. Wer Zugriff auf **Status** hat, kann mit entsprechender Berechtigung die Status- und Weiterleitungseinstellungen einer Nebenstelle öffnen.

Mit **Hier wieder klingeln, wenn dort niemand abnimmt** kommt ein Anruf zu dir zurück, wenn ihn am Ziel der Ausnahme niemand annimmt.

In der Telefon-App und der Desktop-App findest du dasselbe unter **Einstellungen**, **Weiterleitung**: die Regeln jedes Status, die Ausnahmen mit Geschäftszeiten und alle Ziele, zu denen ein Anruf gehen kann.

## Anrufe mit einem Code umleiten {#forward-your-calls-by-dial-code}

Bist du einen Tag nicht im Büro, leitest du deine Anrufe am Telefon um. Diese Umleitungen gelten in jedem Status, bis du sie ausschaltest:

| Wählen | Leitet um | Ausschalten |
|---|---|---|
| `*21*` und die Nummer | alle Anrufe | `#21` |
| `*61*` und die Nummer | nicht angenommene Anrufe | `#61` |
| `*68*` und die Nummer | Anrufe, während du telefonierst, und solche, die du ablehnst | `#68` |

Ohne Nummer nimmt der Code die zuletzt benutzte. An einem Telefon, dessen Taste `#` wählt, schaltest du die Umleitung mit dem Code und deiner eigenen Nummer aus, an Nebenstelle 201 zum Beispiel mit `*21*201`. Oder ein Administrator legt unter **Wählcodes** Codes ohne `#` zum Ausschalten fest: `*21` kann neben `*21*` und einer Nummer stehen.

Anrufe an eine Ringgruppe oder eine Warteschlange klingeln weiter an deinen Geräten. An einem Telefon ohne Person, etwa im Besprechungsraum, leiten die Codes nur an eine Nebenstelle um. Eine externe Nummer kann eine Administratorin oder ein Administrator dafür in der Konsole einstellen.

Dasselbe findest du unter **Rufumleitung** auf der Seite **Status und Weiterleitung**. Das Web-Telefon und die Apps zeigen eine aktive Umleitung und schalten sie mit einem Tippen aus. Eine Nummer, die deine Nebenstelle nicht anrufen darf, eine Notrufnummer oder ein Hilfetelefon kann nicht das Ziel sein. Deine Geräte klingeln trotzdem bei einem möglichen Rückruf der Rettungskräfte und wenn dich die Person anruft, an die deine Anrufe gehen.

Eine Administratorin oder ein Administrator kann die Codes unter **Wählcodes** ändern. War einer deiner eigenen Codes einem neuen im Weg, bleibt deiner, und der neue ist dort ausgeschaltet.

## Die Nummer eines weitergeleiteten Anrufs wählen {#choose-the-number-a-forwarded-call-shows}

Ein Anruf, der an ein Handy oder eine andere externe Nummer weitergeht, zeigt deine Nummer. Er kann stattdessen zeigen, wer anruft:

1. Stell **Was ein weitergeleiteter Anruf zeigt** auf **Die Nummer des Anrufers**, für den ganzen Server in den Anrufeinstellungen oder für eine Nebenstelle auf ihrer Weiterleitungsseite.
2. Schalte an der Leitung **Der Anbieter erlaubt andere Nummern als unsere** ein. Anbieter nennen das oft CLIP no screening. Bei easybell wählst du es vorher im Kundenportal. An Leitungen von htp Business FleX ist es schon an.

Lehnt der Anbieter die Nummer des Anrufers ab, geht der Anruf noch einmal mit deiner raus. Wer seine Nummer unterdrückt, bleibt verborgen, und deine Nummer erscheint. Sie erscheint auch bei Anrufen aus dem Team und über eine Brücke. Notrufe zeigen immer ihre eigene Rufnummer.

## Nach den Geschäftszeiten richten {#follow-the-office-hours}

Hat deine Abteilung eigene [Geschäftszeiten](/docs/phone-system/office-hours), kann eine Ausnahme während dieser Zeiten, außerhalb, in Pausen oder an Feiertagen gelten. Eine Ausnahme mit eigenen Tagen und Uhrzeiten kann Feiertage auslassen.

Mit **Status mit den Geschäftszeiten ändern** wechselt dein Status, wenn sie beginnen, enden oder eine Pause kommt. Ein Status, den du selbst setzt, gilt bis zum nächsten Wechsel.

![Eine Ausnahme, die außerhalb der Geschäftszeiten gilt](shot:forwarding-office-hours)

Hat jemand aus deiner Abteilung in der letzten Stunde einen Notruf gewählt, halten die Geschäftszeiten Anrufe von außen nicht zurück. Es könnte der Rückruf der Rettungskräfte sein.
