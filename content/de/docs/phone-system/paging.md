---
title: Durchsagen und Intercom
description: Sende eine Durchsage an eine Gruppe oder starte ein Intercom-Gespräch in beide Richtungen.
order: 8
---

Wähle die interne Nummer einer Durchsagegruppe, um über die Telefone zu sprechen, die den Ruf annehmen. Die angerufenen Telefone hören nur zu. Bei Intercom können der Anrufer und ein antwortendes Gerät miteinander sprechen.

![Durchsagegruppen und die Intercom-Einstellungen](shot:calling-paging)

## Eine Durchsagegruppe einrichten {#set-up-a-paging-group}

Öffne **Durchsagegruppen** und wähle **Durchsagegruppe hinzufügen**. Wähle die Mitglieder und lege fest, wer Durchsagen machen darf. Erlaube die Abteilung der Gruppe, eine Liste von Nebenstellen oder alle. Wenn du zusätzlich eine externe Rufnummer dorthin leitest, erlaubt die Einstellung für alle auch Durchsagen von außen.

Lege die Höchstdauer fest und entscheide, ob Geräte im Gespräch einbezogen werden. NeoPBX überspringt Nebenstellen in Notrufen immer. Auf Telefonen, die automatisch annehmen, beginnt die Durchsage von selbst. Alle anderen klingeln.

## Welche Telefone von selbst annehmen {#which-phones-answer-by-themselves}

NeoPBX richtet diese Tischtelefone so ein, dass sie Durchsagen und Intercom-Rufe von selbst annehmen, und nur, wenn der Ruf von deinem Server kommt: Yealink-Tischtelefone mit Firmware 83, 84 oder 86, Snom-Tischtelefone, Telefone von Mitel und Panasonic KX-HDV. Während eines Gesprächs klingeln sie stattdessen. Das folgt den Handbüchern der Hersteller und ist noch nicht an echten Telefonen bestätigt.

Andere Telefone richtet NeoPBX nicht dafür ein, weil ihre Hersteller nicht beschreiben, wie sich die automatische Annahme auf Rufe vom Server beschränken lässt. Sie klingeln, solange die Annahme nicht am Telefon selbst eingeschaltet ist. Niemand von außen kann ein Telefon annehmen lassen: Ein Anruf über eine Leitung, eine Brücke oder von einem anderen Telefon, der darum bittet, klingelt wie jeder andere.

Startest du einen Anruf in der Konsole, in einer App oder im Browser und wählst dafür so ein Tischtelefon, nimmt es von selbst an, und du kannst gleich sprechen. Bei Notrufnummern und Hilfetelefonen und solange Intercom ausgeschaltet ist, klingelt es.

## Intercom verwenden {#use-intercom}

Lege auf der Seite der Durchsagegruppen unter **Intercom** den Wahlcode und den erlaubten Personenkreis fest. Standardmäßig gilt der Code `*90` (`*9` auf älteren Installationen) für Anrufer derselben Abteilung. Wähle den Code gefolgt von der Nummer der Nebenstelle. Das erste freie Gerät, das abhebt, verbindet beide Seiten. Anrufer von außen können Intercom nicht verwenden. Mit dem Code und der Nummer einer Durchsagegruppe startest du eine Durchsage.
