---
title: Anrufsteuerung, Routingpunkte und MCP
description: Steuere Anrufe aus einer Anwendung, leite Anrufer über Routingpunkte und verbinde einen MCP-Client.
order: 6
---

Mit der API zur Anrufsteuerung kannst du aus einer anderen Anwendung auf Anrufe reagieren. Ein Routingpunkt gibt der Anwendung kurz Zeit zu entscheiden, wohin ein eingehender Anruf geht.

## Routingpunkt einrichten {#set-up-a-route-point}

1. Öffne **Admin** → **Einstellungen** → **Integrationen und API** → **API** und gehe zu **Routingpunkte**. Wähle **Routingpunkt hinzufügen** und gib Name, Abteilung und eine freie interne Nummer ein.
2. Lege die Wartezeit und das Ausweichziel fest. Speichere und wähle den Routingpunkt als Ziel einer eingehenden Rufnummer, einer Anrufregel, eines Sprachmenüs oder einer Weiterleitung.
3. Gib der Anwendung ein [API-Token](/docs/administration/api-tokens). Sie kann das Ereignis `route_point.call_offered` über den Ereignis-Socket oder einen [Webhook](/docs/development/webhooks) empfangen und den wartenden Anruf weiterleiten oder abweisen. Unter **API** stehen die Adressen des Servers.

Der Anrufer hört das Freizeichen, während die Anwendung entscheidet. Nach der eingestellten Wartezeit von 1 bis 300 Sekunden verwendet NeoPBX das Ausweichziel oder beendet den unbeantworteten Anruf. Hat der Anrufer bereits aufgelegt oder den Routingpunkt verlassen, liefert eine weitere Anfrage HTTP 409.

## Client über HTTP verbinden {#connect-a-client-over-http}

In der [Referenz zur Anrufsteuerung](/docs/development/api-reference/call-control) findest du den Live-Zustand, die Anrufaktionen und die Routing-Routen. Sende das Token im Authorization-Header als Bearer-Token. Über den Ereignis-Socket kommen Änderungen herein. Änderungen am Anruf sendest du über die HTTP-API.

Unterstützt dein Client das Model Context Protocol über HTTP, verwende die unter **API** angezeigte Adresse für `POST /api/mcp` und ein Bearer-Token. Die [MCP-Referenz](/docs/development/api-reference/mcp) beschreibt den Endpunkt. Bei Aufrufen der Werkzeuge gelten die Berechtigungen des Tokens.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `route.view` liest du Routingpunkte der jeweiligen Abteilungen, mit `route.edit` änderst du sie. Für die wartenden Anrufe brauchst du `call.view`, zum Weiterleiten oder Abweisen `call.control`. Bei gewöhnlichen Anrufen handelt ein Token für seine eigene Nebenstelle oder im Bereich der entsprechenden Berechtigung. Im Mehrfirmenbetrieb bleiben die Ziele eines Routingpunkts in seiner Abteilung. Der Ereignis-Socket überträgt keinen Gesprächston.

Rufe die Routingpunkte mit den [Routingpunkt-Befehlen](/docs/command-line/reference/route-points) ab.


```bash
neopbx route-points list
```
