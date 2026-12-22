---
title: Status und Weiterleitung
description: Setze deinen Status und lege fest, wann Geräte klingeln und wohin NeoPBX Anrufe weiterleitet.
order: 6
---

Unter **Mein Status** zeigst du anderen, ob du erreichbar, abwesend oder auf „Bitte nicht stören“ bist. Die beiden zusätzlichen Status heißen zunächst Mittagspause und Dienstreise. Du kannst sie umbenennen. Füge eine Nachricht oder ein Ende hinzu, wenn der Status automatisch zurückwechseln soll. Ein laufendes Gespräch ist ein eigener Leitungszustand.

![Nebenstellen mit ihrem aktuellen Status](shot:calling-status)

## Festlegen, was klingelt {#decide-what-rings}

Öffne unter **Mein Status** die Einstellungen des Status, den du ändern möchtest. Du kannst die Klingeldauer festlegen, Anklopfen zulassen, dein Mobiltelefon zusätzlich klingeln lassen und Anrufe aus Ringgruppen oder die Anmeldung in Warteschlangen steuern. Bei „Bitte nicht stören“ greift sofort die Regel für unbeantwortete Anrufe.

## Weiterleitungen und Ausnahmen festlegen {#set-forwarding-and-exceptions}

Lege Ziele für unbeantwortete Anrufe, für besetzte Leitungen und für den Fall fest, dass kein Gerät registriert ist. Du kannst unterschiedliche Ziele für interne und externe Anrufer wählen. Für die Weiterleitung an eine externe Nummer gelten die [ausgehenden Regeln und Beschränkungen](/docs/phone-system/outbound). Eine Notrufnummer lässt sich nicht als Weiterleitungsziel einstellen. Anrufe können auch an eine Mailbox, eine Warteschlange, eine Ringgruppe, ein Menü, einen Call Flow oder eine Faxbox gehen.

Ausnahmen gelten vor den Regeln für den aktuellen Status. Nutze sie für ein bestimmtes Anrufermuster, die gewählte Rufnummer oder einen Zeitraum. Mit dem Status-Zeitplan wechselst du den Status zu festen Zeiten in der Woche. Wer Zugriff auf **Status** hat, kann mit entsprechender Berechtigung die Status- und Weiterleitungseinstellungen einer Nebenstelle öffnen.

Mit **Hier wieder klingeln, wenn dort niemand abnimmt** kommt ein Anruf zu dir zurück, wenn ihn am Ziel der Ausnahme niemand annimmt.

## Nach den Geschäftszeiten richten {#follow-the-office-hours}

Hat deine Abteilung eigene [Geschäftszeiten](/docs/phone-system/office-hours), kann eine Ausnahme während dieser Zeiten, außerhalb, in Pausen oder an Feiertagen gelten. Eine Ausnahme mit eigenen Tagen und Uhrzeiten kann Feiertage auslassen.

Mit **Status mit den Geschäftszeiten ändern** wechselt dein Status, wenn sie beginnen, enden oder eine Pause kommt. Ein Status, den du selbst setzt, gilt bis zum nächsten Wechsel.

![Eine Ausnahme, die außerhalb der Geschäftszeiten gilt](shot:forwarding-office-hours)

Hat jemand aus deiner Abteilung in der letzten Stunde einen Notruf gewählt, halten die Geschäftszeiten Anrufe von außen nicht zurück. Es könnte der Rückruf der Rettungskräfte sein.
