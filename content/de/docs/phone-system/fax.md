---
title: Fax
description: Lass eine Nummer mit einem Schalter Faxe annehmen und verwalte die Faxpostfächer, die jede Person und Abteilung ohne Einrichtung hat.
order: 20
---

Fax geht ohne Einrichtung. Jede Person mit Nebenstelle hat ein eigenes Faxpostfach, und jede Abteilung hat eins. Zum Senden braucht es eine Datei und eine Nummer; das tun die Leute im Web-Telefon, siehe [Faxe senden und lesen](/docs/web-caller/fax). Diese Seite ist für Admins: welche Nummern Faxe annehmen, und die Postfächer.

![Fax in der Konsole unter Supervisor, Anrufe, Faxe](shot:docs-fax-de)

## Eine Nummer Faxe annehmen lassen {#let-a-number-take-faxes}

Eine Nummer, die Faxe annimmt, klingelt weiter für Sprachanrufe. Solange niemand abgehoben hat, horcht sie auf ein Faxgerät; ein Fax geht in ein Faxpostfach.

1. Öffne die Nummer unter **Admin**, **Eingehende Anrufe**. Schalte unter **Fax** **Diese Nummer nimmt auch Faxe an** ein. Das gilt sofort. Die Zeile unter dem Schalter nennt das Postfach: das eigene Postfach der Person bei einer Nummer, die direkt zu einer Person führt, sonst das der Abteilung. **Ändern** wählt ein anderes.
2. Für eine Person schaltest du auf ihrer Seite unter **Admin**, **Personen** **Nimmt Faxe auf der eigenen Nummer an** ein. Die Zeile darunter nennt die Nummern, für die das gilt: jede Nummer, die direkt zu ihr führt. Ihre Faxe gehen immer in ihr eigenes Postfach. Eine Person ohne solche Nummer hat keinen Schalter.
3. Für Anrufe einer Leitung, die zu keiner eingetragenen Nummer passen, schaltest du auf der Seite der Leitung unter **Admin**, **Leitungen** **Anrufe für hier nicht eingetragene Nummern nehmen auch Faxe an** ein.

![Der Schalter an einer Nummer mit dem Postfach, in das ihre Faxe gehen](shot:docs-fax-number-de)

In der Nummernliste zeigt ein Faxzeichen, welche Nummern Faxe annehmen, und das Menü jeder Nummer hat den Eintrag **Nimmt Faxe an**, abgehakt, wenn sie es tut.

![Der Schalter auf der Seite einer Person](shot:docs-fax-person-de)

![Der Schalter auf der Seite einer Leitung](shot:docs-fax-line-de)

**Was es kostet:** Eine Nummer, die Faxe annimmt, nimmt jeden Anruf sofort an. Der Anrufer zahlt ab der ersten Sekunde, auch wenn niemand abhebt, eine Weiterleitung bei Nichtmelden oder eine Mailbox bei deinem Anbieter für diese Nummer greift nie, und eine kostenlose Rufnummer kostet dich jeden Anruf. [So funktioniert die Faxerkennung](/docs/phone-system/fax/detection) erklärt, warum, und was der Anrufer hört.

**Neue Nummern:** Unter **Einstellungen**, **Mail und Fax** legt **Neue Nummern nehmen Faxe an** fest, ob Nummern, die du später einträgst, von Anfang an horchen: **Jede neue Nummer** (Standard bei einer neuen Installation), **Nur die Durchwahl einer Person** oder **Keine** (Standard nach einem Update).

Ein Faxgerät ohne Rufton erreicht das Sprachziel. Wer abhebt, wählt **Als Fax annehmen**.

## Wohin Faxe gehen {#where-faxes-go}

