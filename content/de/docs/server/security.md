---
title: Angriffsschutz und Adresslisten
description: Steuere den Zugriff nach Adresse und setze Grenzen für fehlgeschlagene Anmeldungen, SIP-Registrierungen und externe Anrufe.
order: 13
---

Über die Adressliste erlaubst du vertrauenswürdige Netze oder sperrst Adressen, von denen Missbrauch ausgeht. Automatische Sperren greifen nach wiederholt fehlgeschlagenen Anmeldungen und SIP-Registrierungen.

## Adressen und automatische Sperren einstellen {#set-addresses-and-automatic-blocks}

1. Öffne **Sicherheit** und dann **Adressen**. Wähle **Adresse hinzufügen**, gib eine IP-Adresse oder einen CIDR-Bereich ein und erlaube oder sperre den Zugriff. Bei vorübergehenden Einträgen setzt du ein Ablaufdatum.
2. Prüfe eine Adresse gegen die Liste, um den zutreffenden Eintrag zu sehen. Wenn du nur eine Quelle sperren willst, nimm deren einzelne Adresse.
3. Lege unter **Automatische Sperren** die Grenzwerte und die Sperrdauer für Konsole und SIP fest. Unter **Ereignisse** siehst du die Sperren. Unter **Feeds** kannst du eine Adressliste hinterlegen, die regelmäßig abgerufen wird.

Um viele Einträge auf einmal zu entfernen, hakst du sie an und wählst **Entfernen…**. Willst du eine Art von Sperren ganz aufräumen, etwa falsche SIP-Passwörter, wählst du sie als Quelle und dann **Alle entfernen**. NeoPBX lehnt ab, was dich selbst aussperren würde.

Der Server prüft die Quelladresse des Konsolen- und SIP-Verkehrs, den er verarbeitet. Wenn du einen Reverse-Proxy einsetzt, hinterlege [vertrauenswürdige Proxys](/docs/server/settings#listener-storage-and-console), damit die Konsole die tatsächliche Clientadresse erkennt. Erlaubte Adressen haben Vorrang vor gesperrten. NeoPBX verhindert, dass du deine aktuelle Adresse aussperrst. Laufende Gespräche können weitergehen. Den Medienverkehr schützt weiterhin deine Netzwerk-Firewall.

## Was eine automatische Sperre abschaltet {#what-an-automatic-block-shuts-off}

| Grund | Was gesperrt ist | Was weitergeht |
|---|---|---|
| Fehlgeschlagene SIP-Anfragen | SIP von dieser Adresse | Konsole, Web-Telefon und Apps |
| Fehlgeschlagene Anmeldungen | SIP und jede neue Anmeldung von dieser Adresse | Konsole, Web-Telefon und Apps für alle, die dort schon angemeldet sind |

Ein Eintrag, den du oder ein Feed angelegt hat, sperrt SIP, Konsole, Web-Telefon und Apps, auch für alle, die dort angemeldet sind.

- Fehlgeschlagene SIP-Anfragen zählen nur über TCP und TLS. Über UDP sperren sie niemanden und stehen unter **Ereignisse** als **Absender nicht belegt**. Willst du eine solche Adresse sperren, trage sie von Hand ein oder nimm einen Feed.
- Die Adressen deiner Leitungen, registrierter Telefone und der Gateways von Standorten werden nie automatisch gesperrt.
- Wer an einer gesperrten Adresse als Administrator angemeldet ist, kann den Eintrag dort entfernen und gibt dafür das eigene Passwort noch einmal ein.

Ein Telefon, das sich im letzten Tag nicht von einer gesperrten Adresse registriert hat, kann von dort nicht anrufen, auch keinen Notruf. Entferne den Eintrag, um es durchzulassen.

## SIP-Anfragen begrenzen {#limit-sip-requests}

NeoPBX zählt die SIP-Anfragen jeder Adresse und jedes Telefons, bevor es ein Passwort prüft. Beide Grenzen stellst du unter **Automatische Sperren** ein. Ohne Änderung sind es 30 Anfragen pro Sekunde für ein Telefon und 100 für eine Adresse. Auf einmal darf so viel kommen wie sonst in zehn Sekunden, damit ein Büro alle Telefone gleichzeitig starten kann. Mit 0 schaltest du eine Grenze aus. Weniger als 10 pro Telefon und 20 pro Adresse lehnt NeoPBX ab, weil ein Büro sonst nach einem Ausfall sehr lange braucht, bis es wieder erreichbar ist.

- Was über einer Grenze liegt, wird ausgelassen. Das Telefon versucht es von selbst noch einmal, und niemand wird gesperrt.
- Notrufe sind nie begrenzt, auch nicht von einem Telefon, das zu viel gesendet hat.
- Ein defektes Telefon verbraucht nur seine eigene Grenze. Die anderen Telefone an derselben Adresse funktionieren weiter.
- Telefone, die neu starten oder über einen neuen Port kommen, melden sich in wenigen Sekunden wieder an, auch während ihre Adresse über der Grenze liegt. Ein Fünftel der Grenze einer Adresse bleibt für Telefone frei, die sich in den letzten 24 Stunden von dort angemeldet haben. Dafür brauchst du das Asterisk-Image derselben Version. Läuft ein älteres, steht das auf der **Startseite**.
- Die Adressen deiner Leitungen und Brücken sind nie begrenzt. Für Webtelefone, Telefone hinter dem Gateway eines Standorts und erlaubte Adressen gilt nur die Grenze pro Telefon.

Bleibt ein Telefon oder eine Adresse eine Minute lang über einer Grenze, steht sie auf der **Startseite**. Die Sicherheitsereignisse und das Ereignisprotokoll behalten einen Eintrag mit der Adresse.

## Externe Anrufe begrenzen {#limit-outside-calls}

Öffne **Anrufgrenzen** und setze Grenzen für den Server oder einzelne Abteilungen. Ist eine Grenze erreicht, kann NeoPBX neue externe Anrufe ablehnen. Notrufe sind ausgenommen. Unter **Passwörter** findest du die Passwortregeln und markierte Konten.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Diese Einstellungen kannst du mit `server.config` öffnen und ändern. Vor Änderungen bittet die Konsole dich, deine Identität erneut zu bestätigen.

Rufe die gesperrten Adressen mit den [Sicherheitsbefehlen](/docs/command-line/reference/security) ab.


```bash
neopbx security list --action block
```
