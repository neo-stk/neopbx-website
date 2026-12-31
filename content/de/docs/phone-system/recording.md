---
title: Gesprächsaufzeichnung
description: Lege fest, welche Gespräche aufgezeichnet werden, welchen Hinweis Anrufer hören und wie lange Aufnahmen bleiben.
order: 16
---

Mit Aufzeichnungsregeln zeichnest du Gespräche automatisch auf oder lässt die Beteiligten bei Bedarf eine Aufnahme starten.

![Die Aufzeichnungsregeln mit Geltungsbereich, Anrufrichtung und Hinweis](shot:docs-recording-rules)

## Gespräche für die Aufzeichnung auswählen {#choose-which-calls-to-record}

1. Öffne **Aufzeichnungsregeln** und wähle **Regel hinzufügen**. Wähle unter **Gilt für** eine Nebenstelle, Warteschlange, einen Trunk, eine Abteilung, einen [Konferenzraum](/docs/phone-system/conference-rooms#record-a-conference) oder den ganzen Server. Wähle unter **Gespräche** die Anrufrichtung.
2. Stelle **Aufzeichnung** auf **Immer**, **Auf Wunsch** oder **Nie**. Sollen Anrufer eine Ansage hören, wähle unter **Vor der Aufzeichnung** die Option **Hinweis** oder **Hinweis mit Widerspruch**. Lege im zweiten Fall die **Taste zum Widersprechen** fest.
3. Lege die Aufbewahrung fest. Entscheide, ob **Die Beteiligten dürfen sie anhalten und beenden** gelten soll. Wähle **Regel speichern**.

Die Regel einer Nebenstelle hat Vorrang vor Regeln einer Warteschlange, eines Trunks, einer Abteilung oder des Servers. Für Notrufe brauchst du eine eigene Regel. Wird durch eine Änderung der Regeln irgendein Gespräch kürzer aufbewahrt als vorher, muss eine angemeldete Person sie machen und dafür ihr Passwort bestätigen. Ein API-Token kann das nicht. Das gilt für weniger Tage in einer Regel, für eine Regel, die du löschst, verschiebst, ein- oder ausschaltest, und für eine neue Regel, die einer länger aufbewahrenden Gespräche abnimmt, etwa eine für eine Abteilung ohne eigene Tage. Vorhandene Aufzeichnungen behalten ihre Frist. Widerspricht ein Anrufer, kann das Gespräch ohne automatische Aufzeichnung weitergehen. Was du beendest oder anhältst, bleibt auch nach einem Neustart des Servers so, und wer widersprochen hat, wird nicht noch einmal gefragt.

Ziehen eine Nebenstelle, eine Warteschlange oder eine Rufnummer in eine andere Abteilung um, können ihre Gespräche dort kürzer aufbewahrt oder nicht mehr aufgezeichnet werden, weil andere Regeln gelten. Auch das kann nur eine angemeldete Person, die ihr Passwort bestätigt. Dasselbe gilt für eine Rufnummer, die auf einen anderen Trunk umzieht, dessen Regel ihre Gespräche kürzer aufbewahrt oder der keine hat. Die Regel einer Nebenstelle oder Warteschlange zieht mit in die neue Abteilung.

Solange eine Aufzeichnung angehalten ist, bleibt sie an dieser Stelle stumm, und nichts davon wird aufgezeichnet. NeoPBX sagt erst, dass sie angehalten ist, wenn sie stumm ist. Lässt sie sich nicht anhalten, beendet NeoPBX sie und sagt das. Dasselbe gilt, wenn sie sich nach dem Anhalten nicht fortsetzen lässt.

## Aufzeichnungen abspielen und aufbewahren {#play-and-keep-recordings}

Öffne **Aufzeichnungen** und wähle ein Gespräch aus, um den Ton abzuspielen oder herunterzuladen. Für mehrere hakst du sie an: **Herunterladen** packt sie in eine ZIP-Datei (bis etwa 2 GB), **Löschen…** löscht sie nach einer Rückfrage. Sind alle Zeilen einer Seite angehakt, zählt **Alle passenden löschen…**, worauf Suche und Filter passen, fragt nach und löscht genau die gezählten Aufzeichnungen. Öffne **Einstellungen** → **Aufzeichnung und Sprache**. Dort stellst du die Aufbewahrungsdauer, den freien Speicherplatz, die Verschlüsselung neuer Dateien und ein Archivziel ein. Der Server bewahrt Aufzeichnungen standardmäßig 90 Tage auf, Nachrichten aus einem [Call Flow](/docs/phone-system/call-flows#take-messages) 30 Tage. Mit einer Aufzeichnung wird auch ihre Kopie im Archiv gelöscht; lässt die sich nicht entfernen, bleibt die Aufzeichnung, und NeoPBX sagt es dir. Ist der Speicher voll oder die Reserve unterschritten, beginnen keine neuen Aufzeichnungen.

Wird der Server beendet, bevor er gespeichert hat, wer in einer Aufzeichnung spricht, findet er die Audiodatei beim nächsten Start wieder und ordnet sie ihrem Anruf zu. Kennt er den Anruf nicht, steht das unter **Admin** → **Start**: Hör dir diese Aufzeichnungen an und lösche, was du nicht brauchst.

### In den Apps {#in-the-apps}

Öffne in der Telefon-App oder der Desktop-App **Letzte** und wähle **Aufzeichnungen**. Die Zeile erscheint, sobald es eine Aufzeichnung gibt, die du hören darfst: von einem deiner Gespräche oder aus deiner Abteilung, wenn du das Recht dazu hast. Wähle eine Aufzeichnung, um sie abzuspielen. **Löschen** siehst du nur, wenn du in der Abteilung Aufzeichnungen löschen darfst. Konnte der Server eine Aufzeichnung nicht löschen, bleibt sie mit dem Grund in der Liste. Die App spielt aus dem Arbeitsspeicher und speichert keinen Ton auf dem Gerät.

![Die Liste der Aufzeichnungen in der Desktop-App mit offenem Player, hell und dunkel](https://img.rath.li/neo-stk/neopbx/pr-2809/recordings-6952e2d1.png "852x720")

### Wenn sich eine Aufzeichnung nicht löschen lässt {#when-a-recording-cant-be-deleted}

NeoPBX spielt eine Aufzeichnung nur dann aus dem Archiv ab, wenn die Kopie die Datei ist, die es archiviert hat. Hat jemand die Kopie auf dem Ziel verändert, liest du das stattdessen.

Eine Aufzeichnung wird zusammen mit ihrer Kopie im Archiv gelöscht. Lässt sich die Kopie auf dem Archivziel nicht entfernen, bleibt die Aufzeichnung und steht als **Nicht gelöscht** in der Liste. Der Server versucht es jede Stunde wieder, bis sie weg ist, und die Admin-Startseite zählt die wartenden. Mit dem Status **Nicht gelöscht** zeigst du nur sie an.

Lässt sich die Kopie nie mehr entfernen, löscht jemand die Aufzeichnung noch einmal, der Aufzeichnungen auf dem ganzen Server löschen darf, normalerweise der Inhaber, und wählt **Löschen und Kopie liegen lassen**. Die Rückfrage nennt das Sicherungsziel und den Ort, an dem die Kopie liegt, auch wenn das Ziel inzwischen woandershin zeigt. Beides steht danach im Audit-Log, damit du später zeigen kannst, was wo liegen geblieben ist.

Liegen die Kopien nicht auf dem Ziel des Archivs, etwa weil sein Laufwerk nicht da ist oder das Ziel jetzt auf einen anderen Server zeigt, löscht NeoPBX keine Kopie und schreibt keine neue. Siehe [Wenn auf einem Ziel die Kopien fehlen](/docs/server/backup#when-a-target-doesnt-hold-its-copies). Lassen sich nur einzelne Aufzeichnungen nicht archivieren, sagt die Admin-Startseite, wie viele es sind, wie alt die älteste ist und woran es liegt.

### Wenn das Ziel des Archivs ausgeschaltet ist {#when-the-archives-target-is-switched-off}

Schaltest du das Sicherungsziel des Archivs unter **Einstellungen** → **Sicherung und Updates** aus, hält das Archiv an, und die Admin-Startseite meldet **Aufzeichnungen werden nicht archiviert**. Aufzeichnungen, die auf das Ziel verschoben würden, bleiben so lange auf dem Server. Was schon auf dem Ziel liegt, lässt sich weiter abspielen und löschen.

Schalte das Ziel wieder ein oder wähle unter **Einstellungen** → **Aufzeichnung und Sprache** bei **Archivieren nach** ein anderes. Wählen kannst du nur ein Ziel, das eingeschaltet ist. Werden auch geplante Sicherungen auf das Ziel kopiert, beginnt das mit dem Einschalten ebenfalls wieder.

### Wenn das Laufwerk mit den Aufzeichnungen fehlt {#when-the-drive-with-the-recordings-is-away}

Liegen die Aufzeichnungen auf einem eigenen Laufwerk und ist es nicht eingehängt, meldet die Admin-Startseite **Die Dateien der Gesprächsaufzeichnungen fehlen**. NeoPBX löscht dann keine Aufzeichnung, weder wegen ihres Alters noch wenn du eine löschst: Die verschwindet, sobald das Laufwerk wieder da ist. Damit der Server beides unterscheiden kann, liegt im Ordner `recordings` des Medienordners eine Datei namens `.neopbx-files`. Lass sie dort.

Sind die Dateien verloren, etwa nachdem du eine Sicherung ohne die Aufzeichnungen wiederhergestellt hast, lege in diesem Ordner eine leere Datei namens `.neopbx-files` an. Danach werden Aufzeichnungen wieder zu ihrer Zeit gelöscht.

Neue Aufzeichnungen, die entstehen, während das Laufwerk fehlt, warten auf dem Speicher des Servers. Du kannst sie wie immer abspielen, die Admin-Startseite nennt ihre Anzahl, und der Server verschiebt sie innerhalb einer Minute, sobald das Laufwerk wieder da ist. Lässt sich eine nicht verschieben, bleibt sie liegen, und die Admin-Startseite sagt, warum. Der freie Speicherplatz, den du als Reserve eingestellt hast, gilt so lange für den Speicher des Servers: Wird er knapp, beginnen keine neuen Aufzeichnungen.

Auch eine Begrüßung, die du am Telefon aufsprichst, während das Laufwerk mit den Begrüßungen fehlt, wartet so. Anrufer hören die Standardbegrüßung, bis das Laufwerk wieder da ist. Begrüßungen von Mailboxen und Menüs, Ansagen, Wartemusik und Chatdateien, die du in dieser Zeit hochlädst, lehnt NeoPBX mit dem Grund ab: Lade sie noch einmal hoch, sobald das Laufwerk wieder da ist. Die Admin-Startseite nennt den Ordner.

### Nach dem Update von einer früheren Version {#after-an-update-from-an-earlier-version}

Frühere Versionen gaben einer Aufzeichnung kein Löschdatum, wenn der Server während des Gesprächs beendet wurde. Nach dem Update bekommt jede davon das Datum, das ihre Regel oder die Einstellung bei der Aufnahme vorgab, aber frühestens eine Woche nach dem Update. Willst du eine behalten, lade sie in dieser Woche herunter. Aufzeichnungen aus der Zeit, in der du sie für immer behalten hast, bleiben.

## Eine Mail bei neuen Aufzeichnungen bekommen {#get-a-mail-about-new-recordings}

Öffne **Admin**, **Personen**, bearbeite die Nebenstelle und aktiviere **Mail bei neuen Aufzeichnungen**. Die Person bekommt dann bei jeder neuen Aufzeichnung ihrer Gespräche eine Mail: wer gesprochen hat, wann und wie lange. Der Link führt nach der Anmeldung zur Aufzeichnung in der Konsole. Die Audiodatei ist nie in der Mail. Dafür muss der [Mailversand](/docs/server/mail) eingerichtet sein. Ab Werk ist die Option aus.

## Aufzeichnungen in Text umwandeln {#turn-recordings-into-text}

Öffne **Einstellungen** → **Aufzeichnung und Sprache**, geh zu **Transkripte** und schalte **Aufzeichnungen transkribieren** ein. Neue Aufzeichnungen bekommen dann ein Transkript, das beim Anruf unter dem Player steht. Ab Werk sind Transkripte aus. Mit der lokalen Engine bleibt der Ton auf deinem Server.

Eine Warteschlange oder Nebenstelle kann vom Server abweichen. Bearbeite sie und stelle **Transkripte der Aufzeichnungen** auf **Wie auf dem Server**, **Ein** oder **Aus**. Sind an einem Anruf mehrere beteiligt, schlägt ein **Aus** jedes **Ein**. Zum Einschalten brauchst du zusätzlich `server.config`. Nach dem Ausschalten entstehen keine neuen Transkripte; die vorhandenen bleiben, bis ihre Aufzeichnungen gelöscht werden.

Notrufe, Anrufe bei Hilfetelefonen und Anrufe, bei denen jemand der Aufzeichnung widersprochen hat, bekommen nie ein Transkript, egal was du einstellst. Nach einem Notruf aus einer Abteilung kann der Notdienst zurückrufen. Deshalb bekommt dort eine Stunde lang auch kein Anruf von außen eines. Ein Transkript entsteht, sobald der Anruf vorbei ist.

## Die Stimmung eines Anrufs sehen {#see-the-mood-of-a-call}

![Ein Transkript mit Zusammenfassung und der Stimmung des Anrufs](shot:call-mood)

Schalte in denselben Einstellungen unter **Zusammenfassungen** den Punkt **Stimmung der Anrufe bewerten** ein. Jedes neue Transkript einer Aufzeichnung bekommt dann eine Bewertung von 1 (sehr negativ) bis 5 (sehr positiv). Dafür brauchst du die Texterzeugung, und es gilt für die Abteilungen, die du dort anhakst. Die Transkripte dieser Abteilungen gehen an den Dienst, den du eingetragen hast.

Wer das Transkript lesen darf, sieht auch die Bewertung. Der Bericht **Stimmung der Anrufe pro Tag** zeigt den Durchschnitt jeder Warteschlange nur für abgeschlossene Tage in der Zeitzone des Servers, mit mindestens 5 bewerteten Anrufen, die mindestens zwei Agenten angenommen haben. Stündliche Berichte zeigen keinen Durchschnitt. Bewertungen einzelner Agenten zeigt NeoPBX nicht. Voicemail und Nachrichten, die Anrufer in einem Anrufablauf hinterlassen, bekommen keine Bewertung.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Jede Nebenstelle kann ihre eigenen Gesprächsaufzeichnungen abspielen und herunterladen. Für Zugriff und Löschung in einer Abteilung brauchst du `recording.view` bzw. `recording.delete`. Regeln änderst du mit `recording.edit`. Für Trunk- und Serverregeln muss die Berechtigung aus einer Systemrolle kommen. Für Servervorgaben brauchst du `server.config`.

Rufe mit den [Aufzeichnungsregeln](/docs/command-line/reference/recording-rules) die Regeln für Nebenstellen ab. Befehle für Audiodateien und Aufbewahrung findest du unter [Aufzeichnungen](/docs/command-line/reference/recordings).


```bash
neopbx recording-rules list --applies-to extension
```
