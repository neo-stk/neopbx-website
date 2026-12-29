---
title: Fax nach einem Update
description: Was sich für eine bestehende NeoPBX-Installation mit automatischen Faxpostfächern, Faxerkennung per Schalter und Faxfortschritt ändert.
order: 6
---

Eine Installation, die NeoPBX schon vor dem vereinfachten Fax hatte, arbeitet weiter wie bisher. Das ändert sich nach dem Update, und das willst du vielleicht tun.

## Neue Nummern horchen nicht {#new-numbers-do-not-listen}

Bei einer neuen Installation nimmt jede neu eingetragene Nummer Faxe an. Eine aktualisierte Installation hat **Neue Nummern nehmen Faxe an** auf **Keine** (`detect_new_numbers` `off`), damit Nummern, die du nach dem Update einträgst, sich wie vorher verhalten. Nummern, die vorher Faxe annahmen, tun das weiter. Damit neue Nummern horchen, ändere die Einstellung unter **Einstellungen**, **Mail und Fax**, oder:

```bash
neopbx fax settings-set --detect-new-numbers all
```

Lies vorher, [was das Horchen kostet](/docs/phone-system/fax/detection#what-it-costs).

## Jede Person und Abteilung bekommt ein Postfach {#every-person-and-department-gets-a-box}

Das Update legt ein Faxpostfach für jede Person mit Nebenstelle an und für jede Abteilung, die noch keins hat, benannt nach ihnen. Postfächer, Nummern und Faxerkennung von vorher bleiben, wie sie waren, und niemand bekommt ein zweites Postfach. Ein persönliches Postfach von vorher gehört der Person, die jetzt seine Nebenstelle hat.

## Persönliche Postfächer sind privat {#personal-boxes-are-private}

`fax.view` und `fax.send` erreichen das persönliche Postfach eines Kollegen nicht mehr, auch keins, das vor dem Update von Hand angelegt wurde. `fax.edit` verwaltet es weiter und kann seine gescheiterten Faxe erneut senden oder abbrechen, sendet aber aus keinem. Ein Konto, das nur `fax.view` hat, etwa am Empfang, liest jetzt nur noch Abteilungs- und geteilte Postfächer. Wo jemand die Faxe einer anderen Person liest, gib ihm ein geteiltes Postfach oder trag seine Adresse bei den Mailadressen des Postfachs ein.

## Ein Ort für Fax in der Konsole {#one-place-for-fax-in-the-console}

Faxe und Postfächer stehen unter **Supervisor**, **Anrufe**, auf den Seiten **Faxe** und **Faxpostfächer**. Die alte Seite für Faxnummern unter **Eingehende Anrufe** gibt es nicht mehr: Ihre Adresse führt zu **Faxpostfächer**, und eine Nummer, eine Leitung und eine Person haben je einen Faxschalter auf ihrer eigenen Seite; siehe [Eine Nummer Faxe annehmen lassen](/docs/phone-system/fax#let-a-number-take-faxes). Die Faxeinstellungen bleiben unter **Einstellungen**, **Mail und Fax**. Ihre Faxe lesen und senden die Leute im Reiter Fax des Web-Telefons.

## Faxanrufe zählen als Faxe {#fax-calls-count-as-faxes}

Anrufe, die zum Fax wurden, zählen jetzt in der Spalte **Faxe** der Anrufberichte und nicht mehr als angenommene oder verpasste Anrufe, Klingel- oder Gesprächszeit oder Besuche einer Warteschlange. Das ändert auch Berichte früherer Zeiträume. Die Leitungsberichte zählen Faxanrufe wie bisher.

## Der Manager-Benutzer darf ein laufendes Fax lesen {#the-manager-user-may-read-a-running-fax}

Der Manager-Benutzer von NeoPBX in der `manager.conf` von Asterisk hat jetzt `write = call`. Das braucht er, um die Seite eines laufenden Faxes zu lesen. Das nächste Schreiben der Konfiguration nach dem Update nimmt die Änderung vor. Mit `NEOPBX_ASTERISK_AMI_PORT=0` laufen Faxe weiter und zeigen ihre Schritte, aber keine Seite, solange sie laufen.

## Gründe für Fehler sind eine feste Liste {#failure-reasons-are-a-fixed-list}

Das `error` eines Faxes ist jetzt einer der Gründe unter [Probleme mit Faxen](/docs/phone-system/fax/problems). Faxe von vorher behalten ihre Codes. Ein Fax an eine Nummer, die kein Faxgerät ist oder die die ausgehenden Regeln ablehnen, wird nicht mehr erneut versucht.
