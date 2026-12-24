---
title: Halten und weiterverbinden
description: Halte ein Gespräch, verbinde direkt weiter oder sprich vorher mit dem Empfänger.
order: 12
---

Halte ein Gespräch mit der Haltefunktion deines Telefons. Die andere Seite hört Wartemusik. Nimm das Gespräch am selben Telefon wieder auf. Wenn dein Status einen zweiten Anruf zulässt, kannst du das erste Gespräch halten und den zweiten Anruf annehmen.

## Direkt weiterverbinden {#transfer-directly}

Beim direkten Weiterverbinden schickst du die andere Seite ohne Rückfrage an eine Nummer. Verwende die Weiterverbinden-Funktion deines Telefons und gib das Ziel ein. Während das Ziel klingelt, hört die wartende Person Musik. Wenn das Ziel den Anruf nicht annehmen kann, kann NeoPBX dich zurückrufen, sofern die Einstellungen für die Anrufbehandlung das erlauben.

## Vor dem Weiterverbinden nachfragen {#ask-before-transferring}

Halte das erste Gespräch und rufe den Empfänger an. Sobald er abhebt, verbinde mit Rückfrage weiter. Das Telefon verbindet die beiden anderen Personen, und du verlässt beide Gespräche. Verbindest du weiter, bevor der Empfänger abhebt, wird daraus ein direktes Weiterverbinden. Im Browser verwendest du die [Bedienelemente des Web-Telefons](/docs/web-caller/calls#transfer-a-call).

## Was die Gegenseite außerhalb sieht {#what-an-outside-party-sees}

Wer außerhalb telefoniert, sieht weiter die Rufnummer, mit der das Gespräch begonnen hat, auch nach dem Weiterverbinden. NeoPBX nennt dem Anbieter nie Namen oder interne Nummer der Person, die übernimmt. Über eine [Brücke](/docs/phone-system/bridges) zu einem anderen NeoPBX-Server zeigen die Telefone dort, wer das Gespräch jetzt führt, außer der Anrufer verbirgt seine Nummer.

## Jemanden zum Gespräch hinzufügen {#add-someone-to-your-call}

In einem Gespräch können drei Personen miteinander sprechen. Willst du jemanden aus dem Team oder eine externe Nummer dazuholen, ohne vorher dort anzurufen, geht das unter **Supervisor**, **Live**: Öffne beim Gespräch **Mehr** und wähle **Person hinzufügen**. Ihr beide sprecht weiter, während das andere Telefon klingelt. Sobald dort jemand abnimmt, hören sich alle drei. Nimmt niemand ab, bleibt euer Gespräch, wie es war, und die Übersicht nennt den Grund.

Hinzufügen kannst du nur eine Person oder eine externe Nummer, kein Menü, keine Warteschlange und keine Mailbox. Ruf eine Notrufnummer einzeln an und führe die beiden Gespräche danach zusammen. Hast du das Dreiergespräch gestartet und hältst es, sprechen die beiden anderen weiter.

## Gespräche in der Live-Übersicht steuern {#control-calls-on-the-live-board}

**Supervisor**, **Live** zeigt alle Gespräche, die du sehen darfst, und Bedienelemente bei denen, die du steuern darfst. **Halten**, **Fortsetzen**, **Weiterleiten** und **Parken** gelten für dein eigenes Gespräch und für die Gespräche anderer, wenn deine Rolle es erlaubt.

![Ein Gespräch in der Live-Übersicht mit seinen Bedienelementen und dem offenen Menü Mehr](shot:live-call-controls-de)

- **Weiterleiten** schickt das Gespräch an eine Person oder Nummer. Hat jemand im Gespräch noch ein zweites, kannst du dort auch die beiden anderen Personen verbinden. Wer beide Gespräche hatte, verlässt sie dann.
- **Zusammenführen** unter **Mehr** macht aus zwei Gesprächen derselben Person ein Dreiergespräch.

Für das Gespräch einer anderen Person brauchst du `call.control` in der Abteilung des Gesprächs und in der Abteilung der Person. Einen Notruf können nur die Beteiligten selbst halten, weiterleiten, zusammenführen, parken, aufzeichnen, mit Tönen bedienen oder beenden. Das Gespräch einer anderen Person mit einem Hilfetelefon kannst du nur beenden.

## Einstellungen für Halten und Weiterleiten {#settings-for-hold-and-transfers}

Unter **Einstellungen**, **Server**, **Halten und Weiterleiten** legst du die Wartemusik fest, wie viele Sekunden es beim Weiterleiten oder Hinzufügen klingelt und ob der Anruf zurückkommt, wenn niemand abnimmt. Auf der Befehlszeile:

```bash
neopbx calls update-handling --transfer-ring-seconds 25
neopbx calls add 3f2a9c1e0b7d4a55 --number 203
```

## Dein Gespräch an ein anderes Telefon holen {#take-your-call-on-another-phone}

Du telefonierst an einem Gerät und willst an einem anderen eigenen Gerät weitersprechen, zum Beispiel am Tischtelefon in der Werkstatt. Wähle dort `*88`: Dein Gespräch ist sofort an diesem Telefon, und das erste legt auf. Die andere Seite merkt davon nichts. Bei mehreren Gesprächen kommt das, in dem du gerade sprichst. Der Code holt nur deine eigenen Gespräche, nie die von Kollegen.

Im Web-Telefon und in den Apps nutzt du stattdessen **Hier übernehmen**. Den Code kann die Administration unter **Leitungen**, **Wählcodes** ändern.
