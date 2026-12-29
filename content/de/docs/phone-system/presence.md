---
title: BLF, Präsenz und Heranholen
description: Sieh, wer klingelt oder telefoniert, belege BLF-Tasten und hole klingelnde Anrufe heran.
order: 13
---

Die Präsenz zeigt den gesetzten Status und was die Nebenstelle gerade tut. Die Leitung kann frei sein, klingeln, selbst einen Ruf aufbauen, im Gespräch sein, halten oder offline sein. Wen du sehen kannst, hängt von deinen Abteilungen und von der Berechtigung **Status anderer sehen** ab. Sie allein entscheidet, auch darüber, ob du siehst, dass jemand telefoniert. Alle eingebauten Rollen haben sie. Eine eigene Rolle oder ein API-Token ohne sie (`presence.view`) sieht keinen Status.

## BLF einrichten {#set-up-blf}

Eine Taste für das Besetztlampenfeld (BLF) beobachtet die Nebenstelle einer anderen Person. Öffne das Gerät unter **Nebenstellen** und rufe die programmierbaren Tasten auf. Weise einer **BLF**-Taste eine sichtbare Nebenstelle zu. Ein registriertes Telefon, das BLF unterstützt, kann den Leitungszustand dieser Nebenstelle abonnieren. Die Anzeige hängt vom Modell ab. Im Web-Telefon zeigt die Teamliste den Leitungszustand aller Kollegen, die du sehen darfst.

![Das Team im Web-Telefon, während es bei Mira Novak klingelt](shot:web-caller-team-de)

Ein Telefon zeigt nur Nebenstellen, die seine Person sehen darf. Ändert sich das, etwa weil die Nebenstelle in eine andere Abteilung umzieht, erlöschen die Tasten für alle anderen innerhalb weniger Sekunden.

## Einen Anruf heranholen {#pick-up-a-call}

Wähle mit dem Standardcode `*20*` gefolgt von der Nummer der Nebenstelle, um den dort am längsten klingelnden Anruf heranzuholen. Wähle nur `*20*`, um den am längsten klingelnden Anruf heranzuholen, den du annehmen darfst. Sobald du ihn annimmst, hören die anderen Geräte auf zu klingeln. Im Web-Telefon wählst du **Heranholen** in der Teamliste oder auf der Seite des Kollegen.

Eine Abteilung kann das Heranholen für ihre Mitglieder erlauben oder auf Personen mit Anrufsteuerung beschränken. Ein Administrator kann den Wahlcode ändern oder ausschalten. Ist eine BLF-Taste für das Heranholen eingerichtet, kann das Telefon den Code für dich wählen.
