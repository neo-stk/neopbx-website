---
title: Entfernte Standorte
description: Verbinde die Tischtelefone eines anderen Büros über ein kleines Gateway, ohne Portweiterleitung.
order: 17
icon: lan
---

Ein entfernter Standort ist ein Büro, dessen Tischtelefone NeoPBX über ein kleines Gateway im Büronetz erreichen. Das Gateway baut eine einzige Verbindung zu deinem Server auf. Das Büro braucht deshalb keine Portweiterleitung und keine öffentliche Adresse. Es läuft unter Linux mit `systemd` auf `amd64`, `arm64` oder `armv7`, zum Beispiel unter Debian 12 oder 13, Ubuntu 22.04 oder 24.04 oder Raspberry Pi OS auf einem Raspberry Pi 3B oder neuer.

## Standort und Gateway hinzufügen {#add-a-site-and-its-gateway}

1. Öffne **Leitungen** → **Standorte und Verbindungen** und wähle **Standort hinzufügen**. Lege das Land für Notrufnummern und Töne fest.
2. Wähle auf der Seite des Standorts **Gateway koppeln**. NeoPBX zeigt eine Zeile, die das Gateway installiert und koppelt. Der Code darin gilt einmal und 24 Stunden lang.
3. Führe diese Zeile auf dem Rechner im Büro aus.
4. Wähle die Geräte des Standorts. Das Gateway leitet nur Anfragen dieser Geräte weiter.

## Telefone verbinden {#connect-the-phones}

Telefone melden sich an der Adresse des Gateways auf dessen **SIP-Port** an, über UDP oder TCP. Ohne Änderung ist das 5060. SIP über TLS zwischen Telefonen und Gateway gibt es noch nicht. Stelle ein solches Telefon auf TCP.

Bricht die Verbindung eines Telefons mit TCP während eines Gesprächs ab, läuft der Ton weiter. Sobald das Telefon wieder verbunden ist, führt es das Gespräch fort.

## Die Verbindung zum Server {#the-connection-to-the-server}

Das Gateway verbindet sich über TLS, auf dem UDP-Port 443 oder, wo UDP gesperrt ist, auf dem Port der Webkonsole. Es prüft das Zertifikat des Servers gegen die Zertifizierungsstellen seines Systems und den Namen des Servers oder gegen das Zertifikat, mit dem es gekoppelt wurde. Diese Prüfung lässt sich nicht abschalten. Lehnt das Gateway ein Zertifikat ab, zeigt `neopbx-sbc status` den Grund.

