---
title: Webhooks
description: Sende signierte Ereignisse der Telefonanlage an einen anderen Dienst und prüfe die Zustellung.
order: 5
---

Ein Webhook schickt ausgewählte NeoPBX-Ereignisse an einen HTTP-Endpunkt. So erfährt ein anderer Dienst, wenn sich etwa ein Anruf, ein Gerät oder eine Warteschlange ändert.

![Die Konsole zeigt eingerichtete Webhooks und ihre letzte Zustellung](shot:docs-integrations)

## Webhook einrichten {#add-a-webhook}

1. Öffne **Admin** → **Einstellungen** → **Integrationen und API** und wähle **Webhook hinzufügen**. Vergib einen Namen und gib die Empfängeradresse ein, etwa https://example.com/pbx/events. Wähle eine Abteilung oder lass das Feld für serverweite Ereignisse leer.
2. Wähle die Ereignisse aus und schalte den Webhook ein. Liegt der Empfänger in einem privaten Netz, nimm seinen Adressbereich in die erlaubten Netze auf.
3. Wähle **Hinzufügen** und kopiere den Signaturschlüssel zum Empfänger. Die Konsole zeigt ihn nur einmal. Wähle im Zeilenmenü **Test senden** und prüfe das Zustellprotokoll. Beispiele für den Inhalt der Ereignisse findest du auf derselben Seite unter **API** → **Ereignisse**.

Prüfe am Empfänger die Signatur anhand der unveränderten Anfrage. Verarbeite jede Ereignis-ID nur einmal und antworte zügig mit einem erfolgreichen HTTP-Status. Die [Webhook-Referenz](/docs/development/api-reference/webhooks) listet die API-Routen. Die [Anleitung zur Signaturprüfung](https://github.com/neo-stk/neopbx/blob/main/docs/webhooks.md#checking-the-signature) zeigt die Header und die signierten Daten.

## Wenn eine Aufzeichnung bereit ist {#when-a-recording-is-ready}

`recording.ready` meldet deinem System, dass eine Aufzeichnung abspielbar ist. Das Ereignis geht an die Webhooks der Abteilung, der die Aufzeichnung gehört, und an die des ganzen Servers. Es nennt die Aufzeichnung, den Anruf und die beiden Seiten, enthält aber nie den Ton oder einen Link darauf: Den Ton holst du mit einem API-Token über die [Aufzeichnungs-API](/docs/development/api-reference/recordings). Bei einem Anruf bei einem Hilfetelefon steht keine externe Nummer darin.

## Die Stimmung eines Anrufs {#the-mood-of-a-call}

Schalte in einem Webhook mit `call.record` die Option **Stimmung der Anrufe senden** ein. Das Ereignis eines aufgezeichneten Anrufs enthält dann `sentiment_score`, seine [Stimmung](/docs/phone-system/recording#see-the-mood-of-a-call) von 1 bis 5. Das sind personenbezogene Daten, die deinen Server verlassen. Deshalb ist es aus, bis du es einschaltest. Du musst die Aufzeichnungen der Abteilung des Webhooks sehen dürfen, bei einem Webhook für den ganzen Server die aller Abteilungen.

Die Bewertung entsteht nach dem Anruf. Für diesen Webhook wartet das Ereignis darauf, höchstens 15 Minuten. Ein Anruf ohne Bewertung hat kein `sentiment_score`. Notrufe, Anrufe bei Hilfetelefonen und Anrufe von außen in der Stunde nach einem Notruf haben nie eine. Das Zustellprotokoll zeigt den Inhalt ohne die Bewertung und ohne die Signatur.

## Fehlgeschlagene Zustellungen prüfen {#check-failed-deliveries}

Im Zustellprotokoll siehst du den Status des Empfängers, die bisherigen Versuche und den nächsten Versuch. Nach zwölf fehlgeschlagenen Versuchen endet die automatische Zustellung. Du kannst sie von Hand erneut abschicken. Ereignisse können in anderer Reihenfolge eintreffen. Abgeschlossene Zustellungen bleiben 30 Tage im Protokoll. Eigene Header und gegenseitige TLS-Authentifizierung stehen nicht zur Verfügung.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Zum Lesen brauchst du `integration.view`, zum Ändern `integration.edit`. Beide Berechtigungen müssen aus einer Systemrolle kommen. Bei einer Änderung in der Konsole bestätigst du deine Identität.

Rufe die eingerichteten Webhooks mit den [Webhook-Befehlen](/docs/command-line/reference/webhooks) ab. Die [Ereignisbefehle](/docs/command-line/reference/events) zeigen die Ereignistypen.


```bash
neopbx webhooks list
```
