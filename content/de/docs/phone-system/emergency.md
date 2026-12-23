---
title: Notrufe
description: Richte Notruf-Trunk und Notruf-Rufnummer ein und prüfe den Notrufweg ohne Anruf.
order: 5
---

Wenn unter **Einstellungen** → **Telefonie** Deutschland ausgewählt ist, erkennt NeoPBX 110 und 112 auch mit vorangestellter Amtsnull. Es sendet die Notrufnummer selbst. Unter [Länder](/docs/phone-system/countries) stehen die Notrufnummern aller anderen Länder, in denen ein Server stehen kann. Notrufe umgehen die üblichen ausgehenden Regeln, Sperrlisten, abgelehnten Bereiche, Anrufgrenzen, Registrierungsprüfungen und Anrufbeschränkungen der Nebenstelle.

## Den Notrufweg einrichten {#set-the-emergency-route}

Öffne **Anrufregeln** → **Notrufe**. Wähle unter **Notrufweg des Servers** einen **Notruf-Trunk** und gib die **Rufnummer für Notrufe** im internationalen Format ein. Der Anbieter muss Notrufe für den Standort unterstützen und die Rufnummer übermitteln können. Die Leitstelle muss die Nummer zurückrufen können. Unter **Abteilungen** kannst du einen eigenen Trunk oder eine eigene Rufnummer für eine Abteilung hinterlegen.

NeoPBX versucht zuerst den gewählten Trunk der Abteilung, dann den gewählten Trunk des Servers und dann weitere eingeschaltete Trunks. Unter diesen weiteren Trunks kommen zuerst die, die die eingestellte Rufnummer übermitteln können. Schlägt ein Versuch fehl, kann NeoPBX den nächsten Trunk versuchen, auch nach einem Besetztzeichen oder einer Ablehnung.

Ein Notruf verlässt außerdem einen Trunk, auf dem es nur klingelt. Nach 30 Sekunden ohne Antwort versucht NeoPBX den nächsten Trunk. Die Zeit stellst du auf der Seite Notrufe unter **Klingelzeit pro Leitung in Sekunden** ein, von 15 bis 120 Sekunden. Eine Antwort wird nie abgeschnitten, auch nicht, wenn sie erst am Ende der Zeit kommt. Der Anruf endet nicht, solange ein Trunk übrig ist, auf dem es nur geklingelt hat: Wenn alle Trunks versucht wurden, geht er zu den Trunks zurück, die er verlassen hat, in derselben Reihenfolge, und auf dem letzten klingelt es ohne die Grenze von 30 Sekunden. Ein Trunk, der den Anruf abgelehnt hat oder ausgefallen ist, wird nicht noch einmal versucht. Der Ausweichweg unten verhält sich genauso.

Für die Rufnummer gilt der erste eingetragene Wert in dieser Reihenfolge: Gerät, Nebenstelle, Abteilung, Server. Ist keiner eingetragen, verwendet NeoPBX die Hauptnummer des jeweiligen Trunks. Kann ein Ersatztrunk die eingestellte Rufnummer nicht übermitteln, kann er seine eigene Nummer anzeigen.

Bis eine Stunde nach einem Notruf klingeln Anrufe von außen trotz „Bitte nicht stören“, weil die Leitstelle zurückrufen könnte. Für wen das gilt, steht unter [Status und Weiterleitung](/docs/phone-system/statuses#after-an-emergency-call).

Ein Notruf im Web-Telefon oder in einer App geht weiter, bis du oder die Leitstelle auflegt, auch wenn jemand währenddessen das Gerät entfernt, deine Nebenstelle an eine andere Person gibt oder deine Sitzung beendet. Ist das Gerät oder die Nebenstelle weg, klingelt ein Rückruf noch eine Stunde lang auf diesem Gerät, auch nach einem Neustart des Servers. Bis dahin kann es nur Notrufnummern anrufen, und die Tasten eines Telefons zeigen von niemandem mehr den Status.

Hast du inzwischen eine andere Nebenstelle, klingelt der Rückruf auch auf allen Geräten, die du dort hast, selbst wenn deine alte Nebenstelle gelöscht oder ausgeschaltet wurde. Wer deine alte Nebenstelle jetzt hat, lehnt den Anruf nur für sich selbst ab. Hast du dich in der App oder dem Browser, aus dem du angerufen hast, abgemeldet oder wurde dein Konto deaktiviert, klingelt es dort nicht mehr.

## Den Notrufweg ohne Anruf prüfen {#check-the-route-without-calling}

Wähle unter **Notruf ausprobieren** die anrufende Nebenstelle und die Notrufnummer. Das Ergebnis zeigt die Trunks und Rufnummern, die NeoPBX verwenden würde. Die Prüfung löst keinen Anruf aus und kann nicht feststellen, ob ein Anbieter ihn annehmen würde.

**Notrufe können nicht rausgehen** erscheint, wenn die Konsole keinen eingeschalteten Trunk mit Freigabe für ausgehende Anrufe sieht. Nach denselben Kriterien warnt sie auch, wenn der bevorzugte Trunk des Servers fehlt oder nicht verfügbar ist. Die Prüfung betrifft die Konfiguration. Kläre Notrufdienst und Rufnummernübermittlung separat mit dem Anbieter.

![Die Notruf-Einstellungen mit einer Warnung zum bevorzugten Trunk](shot:calling-emergency)

## Was bei einem Ausfall von NeoPBX funktioniert {#what-works-while-neopbx-is-down}

Fällt der NeoPBX-Prozess aus und Asterisk läuft weiter, kann Asterisk den zuletzt angewendeten Notruf-Wählplan verwenden. Ein eingerichtetes SIP-Gerät, das Asterisk weiterhin erreicht, kann diesen Weg nutzen. Asterisk versucht die eingetragenen Trunks der Reihe nach und kann nach einem Fehlschlag weitermachen. Der Wählplan kann bis zu 16 Trunks pro Notrufweg enthalten.

Der Ausweichweg setzt laufendes Asterisk, eine Verbindung vom Telefon dorthin und einen erreichbaren Anbieter voraus, der den Anruf annimmt. Das Web-Telefon verbindet sich über den NeoPBX-Prozess. Steht der Prozess, steht auch diese Verbindung. Fehlt Asterisk ein Notrufweg oder nimmt kein Trunk den Ruf an, schlägt der Anruf fehl.
