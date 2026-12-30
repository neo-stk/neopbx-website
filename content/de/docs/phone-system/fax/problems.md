---
title: Probleme mit Faxen
description: Was jeder Grund für ein gescheitertes Fax bedeutet und was du tun kannst, und die Ablehnungen, bevor ein Fax gesendet wird.
order: 2
---

Ein Fax, das gescheitert ist oder auf einen neuen Versuch wartet, zeigt seinen Grund in der Liste, in der Mail mit dem Sendebericht und in `neopbx fax show`. Such den Grund unten.

## Bevor ein Fax gesendet wird {#before-a-fax-is-sent}

Das Sendeformular prüft Nummer und Datei, während du sie eingibst. Diese Meldungen kommen also, bevor irgendetwas gewählt wird:

| Die Meldung | Was du tun kannst |
|---|---|
| Deine Nebenstelle darf diese Nummer nicht anrufen, also kann sie auch kein Fax von dir bekommen. Frag eine Administratorin oder einen Administrator. | Deine ausgehenden Regeln, eine Anrufsperre oder gesperrte Nummern lehnen sie ab. Ein Admin ändert die Regeln. |
| Keine Leitung erreicht diese Nummer. Prüf die Nummer oder frag eine Administratorin oder einen Administrator. | Keine ausgehende Regel deckt die Nummer ab, oder es gibt sie nicht. |
| Faxe gehen nie an Notrufnummern. Ruf die Nummer stattdessen an. | Ruf sie an. |
| Faxe gehen nie an Hilfetelefone. Ruf die Nummer stattdessen an. | Ruf sie an. |
| Diese interne Nummer ist kein Faxpostfach. Gib eine Faxnummer ein. | Gib eine Faxnummer draußen ein oder die interne Nummer eines anderen Faxpostfachs. |
| Das ist die eigene Nummer des Faxpostfachs. Gib die Faxnummer des Empfängers ein. | Gib die Nummer des Empfängers ein. |

