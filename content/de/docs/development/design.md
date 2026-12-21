---
title: Design
description: Die Designregeln, denen Konsole, Web-Telefon und Apps von NeoPBX folgen: Tokens, Komponenten, Icons, Layout und Dialoge von NeoDesk, und die Wörter.
order: 1
---

Diese Seiten sind für alle, die an der Web-Konsole, am Web-Telefon oder an den
Apps von NeoPBX arbeiten. NeoPBX und NeoDesk teilen sich eine Web-Oberfläche,
[neo-stk/ui](https://github.com/neo-stk/ui), damit beide Produkte gleich
aussehen und sich gleich bedienen lassen. NeoPBX lädt sie als Git-Submodul
`web-ui/kit`: die Tokens stehen in `web-ui/kit/src/lib/styles/tokens.css`, die
Komponenten in `web-ui/kit/src/lib/ui/`. Eine Änderung daran kommt zuerst in
neo-stk/ui, danach zieht NeoPBX das Submodul nach. Das Logo und seine Farben stehen auf der Seite
[Logo und Marke](/de/brand/).

- [Design-Tokens](/docs/development/design/tokens): Farben, Schrift, Abstände,
  Formen, Bewegung und die Größen der Bedienelemente.
- [Komponenten](/docs/development/design/components): die Bausteine jeder Seite
  und welcher wofür da ist.
- [Icons](/docs/development/design/icons): Material Symbols Outlined, ein Icon
  pro Bedeutung.
- [Layout und Dialoge](/docs/development/design/layout): der Rahmen der Seite,
  Abstände, und wann ein Dialog oder ein Sheet passt.
- [Texte in der Oberfläche](/docs/development/design/writing): die Regeln für
  Beschriftungen und Meldungen, und welche Wörter gelten.
- [Barrierefreiheit](/docs/development/design/accessibility): die Regeln, die
  Komponenten, die sie einhalten, und wie du testest.

## Regeln für jede Ansicht {#rules-for-every-screen}

- Satzanfang groß, sonst wie im Satz, überall. Keine Beschriftungen in
  Großbuchstaben mit Sperrung.
- Keine Pillen, Badges oder Chips, und keine Karten in Karten. Schlichter Text
  auf dem Hintergrund, Linien zwischen Zeilen.
- Keine Verläufe, keine Unschärfe, kein Leuchten und keine Schatten. Was
  schwebt, etwa Menüs und Dialoge, hat eine dünne Linie rundherum.
- Ecken von 4 px bei allem, was Ecken hat, auch bei Schaltflächen und Feldern.
- Eine Hauptaktion pro Ansicht, gefüllt. Alles andere ist eine Textschaltfläche
  in Blau oder ein Link, damit man sieht, dass man darauf drücken kann.
- Ein Feldstil: Eingabefelder, Auswahlfelder und Suchfelder sind überall gleich
  umrandet.
- Festbreitenschrift nur für das, was man kopiert: Befehle, IDs, Adressen.
- Eine Spalte, eine linke Kante.
- Keine nachgebaute Oberfläche und keine Füllbilder. Zeig die Konsole mit
  einem echten Screenshot.
