---
title: NeoDesk und Asterisk
description: Wie NeoPBX mit NeoDesk zusammenhängt, dem Remote-Desktop-Server derselben Leute, und mit Asterisk, das die Anrufe trägt.
order: 2
---

NeoPBX steht neben zwei anderen Projekten: NeoDesk, mit dem es Aussehen und
Code teilt, und Asterisk, das seine Anrufe trägt.

## NeoDesk {#neodesk}

[NeoDesk](https://neode.sk) ist ein Remote-Desktop-Server, den du selbst
betreibst, von denselben Leuten wie NeoPBX. NeoPBX ist ein eigenes Produkt,
mit eigenem Repository, Server und eigener Konsole, und keins braucht das
andere.

- **Dasselbe Aussehen, dieselben Regeln:** Die Web-Konsole von NeoPBX ist aus
  den Komponenten von NeoDesk gebaut und folgt den Designregeln von NeoDesk,
  sodass sich beide gleich bedienen lassen. Die
  [Design-Seiten](/docs/development/design) beschreiben diese Regeln.
- **Kopiert, nicht geteilt:** NeoPBX übernimmt die Oberflächen-Komponenten
  und den allgemeinen Server-Code von NeoDesk einmal als Kopie, und jeder
  kopierte Ordner nennt den Commit von NeoDesk, aus dem er stammt. Die beiden
  Produkte hängen nicht vom Code des anderen ab.
- **Zusammenarbeit:** Beide sind über allgemeine Teile verbunden, die
  auch jedes andere System nutzen kann: eine Abfrage, die ein anderes System
  fragt, wem eine Telefonnummer gehört, eine API zum Anrufen, Webhooks für
  Anrufereignisse und die Anmeldung über denselben OIDC-Anbieter. Mit der
  Abfrage kommt der Name eines Anrufers von den Personen in NeoDesk.

## Asterisk {#asterisk}

[Asterisk](https://www.asterisk.org) ist eine Open-Source-Telefonie-Engine.
Die Docker-Installation nutzt das Asterisk-Image von NeoPBX für SIP und Medien.
NeoPBX schreibt die Konfiguration, verbindet sich über das Asterisk REST Interface
(ARI) und verarbeitet Anrufe im Server. Die Konsole zeigt den
[Zustand der Verbindung](/docs/server/asterisk).
