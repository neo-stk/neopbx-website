---
title: Lizenz
description: NeoPBX ist freie Software unter der AGPL-3.0. Was die Lizenz erlaubt, welchen Code NeoPBX von NeoDesk übernimmt und wo Asterisk steht.
order: 1
---

NeoPBX ist freie Software unter der GNU Affero General Public License,
Version 3 oder jeder späteren Version (AGPL-3.0). Die
[Datei LICENSE](https://github.com/neo-stk/neopbx/blob/main/LICENSE) im
Repository enthält den vollen Text, und
[NOTICE.md](https://github.com/neo-stk/neopbx/blob/main/NOTICE.md) enthält
die Hinweise, die diese Seite zusammenfasst. Wo sie von dieser Seite abweichen,
gelten die Dateien. Nichts davon ist Rechtsberatung.

## AGPL-3.0 {#agpl-30}

- Du darfst NeoPBX nutzen, ändern und betreiben, privat und geschäftlich.
- Wenn du NeoPBX änderst und als Netzwerkdienst betreibst, verlangt die AGPL,
  dass du deine Änderungen den Menschen zugänglich machst, die diesen Dienst
  nutzen.
- Die Lizenz gilt für den Code im Repository
  [neo-stk/neopbx](https://github.com/neo-stk/neopbx).

## Enterprise-Funktionen und Lizenzschlüssel {#enterprise-features-and-licence-keys}

Der gesamte Quellcode von NeoPBX liegt im Repository unter der AGPL-3.0. Das
gilt auch für Enterprise-Funktionen: Funktionen, die ein Server nur mit einem
Lizenzschlüssel einschaltet. Ihr Code ist öffentlich und steht unter derselben
Lizenz wie alles andere, und es gibt keine zweite Ausgabe mit geschlossenem
Code.

Lizenzschlüssel verkauft die Firma, die das Projekt betreibt; sie steht im
[Impressum](https://neopbx.org/de/imprint/). Noch wird kein Schlüssel verkauft,
und kein Server kann eine Funktion öffnen, die einen braucht.

## Name und Logo {#name-and-logo}

Der Name NeoPBX und sein Logo fallen nicht unter die AGPL-3.0. Die
[Markenrichtlinie](https://github.com/neo-stk/neopbx/blob/main/TRADEMARKS.md) sagt, wofür du sie verwenden darfst: Ein unverändertes
offizielles Release behält den Namen, eine veränderte Version braucht einen
anderen Namen und ein anderes Logo.

## Beiträge {#contributions}

Mitwirkende behalten das Urheberrecht an ihren Beiträgen und unterschreiben eine
[Mitwirkendenvereinbarung (Contributor License Agreement)](https://github.com/neo-stk/cla/blob/main/CLA.md), damit ihre
Arbeit auch unter anderen Bedingungen als der AGPL-3.0 lizenziert werden kann.
Ein Bot fragt beim ersten Pull Request nach der Unterschrift; eine Unterschrift
gilt für alle Repositorys der Organisation neo-stk.
[CONTRIBUTING.md](https://github.com/neo-stk/neopbx/blob/main/CONTRIBUTING.md)
beschreibt die Schritte.

## Code aus NeoDesk {#code-taken-from-neodesk}

Teile von NeoPBX sind Kopien von Code aus
[NeoDesk](https://github.com/neo-stk/neodesk), das ebenfalls unter der
AGPL-3.0 steht. Jeder Ordner mit kopiertem Code hat eine `UPSTREAM.md`, die den
Commit von NeoDesk nennt, aus dem er stammt, und was geändert wurde. NOTICE.md
nennt, woher der Code von NeoDesk selbst kommt und wer das Urheberrecht daran
hält.

## Asterisk {#asterisk}

NeoPBX betreibt [Asterisk](https://www.asterisk.org), das unter der GPL-2.0
steht, als eigenes Programm und spricht über dessen Netzwerkschnittstellen mit
ihm. Asterisk ist kein Teil des NeoPBX-Server-Binarys.
