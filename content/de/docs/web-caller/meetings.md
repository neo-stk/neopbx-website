---
title: Videokonferenzen
description: Richte Meetings im Browser ein, lade Gäste ein und entscheide, wer über die Lobby oder per Telefon beitreten kann.
order: 6
---

Über einen Meeting-Link sprichst du im Browser mit Kollegen oder Gästen. Teilnehmer können ihren Bildschirm teilen, den Chat nutzen oder sich telefonisch einwählen, wenn der Server dafür eingerichtet ist.

![Das Formular für ein neues Meeting in der NeoPBX-Konsole](shot:docs-meetings)

## Meeting-Dienst einschalten {#enable-the-meeting-service}

Setze für Docker `NEOPBX_MEETINGS=on` und trage `COMPOSE_PROFILES=meetings` ein. NeoPBX nutzt LiveKit für den Browser, LiveKit SIP für die Telefoneinwahl und Anrufe aus dem Meeting und LiveKit Egress für Aufzeichnungen. Für den Telefonzugang brauchst du `NEOPBX_MEETINGS_DIAL_IN=on` und das Profil `meetings-dial-in`. Für Aufzeichnungen setzt du `NEOPBX_MEETINGS_RECORDING=on` und ergänzt das Profil `meetings-recording`. Die [Installationsanleitung für Meetings](https://github.com/neo-stk/neopbx/blob/main/docs/meetings.md#the-compose-install) nennt die Dienste und Ports.

Auch bei ausgeschaltetem Dienst kannst du ein Meeting planen. Beitreten können Teilnehmer erst, wenn der Dienst läuft. Gib die LiveKit-Medienports für Browser frei, normalerweise UDP 50000 bis 50999 und TCP 7881. Für Einladungen per E-Mail brauchst du [Mailversand](/docs/server/mail) und die öffentliche Adresse der Konsole.

## Meeting planen und durchführen {#schedule-and-run-a-meeting}

1. Öffne **Meetings** und wähle **Neues Meeting**. Gib Titel und Termin ein, füge Gäste hinzu und entscheide, ob sie einen Kenncode brauchen oder in der Lobby warten. Speichere mit **Meeting anlegen**. Du kannst auch aus **Dein persönlicher Raum** heraus starten.
2. Teile den Link und Kenncode oder verschicke Einladungen aus dem Meeting. Teilnehmer öffnen den Link, prüfen Kamera und Mikrofon und wählen **Beitreten**. Ist die Lobby eingeschaltet, lässt die Moderation sie herein.
3. Im Raum lässt du über die Teilnehmerliste Personen herein, schaltest sie stumm oder entfernst sie. Die Moderation kann das Meeting sperren oder für alle beenden. Ist eine Aufnahme möglich und läuft sie, sehen Teilnehmer einen Hinweis. Ein Meeting fasst ab Werk 100 Personen, Telefone mitgezählt.

Für den Telefonzugang richtest du eine Nummer oder eingehende Regel mit dem Ziel für die Meeting-Einwahl der Abteilung ein. Hinterlege die Einwahlnummer für Einladungen. Anrufer geben die Meetingnummer und bei Bedarf den Kenncode ein. Ist die Lobby aktiv, warten sie dort. Die Aufzeichnung erzeugt eine MP4-Datei mit eigener Aufbewahrungsfrist. Sie kann kein Archivziel für Gesprächsaufzeichnungen nutzen. Fehlt das Laufwerk mit den Meeting-Aufzeichnungen, löscht NeoPBX keine davon, und die Admin-Startseite meldet, dass die Dateien fehlen. Eine Aufzeichnung, die läuft, während ihr Laufwerk verschwindet oder zurückkommt, bleibt erhalten. Liegen die Aufzeichnungen auf derselben Platte wie der Server, beendet NeoPBX eine laufende, bevor die Platte voll ist; bis dahin lässt sie sich abspielen. Kann der Aufzeichnungsdienst eine Aufzeichnung nicht schreiben, liest die Moderation im Raum, dass das Meeting nicht mehr aufgezeichnet wird und warum: Die Festplatte ist voll, der Dienst darf nicht in den Ordner schreiben oder das Laufwerk ist nicht da. Die Admin-Startseite zählt eine Woche lang Aufzeichnungen, die vorzeitig endeten, fehlgeschlagen sind oder keine Datei haben. Sicherungen enthalten Meeting-Aufzeichnungen, wenn du sie nicht weglässt. Notrufnummern und Hilfetelefone lassen sich nicht in ein Meeting rufen.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Jedes angemeldete Konto kann eigene Meetings durchführen. Mit `meeting.view` siehst du die Meetings der jeweiligen Abteilungen und mit `meeting.edit` verwaltest du sie. Wer ein Meeting organisiert, verwaltet dessen Aufzeichnungen. Für den Zugriff auf Aufnahmen der Abteilung brauchst du die entsprechende Aufzeichnungsberechtigung und Zugriff auf das Meeting. Servereinstellungen brauchen `server.config`. Erreicht ein Browser die Medienports weder über UDP noch über TCP, steht derzeit kein TURN als Ausweichweg bereit.

Rufe bevorstehende Meetings mit den [Meeting-Befehlen](/docs/command-line/reference/meetings) ab.


```bash
neopbx meetings list --upcoming true
```
