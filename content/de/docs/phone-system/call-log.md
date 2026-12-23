---
title: Anrufliste und laufende Anrufe
description: Finde frühere Anrufe, lies ihren Verlauf, exportiere eine CSV-Datei und sieh laufende Gespräche.
order: 14
---

Öffne die **Anrufliste**, um Anrufe deiner Nebenstelle zu sehen. Wenn du Anrufe von Abteilungen einsehen darfst, erscheinen auch deren Anrufe.

![Die Anrufliste zeigt Anrufer, Anrufrichtungen und Ergebnisse](shot:calling-log)

## Einen früheren Anruf finden {#find-a-past-call}

Filtere nach Nummer, Datum, Anrufrichtung oder Ergebnis. Je nach Zugriff kannst du zusätzlich nach Nebenstelle, Abteilung oder Trunk filtern. Öffne eine Zeile, um Beginn, Klingeln, Annahme und Ende des Anrufs zu sehen. Der Verlauf zeigt beteiligte Geräte und Trunks sowie Schritte wie Warteschlange, Halten oder Weiterverbinden.

Wähle **CSV exportieren**, um die gefilterte Liste zu speichern. Der Export kann bis zu 100.000 Anrufe enthalten.

Anrufe bleiben 365 Tage in der Liste. Das änderst du unter **Einstellungen**, **Telefonie**, **Weitere Anrufeinstellungen** mit **Anrufe aufbewahren (Tage)**; 0 behält jeden Anruf. Weniger Tage löschen ältere Anrufe endgültig, deshalb fragt NeoPBX nach deinem Passwort. Ein API-Token kann die Tage nur erhöhen.

## Laufende Anrufe sehen {#see-calls-in-progress}

Öffne **Laufende Anrufe**, wenn dein Konto Zugriff hat. Du siehst, wer anruft, wer abhebt und ob der Anruf aufgebaut wird, klingelt, läuft oder gehalten wird. Die Liste aktualisiert sich bei Änderungen. Sind Live-Aktualisierungen pausiert, bleibt die Liste stehen, bis du die neuen Einträge lädst oder die Aktualisierungen fortsetzt.

Wenn du Anrufe steuern darfst, öffne das Menü einer Zeile und wähle **Anruf beenden…**. Nach der Bestätigung endet das Gespräch für alle Beteiligten. NeoPBX hält die Aktion im Prüfprotokoll fest.

Audiodateien findest du unter [Gesprächsaufzeichnung](/docs/phone-system/recording). Summen über Anrufe, Warteschlangen oder Agenten findest du unter [Berichte](/docs/administration/reports).
