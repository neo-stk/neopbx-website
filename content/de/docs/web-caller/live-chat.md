---
title: Live-Chat auf deiner Website
description: Bring einen Chat-Knopf auf deine Website, beantworte Besucher im Chat und nimm ihre Dateien entgegen.
order: 5
---

Ein Live-Chat-Widget bringt einen Chat-Knopf auf die Website deiner Firma. Besucher chatten mit einer Nebenstelle, einer Rufgruppe oder einer Warteschlange, hinterlassen eine Nachricht, wenn niemand da ist, und können Dateien schicken.

## Widget anlegen {#add-a-widget}

1. Öffne **Admin**, dann **Nachrichten** und **Live-Chat**. Wähle **Widget hinzufügen**.
2. Trag die Websites ein, auf denen das Widget laufen darf, jede Adresse einzeln, etwa `https://www.fernhill.example`. Wähle, wohin die Chats gehen: eine Nebenstelle, eine Rufgruppe oder eine Warteschlange der Abteilung.
3. Stell Aussehen, Texte und Grenzen ein und speichere. Wähle **Einbettungscode** und füg das Tag in die Seiten deiner Website ein.

Das Widget folgt den Geschäftszeiten, die du wählst. Außerhalb davon und solange niemand da ist, zeigt es stattdessen ein Formular für eine Nachricht.

![Das Chat-Widget mit einer Nachricht eines Besuchers und zwei angehängten Dateien](https://img.rath.li/neodeskapp/neopbx-website/live-chat/widget-files-e8282092.png "344x644")

## Besucher beantworten {#answer-visitors}

Der Chat eines Besuchers erscheint im **Chat** bei den Agenten des Ziels, wie eine SMS-Unterhaltung. Übernimm ihn, antworte und markiere ihn als erledigt, wenn du fertig bist. Unter **Live-Chat** siehst du die Besucher des Widgets mit der Seite, auf der sie gerade sind. Hat ein Besucher eine E-Mail-Adresse angegeben, die dein [Lookup-Anbieter](/docs/administration/lookup-providers#show-who-a-chat-visitor-is) kennt, zeigen die Angaben zum Besucher den Kontakt.

## Dateien von Besuchern {#files-from-visitors}

Besucher können ihren Nachrichten Dateien anhängen, bis zu fünf pro Nachricht:

- Bilder (PNG, JPEG, GIF, WebP), PDF, reiner Text und CSV
- Word-, Excel- und PowerPoint-Dateien und ihre OpenDocument-Gegenstücke (.docx, .xlsx, .pptx, .odt, .ods, .odp)

Ältere Office-Formate, Dateien mit Makros, Archive, Programme, Skripte, HTML und SVG werden abgelehnt. Eine Datei wird nur angenommen, wenn ihr Inhalt zu ihrem Namen passt, und sie darf nicht größer sein als die größte Chat-Datei (**Allgemein** in den **Chat-Einstellungen**). Ist dort ein Virenscanner eingerichtet, prüft er jede Datei.

Agenten öffnen die Dateien eines Besuchers in der Unterhaltung im **Chat**, wie jede Chat-Datei. Besucher sehen ihre eigenen Dateien mit Name und Größe.

**Dateien von Besuchern pro Tag** in den Grenzen des Widgets legt fest, wie viel alle seine Besucher zusammen in 24 Stunden hochladen dürfen, 200 MB, solange du es nicht änderst. Mit 0 nimmt das Widget keine Dateien an. Ein Besucher kann in einem Chat zehn Dateien hochladen, höchstens fünf pro Minute, und der Server nimmt keine Besucherdateien mehr an, solange sein Speicher knapp wird.
