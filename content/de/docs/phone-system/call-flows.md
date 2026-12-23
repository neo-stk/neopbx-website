---
title: Designer für Anrufabläufe
seoTitle: Call Flows als Geschichte schreiben - NeoPBX-Doku
description: Schreibe auf, was mit einem Anruf passiert, probiere einen Entwurf ohne Anruf aus und veröffentliche eine Version für Anrufer.
order: 24
---

Nutze einen Call Flow, wenn der Weg eines Anrufers von mehreren Entscheidungen abhängt, etwa von den Öffnungszeiten, einem Tastendruck und der Antwort eines anderen Systems. Ein Flow hat eine interne Nummer. Nebenstellen können sie wählen, und eingehende Nummern, Regeln für eingehende Anrufe, Sprachmenüs und andere Flows können Anrufe an ihn schicken.

Der Designer zeigt einen Flow als Geschichte, die sich von oben nach unten liest. Jeder Schritt ist ein Satz, etwa „Nach 4 bis 10 Ziffern fragen und der Reihe nach merken“ oder „Den Anruf durchstellen an 200“. Das Beispiel auf dieser Seite ist die Bestellhotline der Beispielfirma Fernhill IT: Anrufer geben ihre Bestellnummer ein, der Flow fragt das System des Shops und sagt, wo die Bestellung ist.

![Die Geschichte der Bestellhotline von Fernhill IT](shot:docs-flows)

## Einen Flow lesen {#read-a-flow}

- Ein Schritt mit einem Weg weiter wird vom nächsten Satz auf derselben Ebene gefolgt.
- Ein Schritt mit mehreren Wegen zeigt jeden Weg als eingerückten Zweig, überschrieben damit, wann er genommen wird. Mit dem Pfeil an der Überschrift klappst du den Zweig ein.
- Wege, die zum selben Schritt führen, stehen nur einmal: dort, wo ein Anruf den Schritt zuerst trifft, mit der geringsten Einrückung. Jeder andere Weg dorthin ist eine Zeile „Weiter bei: …“. Wähle sie, um zum Schritt zu springen.
- Ein Weg, der nirgendwohin führt, zeigt „Hier ist noch nichts festgelegt“. Der Anruf würde dort enden. Schritte, die kein Anruf erreicht, stehen zuletzt unter einer eigenen Überschrift.
- Befunde der Prüfung erscheinen an dem Schritt, um den es geht. Befunde zum ganzen Flow stehen über der Geschichte.
- **Nicht veröffentlichte Änderungen** über der Geschichte listet Schritt für Schritt, was der Entwurf gegenüber der veröffentlichten Version ändert.
- **In diesem Ablauf suchen** findet Sätze, Ansagen, Bezeichnungen und Schritt-IDs. Mit Enter springst du zum nächsten Treffer.

## Einen Flow bauen {#build-a-flow}

1. Öffne **Eingehende Anrufe** → **Anrufabläufe** und wähle **Call Flow hinzufügen**. Vergib eine Abteilung, einen Namen und eine freie interne Nummer. Unter **Beginnen mit** wählst du einen vorbereiteten Flow, eine Datei oder **Eine kurze Begrüßung**. Zu den vorbereiteten Flows gehören Geschäftszeiten, Menü, Warteschlange mit Rückruf, Bekannte Anrufer zuerst, Feiertage und geschlossene Tage, Umfrage nach dem Gespräch, Vor der Aufnahme fragen, Bestellstatus und Nachrichten außerhalb der Zeiten. Was nur du wissen kannst, etwa ein Ziel oder eine Mailadresse, bleibt leer, und die Prüfung nennt es beim Schritt.
2. Wähle einen Satz, um den Schritt zu ändern. Seine Einstellungen öffnen sich darunter: zuerst die, die der Schritt braucht, der Rest unter **Weitere Einstellungen**. Eine Variable, die du in einer Einstellung nennst, wird angelegt, wenn dem Flow sie fehlt.

   ![Die Einstellungen des Schritts, der nach Ziffern fragt, unter seinem Satz](shot:docs-flows-step)

3. Um einen Schritt hinzuzufügen, wähle das **+** am Ende einer Zeile. Das Blatt **Was soll passieren?** listet die Schritte in einfachen Worten, etwa **Etwas sagen**, **Nach einer Taste fragen**, **Den Anruf durchstellen**, **Geschäftszeiten prüfen** und **Ein anderes System fragen**. Es hat außerdem eine Suche und **Bei einem anderen Schritt weitermachen**. Ein neuer Schritt nimmt den Platz ein, an dem du ihn hinzugefügt hast, und jeder seiner Wege geht bei dem weiter, was danach kam. Der Flow funktioniert also weiter.

   ![Das Blatt, das fragt, was passieren soll](shot:docs-flows-add)

