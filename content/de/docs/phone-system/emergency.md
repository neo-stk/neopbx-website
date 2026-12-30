---
title: Notrufe
description: Richte Notruf-Trunk und Notruf-Rufnummer ein und prüfe den Notrufweg ohne Anruf.
order: 5
---

Wenn unter **Einstellungen** → **Server** (unter **Telefonie**) Deutschland ausgewählt ist, erkennt NeoPBX 110 und 112 auch mit vorangestellter Amtsnull. Es sendet die Notrufnummer selbst. Unter [Länder](/docs/phone-system/countries) stehen die Notrufnummern aller anderen Länder, in denen ein Server stehen kann. Notrufe umgehen die üblichen ausgehenden Regeln, Sperrlisten, abgelehnten Bereiche, Anrufgrenzen, Registrierungsprüfungen und Anrufbeschränkungen der Nebenstelle.

## Den Notrufweg einrichten {#set-the-emergency-route}

Öffne **Leitungen** → **Notrufe**. Wähle unter **Notrufweg des Servers** einen **Notruf-Trunk** und gib die **Rufnummer für Notrufe** im internationalen Format ein. Der Anbieter muss Notrufe für den Standort unterstützen und die Rufnummer übermitteln können. Die Leitstelle muss die Nummer zurückrufen können. Unter **Abteilungen** kannst du einen eigenen Trunk oder eine eigene Rufnummer für eine Abteilung hinterlegen.

NeoPBX versucht zuerst den gewählten Trunk der Abteilung, dann den gewählten Trunk des Servers und dann weitere eingeschaltete Trunks. Unter diesen weiteren Trunks kommen zuerst die, die die eingestellte Rufnummer übermitteln können. Schlägt ein Versuch fehl, kann NeoPBX den nächsten Trunk versuchen, auch nach einem Besetztzeichen oder einer Ablehnung.

Ein Notruf verlässt außerdem einen Trunk, auf dem es nur klingelt. Nach 30 Sekunden ohne Antwort versucht NeoPBX den nächsten Trunk. Die Zeit stellst du auf der Seite Notrufe unter **Klingelzeit pro Leitung in Sekunden** ein, von 15 bis 120 Sekunden. Eine Antwort wird nie abgeschnitten, auch nicht, wenn sie erst am Ende der Zeit kommt. Schickt der Server eines Anbieters gar nichts zurück, macht NeoPBX nach 4 Sekunden weiter, über TCP und TLS nach 8. Es prüft diesen Trunk weiter. Sobald er antwortet, bekommt er den Anruf wieder, nachdem der Trunk, auf dem es gerade klingelt, seine Zeit hatte.

Der Anruf endet nicht, solange ein Trunk übrig ist, auf dem es nur geklingelt hat: Wenn alle Trunks versucht wurden, geht er zu den Trunks zurück, die er verlassen hat, in derselben Reihenfolge. Bevor der Anruf endet, klingelt es auf dem Trunk, der zuletzt geklingelt hat, noch zwei Minuten, weil die Leitstelle spät abnehmen kann. Danach hört der Anrufer eine Ansage. Ein Trunk, der den Anruf abgelehnt hat oder ausgefallen ist, wird nicht noch einmal versucht. Auch der Ausweichweg unten geht nach der Klingelzeit zum nächsten Trunk.

Für die Rufnummer gilt der erste eingetragene Wert in dieser Reihenfolge: Gerät, Nebenstelle, Abteilung, Server. Ist keiner eingetragen, verwendet NeoPBX die Hauptnummer des jeweiligen Trunks. Kann ein Ersatztrunk die eingestellte Rufnummer nicht übermitteln, kann er seine eigene Nummer anzeigen.