Eine Datei kann abgelehnt werden, weil sie zu groß ist, zu viele Seiten hat, ein Format hat, das der Server nicht liest, oder nicht lesbar ist. Die Grenzen stehen unter [Faxeinstellungen und Grenzen](/docs/phone-system/fax/settings#limits).

## Gründe für ein gescheitertes Fax {#reasons-a-fax-failed}

NeoPBX versucht ein Fax von selbst noch einmal, wenn der Grund vorübergehen kann. „Neuer Versuch“ sagt, welche.

| Grund | Neuer Versuch | Was du tun kannst |
|---|---|---|
| Die Leitung war besetzt. | Ja | Nichts; war jeder Versuch besetzt, sende es später noch einmal. |
| Niemand hat abgenommen. | Ja | Prüf, ob das Faxgerät des Empfängers an ist. |
| Die Nummer war nicht erreichbar. | Ja | Prüf die Nummer. |
| Kein Trunk konnte den Anruf übernehmen. | Ja | Jede Leitung hat den Anruf abgelehnt. Prüf die [Trunks](/docs/phone-system/trunks). |
| Ein Anruflimit der Nebenstelle des Absenders ist erreicht. | Ja | Der Absender hatte zu viele Anrufe nach draußen gleichzeitig oder für heute keine Minuten mehr. Warte, oder lass einen Administrator das Limit unter **Einstellungen** → **Anmeldung und Sicherheit**, **Grenzen für externe Anrufe** erhöhen. Die Minuten pro Tag stehen unter **Weitere Anrufbegrenzungen**. |
| Unter der Nummer hat kein Faxgerät geantwortet. | Nein | Ein Mensch oder ein Sprachmenü hat abgehoben. Frag den Empfänger nach seiner Faxnummer. |
| Die Faxgeräte konnten sich nicht einigen, wie sie senden. | Ja | Kommt es wieder, schalte T.38 aus oder senke die höchste Geschwindigkeit in den [Faxeinstellungen](/docs/phone-system/fax/settings). |
| Die Verbindung brach bei Seite 3 ab. | Ja | Die Seiten davor sind durchgegangen. Sende es noch einmal, wenn auch ein späterer Versuch scheitert. |
| Die Seiten kamen nicht fehlerfrei durch. | Ja | Senke die höchste Geschwindigkeit oder lass die Fehlerkorrektur an. |
| Das Fax hat zu lange gedauert. | Ja | Ein Fax darf eine Stunde laufen. Teil ein sehr langes Dokument auf. |
| Der Server wurde während des Faxes neu gestartet. | Ja | Nichts. Der Server wurde neu gestartet, bevor der Anruf des Faxes aufgebaut war. |
| Der Server wurde während dieses Faxes neu gestartet, es kann also beim Empfänger angekommen sein. Frag dort nach, bevor du es noch einmal sendest. | Nein | Der Anruf war schon aufgebaut, das Fax kann also angekommen sein. Frag beim Empfänger nach; kam es nicht an, wähl **Noch mal senden**. |
| Das Faxdokument konnte nicht gelesen werden. | Nein | Sende die Datei noch einmal; scheitert sie wieder, druck sie vorher als PDF. |
| Der Absender hat keine Nebenstelle. | Nein | Zum Senden braucht der Absender eine Nebenstelle. |
| Der Absender darf aus dieser Box nicht mehr senden. | Nein | Der Absender hat den Zugriff auf das Postfach verloren oder wurde deaktiviert, nachdem das Fax in die Warteschlange ging. |
| Die Faxgeräte konnten das Fax nicht abschließen. | Ja | Alles andere, was Asterisk meldet; `neopbx fax show <id>` zeigt seine Worte unter `detail`. |

Nach dem letzten Versuch bleibt ein Fax fehlgeschlagen. **Noch mal senden** sendet es ganz, mit neuen Versuchen. Das wird abgelehnt, wenn der Absender es jetzt nicht senden könnte: wenn er keine Nebenstelle mehr hat oder aus dem Faxpostfach nicht mehr senden darf. **Abbrechen** bleibt möglich.

## Empfangene Faxe {#received-faxes}

| Grund | Was er bedeutet |
|---|---|
| Nicht alle Seiten sind angekommen. | Das Fax ist abgebrochen. Die angekommenen Seiten liegen im Postfach; bitte den Absender, es noch einmal zu senden. |
| Keine Seite ist angekommen. | Der Anruf brach ab, bevor die erste Seite ganz ankam. |
| Das Fax war zu groß zum Aufbewahren. | Das Fax hat die Grenzen für empfangene Faxe überschritten: 200 Seiten oder etwa 67 MB. |

Ein Anruf, der nur wie ein Fax klang, bringt gar kein Fax. Er steht als „Verpasster Anruf, klang wie ein Faxgerät“ in den Anruflisten der Leute, deren Telefone klingelten; siehe [So funktioniert die Faxerkennung](/docs/phone-system/fax/detection#when-the-detection-was-wrong).

## Eine Nummer nimmt keine Faxe an {#a-number-does-not-take-faxes}

- Prüf, ob die Nummer horcht, in der Konsole oder mit:

  ```bash
  neopbx fax detection-list
  ```

- Die Konsole sagt unter der Nummer, wenn die letzten Anrufe der Leitung sie nie erreicht haben. Dann schickt der Anbieter die gewählte Nummer an einer Stelle, die die Leitung nicht liest, oder eine Nummer eines Blocks ist nicht eingetragen. Trag die Nummer ein oder lass die Leitung für nicht eingetragene Nummern horchen.
- Das Faxgerät sendet keinen Rufton. Wer abhebt, wählt **Als Fax annehmen**.

## Ein Fax zeigt beim Senden keine Seiten {#a-fax-shows-no-pages-while-it-runs}

Der Seitenzähler kommt aus der Manager-Schnittstelle von Asterisk. Mit `NEOPBX_ASTERISK_AMI_PORT=0` laufen Faxe weiter und zeigen ihre Schritte, aber keine Seite, bis sie fertig sind.
