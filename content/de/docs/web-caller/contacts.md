---
title: Kontakte und Telefonbücher
description: Finde Kollegen, füge Kontakte hinzu und importiere CSV- oder vCard-Dateien.
order: 2
---

Öffne im Web-Telefon **Kontakte**. Unter **Kollegen** siehst du sichtbare Nebenstellen und ob sie frei sind, klingeln oder telefonieren. Du kannst sie anrufen, mit entsprechender Berechtigung Anrufe heranholen oder sie zu deinen Favoriten hinzufügen.

![Das Firmentelefonbuch im Web-Telefon mit Kontakten von Fernhill IT](shot:web-caller-contacts)

## Ein Telefonbuch wählen {#choose-a-phonebook}

**Persönlich** ist nur für dich sichtbar. **Firma** zeigt die Telefonbücher der Abteilungen, die du einsehen darfst. Mit der passenden Berechtigung kannst du diese Bücher ändern.

Wähle **Kontakt hinzufügen**. Gib einen Namen oder eine Firma und mindestens eine Nummer ein. Du kannst pro Art eine Nummer speichern, etwa für Arbeit oder Mobiltelefon. Die Suche beim Wählen und Weiterleiten nutzt beide Telefonbücher. Bei einem Anruf von außen sucht NeoPBX die Rufnummer zuerst im persönlichen und danach im Firmentelefonbuch.

## Kontakte in deinem CRM finden {#find-contacts-in-your-crm}

Hat deine Firma einen [Lookup-Anbieter](/docs/administration/lookup-providers) eingerichtet und darfst du ihn durchsuchen, erscheinen seine Kontakte bei der Suche unter **Kontakte**, unter dem Namen des Systems. Ruf sie aus der Liste an oder öffne den Kontakt im anderen System. Das Suchfeld oben im Fenster findet sie auch.

![Eine Suche unter Kontakte mit einer Person aus NeoDesk](shot:lookup-search)

Ruft eine unbekannte Nummer an, wähle in der Anrufansicht **Zu Kontakten hinzufügen** oder später unter **Zuletzt**. Speichere den Anrufer in einem Telefonbuch oder im anderen System, falls es neue Kontakte annimmt.

## Kontakte importieren oder exportieren {#import-or-export-contacts}

Öffne **Persönlich** oder **Firma** und wähle **Importieren…**. Wähle eine vCard-Datei in UTF-8 oder eine CSV-Datei mit Kopfzeile. Der Import akzeptiert die CSV-Spaltennamen von NeoPBX und 3CX. Pro Datei kannst du bis zu 1.000 Kontakte importieren. NeoPBX lässt Nummern aus, die schon in diesem Telefonbuch stehen, und meldet Zeilen, die es nicht importieren konnte. Du kannst das Telefonbuch als CSV oder vCard exportieren.

## Firmentelefonbücher verwalten {#manage-the-company-phonebooks}

Darfst du ein Firmentelefonbuch ändern, öffne in der Konsole **Personen** und wähle **Telefonbuch**. Durchsuche die Kontakte aller Abteilungen oder wähle eine Abteilung. Klicke auf eine Zeile, um den Kontakt zu ändern, oder hake mehrere an und lösche sie zusammen mit **Löschen…**. Unter **Mehr** findest du Import und Export.

![Die Telefonbuchseite mit den Kontakten zweier Abteilungen](shot:phonebook-console)

## Anrufer erkennen, deren Nummer anders ankommt {#recognise-callers-whose-number-arrives-in-another-form}

Manche Leitungen übermitteln die Nummer unvollständig oder mit anderer Landesvorwahl. Dann passt kein Kontakt dazu. Öffne unter **Mehr** die **Telefonbuch-Einstellungen** und stelle **Anrufer erkennen an** auf die letzten 5 bis 15 Ziffern. NeoPBX sucht weiterhin zuerst nach der ganzen Nummer. Enden verschiedene Nummern auf dieselben Ziffern, zeigt es keinen Namen. In denselben Einstellungen legst du fest, ob Listen nach Nachname, Vorname oder Firma sortiert sind. Sie gelten für den ganzen Server. Du brauchst dafür das Recht, Servereinstellungen zu ändern.

## Eine Nebenstelle vor Kollegen verbergen {#hide-an-extension-from-colleagues}

Schalte in den Einstellungen einer Nebenstelle **Im Telefonbuch verbergen** ein, zum Beispiel für ein Aufzugtelefon oder ein Testgerät. Kollegen finden sie dann weder im Web-Telefon noch in der Telefon-App oder bei einem neuen Chat. Anrufen lässt sie sich weiterhin, und Administratoren sehen sie nach wie vor.
