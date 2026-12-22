---
title: Im Browser telefonieren
description: Öffne das Web-Telefon, wähle eine Nummer, nimm Anrufe an und verbinde sie weiter.
order: 1
---

Melde dich über HTTPS bei NeoPBX an und wähle im Kontomenü **Telefon**. Dein Konto braucht eine eingeschaltete Nebenstelle. NeoPBX richtet die SIP-Anmeldung des Browsers über deine Sitzung ein. Mit **Konsole** kommst du zurück.

![Das Web-Telefon mit Wähltastatur und Favoriten](shot:web-caller-phone)

## Anrufen oder abheben {#make-or-answer-a-call}

Gib unter **Nummer oder Name** eine Nummer ein oder suche nach einem Kollegen oder Kontakt. Wähle **Anrufen**. Erlaube dem Browser den Zugriff auf dein Mikrofon, wenn er danach fragt. Ist das Telefon in einem anderen Tab geöffnet, klingeln Anrufe dort. Wähle **Telefon hier nutzen**, sobald in diesem Tab kein Gespräch mehr läuft.

Ist ein weiteres Gerät von dir verbunden, klingelt mit **Anrufen von** zuerst dieses Gerät und wählt, sobald du abhebst. Unter **Angezeigte Nummer** wählst du eine der Nummern, die du bei externen Anrufen zeigen darfst. Legt eine [ausgehende Regel](/docs/phone-system/outbound) die Nummer für deinen Anruf fest, steht im Wählfeld stattdessen, welche die Gegenseite sieht. Notrufe ignorieren beides.

Wähle bei einem eingehenden Anruf **Annehmen** oder **Ablehnen**. Wenn du einen zweiten Anruf annimmst, wird der erste gehalten. Im Gespräch kannst du das Mikrofon stummschalten, den Anruf halten oder über die Tastatur Töne senden. Der **Verlauf** zeigt Anrufe deiner eigenen Nebenstelle. Verpasste Anrufer kannst du von dort zurückrufen.

## Einen Anruf weiterleiten {#transfer-a-call}

Wähle während des Gesprächs **Weiterleiten…**. Gib eine Nummer ein oder suche nach einem Namen.

- **Jetzt weiterleiten** übergibt den Anruf sofort.
- **Erst nachfragen** hält das aktuelle Gespräch, während du mit dem Empfänger sprichst. Sobald er abhebt, wähle **Weiterleitung abschließen**.

Wenn ihr zu dritt sprechen möchtet, wähle **Anruf hinzu**, starte den zweiten Anruf und wähle **Zusammenlegen**, sobald die Schaltfläche angeboten wird.
