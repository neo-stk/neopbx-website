---
title: Installieren und anmelden
description: Richte neopbx ein, melde dich mit einem API-Token an, wähle Ausgabeformate und verbinde einen MCP-Client.
order: 1
---

Die Kommandozeile `neopbx` nutzt dieselbe API wie die Konsole. Verwende sie mit einem [API-Token](/docs/administration/api-tokens). Die Befehlshilfe ist auf Englisch. Meldungen des Servers folgen der Sprache deines Kontos.

## Kommandozeile installieren {#install-the-command-line}

Das Docker-Image des Servers enthält `neopbx`. Um den Befehl auf dem Linux-Host einzurichten, kopiere das Serverprogramm aus deinem Container und installiere es unter dem Namen neopbx. Verwende ein Programm, das für die Architektur des Hosts gebaut wurde.

```bash
sudo docker cp neopbx-server:/usr/local/bin/neopbx-server ./neopbx
```

```bash
sudo install -m 755 ./neopbx /usr/local/bin/neopbx
```

Wenn das Serverprogramm schon auf deinem Rechner liegt, kannst du die Kommandozeile auch über seinen Unterbefehl `cli` aufrufen.

## Anmelden {#sign-in}

Erstelle ein Token in der Konsole. Ersetze im folgenden Befehl `<console-url>` samt spitzen Klammern durch die HTTPS-Adresse deiner Konsole. Füge das Token ein, wenn der Befehl danach fragt.

```bash
neopbx login --url '<console-url>'
```

Die Kommandozeile prüft das Token beim Server und speichert es mit der Adresse unter Linux in `$XDG_CONFIG_HOME/neopbx/config.json` oder `~/.config/neopbx/config.json`. Nur dein Benutzer soll die Datei lesen und schreiben können. Das gespeicherte Token gehört zur gespeicherten Adresse. Gib für einen einzelnen Befehl mit separater Token-Datei sowohl `--url` als auch `--token-file` an.

Prüfe, welches Konto und Token die Kommandozeile nutzt.

```bash
neopbx whoami
```

Entferne das lokal gespeicherte Token mit dem folgenden Befehl. Mit `--revoke` widerrufst du es auch auf dem Server.

```bash
neopbx logout
```

## Ausgabe und Listenseiten lesen {#read-output-and-list-pages}

Die Kommandozeile zeigt Listen als Tabellen und einzelne Ergebnisse als Felder mit ihren Werten. Mit `--json` erhältst du die vollständige API-Antwort als JSON.

```bash
neopbx server health --json
```

Mit `--value` gibst du ein Feld pro Zeile aus. Verwende das Flag mehrfach für Spalten, die durch Tabulatoren getrennt sind. Mit `--output` speicherst du eine Antwort in einer Datei. Bei Listen mit Seiten wählst du mit `--limit` und `--offset` eine Seite oder holst mit `--all` alle Seiten. Die [Befehlsreferenz](/docs/command-line/reference#exit-codes) listet die Exit-Codes für Skripte auf.

## MCP-Werkzeuge anbieten {#serve-mcp-tools}

Richte deinen MCP-Client so ein, dass er `neopbx` mit `mcp` als erstem Argument startet. Die Verbindung läuft über Standardein- und -ausgabe. Es gelten dieselben Verbindungseinstellungen wie bei anderen Befehlen. Gib dem Client ein eigenes Token mit den nötigen Berechtigungen.

Standardmäßig bietet der Server Lesebefehle an, deren Antworten keine Geheimnisse enthalten. `--groups` begrenzt die Gruppen, die der Client sieht. `--compact` bietet eine Befehlsliste und ein Werkzeug zum Ausführen des ausgewählten Befehls an. `--allow-writes` ergänzt Schreibbefehle. Befehle, die auf dem Server eine Aktion auslösen, brauchen zusätzlich `--allow-exec`. Für Befehle, die Geheimnisse zurückgeben, brauchst du `--allow-secrets`. Uploads sind über MCP nicht verfügbar.

Befehle zum Löschen, Auslösen von Aktionen oder Ändern von Zugriffen fragen nach deiner Zustimmung, wenn der Client das unterstützt. Ohne diese Unterstützung stehen die Befehle standardmäßig nicht zur Verfügung. Die API prüft weiterhin die Berechtigungen des Tokens.

Für einen Client über HTTP findest du den [MCP-Endpunkt in der Konsole](/docs/development/call-control#connect-a-client-over-http).
