---
title: Ereignisprotokoll
description: Finde Warnungen und Fehler des Servers, exportiere gefilterte Ereignisse und stelle die Aufbewahrung ein.
order: 12
---

Das Ereignisprotokoll zeigt Vorgänge auf dem Server, etwa Änderungen der Asterisk-Verbindung und fehlgeschlagene Hintergrundaufgaben. Aktionen von Personen und Konten findest du im [Audit-Log](/docs/administration/audit-log).

## Ereignisse finden und exportieren {#find-and-export-events}

1. Öffne **Ereignisprotokoll**. Filtere nach Stufe, Quelle, einem Suchbegriff oder dem Zeitraum.
2. Wähle **CSV exportieren**, um die passenden Ereignisse zu speichern.
3. Unter **Aufbewahrung** änderst du, wie lange der Server die Protokolle behält. Zum Löschen wählst du **Ereignisprotokoll leeren…** und bestätigst die Aktion und deine Identität.

Hier findest du Ereignisse des Servers. Die einzelnen Schritte eines Gesprächs siehst du in seinem [Eintrag in der Anrufliste](/docs/phone-system/call-log). Das Ereignisprotokoll verschickt keine Warnungen per Mail.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Zum Ansehen und Exportieren brauchst du `log.view`. Mit `server.config` löschst du Ereignisse und änderst die Aufbewahrung. Ein API-Token kann weder Ereignisse löschen noch die Aufbewahrung verkürzen.

Rufe Fehler mit den [Befehlen fürs Ereignisprotokoll](/docs/command-line/reference/event-log) ab.


```bash
neopbx event-log list --level error
```
