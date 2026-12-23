---
title: Entfernte Standorte
description: Verbinde die Tischtelefone eines anderen Büros über ein kleines Gateway, ohne Portweiterleitung.
order: 17
icon: lan
---

Ein entfernter Standort ist ein Büro, dessen Tischtelefone NeoPBX über ein kleines Gateway im Büronetz erreichen. Das Gateway baut eine einzige Verbindung zu deinem Server auf. Das Büro braucht deshalb keine Portweiterleitung und keine öffentliche Adresse. Es läuft auf einem Raspberry Pi 3B oder neuer oder auf jedem kleinen Linux-Rechner.

## Standort und Gateway hinzufügen {#add-a-site-and-its-gateway}

1. Öffne **Leitungen**, dann **Standorte**, und wähle **Standort hinzufügen**. Lege das Land für Notrufnummern und Töne fest.
2. Wähle auf der Seite des Standorts **Gateway koppeln**. NeoPBX zeigt eine Zeile, die das Gateway installiert und koppelt. Der Code darin gilt einmal und 24 Stunden lang.
3. Führe diese Zeile auf dem Rechner im Büro aus.
4. Wähle die Geräte des Standorts. Das Gateway leitet nur Anfragen dieser Geräte weiter.

## Telefone verbinden {#connect-the-phones}

Telefone melden sich an der Adresse des Gateways auf dessen **SIP-Port** an, über UDP oder TCP. Ohne Änderung ist das 5060. SIP über TLS zwischen Telefonen und Gateway gibt es noch nicht. Stelle ein solches Telefon auf TCP.

Bricht die Verbindung eines Telefons mit TCP während eines Gesprächs ab, läuft der Ton weiter. Sobald das Telefon wieder verbunden ist, führt es das Gespräch fort.

## Die Verbindung zum Server {#the-connection-to-the-server}

Das Gateway verbindet sich über TLS, auf dem UDP-Port 443 oder, wo UDP gesperrt ist, auf dem Port der Webkonsole. Es prüft das Zertifikat des Servers gegen die Zertifizierungsstellen seines Systems und den Namen des Servers oder gegen das Zertifikat, mit dem es gekoppelt wurde. Diese Prüfung lässt sich nicht abschalten. Lehnt das Gateway ein Zertifikat ab, zeigt `neopbx-sbc status` den Grund.

Nach einem Abbruch verbindet sich das Gateway von selbst neu. Gespräche laufen weiter, wenn es innerhalb von zwei Minuten zurück ist. Solange die Verbindung fehlt, können die Telefone am Standort nicht anrufen, auch keine Notrufe. Sorge dort für einen anderen Weg zum Notruf, zum Beispiel ein Mobiltelefon.

## Kommandozeile {#command-line}

Standorte verwaltest du mit den [Sites-Befehlen](/docs/command-line/reference/sites).
