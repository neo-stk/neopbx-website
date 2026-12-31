---
title: Medieneinstellungen für Gespräche
description: Stelle Codecs, SIP- und Medienverschlüsselung, Tastenübertragung und NAT für Geräte und Trunks ein.
order: 14
---

Die Medieneinstellungen bestimmen, welche Formate und Netzwerkoptionen NeoPBX bei Anrufen eines Geräts oder Trunks anbietet.

## Vorgaben und Ausnahmen einstellen {#set-defaults-and-overrides}

1. Öffne **Einstellungen** → **Netzwerk und Zertifikate** und klappe **Weitere Medieneinstellungen** auf. Aktiviere in der Gruppe für deinen Gerätetyp oder für Trunks die gewünschten Codecs. Mit den Pfeilen stellst du die Reihenfolge ein.
2. Stelle SRTP für den Ton, TLS für SIP und den DTMF-Modus für Tastentöne ein. Richte dich nach den Möglichkeiten deiner Telefone und Anbieter. Setze bei einem Faxadapter G.711 an die erste Stelle.
3. Lege NAT-Optionen, ICE-Server und die Ländertöne fest, die Anrufer hören. Lege bei einzelnen Geräten und Trunks nur Abweichungen von der Gruppe fest. Speichere und bestätige deine Identität.

Wenn ein Gerät oder Trunk vorgeschriebenes TLS oder SRTP nicht nutzen kann, kann NeoPBX es auf Notrufe beschränken. G.729 funktioniert nur, wenn beide Seiten es unterstützen. NeoPBX reicht den Codec durch. Das gemeinsame TURN-Geheimnis gilt für das Web-Telefon. Apps bekommen STUN. Lokale Netze und externe Adressen stehen unter [Asterisk-Netzwerk](/docs/server/asterisk#change-the-call-network).

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `server.config` liest und änderst du die serverweiten Medieneinstellungen. Beim Speichern in der Konsole bestätigst du deine Identität.

Rufe die serverweiten Einstellungen mit den [Medienbefehlen](/docs/command-line/reference/media) ab.


```bash
neopbx media settings
```
