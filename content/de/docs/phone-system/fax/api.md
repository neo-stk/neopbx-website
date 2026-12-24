---
title: Fax über API und Kommandozeile
description: Faxe aus Skripten senden und verfolgen: die Routen, die Schritte eines Faxes, Live-Ereignisse, Webhooks, die Kommandozeile und MCP.
order: 5
---

Alles, was die Konsole mit Faxen tut, können Skripte über die HTTP-API, die Kommandozeile `neopbx` und ihren MCP-Server. Sie teilen ein Modell dafür, wie weit ein Fax ist.

## Ein Fax senden und verfolgen {#send-a-fax-and-follow-it}

Sende ein PDF aus deinem eigenen Postfach. Ersetz Nummer und Datei durch deine. Die Antwort nennt die ID des Faxes.

```bash
neopbx fax send --number 03023125417 --file offer.pdf
```

Verfolge es bis zum Ende, mit dieser ID für `<fax-id>`:

```bash
neopbx fax show <fax-id> --follow
```

`--follow` schreibt bei jeder Änderung eine Zeile und endet mit 0, wenn das Fax raus ist, oder mit 1, wenn es gescheitert ist oder abgebrochen wurde. `neopbx fax preview` zeigt die Seiten und prüft die Nummer, ohne zu senden. `neopbx fax cancel` hält ein Fax bei jedem Schritt vor seiner letzten Seite an; `neopbx fax retry` sendet ein gescheitertes oder abgebrochenes Fax erneut.

Lass alle Nummern einer Person Faxe in ihr eigenes Postfach annehmen. `<person-id>` ist die ID, die `neopbx users list` zeigt:

```bash
neopbx users fax-on <person-id>
```

Oder lass eine Nummer Faxe in das Postfach annehmen, das der Server wählt. `<number-id>` ist die ID, die `neopbx dids list` zeigt:

```bash
neopbx fax detection-set <number-id>
```

Die [Fax-Befehle](/docs/command-line/reference/fax) nennen jeden Befehl und jede Option. Der MCP-Server (`neopbx mcp`) bietet dieselben Befehle als Werkzeuge an, außer `fax send`, weil kein Werkzeug lokale Dateien liest; siehe [MCP-Werkzeuge anbieten](/docs/command-line/use-the-cli#serve-mcp-tools).

## Schritte {#stages}

Jedes Fax, gesendet oder empfangen, trägt dieselben Felder in der API, den Live-Ereignissen, Webhooks, der Kommandozeile und MCP:

| `stage` | Wann |
|---|---|
| `queued` | Ein Fax wartet auf seinen ersten Versuch oder wurde erneut gesendet |
| `retry_wait` | Ein Versuch scheiterte an `error`; der nächste beginnt um `next_attempt_at` |
| `dialling` | Sein Anruf klingelt |
| `connected` | Die Faxgeräte einigen sich, wie sie senden |
| `sending`, `receiving` | Seiten gehen durch: `page` ist die aktuelle Seite, `pages_done` die Seiten davor |
| `done` | Ganz gesendet oder empfangen; ein empfangenes Fax mit fehlenden Seiten hat `error` `incomplete` |
| `failed` | Es endete ohne Fax; `error` sagt warum |
| `cancelled` | Jemand hat es angehalten; `pages_done` ging vorher raus |

Während eine Seite durchgeht, sagt `page_elapsed_ms`, wie lange sie beim Antworten schon läuft, `page_estimate_ms`, wie lange sie insgesamt braucht, und `left_ms`, wie lange ein gesendetes Fax noch etwa dauert. Das sind Schätzungen: Fertig ist eine Seite erst, wenn `pages_done` sie zählt. Jeder Wert ist 0, wenn er nicht bekannt ist.

Ein Fax hat außerdem `pages`, `rate_bps`, `t38`, `ecm`, `attempts`, `max_attempts` und `detail` mit den eigenen Worten von Asterisk für den Support. Die Codes von `error` und was du bei jedem tun kannst, stehen unter [Probleme mit Faxen](/docs/phone-system/fax/problems). Ein empfangenes Fax erscheint erst ab seiner ersten Seite: Ein Anruf, der nur wie ein Fax klang, wird nie eins.

## Live-Ereignisse und Webhooks {#live-events-and-webhooks}

Der Ereignis-Socket der Konsole sendet `fax.changed` bei jeder Änderung eines Faxes: ein neuer Schritt, eine Seite, ein neuer Versuch, sein Ende, und wenn es gelesen oder gelöscht wird. Ein laufendes Fax sendet höchstens eine Nachricht pro Sekunde. Sie erreicht die Leute, die das Postfach des Faxes lesen, und `fax.view` in seiner Abteilung. Solange der Anruf des Faxes läuft, trägt `call.fax` den Anruf mit Seite und Geschwindigkeit.

[Webhooks](/docs/development/webhooks) bekommen das Fax so, wie die API es liefert:

| Ereignis | Wann |
|---|---|
| `fax.progress` | Bei jedem neuen Schritt |
| `fax.page` | Zu Beginn jeder Seite, wenn du es abonnierst |
| `fax.received`, `fax.sent`, `fax.failed`, `fax.cancelled` | Am Ende |

## Faxanrufe {#fax-calls}

Ein Anruf, der zum Fax wurde, hat `kind` `fax` in den laufenden Anrufen, den eigenen Anrufen einer Person und der Anrufliste (`call.record`), mit dem Postfach. Die Anrufberichte zählen ihn in ihrer Spalte `faxes`, nie als angenommenen oder verpassten Sprachanruf. Ein Anruf, der nur wie ein Fax klang, hat `kind` `voice` und `missed_as_fax: true`.

## Routen {#routes}

| Route | Was sie tut |
|---|---|
| `GET /api/faxes`, `GET /api/faxes/<id>` | Faxe mit ihrem Schritt; `mine=true` nennt nur die Postfächer, die du selbst liest |
| `POST /api/faxes` | Ein Fax senden: ein Multipart-Formular mit `number` und einem oder mehreren `file`-Teilen, `box_id` wahlweise |
| `POST /api/faxes/preview` | Die Seiten, wie der Empfänger sie bekommt, mit denselben Ablehnungen wie beim Senden |
| `POST /api/faxes/<id>/cancel`, `/retry` | Ein Fax anhalten oder erneut senden |
| `GET /api/faxes/<id>/document`, `/pages/<page>` | Das PDF oder eine Seite als PNG |
| `POST /api/faxes/<id>/read`, `/unread`, `/forward` | Als gelesen oder ungelesen markieren, das Fax als PDF mailen |
| `GET/PUT/DELETE /api/fax/detection/<number-id>` | Eine Nummer, die Faxe annimmt |
| `GET/PUT/DELETE /api/fax/detection/lines/<line-id>` | Eine Leitung, die Faxe für nicht eingetragene Nummern annimmt |
| `GET/PUT/DELETE /api/users/<id>/fax` | Alle Nummern einer Person auf einmal |
| `POST /api/calls/<id>/fax` | Den eigenen angenommenen Anruf als Fax annehmen |
| `GET/PATCH /api/fax/settings` | Die [Faxeinstellungen](/docs/phone-system/fax/settings) |

Die [API-Referenz](/docs/development/api-reference/fax) nennt jede Route mit ihren Feldern.
