---
title: Verbindung zu Asterisk
seoTitle: Verbindung zu Asterisk prüfen - NeoPBX-Doku
description: Prüfe die Verbindung zu Asterisk, wende die Konfiguration an und sieh, wann ein Neustart nötig ist.
order: 1
---

NeoPBX schreibt die Konfiguration für Asterisk und verbindet sich auf demselben Host über das Asterisk REST Interface (ARI). Asterisk übernimmt SIP und Medien. Wenn Asterisk stoppt, bleibt die Konsole verfügbar. Der Server versucht weiter, die Verbindung herzustellen.

## Verbindung prüfen {#check-the-connection}

Öffne **System** und dann **Asterisk**. Die Seite zeigt den Zustand der Verbindung. Besteht die Verbindung, siehst du die Laufzeit, laufende Anrufe und angemeldete Geräte. Du siehst auch, wann der Server die Konfiguration zuletzt geschrieben hat und ob die Dateien auf der Festplatte dazu passen. **Asterisk ist auf diesem Server ausgeschaltet** bedeutet, dass nur die Konsole läuft, wie im Beispiel unten.

![Die Asterisk-Seite auf einem Testserver mit ausgeschaltetem Asterisk](shot:phone-system)

## Netzwerk für Anrufe ändern {#change-the-call-network}

Öffne **Einstellungen** und dann **Netzwerk**, um die SIP-Ports und den UDP-Bereich für Audio und Video einzustellen. Steht der Server hinter NAT, gib unter **Externe Adresse** die öffentliche IP-Adresse oder den Hostnamen ein. Füge unter **Lokale Netze** die CIDR-Bereiche für direkt verbundene Telefone hinzu. Gib eine IPv4-Adresse oder einen Hostnamen mit IPv4-Adresse ein. Ist eine externe Adresse gesetzt, ergänzt NeoPBX die lokalen Netze für Asterisk um seine eigenen privaten, geteilten, Loopback- und Link-Local-Adressen in IPv4. Damit kann Asterisk externen Gegenstellen die externe Adresse für den Ton ankündigen. Die Ergänzungen siehst du unter **Netzwerk**. NeoPBX erkennt die Adressen im gemeinsamen Netzwerk-Namensraum mit Asterisk. Bindest du SIP an eine bestimmte Adresse, beschränkt sich die automatische Liste auf diese Adresse. Die Standardwerte stehen unter [Ports](/docs/development/ports).

![Die Netzwerkeinstellungen für SIP, Audio und Video sowie NAT](shot:call-network)

SIP und Ton laufen über IPv4. Damit Telefone den Server auch über IPv6 erreichen, öffne **Weitere Netzwerkeinstellungen** und stelle **SIP und Ton über IPv6** auf **An** oder auf **An, wenn der Server eine öffentliche IPv6-Adresse hat**. Eine Leitung nutzt IPv6 nur, wenn ihr Host oder ihr ausgehender Proxy eine IPv6-Adresse ist. Solange `NEOPBX_SIP_BIND` SIP auf eine Adresse beschränkt, lässt sich die Einstellung nicht einschalten.

Beim Speichern schreibt NeoPBX die neue Konfiguration. Änderungen am RTP-Bereich wirken nach dem Neuladen für neue Anrufe. Änderungen an SIP-Transporten, IPv6 und NAT brauchen einen Neustart von Asterisk. Die Einstellungen für den SIP-TLS-Listener und sein Zertifikat stehen unter [Zertifikate und HTTPS](/docs/server/certificates#use-a-reverse-proxy-or-sip-over-tls).

## Konfiguration anwenden oder neu starten {#apply-or-restart}

Asterisk liest die Dateien, die NeoPBX schreibt. Lege eigene Ergänzungen im Ordner `custom/` im Asterisk-Konfigurationsverzeichnis ab. Ändert jemand eine von NeoPBX verwaltete Datei, meldet **Asterisk** die Abweichung. Wähle dort **Jetzt anwenden**, um die verwaltete Konfiguration neu zu schreiben.

Braucht eine Änderung einen Neustart, wähle **Neu starten, wenn kein Anruf läuft**, um auf den Leerlauf zu warten. **Jetzt neu starten…** fragt nach einer Bestätigung und beendet laufende Anrufe. Bei einem Neustart des NeoPBX-Servers allein läuft Asterisk weiter.
