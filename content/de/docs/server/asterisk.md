---
title: Verbindung zu Asterisk
seoTitle: Verbindung zu Asterisk prüfen - NeoPBX-Doku
description: Prüfe die Verbindung zu Asterisk, wende die Konfiguration an und sieh, wann ein Neustart nötig ist.
order: 1
---

NeoPBX schreibt die Konfiguration für Asterisk und verbindet sich auf demselben Host über das Asterisk REST Interface (ARI). Asterisk übernimmt SIP und Medien. Wenn Asterisk stoppt, bleibt die Konsole verfügbar. Der Server versucht weiter, die Verbindung herzustellen.

## Verbindung prüfen {#check-the-connection}

Öffne **Admin** → **Einstellungen** → **Netzwerk und Zertifikate** → **Telefon-Engine**. Die Seite zeigt den Zustand der Verbindung. Besteht die Verbindung, siehst du die Laufzeit, laufende Anrufe und angemeldete Geräte. Du siehst auch, wann der Server die Konfiguration zuletzt geschrieben hat und ob die Dateien auf der Festplatte dazu passen. **Asterisk ist auf diesem Server ausgeschaltet** bedeutet, dass nur die Konsole läuft, wie im Beispiel unten.

![Die Asterisk-Seite auf einem Testserver mit ausgeschaltetem Asterisk](shot:phone-system)

## Netzwerk für Anrufe ändern {#change-the-call-network}

