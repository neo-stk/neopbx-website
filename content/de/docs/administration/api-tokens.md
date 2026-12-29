---
title: API-Token
seoTitle: API-Token erstellen und widerrufen - NeoPBX-Doku
description: Erstelle ein Token für ein Skript oder die Kommandozeile, wähle seine Rechte und widerrufe es, wenn du es nicht mehr brauchst.
order: 6
---

Mit einem API-Token kann ein Skript oder die Kommandozeile NeoPBX mit den Rechten deines Kontos nutzen. Öffne **Admin** → **Einstellungen** → **Integrationen und API** → **API-Tokens**, um deine Token zu sehen. Um diese Liste in der Konsole zu sehen und ein Token zu erstellen, brauchst du eine Browser-Sitzung und `token.create`.

## Ein Token erstellen {#create-a-token}

Wähle **Neues Token** und gib ihm einen Namen, an dem du seinen Einsatz erkennst.

![Das Formular für ein neues Token vor dem Erstellen](shot:api-token)

Wähle **Alle meine Berechtigungen**, damit das Token den aktuellen Rechten deines Kontos folgt. Mit **Ausgewählte Berechtigungen** begrenzt du es auf ausgewählte Rechte, die du selbst hast. Verliert dein Konto ein Recht, verliert das Token es ebenfalls. Es gelten weiterhin die Rechte deiner Abteilungen und dein Panelzugriff.

Lege fest, wann das Token endet. Aktiviere **Nur lesen** für Aufgaben, die nur Daten abrufen. Wähle **Token erstellen** und kopiere das Token, wenn es erscheint. Die Konsole zeigt den vollständigen Wert einmal. Bewahre ihn so auf, dass nur das Skript oder die Person, die ihn nutzt, ihn lesen kann.

## Ein Token verwenden oder widerrufen {#use-or-revoke-a-token}

Sende das Token im HTTP-Header Authorization als Bearer-Token. Verwende den ganzen Wert mit dem Präfix `npt_`. Die [API-Referenz](/docs/development/api-reference#use-an-api-token-in-a-script) beschreibt die Anmeldung. Die [Anleitung zur Kommandozeile](/docs/command-line/use-the-cli#sign-in) zeigt, wie du das Token lokal speicherst.

Um ein Token vorzeitig zu beenden, öffne das Menü seiner Zeile und wähle **Widerrufen…**. Ohne `token.create` blendet die Konsole die Token-Liste aus; eine normale angemeldete Sitzung kann ihre eigenen Token weiterhin über die API auflisten und widerrufen. Ein API-Token ohne `token.create` kann nur sich selbst auflisten und widerrufen (auch ein reines Lesetoken kann sich selbst widerrufen). Eine Systemrolle mit `token.manage` kann auch Token anderer Konten sehen und widerrufen.
