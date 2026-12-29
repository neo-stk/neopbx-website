---
title: Audit-Log
seoTitle: Audit-Log in der Konsole - NeoPBX-Doku
description: Finde Änderungen und Anmeldeereignisse und prüfe, wer wann was getan hat.
order: 7
---

Öffne **Admin** → **Einstellungen** → **Protokolle** → **Audit-Log**. Dort siehst du, was wann passiert ist und wer es getan hat. Die Tabelle zeigt für jeden Eintrag Zeit, Person, Aktion, Ziel und den Weg, etwa Konsole, API-Token oder Server-Kommandozeile.

![Die Tabelle des Audit-Logs mit Filtern für Bereich und Datum](shot:audit-log)

## Einen Eintrag finden {#find-an-entry}

Filtere nach **Bereich** oder gib einen Zeitraum ein. Öffne einen Eintrag, um die Details und, falls vorhanden, die Quelladresse zu sehen. War ein Administrator als anderes Konto angemeldet, kann der Eintrag beide Konten nennen. Mit **Einträge im Prüfprotokoll** im Aktionsmenü eines Benutzers öffnest du das Protokoll für dieses Konto.

## Zugriff und Aufbewahrung {#access-and-retention}

Eine Systemrolle mit der Berechtigung für das Audit-Log kann alle Einträge sehen. Eine Abteilungsrolle mit dieser Berechtigung sieht nur Einträge aus ihren Abteilungen. NeoPBX bewahrt die Einträge 365 Tage auf. Details mit Feldnamen für Geheimnisse wie Passwörter, Token oder Schlüssel macht NeoPBX unkenntlich.
