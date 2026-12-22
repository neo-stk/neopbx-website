---
title: Berichte und geplante Exporte
description: Erstelle Anruf- und Warteschlangenberichte, lade CSV oder PDF herunter und verschicke Berichte nach Zeitplan.
order: 11
---

Berichte werten die Anrufliste für Nebenstellen, Trunks, Warteschlangen, Agenten und Ringgruppen aus. Du siehst beispielsweise Anrufzahlen, Wartezeiten, angenommene und abgebrochene Anrufe sowie Rückrufe.

![Ein Bericht mit Zeitraum, Ergebnissen und Exportaktionen](shot:docs-reports)

## Bericht erstellen und exportieren {#run-and-export-a-report}

1. Öffne **Berichte** und wähle Bericht und Zeitraum. Nutze die Filter des Berichts, etwa für eine Abteilung, Warteschlange oder Nebenstelle.
2. Unter den Zeilen steht die Gesamtsumme. Wähle **CSV exportieren** für die Tabellenkalkulation oder **PDF exportieren** zum Drucken.
3. Für regelmäßige Mails wählst du **Planen** oder unter **Geplante Berichte** die Aktion **Bericht planen**. Wähle Empfänger und Dateiformat und leg einen stündlichen, täglichen, wöchentlichen oder monatlichen Versand fest. Öffne den Zeitplan, um bisherige Läufe zu sehen.

Geplante Berichte brauchen [Mailversand](/docs/server/mail). Ein Lauf deckt die vorige Stunde, den vorherigen Tag, die vorige Woche oder den vorigen Monat ab, Tage in der Zeitzone des jeweiligen Empfängers. Ein stündlicher Bericht verschickt für eine Stunde ohne Anrufe keine Mail, geht an höchstens 10 Personen und lässt Anrufe aus, die zur vollen Stunde noch laufen. Eine Abteilung kann 5 davon haben. Verliert der Besitzer den Zugriff, fällt der Versand aus. CSV-Exporte zeigen bis zu 100.000 Zeilen und PDFs bis zu 5.000. Die Summen enthalten alle Zeilen. Die Berichte zählen Gesprächsminuten ohne Preise. Der Bericht zum Agentenstatus zählt keine Besetztzeit aus Gesprächen außerhalb der Warteschlange.

## Gesprächsqualität auswerten {#see-how-good-calls-sounded}

**Gesprächsqualität** zählt die Anrufe, die der Web-Anrufer und die Desktop- und Handy-Apps gemessen haben: wie viele gut, mittel und schlecht waren. Unter **Gruppieren nach** vergleichst du Tage, Nebenstellen, Geräte, Verbindungen (direkt oder über ein TURN-Relay) oder die Gründe. **Anrufe mit der schlechtesten Qualität** listet die Anrufe, die nicht gut waren, die schlechtesten zuerst. Tischtelefone messen nichts, deshalb fehlen ihre Anrufe hier.

## Nach Regel oder Markierung filtern {#filter-by-rule-or-tag}

**Eingehende Anrufe nach Rufnummer** gruppierst du auch nach der eingehenden Regel, die einen Anruf weitergeleitet hat, oder filterst nach einer Regel. Ältere Anrufe, bei denen der Server die Regel noch nicht gespeichert hat, haben keine. Anrufberichte filterst du außerdem nach der **Markierung**, die ein [Anrufablauf](/docs/phone-system/call-flows) vergeben hat.

Bei einem Anruf bei einem Hilfetelefon steht in jedem Bericht "Hilfetelefon" anstelle der Nummer.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Für Abteilungsberichte brauchst du `report.view` und für den Audit-Bericht zusätzlich `audit.view`. Zeitpläne verwaltest du mit `report.schedule`. Beim Versand gelten die Rechte des Kontos, das den Zeitplan zuletzt bearbeitet hat.

Erstelle mit den [Berichtsbefehlen](/docs/command-line/reference/reports) einen Bericht zu Nebenstellen. Befehle für den regelmäßigen Versand findest du unter [Berichtszeitpläne](/docs/command-line/reference/report-schedules).


```bash
neopbx reports run calls_by_extension --from 2026-12-01 --to 2026-12-07
```