Bis eine Stunde nach einem Notruf klingeln Anrufe von außen trotz „Bitte nicht stören“, weil die Leitstelle zurückrufen könnte. Für wen das gilt, steht unter [Status und Weiterleitung](/docs/phone-system/statuses#after-an-emergency-call).

Ein Notruf im Web-Telefon oder in einer App geht weiter, bis du oder die Leitstelle auflegt, auch wenn jemand währenddessen das Gerät entfernt, deine Nebenstelle an eine andere Person gibt oder deine Sitzung beendet. Ist das Gerät oder die Nebenstelle weg, klingelt ein Rückruf noch eine Stunde lang auf diesem Gerät, auch nach einem Neustart des Servers. Bis dahin kann es nur Notrufnummern anrufen, und die Tasten eines Telefons zeigen von niemandem mehr den Status.

Hast du inzwischen eine andere Nebenstelle, klingelt der Rückruf auch auf allen Geräten, die du dort hast, selbst wenn deine alte Nebenstelle gelöscht oder ausgeschaltet wurde. Wer deine alte Nebenstelle jetzt hat, lehnt den Anruf nur für sich selbst ab. Hast du dich in der App oder dem Browser, aus dem du angerufen hast, abgemeldet oder wurde dein Konto deaktiviert, klingelt es dort nicht mehr.

Startet der Server neu, während ein Notruf klingelt, bleibt der Anruf bestehen und geht weiter zur nächsten Leitung, wenn eine ausfällt.

Hat die Telefon-App oder die Desktop-App keine Verbindung, steht ein Notruf, der über NeoPBX geht, sofort auf dem Bildschirm. Die App zeigt, wie lange sie noch auf die Verbindung wartet, höchstens 20 Sekunden, und dass der Notruf noch nicht abgesetzt ist. Nutze ein anderes Telefon, wenn du kannst. **Auflegen** beendet das Warten, und danach geht nichts mehr raus. Antwortet der Server auf einen Notruf gar nicht, sagt die App nach 5 Sekunden, dass er vielleicht nicht abgesetzt worden ist.

Telefone, das Web-Telefon und die Apps erreichen Notrufnummern auch von einer gesperrten Adresse, mit ein paar Einschränkungen. Siehe [Notrufe von einer gesperrten Adresse](/docs/server/security#emergency-calls-from-a-blocked-address).

## Leuten vor Ort Bescheid geben {#tell-people-on-site}

Öffne **Leitungen** → **Notrufe** und geh zu **Wo die Telefone stehen und wer Bescheid bekommt**. Das Hauptbüro und jeder Standort haben dort eine Adresse mit Etage und Raum und unter **Wer Bescheid bekommt** Personen und Mailadressen.

Wählt ein Telefon dort eine Notrufnummer, werden die Personen angerufen und bekommen eine Nachricht in der App, die Adressen bekommen eine Mail. Darin steht, wer angerufen hat, von welchem Telefon, wo es steht und welche Nummer ihr zurückrufen könnt. Der Notruf wartet auf nichts davon. Wer den Notruf wählt, bekommt darüber selbst weder Anruf noch Nachricht. Wer selbst gerade einen Notruf führt, bekommt nur die Nachricht, und wer wegen derselben Person gerade erst angerufen wurde, wird zwei Minuten lang nicht noch einmal angerufen. Bei Hilfetelefonen wie der 988 bekommt niemand Bescheid.

Unter **Telefone mit eigenem Ort** gibst du einem Telefon Etage und Raum oder eine Adresse, wenn es nicht an seinem Standort steht. Eine App oder das Web-Telefon ist da, wo die Person ist. Ohne eigene Adresse an dieser Stelle ist der Ort nicht bekannt.

## Die Adresse mitschicken {#send-the-address-with-the-call}

Ein Trunk kann Adresse, Etage und Raum an die Notrufstelle mitschicken. Frag deinen Anbieter, ob er einen Standort annimmt, schalte dann beim Trunk **Ort bei Notrufen mitschicken** ein und probiere es mit ihm zusammen aus.

- Der Trunk braucht TCP oder TLS. Über UDP greift diese Einstellung nicht.
- Es braucht den aktuellen Asterisk-Build. Eine native Installation bekommt ihn mit [einem Update über die Kommandozeile](/docs/server/updates#the-native-install-and-the-vm-image).
- Lehnt der Anbieter den Anruf ab oder kommt von ihm 4 Sekunden lang gar keine Antwort, geht der Anruf über denselben Trunk noch einmal ohne die Adresse hinaus. Das gilt nicht bei Besetzt und nicht, wenn es geklingelt und niemand abgenommen hat.
- Hilfetelefone wie die 988 bekommen die Adresse nie.

In den USA muss jemand vor Ort von einem Anruf bei der 911 erfahren, und der Anruf muss die Adresse mitbringen. Die Seite nennt jeden Ort dort, dem die Adresse fehlt oder für den niemand Bescheid bekommt.

## Den Notrufweg ohne Anruf prüfen {#check-the-route-without-calling}

Wähle unter **Notruf ausprobieren** die anrufende Nebenstelle und die Notrufnummer. Das Ergebnis zeigt die Trunks und Rufnummern, die NeoPBX verwenden würde. Die Prüfung löst keinen Anruf aus und kann nicht feststellen, ob ein Anbieter ihn annehmen würde.

**Notrufe können nicht rausgehen** erscheint, wenn die Konsole keinen eingeschalteten Trunk mit Freigabe für ausgehende Anrufe sieht. Nach denselben Kriterien warnt sie auch, wenn der bevorzugte Trunk des Servers fehlt oder nicht verfügbar ist. Die Prüfung betrifft die Konfiguration. Kläre Notrufdienst und Rufnummernübermittlung separat mit dem Anbieter.

![Die Notruf-Einstellungen mit einer Warnung zum bevorzugten Trunk](shot:calling-emergency)

## Was bei einem Ausfall von NeoPBX funktioniert {#what-works-while-neopbx-is-down}

Fällt der NeoPBX-Prozess aus und Asterisk läuft weiter, kann Asterisk den zuletzt angewendeten Notruf-Wählplan verwenden. Ein eingerichtetes SIP-Gerät, das Asterisk weiterhin erreicht, kann diesen Weg nutzen. Asterisk versucht die eingetragenen Trunks der Reihe nach und kann nach einem Fehlschlag weitermachen. Der Wählplan kann bis zu 256 Trunks pro Notrufweg enthalten.

Der Ausweichweg setzt laufendes Asterisk, eine Verbindung vom Telefon dorthin und einen erreichbaren Anbieter voraus, der den Anruf annimmt. Das Web-Telefon verbindet sich über den NeoPBX-Prozess. Steht der Prozess, steht auch diese Verbindung. Fehlt Asterisk ein Notrufweg oder nimmt kein Trunk den Ruf an, schlägt der Anruf fehl. Ein [entfernter Standort](/docs/server/remote-sites#emergency-calls-without-the-server) kann eine eigene Leitung für Notrufe haben. Solange der NeoPBX-Prozess steht, erfährt vor Ort niemand von dem Notruf, und der Anruf geht ohne die Adresse hinaus.
