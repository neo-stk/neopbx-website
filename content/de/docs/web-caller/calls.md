---
title: Im Browser telefonieren
description: Finde dich im Web-Telefon zurecht, ruf mit Name oder Nummer an, nimm ab, leite weiter und verschieb ein Gespräch auf ein anderes Gerät.
order: 1
---

Melde dich über HTTPS bei NeoPBX an und wähle im Kontomenü **Telefon**. Dein Konto braucht eine eingeschaltete Nebenstelle. NeoPBX richtet die SIP-Anmeldung des Browsers über deine Sitzung ein. Beim ersten Mal kannst du Lautsprecher und Mikrofon testen, bevor du **Start** wählst.

![Das Web-Telefon mit den Anrufen der letzten Tage und der Seite eines Kollegen](shot:web-caller-calls-de)

Im Menü links stehen deine Anrufe, die Personen, die du anrufen kannst, deine Chats, deine Mailbox und deine Faxe. Die Zahlen daneben zählen, was du noch nicht gesehen hast. Ganz unten findest du die **Einstellungen** und deinen Status. Wenn du Anrufe oder den Server verwaltest, kommst du mit **Supervisor** und **Admin** in die Konsole.

## Anrufen oder abheben {#make-or-answer-a-call}

Gib oben auf einer beliebigen Seite unter **Name oder Nummer** einen Namen oder eine Nummer ein. Das Feld findet deine Kollegen, beide [Telefonbücher](/docs/web-caller/contacts) und die Leute, mit denen du zuletzt gesprochen hast. Die Eingabetaste ruft eine eingetippte Nummer an. Bei einem Namen öffnet sie die Seite dieser Person, und **Anrufen** neben dem Namen ruft sie an. **Wähltastatur** neben dem Feld öffnet die Tasten und bietet die zuletzt gewählte Nummer an. Hast du woanders eine Nummer kopiert, holt **Einfügen** sie aus dem Text.

Erlaube dem Browser den Zugriff auf dein Mikrofon, wenn er danach fragt. Ist das Telefon schon in einem anderen Tab geöffnet, klingeln Anrufe dort. Wähle **Telefon hier nutzen**, sobald in diesem Tab kein Gespräch mehr läuft.

Ist ein weiteres Gerät von dir verbunden, klingelt mit **Anrufen von** zuerst dieses Gerät und wählt, sobald du abhebst. Unter **Angezeigte Nummer** wählst du eine der Nummern, die du bei externen Anrufen zeigen darfst. Legt eine [ausgehende Regel](/docs/phone-system/outbound) die Nummer für deinen Anruf fest, siehst du dort stattdessen, welche die Gegenseite bekommt. Notrufe ignorieren beides.

Ruft dich jemand an, wähle **Annehmen** oder **Ablehnen**. Du kannst den Anrufer auch mit **An Mailbox leiten** auf deine Mailbox schicken oder **Mit Nachricht antworten** und damit ablehnen. Tippst du gerade etwas, erscheint der Anruf nur als Zeile unter dem Feld und nimmt dir keine Taste weg.

## Deine Anrufe durchsehen {#look-through-your-calls}

**Anrufe** zeigt die Anrufe deiner eigenen Nebenstelle nach Tagen. Mehrere Anrufe hintereinander mit derselben Person sind eine Zeile mit ihrer Anzahl. Über der Liste zeigt **Verpasst** nur die verpassten Anrufe. Arbeitest du in einer Warteschlange, stehen unter **Nachzufassen** die Anrufer, die aufgelegt haben, bevor jemand abnahm: Ruf sie zurück oder wähle **Als erledigt markieren**. **Aufgenommen** erscheint, sobald es aufgenommene Gespräche gibt, die du anhören darfst.

Wähle einen Anruf, um die Seite dieser Person zu öffnen. Es ist überall dieselbe Seite, ob du bei deinen Anrufen, im Team, in einem Chat oder bei einem Fax auf die Person triffst. Dort stehen ihre Nummern und unter **Zuletzt** deine Anrufe, Nachrichten, Mailbox-Nachrichten und Faxe mit ihr. Eine Mailbox-Nachricht oder Aufnahme kannst du gleich dort anhören.

