---
title: Ausgehende Regeln und gesperrte Nummern
description: Wähle Trunks für ausgehende Anrufe, prüfe eine Nummer und sperre unerwünschte Anrufe.
order: 4
---

Ausgehende Regeln prüfen die gewählte Nummer und wählen einen Trunk. Die Reihenfolge der Regeln ist entscheidend.

![Ausgehende Regeln in der Reihenfolge, in der NeoPBX sie prüft](shot:calling-outbound)

## Eine ausgehende Regel hinzufügen {#add-an-outbound-rule}

Öffne **Leitungen** → **Ausgehende Regeln** und wähle **Ausgehende Regel hinzufügen**. Grenze die Regel nach Vorwahl, Nummernlänge, anrufender Nebenstelle oder Abteilung ein. Vor dem Senden kannst du Ziffern am Anfang der gewählten Nummer entfernen und eine Vorwahl ergänzen. Wähle bis zu fünf Trunks oder [Brücken](/docs/phone-system/bridges) in der gewünschten Reihenfolge.

NeoPBX verwendet die erste passende Regel mit einem geeigneten Trunk. Ein ausgeschalteter Trunk, ein Trunk ohne ausgehende Anrufe oder ohne Freigabe für die Abteilung wird übersprungen. Bleibt in einer Regel kein Trunk übrig, prüft NeoPBX die nächste. Beim Anruf prüft NeoPBX auch Registrierung und Anrufgrenzen. Bei einem Anbieterausfall kann NeoPBX den nächsten Trunk versuchen. Schickt der Server des Anbieters gar nichts zurück, dauert das 4 Sekunden, über TCP und TLS 8. Ist die Nummer besetzt oder lehnt sie den Anruf ab, endet der Versuch.

## Die angezeigte Rufnummer wählen {#choose-the-number-people-see}

**Angezeigte Rufnummer** legt für eine Regel fest, was ihre Anrufe zeigen: die Nummer der Nebenstelle, die Hauptnummer des Trunks, der den Anruf nimmt, oder eine der Nummern auf den Trunks der Regel. Ein Trunk ohne die gewählte Nummer zeigt seine Hauptnummer. Eine Regel zeigt nie eine Nummer, die deine Trunks nicht haben. Die Regel hat Vorrang vor einer Nummer, die jemand im Web-Telefon auswählt. Für Notrufe und Anrufe bei Hilfetelefonen gilt sie nie. Ein weitergeleiteter Anruf kann stattdessen die Nummer des Anrufers zeigen: siehe [Die Nummer eines weitergeleiteten Anrufs wählen](/docs/phone-system/statuses#choose-the-number-a-forwarded-call-shows).

![Eine ausgehende Regel mit ihren Trunks und der angezeigten Rufnummer](shot:calling-outbound-rule)

## Eine Nummer ausprobieren {#try-a-number}

Wähle unter **Nummer ausprobieren** eine Nebenstelle und gib die Ziffern wie beim Wählen ein, ohne Leerzeichen oder Bindestriche. Das Ergebnis zeigt die Entscheidung, die passende Regel, die gesendete Nummer und die angezeigte Rufnummer pro Trunk oder den Grund, warum NeoPBX ihn überspringt. Die Prüfung löst keinen Anruf aus.

## Anrufe sperren und Bereiche ablehnen {#block-calls-and-refuse-ranges}

Füge unter **Gesperrte Nummern** eine Nummer oder ein Muster hinzu. Wähle, ob die Sperre für eingehende oder ausgehende Anrufe oder beide gilt. Die Sperre kann für eine Abteilung oder den ganzen Server gelten. Du kannst auch Anrufe mit unterdrückter Rufnummer sperren.

**Abgelehnte Bereiche** gelten für den ganzen Server. Bei ausgehenden Anrufen prüft NeoPBX die öffentliche Nummer nach der Umformung. Das Ergänzen oder Entfernen einer Vorwahl umgeht die Ablehnung daher nicht. Für [Notrufe](/docs/phone-system/emergency) gilt ein eigener Anrufweg.