Öffne **Admin** → **Einstellungen** → **Netzwerk und Zertifikate**, um die SIP-Ports und den UDP-Bereich für Audio und Video einzustellen. Steht der Server hinter NAT, lies [Hinter einem Router](#behind-a-router). Ist eine externe Adresse gesetzt, ergänzt NeoPBX die lokalen Netze für Asterisk um seine eigenen privaten, geteilten, Loopback- und Link-Local-Adressen in IPv4. Damit kann Asterisk externen Gegenstellen die externe Adresse für den Ton ankündigen. Die Ergänzungen siehst du auf derselben Seite. NeoPBX erkennt die Adressen im gemeinsamen Netzwerk-Namensraum mit Asterisk. Bindest du SIP an eine bestimmte Adresse, beschränkt sich die automatische Liste auf diese Adresse. Die Standardwerte stehen unter [Ports](/docs/development/ports).

![Die Netzwerkeinstellungen für IPv6 und Telefone außerhalb des Büros](shot:call-network)

SIP und Ton laufen über IPv4. Damit Telefone den Server auch über IPv6 erreichen, öffne **Weitere Netzwerkeinstellungen** und stelle **SIP und Ton über IPv6** auf **An** oder auf **An, wenn der Server eine öffentliche IPv6-Adresse hat**. Leitungen bleiben bei IPv4, solange ihr Anbieter kein IPv6 braucht. Mehr dazu steht unter [IPv4 oder IPv6](/docs/phone-system/trunks#ipv4-or-ipv6). Solange `NEOPBX_SIP_BIND` SIP auf eine Adresse beschränkt, lässt sich die Einstellung nicht einschalten.

Beim Speichern schreibt NeoPBX die neue Konfiguration. Änderungen am RTP-Bereich wirken nach dem Neuladen für neue Anrufe. Die externe Adresse und die lokalen Netze wirken sofort. Änderungen an den SIP-Ports und an IPv6 brauchen einen Neustart von Asterisk. Die Einstellungen für den SIP-TLS-Listener und sein Zertifikat stehen unter [Zertifikate und HTTPS](/docs/server/certificates#use-a-reverse-proxy-or-sip-over-tls).

## Hinter einem Router {#behind-a-router}

Ein Server im Büro hat meist eine private Adresse, und der Router hat die öffentliche. NeoPBX muss Anbietern und Telefonen außerhalb die öffentliche Adresse nennen. Sonst schicken sie den Ton an eine Adresse, die sie nicht erreichen, und Anrufe bleiben stumm.

1. Leite die SIP-Ports und den UDP-Bereich für Audio und Video vom Router an den Server weiter. Sie stehen unter [Ports](/docs/development/ports).
2. Öffne **Admin** → **Einstellungen** → **Netzwerk und Zertifikate** und **Weitere Netzwerkeinstellungen**. Trag unter **Externe Adresse** die öffentliche IPv4-Adresse des Routers ein. Wechselt deine öffentliche Adresse, trag einen Hostnamen ein, den dein Router aktuell hält. NeoPBX schlägt den Namen jede Minute nach. Gibt der Name keine Antwort oder führt er zu einer privaten Adresse, behalten Anrufe die letzte Adresse, auch nach einem Neustart. Nach einer neuen Adresse melden sich deine Leitungen neu an.
3. Füge unter **Lokale Netze** die Netze deiner Telefone hinzu, zum Beispiel `192.168.7.0/24`. Telefone dort bekommen die private Adresse des Servers. Füge auch Netze hinzu, die über ein VPN verbunden sind.
4. Speichere.

Ein Server mit eigener öffentlicher Adresse braucht keine externe Adresse.

Die **Startseite** der Verwaltung meldet **Anrufe haben möglicherweise keinen Ton** oder **Anrufe nach draußen werden abgelehnt**, wenn diese Einstellungen nicht passen:

| Was dort steht | Was zu tun ist |
|---|---|
| Die externe Adresse führt zu keiner IPv4-Adresse | Korrigiere den Hostnamen oder trag die IP-Adresse ein |
| Die externe Adresse ist eine private Adresse | Trag die öffentliche Adresse des Routers ein, nicht die des Servers |
| Anbieter sehen diesen Server unter einer anderen Adresse | Trag diese Adresse als externe Adresse ein |
| Die lokalen Netze enthalten die Adresse des Anbieters | Entferne dieses Netz, zum Beispiel `0.0.0.0/0` |
| Es ist keine externe Adresse eingetragen | Trag die öffentliche Adresse des Routers ein oder einen Hostnamen, den der Router aktuell hält |
| Die externe Adresse hat keine IPv4-Adresse, deshalb werden Anrufe abgelehnt | Korrigiere den Hostnamen oder trag die IP-Adresse ein |
| Telefone bekommen die externe Adresse genannt | Nimm das Netz der Telefone in die lokalen Netze auf |

NeoPBX lehnt Anrufe nach draußen nur ab, wenn es für den Hostnamen noch nie eine Adresse bekommen hat. Der Anbieter würde den Ton sonst an eine private Adresse schicken. Interne Anrufe funktionieren, und Notrufe gehen weiter raus, haben aber vielleicht keinen Ton.

Hinter einem Router kann der Server seine öffentliche Adresse nicht selbst sehen. Öffne die Leitung und wähle **Verbindung testen**: Der Test fragt deinen Anbieter, unter welcher Adresse er den Server sieht, und vergleicht sie mit der externen Adresse. NeoPBX fragt keinen anderen Dienst und ändert die Einstellung nicht.

## Konfiguration anwenden oder neu starten {#apply-or-restart}

Asterisk liest die Dateien, die NeoPBX schreibt. Lege eigene Ergänzungen im Ordner `custom/` im Asterisk-Konfigurationsverzeichnis ab. Ändert jemand eine von NeoPBX verwaltete Datei, meldet **Asterisk** die Abweichung. Wähle dort **Jetzt anwenden**, um die verwaltete Konfiguration neu zu schreiben.

Braucht eine Änderung einen Neustart, wähle **Neu starten, wenn kein Anruf läuft**, um auf den Leerlauf zu warten. **Jetzt neu starten…** fragt nach einer Bestätigung und beendet laufende Anrufe. Bei einem Neustart des NeoPBX-Servers allein läuft Asterisk weiter.
