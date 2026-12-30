---
title: Ausgabe der Anrufdatensätze
description: Schreibe für jeden beendeten Anruf einen Datensatz in eine Datei oder an eine TCP-Adresse, etwa für die Abrechnung.
order: 13
---

Der Server kann jeden beendeten Anruf als Datensatz an ein anderes Programm geben, etwa an eine Abrechnung: in eine Datei, in eine Datei je Anruf oder über das Netzwerk. Das ist aus, bis du es einschaltest.

![Die Einstellungen der Ausgabe mit Ziel, Format und Feldern](shot:call-records)

## Ausgabe einrichten {#set-it-up}

1. Öffne **Admin**, **Einstellungen**, **Protokolle** und klappe **Ausgabe der Anrufdatensätze** auf.
2. Wähle unter **Wohin** zwischen **Eine Datei**, **Eine Datei je Anruf** und **Eine TCP-Adresse**. Das **Format** ist CSV oder JSON mit einem Objekt je Zeile.
3. Wähle die **Felder** und bringe sie in die Reihenfolge, die das andere Programm erwartet.
4. Mit **Testen** siehst du, ob das Ziel antwortet. Dabei wird kein Datensatz gesendet.
5. Schalte **Für jeden beendeten Anruf einen Datensatz schreiben** ein und wähle **Speichern**.

Ausgegeben werden nur Anrufe, die enden, während die Ausgabe an ist. Wählst du eine **Abteilung**, sind es nur deren Anrufe.

## Dateien auf dem Server {#files-on-the-server}

Die Dateien liegen in dem Ordner, den die Seite zeigt, im Datenordner des Servers. Eine neue Datei beginnt, wenn die alte die eingestellte Größe erreicht, etwa einmal am Tag und nach einem Neustart des Servers. Die fertige trägt die Zeit ihres letzten Anrufs im Namen. Eine CSV-Datei beginnt mit den Feldnamen.

Ein Datensatz bleibt so lange in den Dateien, wie das Anrufjournal den Anruf behält (365 Tage, wenn du es unter **Einstellungen** → **Server** → **Weitere Anrufeinstellungen** → **Anrufjournal** nicht änderst). Braucht deine Abrechnung die Datensätze länger, trag die Tage unter **Datensätze behalten** ein; 0 richtet sich nach dem Journal. Eine Datei wird gelöscht, sobald alle ihre Anrufe älter sind, ein Datensatz kann also bis zu einen Tag länger bleiben als sein Anruf. Erreichen alle Dateien zusammen den **Platz für alle Dateien**, werden die ältesten früher gelöscht. Ein API-Token kann die Dateien länger behalten lassen, aber nicht früher löschen.

Ein Programm, das die Dateien abholt, darf sie jederzeit verschieben oder löschen.

## Eine TCP-Adresse {#a-tcp-address}

NeoPBX verbindet sich mit der Adresse und sendet eine Zeile je Anruf. Die Adresse kann nur ein angemeldeter Administrator ändern, ein API-Token nicht. Die Verbindung nutzt TLS, und der Server prüft das Zertifikat. Stammt das Zertifikat deines Ziels von einer eigenen Zertifizierungsstelle, füge deren Zertifikat unter **Eigene Zertifizierungsstelle (PEM)** ein.

Ohne TLS gehen Datensätze nur an den Server selbst. Mit **Unverschlüsselt an einen anderen Rechner senden** erlaubst du es auch für andere Rechner. Wer auf dem Weg mitliest, sieht dann, wer mit wem telefoniert hat.

## Wenn das Ziel nicht antwortet {#when-the-target-does-not-answer}

Anrufe werden davon nie aufgehalten. Die Datensätze warten auf dem Server, auch über einen Neustart hinweg, und gehen raus, sobald das Ziel wieder antwortet. Es warten bis zu 100.000. Darüber hinaus fallen die ältesten weg, und **Admin**, **Start** sagt, wie viele es sind. Mit **Noch einmal senden** auf der Einstellungsseite schickst du sie doch noch.

Nach einem Neustart kann ein Datensatz doppelt ankommen. Beide haben dieselbe `id`.

## Anrufe bei Hilfetelefonen {#calls-to-help-lines}

Bei einem Anruf bei einem Hilfetelefon, etwa einer Krisen- oder Beratungsnummer, steht `Help line` anstelle der Nummer, so wie die Anrufliste sie verbirgt. Niemand erfährt, welches es war. Notrufnummern bleiben sichtbar.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Du brauchst `server.config` und bestätigst vor jeder Änderung deine Identität. Änderungen stehen im [Audit-Log](/docs/administration/audit-log).

```bash
neopbx call-records update-settings --mode file --format csv --enabled
```