4. Um einen Schritt zu entfernen, wähle ihn und drücke Entf. Ein Schritt mit einem Weg weiter wird herausgenommen, und die Wege um ihn werden verbunden. Bei einem Schritt mit Zweigen fragt die Konsole vorher, denn was nur von ihm aus folgt, geht mit.

Kopieren, Ausschneiden und Einfügen nehmen einen Schritt mit allem mit, was nur von ihm aus folgt. Die Kopie liegt auch in der Zwischenablage, sodass du sie in einen anderen Flow und auf einen anderen Server einfügen kannst. Eingefügte Schritte bekommen freie IDs und bringen die Variablen mit, die sie nutzen. Rückgängig und Wiederholen findest du über der Geschichte.

Die Geschichte lässt sich mit der Tastatur bedienen: Pfeil nach oben und unten gehen von Zeile zu Zeile, Pfeil nach links klappt einen Zweig ein, Pfeil nach rechts klappt ihn aus, Enter öffnet einen Schritt, Einfg fügt einen hinzu, Entf entfernt einen, Strg+C, Strg+X und Strg+V kopieren, schneiden und fügen ein, Strg+Z und Strg+Y machen rückgängig und wiederholen, und Strg+F sucht.

Die Taste, die ein Anrufer in einem Menü drückt, steht im Anrufprotokoll. Bedeuten die Tasten mehr als eine Auswahl, etwa einen kurzen Code, öffne im Menü **Weitere Einstellungen** und hake **Taste nicht speichern** an. Das Protokoll, der Webhook und die Exporte lassen sie dann weg. Die folgenden Schritte stehen weiter darin. Leite die Tasten deshalb zum selben Schritt, wenn niemand sie unterscheiden soll.

## Nachrichten aufnehmen und per Mail senden {#take-messages}

Der Schritt **Eine Nachricht aufnehmen** behält, was der Anrufer nach dem Ton sagt. Die Nachricht ist eine Aufzeichnung der Abteilung des Flows: Wer deren Aufzeichnungen sehen darf, findet sie unter **Aufzeichnungen**, und sie wird verschlüsselt und archiviert wie jede andere [Aufzeichnung](/docs/phone-system/recording). Nachrichten bleiben 30 Tage. Das änderst du unter **Einstellungen** → **Aufzeichnungen** bei **Nachrichten aus Call Flows behalten (Tage)**. Die Änderung gilt für neue Nachrichten. Weder ein Update noch eine neue Einstellung löscht eine vorhandene früher. Eine Aufzeichnungsregel mit Hinweis spielt ihn vor der Nachricht ab. Nichts wird aufgenommen, wenn der Anrufer widerspricht, wenn niemand seine Nebenstelle aufzeichnen darf oder wenn der Speicher voll ist.

Lässt sich eine Nachricht nicht aufnehmen, geht der Schritt bei **Wenn die Nachricht nicht aufgenommen werden konnte** weiter. Verbinde den Anrufer dort zum Beispiel mit einer Person. Lässt du den Weg offen, hört der Anrufer, dass der Dienst nicht erreichbar ist, und der Flow geht weiter, als wäre nichts aufgenommen worden. Gehen Nachrichten verloren, weil der Speicher voll ist, der Hinweis nicht abgespielt wird oder die Datei nicht gespeichert werden kann, zeigt die Admin-Startseite, wie viele es sind, und das [Ereignisprotokoll](/docs/administration/event-log) nennt den Grund.

Um die Nachricht selbst zu verschicken, öffne den Schritt, der eine Mail sendet, und wähle sie unter **Aufnahme anhängen**.

![Der Mail-Schritt mit angehängter Nachricht](shot:docs-flows-mail)

- Der Ton verlässt mit der Mail deinen Server. Empfänger ist eine einzige ausgeschriebene Adresse, nie eine Variable.
- Du brauchst in der Abteilung des Flows die Berechtigung, Aufzeichnungen zu sehen (`recording.view`), zusätzlich zum Ändern von Anrufabläufen.
- Eine Datei über dem Limit für Mailbox-Mails bleibt auf dem Server, und die Mail sagt das.

## Vor dem Start ausprobieren {#try-it-before-it-is-live}

