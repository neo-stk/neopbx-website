---
title: Ansagen und Wartemusik
description: Erfahre, woher NeoPBX Ansagen bezieht, wie du sie ersetzt und welche Wartemusik voreingestellt ist.
order: 6
---

Soundpakete liefern die Ansagen für Warteschlangen und Sprachmenüs. In einem Ansagensatz kannst du einzelne Töne oder Ansagen durch eigene Aufnahmen ersetzen.

## Soundpakete verwenden {#use-sound-packs}

NeoPBX installiert die Pakete beim Start aus dem Verzeichnis in `NEOPBX_SOUND_PACKS_DIR`. Das Docker-Image bringt seine Pakete mit. Das native Installationsskript kann die Pakete für den festgelegten Build herunterladen oder aus dem mitgegebenen Ordner für Soundpakete lesen.

Für eine gesprochene Nachricht sucht NeoPBX eine Sprache, in der alle benötigten Töne vorhanden sind. Je nach Anruf prüft es die Sprache des Anrufs, der Nebenstelle, der Abteilung und des Servers und zuletzt Englisch. Wer in einem Sprachmenü eine Sprache wählt, kann spätere Ansagen in dieser Sprache hören.

## Eine eigene Ansage hinzufügen {#add-your-own-announcement}

Öffne **Eingehende Anrufe**, **Ansagen und Musik** und wähle **Ansage hinzufügen**. Gib ihr einen Namen, zum Beispiel Inventur, und lade eine WAV- oder MP3-Datei mit höchstens 20 MB bzw. 10 Minuten hoch. Die erste Aufnahme gilt für alle Sprachen. Öffne die Ansage, um eine Aufnahme für eine einzelne Sprache zu ergänzen.

![Ansagen mit ihren Sprachen und wo sie laufen](shot:announcements)

Wähle die Ansage mit ihrem Namen in einer [Warteschlange](/docs/phone-system/queues), der [digitalen Rezeption](/docs/phone-system/receptionists), einem [Call Flow](/docs/phone-system/call-flows) oder für einen [Feiertag](/docs/phone-system/office-hours) aus. Solange sie dort läuft, kannst du sie nicht löschen. Eine Ansage gehört zu einer Abteilung. Mit mehreren Firmen kann nur diese Firma sie verwenden.

Auf der Kommandozeile zeigt sie `neopbx announcements list`.

## Eine mitgelieferte Ansage ersetzen {#replace-an-announcement}

Mit den [Ansagebefehlen](/docs/command-line/reference/prompts) kannst du Ansagen auflisten, anhören, hochladen und wiederherstellen. Mit den [Befehlen für Ansagensätze](/docs/command-line/reference/prompt-sets) verwaltest du die Sätze. Die API bietet dieselben Funktionen. Eine Aufnahme in einem Satz ersetzt einen Ton in einer Sprache. NeoPBX akzeptiert WAV oder MP3 und wandelt die Datei für Asterisk um. Beim Zurücksetzen spielt wieder die Datei aus dem Paket.

Für die [digitale Rezeption](/docs/phone-system/receptionists) kannst du auf der Seite des Menüs auch eine Begrüßung als WAV oder MP3 hochladen und den Ansagensatz wählen, mit dem das Menü spricht.

## Wartemusik {#music-on-hold}

Die Standardklasse für Wartemusik verwendet das installierte Musikpaket. Fehlt es, legt NeoPBX einen leisen Klang an. Für Warteschlangen kannst du eine Musikklasse wählen. Damit Asterisk die Dateien abspielen kann, muss der Medienordner von NeoPBX unter demselben Pfad erreichbar sein.

Wähle unter **Ansagen und Musik** **Klasse hinzufügen**. Vergib einen Namen und stelle die Abspielreihenfolge ein. Öffne die Klasse, wähle **Datei hinzufügen** und lade eine WAV- oder MP3-Datei hoch. Dort kannst du Dateien auch anhören und umsortieren. Wähle die Klasse als Servervorgabe, für eine Abteilung oder trage ihren Namen in einer Warteschlange ein. Hält eine Nebenstelle einen Anruf, hat die Klasse ihrer Abteilung Vorrang vor der Servervorgabe.

![Musikklassen und ihre Zuweisung zu Abteilungen](shot:docs-music)

Mit `prompt.view` siehst du Wartemusik und Ansagen. Für Änderungen an Klassen brauchst du `prompt.edit` für alle Abteilungen. Für die Zuweisung in einer Abteilung genügt das Recht in dieser Abteilung. Die Servervorgabe braucht `server.config`. Eine Klasse nimmt bis zu 50 Dateien mit höchstens 20 MB bzw. 10 Minuten je Datei auf. Klassen aus Soundpaketen lassen sich nicht bearbeiten. Solange eine Klasse verwendet wird, kannst du sie nicht löschen.

Rufe die Klassen mit den [Wartemusikbefehlen](/docs/command-line/reference/music) ab.


```bash
neopbx music list
```
