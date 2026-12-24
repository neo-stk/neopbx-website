---
title: Anrufliste und laufende Anrufe
description: Finde frühere Anrufe, lies ihren Verlauf, exportiere eine CSV-Datei und sieh laufende Gespräche.
order: 14
---

Öffne die **Anrufliste**, um deine eigenen Anrufe zu sehen. Wenn du Anrufe von Abteilungen einsehen darfst, erscheinen auch deren Anrufe.

Auch ein Anruf, den dir jemand weitergibt, steht in deinen eigenen Anrufen.

Deine eigenen Anrufe und Aufzeichnungen behältst du, wenn du eine andere Nebenstelle bekommst. Wer deine alte Nebenstelle danach hat, sieht sie nicht, und du siehst die Anrufe dieser Person nicht. Hat eine Nebenstelle gewechselt, bevor dein Server sich das merkte, behält nur die Person die Anrufe, die sie bei diesem Update hatte. Ein Anruf, den du gerade an einem Tischtelefon führst, während deine Nebenstelle an jemand anderen geht, bleibt bis zum Ende deiner. Die nächste Person sieht und steuert ihn nicht, und du kannst ihn nicht mehr auf ein anderes Gerät holen. Ein Anruf im Web-Telefon oder in der App endet mit dem Wechsel. Ein [Notruf](/docs/phone-system/emergency) geht weiter.

![Die Anrufliste zeigt Anrufer, Anrufrichtungen und Ergebnisse](shot:calling-log)

## Einen früheren Anruf finden {#find-a-past-call}

Filtere nach Nummer, Datum, Anrufrichtung oder Ergebnis. Je nach Zugriff kannst du zusätzlich nach Nebenstelle, Abteilung oder Trunk filtern. Öffne eine Zeile, um Beginn, Klingeln, Annahme und Ende des Anrufs zu sehen. Der Verlauf zeigt beteiligte Geräte und Trunks sowie Schritte wie Warteschlange, Halten oder Weiterverbinden.

Wähle **CSV exportieren**, um die gefilterte Liste zu speichern. Der Export kann bis zu 100.000 Anrufe enthalten.

Anrufe bleiben 365 Tage in der Liste. Das änderst du unter **Einstellungen**, **Telefonie**, **Weitere Anrufeinstellungen** mit **Anrufe aufbewahren (Tage)**; 0 behält jeden Anruf. Weniger Tage löschen ältere Anrufe endgültig, deshalb fragt NeoPBX nach deinem Passwort. Ein API-Token kann die Tage nur erhöhen.

## Wenn die Gegenseite weg ist {#when-the-other-side-is-gone}

Ein Anbieter kann ein Gespräch verlieren, ohne es zu beenden, zum Beispiel wenn sein Server neu startet. Hört NeoPBX auf einer Leitung eine Minute lang nichts, fragt es die Gegenseite, ob das Gespräch noch da ist. Jede Antwort hält das Gespräch. Ein gehaltenes Gespräch, eine stummgeschaltete Person in einer Konferenz, ein Fax oder eine lange Stille enden deshalb nie dadurch. Ohne Antwort endet das Gespräch nach etwa zwei Minuten von selbst. Der Verlauf zeigt dann beim Trunk „die Gegenseite war weg“.

Einen [Notruf](/docs/phone-system/emergency) beendet NeoPBX nie, weil die Leitung still ist, und einen möglichen Rückruf der Notrufzentrale auch nicht, solange der Server läuft. Leg selbst auf, wenn du sicher bist, dass die Leitung tot ist.

## Sehen, warum ein Anruf dorthin ging {#see-why-a-call-went-where-it-went}

Öffne einen Anruf und wähle **Technische Details**. **Warum er dorthin ging** zeigt vom Beginn des Anrufs an, was NeoPBX entschieden hat: die passende Regel für eingehende oder ausgehende Anrufe, die Geschäftszeiten, wohin der Anruf ging, jeden versuchten Trunk und warum ein Trunk ihn nicht annahm. Auf der Kommandozeile zeigt es `neopbx calls trace` mit der ID des Anrufs.

![Die technischen Details eines Anrufs zeigen die Regel und die zwei versuchten Trunks](shot:call-trace)

Du brauchst dafür die Berechtigung, Anrufe der Abteilung zu sehen. Eine Regel, ein Trunk oder ein Ziel, das du selbst nicht öffnen darfst, steht dort als „für dich nicht sichtbar“. Die Liste enthält nie eine Rufnummer, eine PIN oder einen Code. Bei einem [Hilfetelefon](/docs/phone-system/countries) fehlt der Name der ausgehenden Regel. Sie wird zusammen mit dem Anruf gelöscht, und ältere Anrufe, bei denen der Server sie noch nicht führte, haben keine.

## Laufende Anrufe sehen {#see-calls-in-progress}

Öffne **Laufende Anrufe**, wenn dein Konto Zugriff hat. Du siehst, wer anruft, wer abhebt und ob der Anruf aufgebaut wird, klingelt, läuft oder gehalten wird. Die Liste aktualisiert sich bei Änderungen. Sind Live-Aktualisierungen pausiert, bleibt die Liste stehen, bis du die neuen Einträge lädst oder die Aktualisierungen fortsetzt.

Wenn du Anrufe steuern darfst, öffne das Menü einer Zeile und wähle **Anruf beenden…**. Nach der Bestätigung endet das Gespräch für alle Beteiligten. NeoPBX hält die Aktion im Prüfprotokoll fest.

Audiodateien findest du unter [Gesprächsaufzeichnung](/docs/phone-system/recording). Summen über Anrufe, Warteschlangen oder Agenten findest du unter [Berichte](/docs/administration/reports).