Wähle **Entwurf speichern**, dann **Ausprobieren**. Der Server spielt den Anruf gegen eine simulierte Telefonanlage durch. Nichts erreicht ein Telefon, einen Anbieter oder einen Mailserver.

1. Wähle **Der gespeicherte Entwurf** oder **Die veröffentlichte Version**.
2. Gib unter **Tasten, die der Anrufer drückt** eine Zeile für jedes Mal ein, wenn der Flow auf Tasten wartet.
3. Stell die Nummer des Anrufers und die Zeit des Anrufs ein, wenn der Flow davon abhängt. Für einen Schritt, der ein anderes System fragt, gibst du Status und Inhalt der Antwort an, mit der getestet wird. Wähle **Die Anfragen wirklich senden** nur, wenn das echte System gefragt werden soll.
4. Wähle **Starten**.

Das Ergebnis listet, was der Anrufer hört und drückt, den Weg durch den Flow und die Variablen am Ende, und du kannst den Weg Schritt für Schritt durchgehen. Die Geschichte und die Karte markieren den Weg.

![Ein Testlauf mit den Tasten 4711 und der Antwort „shipped“](shot:docs-flows-try)

Um den Entwurf an einem echten Telefon zu hören, öffne **Mehr** und wähle **Mein Telefon mit dem Entwurf anrufen**. Dein Telefon klingelt, und beim Annehmen läuft der gespeicherte Entwurf. Anrufer von außen bekommen weiterhin die veröffentlichte Version.

## Für Anrufer veröffentlichen {#publish-for-callers}

Wähle **Veröffentlichen…**, um den geprüften Entwurf freizugeben. Anrufer nutzen die veröffentlichte Version. Änderungen am Entwurf bleiben im Designer, bis du sie veröffentlichst. **Versionen** unter **Mehr** listet die Versionen, sodass du eine ältere veröffentlichen oder in den Entwurf zurückholen kannst.

Setze den Flow als Ziel einer eingehenden Nummer, einer Regel oder einer Taste eines Sprachmenüs ein, oder wähle seine interne Nummer.

Bei einem veröffentlichten Flow kann die Auswahl **Anrufe** über der Geschichte zeigen, wie viele echte Anrufe der letzten 7 oder 30 Tage durch jeden Schritt und jeden Weg kamen. Ein Entwurf, den du von deinem eigenen Telefon aus ausprobierst, zählt nicht mit.

## Die Karte {#the-map}

Der zweite Reiter, **Karte**, zeigt denselben Flow als Kästen und Linien. Das hilft, wenn viele Wege in einem Schritt zusammenlaufen, was die Geschichte als mehrere Zeilen „Weiter bei“ schreibt. Beide Ansichten bearbeiten denselben Flow.

![Die Karte der Bestellhotline](shot:docs-flows-map)

## Ein Sprachmenü in einen Flow umwandeln {#turn-a-voice-menu-into-a-flow}

Öffne ein Sprachmenü unter **Menüs** und wähle **In einen Call Flow umwandeln**. NeoPBX erstellt einen Flow, der tut, was das Menü tut, auf einer eigenen Nummer. Das Blatt listet zuerst, was der Flow weglässt, etwa eine hochgeladene Ansage oder das Wählen einer Nebenstelle während des Menüs. Die Nummern, die Anrufe an das Menü schicken, kannst du auf den Flow umstellen.

## Geheimnisse, Import und Export {#secrets-import-and-export}

Hinterlege Zugangsdaten bei den Geheimnissen des Flows: Öffne **Mehr** und wähle **Geheimnisse**. **Datei exportieren** speichert den Flow als Datei, und **Datei importieren…** legt eine Datei von diesem oder einem anderen Server in den Entwurf.

Löschst du ein Ziel, das ein veröffentlichter Flow benutzt, geht eine spätere Weiterleitung schief, und der Flow nimmt seine Ausweichroute. Gleichzeitige Zweige und automatisches Vorwählen im Predictive-Dialer-Verfahren sind im Designer nicht verfügbar.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `callflow.view` siehst du die Flows der jeweiligen Abteilungen. Mit `callflow.edit` legst du sie an, testest sie und gibst sie frei. Die serverweiten Regeln für HTTP-Anfragen brauchen `server.config`.

Rufe veröffentlichte Flows und Entwürfe mit den [Call-Flow-Befehlen](/docs/command-line/reference/call-flows) ab.

```bash
neopbx call-flows list
```
