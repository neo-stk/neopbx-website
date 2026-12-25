---
title: API-Referenz
description: Die HTTP-API von NeoPBX mit Routen, Berechtigungen, Anmeldung im Browser und Token für Skripte.
order: 3
fold: true
---

Diese Referenz beschreibt {{API_OPERATIONS}} Routen auf dem NeoPBX-Server.
Die Bereiche unten enthalten Routen für Kontozugriff, Anrufwege, laufende Anrufe, das Web-Telefon, Provisionierung und Serverbetrieb.

## Basisadresse {#base-address}

Die API verwendet dieselbe Adresse wie die Web-Konsole. Auf pbx.example.com erreichst du die Statusprüfung zum Beispiel unter `https://pbx.example.com/api/health`. Verwende das Protokoll, den Host und den Port deines Servers. Die meisten Routen
beginnen mit `/api`. Die Tabellen zeigen die vollständigen Pfade, auch für
Routen wie `/metrics` außerhalb von `/api`. Mit der [Kommandozeile](/docs/command-line/reference) kannst du viele dieser Routen aufrufen.

## JSON-Antworten {#json-responses}

Bei Erfolg verpackt der Server das Ergebnis als
`{"success": true, "data": ...}`. Wenn es keine Daten gibt, lässt er
`data` weg.

Eine Fehlermeldung hat die Form
`{"success": false, "error": "...", "code": "..."}`. Der Server schreibt
`error` in der Sprache der Anfrage. Wenn er einen `code` mitsendet,
verwende diesen festen Wert in deinem Programm.

Das [OpenAPI-Dokument](/docs/development/api-reference/system#get-api-openapi-json)
und die übersetzten Texte der Konsole liefert der Server direkt als JSON.

## Listen, Zeitangaben und IDs {#lists-times-and-ids}

Bei Routen mit Seiten gibst du mit `limit` an, wie viele Einträge du
höchstens abrufen willst. Mit `offset` gibst du an, wie viele Einträge du
überspringen willst. Für die erste Seite setzt du den Offset auf 0.
In `data` enthält `items` die Einträge der aktuellen Seite. `total`
zählt alle passenden Einträge, die du sehen darfst. Die Antwort enthält
auch die Werte für `limit` und `offset`, die der Server verwendet hat.

Zeitangaben folgen RFC 3339 in UTC mit Millisekunden und einem `Z` am
Ende, zum Beispiel `2026-12-05T14:03:05.123Z`. Wenn ein Zeitfeld leer
bleiben darf, kann es `null` enthalten. IDs von Einträgen sind
JSON-Zeichenketten. Behandle sie auch dann als Text, wenn sie nur aus
Ziffern bestehen.

## Im Browser anmelden {#sign-in-from-a-browser}

1. Lies `csrf_token` aus der Antwort auf `GET /api/auth/state`. Behalte
   die Cookies, die der Server setzt, und sende das Token im Header
   `X-CSRF-Token`.
2. Sende deinen Benutzernamen und dein Passwort an `POST /api/auth/login`.
   Wenn der Server einen zweiten Faktor verlangt, sende die Challenge
   und deinen Code an `POST /api/auth/login/second-factor`.
3. Nach der Anmeldung sendet der Browser das Sitzungs-Cookie `neopbx.sid`.
   Lies das `csrf_token` der Sitzung aus der Antwort auf
   `GET /api/console/bootstrap` und sende es bei jeder schreibenden
   Anfrage als `X-CSRF-Token`.

Die Routen für OpenID Connect findest du unter [Identitätsanbieter und Verzeichnisdienst](/docs/development/api-reference/identity). Nach der Anmeldung leitet der Anbieter den Browser zu NeoPBX zurück.

## Ein API-Token im Skript nutzen {#use-an-api-token-in-a-script}

Sende das Token im Header `Authorization: Bearer npt_...`. Ersetze
`npt_...` durch dein vollständiges Token mit Präfix. Dafür brauchst
du weder ein Sitzungs-Cookie noch ein CSRF-Token.

Ein volles Token übernimmt die aktuellen Berechtigungen des Kontos,
das es erstellt hat. Ein eingeschränktes Token nutzt nur die ausgewählten
Berechtigungen, die dieses Konto noch hat. Berechtigungen gelten in den
Abteilungen, die sie abdecken. Du kannst beide Arten auf Lesezugriff
beschränken. Der Server lehnt Schreibanfragen mit einem solchen Token ab.
Ein Token mit Lesezugriff kann sich selbst widerrufen. Zum [Erstellen von Token](/docs/administration/api-tokens) brauchst du eine Browser-Sitzung.

## Statuscodes {#status-codes}

| Status | Wann du ihn erhältst |
|---|---|
| 401 | Eine geschützte Route verlangt eine Anmeldung. Bei `session_required` gibt es keine Sitzung. `session_idle`, `session_expired` und `session_signed_out` geben an, warum sie endete. Ein abgelehntes API-Token kann `token_invalid` zurückgeben. |
| 403 | Der Server lehnt die Anfrage ab, etwa wenn dir die Berechtigung fehlt (`permission_denied`), dein CSRF-Token ungültig ist (`csrf_invalid`) oder dein Token nur lesen darf (`token_read_only`). |
| 404 | Der Eintrag fehlt oder liegt außerhalb des Bereichs, den deine Berechtigung abdeckt. |
| 429 | Du hast ein Limit für Anfragen oder Anmeldeversuche erreicht. Der Header `Retry-After` sagt dir, wann du es erneut versuchen kannst. |

<!-- api-areas -->
