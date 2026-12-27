---
title: Nebenstellen und Geräte
description: Lege eine Nebenstelle an, melde ein SIP-Gerät an und finde freie interne Nummern.
order: 1
---

Eine Nebenstelle ist eine interne Nummer in einer Abteilung. Sie kann zu einer Person, einem Raum oder einem gemeinsam genutzten Telefon gehören. Jede Person kann eine Nebenstelle haben. Mehrere Geräte derselben Nebenstelle können zugleich klingeln.

![Die Liste der Nebenstellen zeigt Personen, Abteilungen und Geräte](shot:calling-extensions)

## Eine Nebenstelle hinzufügen {#add-an-extension}

Öffne **Nebenstellen** und wähle **Nebenstelle hinzufügen**. Wähle eine Abteilung und eine freie Nummer. Das Formular schlägt die nächste freie Nummer vor. Verwende zwei bis acht Ziffern ohne führende Null. NeoPBX hält Notrufnummern frei.

Gib einen Namen ein und wähle bei einer persönlichen Nebenstelle eine **Person**. Lege unter **Externe Anrufe** fest, ob die Nebenstelle alle Nummern, nur Nummern im eigenen Land oder nur interne Nummern anrufen darf. Du kannst auch die ausgehende Rufnummer und die Klingeldauer einstellen.

## Ein Gerät hinzufügen {#add-a-device}

Öffne die Nebenstelle und wähle **Gerät hinzufügen**. Zur Wahl stehen Tischtelefon, Web-Caller, Telefon-App, Analog-Adapter und anderes SIP-Gerät. Wähle für ein SIP-Softphone, das du von Hand einrichtest, **Anderes SIP-Gerät**. Wähle den Transport, den das Telefon unterstützt. Tischtelefone können UDP, TCP oder TLS verwenden. Das Web-Telefon nutzt WebSocket und meldet sich über deine Browsersitzung an.

Übertrage Server, Port, Transport, Benutzernamen und Passwort aus dem Dialog zur SIP-Anmeldung ins Telefon. Fragt das Telefon nach einem zusätzlichen Authentifizierungsnamen, verwende denselben Benutzernamen. Manche Softphones können den QR-Code im Dialog scannen. Er enthält das SIP-Passwort.

Der Dialog zeigt das Passwort beim Anlegen des Geräts einmal an. Schließe ihn nach der Einrichtung. Mit **Passwort zeigen…** kannst du es nach Bestätigung deines Konsolenpassworts erneut ansehen. NeoPBX hält das im Prüfprotokoll fest. **Neues Passwort…** ersetzt das bisherige Passwort. Trage das neue Passwort auch im Gerät ein.

Prüfe nach der Anmeldung am Telefon den Registrierungsstatus auf der Seite der Nebenstelle. Kann NeoPBX den Status von Asterisk nicht abfragen, zeigt es ihn als unbekannt an. Die automatische Einrichtung findest du unter [Tischtelefone provisionieren](/docs/server/provisioning).

## Nebenstellen aus einer CSV-Datei importieren {#import-extensions-from-a-csv-file}

Öffne **Geräte** und dann **Räume und Türen**. Wähle unter **Mehr** den Punkt **CSV importieren…** und dann die Datei. NeoPBX liest die Spalten des Benutzer-Exports von 3CX: `Number`, `FirstName`, `LastName`, `EmailAddress`, `OutboundCallerID`, `DID`, `Department` und `Disabled`. Eine E-Mail-Adresse verknüpft die Nebenstelle mit dem Konto dieser Adresse. Eine Rufnummer, die hier schon angelegt ist und noch nirgendwohin führt, führt danach zur neuen Nebenstelle. Führt sie schon irgendwohin, behält sie ihr Ziel, und die Vorschau nennt sie.

Die Vorschau zeigt für jede Zeile, was passiert und warum eine Zeile außen vor bleibt. Erst mit **Importieren** wird etwas hinzugefügt. **Ausgelassene Zeilen speichern** gibt dir eine Datei mit diesen Zeilen und den Gründen, zum Korrigieren und Importieren. Eine Datei darf bis zu 1.000 Zeilen haben, getrennt durch Kommas oder Semikolons. Formatiere Rufnummern in der Tabellenkalkulation vorher als Text. Sonst rundet sie sie zu etwas wie `4,9E+11`, und die letzten Ziffern fehlen.

Auf der Kommandozeile zeigt dieser Befehl dieselbe Vorschau und fragt vor dem Import nach:

```sh
neopbx extensions import --file users.csv
```

## Mehrere Nebenstellen auf einmal ändern {#change-several-extensions-at-once}

Wähle die Nebenstellen in der Liste aus und dann **Ändern…**. Du kannst die Abteilung setzen, sie ein- oder ausschalten und externe Anrufe, die gezeigte Rufnummer und die Klingelzeit ändern. Felder mit **Keine Änderung** bleiben, wie sie sind. Passt die Änderung zu einer Nebenstelle nicht, nennt NeoPBX sie und ändert keine.

Wohin Anrufe gehen, änderst du unter **Weiterleitung für den Status**: Wähle einen Status und lege fest, was passiert, wenn niemand antwortet, die Person besetzt ist oder kein Gerät online ist. **Mailbox** heißt hier die eigene Mailbox jeder Nebenstelle. Unter **Mailbox-Ansage** gibst du allen eine Kopie der Ansage einer Nebenstelle oder wieder die Standardansage. Dafür brauchst du `voicemail.edit`.

![Zwei ausgewählte Nebenstellen und die Seitenleiste, die beide zusammen ändert](shot:change-extensions-de)

## Eine freie Nummer finden {#find-a-free-number}

Öffne unter **Nebenstellen** das Menü **Mehr** und wähle **Nummernplan**. Dort siehst du freie Bereiche, vergebene Nummern und Nummern, die für Notrufe freigehalten werden. Der angezeigte Standardbereich reicht von 100 bis 999. Hat die Abteilung einen eigenen Bereich, siehst du diesen. Nebenstellen, Gruppen, Warteschlangen und andere Ziele mit Nummer teilen sich denselben internen Nummernraum.
