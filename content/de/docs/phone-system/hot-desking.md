---
title: Geteilte Tischtelefone
description: Teile ein Tischtelefon, damit sich Kollegen mit ihren eigenen Nebenstellen anmelden können.
order: 19
---

Beim Hot Desking nutzen mehrere Personen dasselbe Telefon. Solange jemand angemeldet ist, klingelt das Gerät für diese Person, telefoniert über ihre Nebenstelle und zeigt ihren Namen und ihre Tasten.

![Geteilte Tischtelefone und ihre Anmeldungen](shot:docs-hot-desking)

## Telefon teilen {#share-a-phone}

1. Öffne **Hot Desking** und wähle **Telefon teilen**. Wähle ein Tischtelefon, einen analogen Adapter oder ein SIP-Gerät. Lege bei Bedarf eine tägliche Abmeldezeit fest.
2. Wähle **Wer sich anmelden darf…**. Aktiviere **Darf sich an geteilten Telefonen anmelden** für die gewünschten Nebenstellen. Bitte die Personen, unter **Status und Weiterleitung** eine **PIN für geteilte Telefone** festzulegen.
3. Wähle am Telefon den Wählcode mit der eigenen Nebenstelle, etwa `*77*201`. Gib die PIN ein und drücke die Rautetaste. Zum Abmelden wählst du am angemeldeten Telefon nur `*77*`.

Du kannst andere auch in der Konsole anmelden, ohne ihre PIN: Wähle auf der Seite **Hot Desking** im Menü des Telefons **Jemanden anmelden…**. Dafür brauchst du `device.edit` in der Abteilung des Telefons und in der Abteilung der Person.

Eine Anmeldung am zweiten Telefon meldet das erste ab. Bei Notrufen gilt weiterhin die Notrufkennung des Telefons. Web-Telefone und App-Geräte lassen sich nicht teilen.

## Solange niemand angemeldet ist {#while-nobody-is-signed-in}

Ein Telefon, an dem niemand angemeldet ist, klingelt für seine eigene Nebenstelle und ruft nur Notrufnummern an. Soll es alles anrufen, was seine Nebenstelle darf, öffne auf der Seite **Hot Desking** seine **Einstellungen…** und ändere **Solange niemand angemeldet ist**. Telefone, die du vor dem Update mit dieser Einstellung geteilt hast, können weiterhin anrufen: Stelle sie dort einzeln auf **Nur Notrufe**.

## Was ein Telefon nach der Anmeldung zeigt {#what-a-phone-shows-after-a-login}

Dafür muss [NeoPBX das Telefon einrichten](/docs/server/provisioning). Es holt seine neuen Einstellungen wenige Sekunden nach jeder An- und Abmeldung.

- Die Leitung zeigt Nebenstelle und Name der Person, in ihrer Sprache.
- Die Tasten sind die ihres eigenen Tischtelefons. Hat sie keins, sind es die Favoriten aus dem Web-Telefon.
- Eine Taste heißt **Abmelden**. Solange niemand angemeldet ist, heißt sie **Anmelden**.
- Auf den Tasten bleibt nichts von der vorigen Person.

Yealink- und Grandstream-Telefone führen keine Anrufliste, solange sie geteilt sind. Andere Telefone behalten ihre, und die Seite des Telefons warnt davor: Lösche die Liste am Telefon.

Das Telefon meldet sich mit seinen eigenen Zugangsdaten bei NeoPBX an. Das Passwort einer Person hat es also nie.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Zum Teilen von Geräten brauchst du `device.edit`. Nebenstellen gibst du mit `extension.edit` für die Anmeldung frei. Sobald eine Nebenstelle freigegeben ist, kann die Person ihre PIN selbst festlegen. Im Mehrfirmenbetrieb ist die Anmeldung nur an Telefonen der eigenen Firma möglich.

Rufe die geteilten Telefone mit den [Hot-Desking-Befehlen](/docs/command-line/reference/hot-desking) ab.


```bash
neopbx hot-desking list
```