- Eine Person liest ihr eigenes Postfach im Reiter **Fax** des Web-Telefons. Niemand sonst liest es.
- Abteilungs- und Team-Postfächer stehen im Reiter **Fax** ihrer Mitglieder und unter **Supervisor**, **Anrufe**, **Faxe** für alle mit `fax.view` oder `fax.edit` in der Abteilung. Die Liste dort funktioniert wie im Web-Telefon, mit dem Leser, dem Sendeformular und dem Fortschritt. **Auswählen** neben der Suche markiert mehrere Faxe; **Löschen…** löscht sie, **Fertig** beendet die Auswahl.
- Ist der [Mailversand](/docs/server/mail) eingerichtet, mailt ein Postfach empfangene Faxe auch als PDF an seine Mailadressen.

## Postfächer {#boxes}

Unter **Supervisor**, **Anrufe**, **Faxpostfächer** siehst du jedes Postfach mit den Leuten, die es lesen, und den Nummern und Leitungen, deren Faxe dort ankommen. Abteilungs- und Team-Postfächer stehen oben; die eigenen Postfächer der Personen liegen hinter einer Zeile, etwa „Eigene Postfächer der Personen, 9“, mit einer Suche. Die Postfächer von Personen und Abteilungen legt NeoPBX selbst an; sie gehören zu ihrer Person oder Abteilung und lassen sich nicht löschen.

![Die Faxpostfächer, die eigenen Postfächer der Personen hinter einer Zeile](shot:docs-fax-boxes-de)

Für ein Team, etwa für Rechnungen, wählst du am Ende der Suchzeile **Postfach hinzufügen**. Ein Postfach braucht einen Namen und die Angabe, wer es liest: eine Abteilung, eine Person oder ein Team aus Leuten, die du wählst. Faxnummer, Mailadressen, interne Nummer, Stationskennung und Kopfzeile stehen unter **Mehr**, und jedes Feld zeigt, was es nimmt, wenn du es leer lässt.

![Das Formular für ein neues Faxpostfach](shot:docs-fax-box-de)

Das Postfach einer Person gehört der Person, nicht der Nebenstelle. Wechselt eine Nebenstelle die Hand, beginnt die nächste Person mit einem leeren Postfach.

## Faxanrufe {#fax-calls}

Ein Anruf, der zum Fax wurde, sieht unter **Live**, in der Anrufliste und im Anrufprotokoll wie eins aus: das Faxzeichen und **Fax**, das Postfach, die Richtung und, solange er läuft, die Seite, ein Balken, der sich bewegt, und wie lange ein gesendetes Fax noch etwa dauert. Ein laufender Faxanruf bietet unter **Live** nur **Beenden**. Ein Anruf, der nur wie ein Faxgerät klang, steht als „Verpasster Anruf, klang wie ein Faxgerät“ da. Die Anrufberichte zählen Faxanrufe in einer eigenen Spalte **Faxe**.

![Ein Fax wird gesendet, unter Live](shot:docs-fax-live-de)

## Mehr zu Fax {#more-about-fax}

- [So funktioniert die Faxerkennung](/docs/phone-system/fax/detection): was das Horchen kostet, falsche Erkennungen, Aufnahmen.
- [Probleme mit Faxen](/docs/phone-system/fax/problems): jeder Grund für ein gescheitertes Fax und was du tun kannst.
- [Faxeinstellungen und Grenzen](/docs/phone-system/fax/settings): die Einstellungen, die Grenzen und wer was darf.
- [Empfangene Faxe drucken](/docs/phone-system/fax/printing): einen Drucker hinzufügen, ihn für ein Postfach wählen, und was die Meldungen bedeuten.
- [Faxe über einen Computer drucken](/docs/phone-system/fax/print-through-a-computer): für einen Server, der deinen Drucker nicht erreicht.
- [Fax per Mail](/docs/phone-system/fax/mail-to-fax): ein Fax senden, indem man eine Mail schreibt.
- [Fax über API und Kommandozeile](/docs/phone-system/fax/api): Skripte, Ereignisse, Webhooks, MCP.
- [Fax nach einem Update](/docs/phone-system/fax/after-an-update): was sich für eine bestehende Installation ändert.
