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

Wähle die Ansage mit ihrem Namen in einer [Warteschlange](/docs/phone-system/queues), der [digitalen Rezeption](/docs/phone-system/receptionists), einem [Call Flow](/docs/phone-system/call-flows), einem [Discord-Kanal](/docs/phone-system/discord) oder für einen [Feiertag](/docs/phone-system/office-hours) aus. Solange sie dort läuft, kannst du sie nicht löschen. Eine Ansage gehört zu einer Abteilung. Mit mehreren Firmen kann nur diese Firma sie verwenden.

Auf der Kommandozeile zeigt sie `neopbx announcements list`.

## Eine mitgelieferte Ansage ersetzen {#replace-an-announcement}

Ein Ansagensatz enthält deine eigenen Aufnahmen von dem, was NeoPBX sagt. Alles, was du nicht aufnimmst, spricht weiter die Stimme aus dem Soundpaket.

1. Öffne **Eingehende Anrufe**, **Ansagen und Musik**. Wähle unter **Ansagensätze** **Ansagensatz hinzufügen** und gib ihm einen Namen, zum Beispiel Abendstimme.
2. Such eine Ansage nach ihrem Wortlaut, Thema oder ihrer Sprache und wähle sie aus.
3. Wähle **Aufnehmen** und dann das Mikrofon oder dein Telefon, oder wähle eine WAV- oder MP3-Datei. Die Aufnahme läuft ab dem nächsten Anruf.

![Ein Ansagensatz mit eigenen Aufnahmen und Ansagen aus dem Soundpaket](shot:prompt-set)

Bei der Aufnahme per Telefon klingelt deine eigene Nebenstelle. Sprich nach dem Ton und drück dann # oder leg auf. Hör dir die Aufnahme auf der Seite an und wähle **Speichern**. Bis dahin hören Anrufer die alte Ansage. **Abbrechen** beendet den Anruf. Du brauchst eine Nebenstelle mit einem Telefon, das online ist. Ansagen und die Begrüßungen der [digitalen Rezeption](/docs/phone-system/receptionists) haben denselben Knopf **Aufnehmen**.

Mit **Aufnahme entfernen** spricht wieder das Soundpaket.

Auf der Kommandozeile gibt es dafür die [Ansagebefehle](/docs/command-line/reference/prompts) und die [Befehle für Ansagensätze](/docs/command-line/reference/prompt-sets).

## Festlegen, wer mit einem Ansagensatz spricht {#choose-who-speaks-with-a-prompt-set}

Wähle den **Ansagensatz** in den Einstellungen einer Abteilung, einer Warteschlange, einer digitalen Rezeption oder einer Nebenstelle. Was Anrufer hören, bestimmt der erste Eintrag, der einen Satz hat:

1. die Warteschlange oder das Menü der Rezeption
2. die Nebenstelle, für ihre Voicemail und das, was die Person selbst hört
3. die Abteilung
4. der Satz **Standard**

Mit mehreren Firmen spricht ein Satz nur für die Firma, zu der er gehört. Hat eine Firma keinen gewählt, laufen die Soundpakete.

Löschst du einen Satz, der in Gebrauch ist, spricht der nächste in der Liste.

## Wartemusik {#music-on-hold}

Die Standardklasse für Wartemusik verwendet das installierte Musikpaket. Fehlt es, legt NeoPBX einen leisen Klang an. Für Warteschlangen kannst du eine Musikklasse wählen. Damit Asterisk die Dateien abspielen kann, muss der Medienordner von NeoPBX unter demselben Pfad erreichbar sein.

Wähle unter **Ansagen und Musik** **Klasse hinzufügen**. Vergib einen Namen und stelle die Abspielreihenfolge ein. Öffne die Klasse, wähle **Datei hinzufügen** und lade eine WAV- oder MP3-Datei hoch. Dort kannst du Dateien auch anhören und umsortieren. Wähle die Klasse als Servervorgabe, für eine Abteilung oder trage ihren Namen in einer Warteschlange ein. Hält eine Nebenstelle einen Anruf, hat die Klasse ihrer Abteilung Vorrang vor der Servervorgabe.

![Musikklassen und ihre Zuweisung zu Abteilungen](shot:docs-music)

Mit `prompt.view` siehst du Wartemusik und Ansagen. Für Änderungen an Klassen brauchst du `prompt.edit` für alle Abteilungen. Für die Zuweisung in einer Abteilung genügt das Recht in dieser Abteilung. Die Servervorgabe braucht `server.config`. Eine Klasse nimmt bis zu 50 Dateien mit höchstens 20 MB bzw. 10 Minuten je Datei auf. Klassen aus Soundpaketen lassen sich nicht bearbeiten. Solange eine Klasse verwendet wird, kannst du sie nicht löschen.

Sicherungen enthalten die Musik, die du hochgeladen hast.

Rufe die Klassen mit den [Wartemusikbefehlen](/docs/command-line/reference/music) ab.


```bash
neopbx music list
```