## Im Gespräch {#during-a-call}

Das Gespräch steht in einer Leiste unter dem Feld. So kannst du auf jeder Seite weiterarbeiten. In der Leiste kannst du dich stummschalten, das Gespräch halten, über das Tastenfeld Töne senden, weiterleiten und auflegen. **Anruf groß zeigen** legt das Gespräch über die ganze Seite. Dort findest du alles Weitere: Du kannst zum Beispiel eine Person hinzufügen, das Gespräch aufnehmen oder unter **Audio** ein anderes Mikrofon wählen. **Mini-Fenster** hält das Gespräch in einem kleinen Fenster über deinen anderen Programmen.

![Ein Gespräch in der Leiste unter dem Feld, dazu die Seite einer Kollegin mit dem offenen Menü zum Weiterleiten](shot:web-caller-call-de)

Ein zweiter Anruf erscheint als Zeile unter der Leiste. **Halten und annehmen** nimmt ihn an und hält das erste Gespräch. Mit **Wechseln** springst du zwischen beiden hin und her. Stehen beide Gespräche, macht **Verbinden** daraus ein Gespräch zu dritt.

Ein Notruf bleibt bei dir. Du kannst ihn nicht weiterleiten oder parken, und niemand kann dazukommen. Blockiert der Browser dein Mikrofon, geht der Notruf trotzdem raus. Er sagt dir dann, dass der Notruf dich nicht hört, und hat eine Schaltfläche, die das Mikrofon einschaltet.

## Einen Anruf weiterleiten {#transfer-a-call}

Wähle in der Leiste **Weiterleiten** und such jemanden mit Name oder Nummer. Während du telefonierst, hat auch jeder Kollege und jeder Kontakt **Weiterleiten**, in der Liste und auf der eigenen Seite.

- **Jetzt weiterleiten** übergibt den Anruf sofort.
- **Erst nachfragen** hält das aktuelle Gespräch, während du mit dem Empfänger sprichst. Seid ihr euch einig, wähle beim wartenden Anruf **Weiterleiten**.

Möchte der Empfänger den Anruf nicht, leg auf und hol das wartende Gespräch zurück.

## Ein Gespräch auf ein anderes Gerät verschieben {#move-a-call-to-another-device}

Wähle in der großen Ansicht **Diesen Anruf verschieben** und dann ein anderes deiner Geräte, etwa das Tischtelefon oder dein Handy. Ein Gespräch auf einem anderen Gerät erscheint als Zeile unter dem Feld, und **Hier übernehmen** holt es in den Browser. Die Gegenseite merkt davon nichts.

## Auf dem Handy {#on-a-phone}

Im Browser eines Handys ist das Menü eine Leiste am unteren Rand: **Tastenfeld**, **Anrufe**, **Personen**, **Chat** und **Mehr**. Mailbox, Fax, dein Status und die Einstellungen stehen unter **Mehr**. Ein Gespräch füllt den Bildschirm, und du kannst es klein machen, um etwas nachzusehen.

![Ein Gespräch im Web-Telefon auf dem Handy](shot:web-caller-mobile-de "390x844")

Es gibt auch eine [Telefon-App](/docs/web-caller/android-app) und eine [Desktop-App](/docs/web-caller/desktop-app).

## Die Mailbox abhören {#listen-to-voicemail}

Unter **Mailbox** stehen die Nachrichten deiner eigenen Mailbox. Wähle eine aus, um sie auf der Seite der Person abzuspielen, die sie hinterlassen hat. Dort kannst du auch das Transkript lesen, falls dein Server welche schreibt, zurückrufen oder die Nachricht löschen. Eine abgespielte Nachricht gilt als gehört. Begrüßungen und Benachrichtigungen beschreibt die Seite [Voicemail](/docs/phone-system/voicemail).