Nach einem Abbruch verbindet sich das Gateway von selbst neu. Gespräche laufen weiter, wenn es innerhalb von zwei Minuten zurück ist. Solange die Verbindung fehlt, können die Telefone am Standort niemanden anrufen, auch nicht den Notruf. Gib dem Standort [eine eigene Leitung dafür](#emergency-calls-without-the-server) oder halte dort ein Mobiltelefon bereit.

Startet der Server neu, ist ein Standort etwa eine Sekunde nach dem Server wieder da, und seine Telefone klingeln sofort. Gespräche bleiben bestehen. Ein paar Sekunden ist es still, dann hören sich beide Seiten wieder. Fällt der Server ohne sauberes Beenden aus, etwa bei einem Stromausfall, kann es an einem Standort ohne eigene Leitung bis zu rund 30 Sekunden dauern, bis ein Telefon meldet, dass ein Anruf nicht durchgeht. Leg auf und wähl neu, bis es klappt.

## Notrufe ohne den Server {#emergency-calls-without-the-server}

Ein Standort kann eine eigene Leitung für Notrufe haben. Solange das Gateway den Server nicht erreicht, ruft es die Notrufnummern über diese Leitung an. Andere Nummern gehen erst wieder, wenn der Server zurück ist.

Die Leitung hängt an einem Gerät im Netz des Standorts, das Anrufe über SIP mit UDP annimmt, zum Beispiel an einem Analogadapter, einem Mobilfunk-Gateway oder dem Router des Büros. Ein SIP-Anbieter im Internet geht hier nicht, weil am Standort auch das Internet ausgefallen sein kann.

1. Gib dem Gerät eine feste IP-Adresse und lass es Anrufe vom Gateway annehmen. Verlangt es ein Passwort, lege dort ein Konto an, das nur dafür da ist. Das Passwort wird auch auf dem Rechner des Gateways gespeichert. Geht dieser Rechner verloren oder wird er gestohlen, ändere das Passwort am Gerät.
2. Öffne die Seite des Standorts, wähle **Leitung hinzufügen** unter **Eigene Leitung für Notrufe** und gib die Adresse des Geräts ein. Braucht es ein Passwort, wähle **Das Gerät verlangt ein Passwort** und gib Benutzername und Passwort ein. Den SIP-Port und die Zahl der gleichzeitigen Anrufe findest du unter **Weitere Einstellungen**.
3. Wähle **Testanruf** und gib die Nummer eines Telefons neben dir ein. Wenn du abnimmst, hörst du einen Ton. Notrufnummern werden nie zum Test angerufen. Ein Standort macht höchstens 10 Testanrufe in 24 Stunden.
4. Sag den Leuten am Standort, dass nur Notrufe gehen, solange der Server weg ist.

Die Seite des Standorts zeigt, ob das Gerät antwortet, und die Admin-Startseite warnt dich, wenn nicht. Einen Notruf versucht das Gateway auch dann über die Leitung.

Wie schnell ein Notruf über die Leitung geht, hängt davon ab, warum der Server fehlt:

| Der Server | Der Notruf geht über die Leitung |
|---|---|
| wurde beendet oder startet neu | sofort |
| hat die Verbindung zum Gateway verloren | nach 2 Sekunden |
| antwortet nicht mehr | nach 8 Sekunden |

- Im letzten Fall bekommt der Notruf vielleicht einen zweiten Anruf, in dem niemand spricht, weil auch der Server den Anruf aufgebaut haben kann.
- Ist die Leitung besetzt oder nimmt sie den Anruf nicht an, wartet er auf den Server wie ohne eigene Leitung. Kommt der Server nicht rechtzeitig zurück, meldet das Telefon, dass der Anruf nicht durchgeht.
- Ein Anruf, der über die Leitung klingelt, bleibt dort, auch wenn der Server zurückkommt.
- Jedes Telefon im eigenen Netz des Gateways kann den Notruf über die Leitung anrufen, weil das Gateway das Passwort eines Telefons ohne den Server nicht prüfen kann.
- An einem Standort in einem anderen Land gehen nur die Notrufnummern dieses Landes über die Leitung.
- Ob beim Notruf die Notruf-Rufnummer des Standorts oder die Nummer der Leitung erscheint, hängt vom Gerät und von der Leitung ab. Ein Rückruf über die Leitung kommt nicht bei NeoPBX an. Lass deshalb ein Telefon an der Leitung angeschlossen.

Ist die Verbindung zurück, stehen die Anrufe in der Anrufliste und im Ereignisprotokoll, und NeoPBX benachrichtigt die Personen, die am Standort von Notrufen erfahren sollen.

Steht auf der Seite des Standorts, dass das Gateway erst ein Update braucht, [aktualisiere es](#update-the-gateway). Ein älteres Gateway bekommt die Leitung nicht.

## Gateway aktualisieren {#update-the-gateway}

Aktualisiere zuerst den Server. Führe dann auf dem Rechner des Gateways aus:

```bash
curl -fsSL https://raw.githubusercontent.com/neo-stk/neopbx/v{{VERSION}}/install/sbc/install.sh | sudo sh -s -- --version {{VERSION}}
```

Das Gateway bleibt gekoppelt. Mach das, wenn am Standort niemand telefoniert: Startet das Gateway neu, sind Gespräche dort stumm, bis jemand das Gespräch hält und fortsetzt.

Ein älteres Gateway funktioniert weiter. Kommen viele Anrufe auf einmal, bekommen Notrufe ihren Ton aber nur dann zuerst, wenn Server und Gateway mindestens 1.2.1 haben.

Beim Update von 1.2.0 ist ein Standort bis zu 40 Sekunden weg, auch für Notrufe, und seine Telefone klingeln wieder, sobald sie sich neu angemeldet haben. Starte ein Telefon neu, damit es das sofort tut.

## Kommandozeile {#command-line}

Standorte verwaltest du mit den [Sites-Befehlen](/docs/command-line/reference/sites).
