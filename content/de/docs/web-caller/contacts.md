---
title: Kontakte und Telefonbücher
description: Finde Kollegen, füge Kontakte hinzu und importiere CSV- oder vCard-Dateien.
order: 2
---

Öffne im Web-Telefon **Personen**. Unter **Team** siehst du die Kollegen, die du sehen darfst, und ob sie frei sind, ob es bei ihnen klingelt oder ob sie telefonieren. Unter **Kontakte** stehen die Leute aus deinen Telefonbüchern.

![Die Kontakte im Web-Telefon mit der Seite von Sophie Albers](shot:web-caller-contacts-de)

Wähle jemanden aus, um die Seite dieser Person zu öffnen. Von dort kannst du jede ihrer Nummern anrufen, ihr schreiben und ein Fax senden, wenn sie eine Faxnummer hat. Unter **Zuletzt** siehst du, was du mit ihr zu tun hattest. Der Stern neben dem Namen setzt einen Kollegen in der Teamliste nach oben. Erlaubt es deine Administration, kannst du auch [einen Anruf heranholen](/docs/phone-system/presence#pick-up-a-call), der bei einem Kollegen klingelt.

## Ein Telefonbuch wählen {#choose-a-phonebook}

**Kontakte** zeigt beide Telefonbücher in einer Liste. Mit **Weitere Aktionen** über der Liste grenzt du sie ein: auf **Persönlich**, das nur du siehst, oder auf **Firma** mit den Telefonbüchern der Abteilungen, die du einsehen darfst. Mit der passenden Berechtigung kannst du diese Bücher ändern.

Wähle **Neuer Kontakt**. Gib einen Namen oder eine Firma und mindestens eine Nummer ein. Du kannst pro Art eine Nummer speichern, etwa für Arbeit oder Mobiltelefon. Willst du einen Kontakt ändern, öffne ihn und wähle **Bearbeiten**. Möchtest du zu einem Kollegen eine eigene Nummer festhalten, wähle im Menü neben dem Stern **Kontakt speichern**.

Das Feld oben und die Suche beim Weiterleiten nutzen beide Telefonbücher. Bei einem Anruf von außen sucht NeoPBX die Rufnummer zuerst im persönlichen und danach im Firmentelefonbuch. Speicherst oder änderst du einen Kontakt, steht sein Name sofort unter **Anrufe**, auch bei früheren Anrufen.

## Kontakte in deinem CRM finden {#find-contacts-in-your-crm}

Hat deine Firma einen [Lookup-Anbieter](/docs/administration/lookup-providers) eingerichtet und darfst du ihn durchsuchen, gib oben unter **Name oder Nummer** einen Namen ein. Seine Kontakte erscheinen dort mit dem Namen des Systems. Ruf sie gleich an oder öffne ihre Seite, um zu sehen, was das andere System über sie weiß.

![Eine Suche im Web-Telefon, die eine Person aus NeoDesk gefunden hat](shot:lookup-search-de)

Ruft eine unbekannte Nummer an, wähle in der großen Ansicht des Anrufs **Zu Kontakten hinzufügen** oder später unter **Anrufe** auf der Seite des Anrufers. Speichere den Anrufer in einem Telefonbuch oder im anderen System, falls es neue Kontakte annimmt.

## Kontakte importieren oder exportieren {#import-or-export-contacts}

Wähle unter **Weitere Aktionen** **Persönlich** oder **Firma** und danach im selben Menü **Importieren…**. Wähle eine vCard-Datei in UTF-8 oder eine CSV-Datei mit Kopfzeile. Der Import akzeptiert die CSV-Spaltennamen von NeoPBX und 3CX. Pro Datei kannst du bis zu 1.000 Kontakte importieren. NeoPBX lässt Nummern aus, die schon in diesem Telefonbuch stehen, und meldet Zeilen, die es nicht importieren konnte. Im selben Menü stehen auch **Als CSV exportieren** und **Als vCard exportieren**.

## Firmentelefonbücher verwalten {#manage-the-company-phonebooks}

Darfst du ein Firmentelefonbuch ändern, öffne in der Konsole **Personen** und wähle **Telefonbuch**. Durchsuche die Kontakte aller Abteilungen oder wähle eine Abteilung. Klicke auf eine Zeile, um den Kontakt zu ändern, oder hake mehrere an und lösche sie zusammen mit **Löschen…**. Unter **Mehr** findest du Import und Export.

![Die Telefonbuchseite mit den Kontakten zweier Abteilungen](shot:phonebook-console)

## Anrufer erkennen, deren Nummer anders ankommt {#recognise-callers-whose-number-arrives-in-another-form}

Manche Leitungen übermitteln die Nummer unvollständig oder mit anderer Landesvorwahl. Dann passt kein Kontakt dazu. Öffne unter **Mehr** die **Telefonbuch-Einstellungen** und stelle **Anrufer erkennen an** auf die letzten 5 bis 15 Ziffern. NeoPBX sucht weiterhin zuerst nach der ganzen Nummer. Enden verschiedene Nummern auf dieselben Ziffern, zeigt es keinen Namen. In denselben Einstellungen legst du fest, ob Listen nach Nachname, Vorname oder Firma sortiert sind. Sie gelten für den ganzen Server. Du brauchst dafür das Recht, Servereinstellungen zu ändern.

## Eine Nebenstelle vor Kollegen verbergen {#hide-an-extension-from-colleagues}

Schalte in den Einstellungen einer Nebenstelle **Im Telefonbuch verbergen** ein, zum Beispiel für ein Aufzugtelefon oder ein Testgerät. Kollegen finden sie dann weder im Web-Telefon noch in der Telefon-App oder bei einem neuen Chat. Anrufen lässt sie sich weiterhin, und Administratoren sehen sie nach wie vor.
