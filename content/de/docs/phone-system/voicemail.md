---
title: Voicemail
description: Leite unbeantwortete Anrufe an persönliche oder geteilte Mailboxen weiter, nimm Ansagen auf und hör Nachrichten ab.
order: 15
---

Jede Nebenstelle hat eine Mailbox. Eine geteilte Mailbox eignet sich, wenn mehrere Personen Nachrichten für dieselbe Nummer abhören sollen.

![Die geteilte Support-Mailbox von Fernhill IT](shot:docs-mailboxes)

## Eine Mailbox einrichten {#set-up-a-mailbox}

1. Öffne **Voicemail** und wähle deine **Mailbox**. Aktiviere unter **Einstellungen** die Option **Anrufer können Nachrichten hinterlassen**. Mit **Unbeantwortete Anrufe annehmen** springt die Mailbox ein, wenn niemand abhebt.
2. Öffne **Ansagen**. Wähle bei **Nicht erreichbar** oder **Im Gespräch** die Aktion **Hochladen…**, **Mit dem Mikrofon aufnehmen…** oder **Am Telefon aufnehmen**. Für das Mikrofon musst du die Konsole über HTTPS öffnen: Wähle **Aufnahme starten**, sprich, wähle **Stopp**, hör dir die Aufnahme an und wähle **Speichern**. Soll im Urlaub eine andere Ansage laufen, nimm **Vorübergehend** auf und aktiviere unter **Einstellungen** die Option **Vorübergehende Ansage abspielen**. Ist ihr Ende vorbei und du schaltest sie wieder ein oder nimmst sie neu auf, läuft sie, bis du sie ausschaltest oder ein neues Ende setzt.
3. Für eine geteilte Mailbox öffnest du **Mailboxen** und wählst **Geteilte Mailbox anlegen**. Vergib eine freie **Nummer**, wähle die **Abteilung** und füge unter **Wer sie abhört** Nebenstellen hinzu. Wähle die Mailbox als Ziel **Voicemail** bei einer Rufnummer, einer eingehenden Regel, einem Menü oder einer Weiterleitung.

## Nachrichten abhören {#listen-to-messages}

Öffne unter **Voicemail** den Reiter **Nachrichten** und wähle eine Zeile. Beim Abspielen wird die Nachricht als abgehört markiert. **Weiterleiten…** schickt eine Kopie an eine andere Mailbox. Wähle `*97` für die eigene Mailbox dieses Telefons. Um eine andere Mailbox zu wählen, rufe eine Rufnummer an, die auf das Abhörmenü geleitet ist, und gib Mailboxnummer und PIN ein, jeweils gefolgt von der Rautetaste. Die PIN legst du unter **Einstellungen** fest. Ein Tischtelefon mit Nachrichtenlampe kann neue Nachrichten anzeigen.

Anrufer hören die Ansage und sprechen nach dem Signalton. Mit der Rautetaste überspringen sie die Ansage. Mit der Sterntaste erreichen sie die eingestellte Vermittlung. Eine volle Mailbox nimmt keine weiteren Nachrichten an. Ist der [Mailversand](/docs/server/mail) eingerichtet, verschickt **Mail bei neuen Nachrichten** einen Link oder die Aufnahme. Ist die Aufnahme zu groß oder nicht lesbar, enthält die Mail stattdessen einen Link, und die Nachricht bleibt in der Mailbox, auch bei **Eine Mail mit der Aufnahme, danach löschen**.

## Transkripte der Nachrichten {#transcripts-of-messages}

![Transkripte der Voicemail in den Einstellungen einer Mailbox](shot:voicemail-transcripts)

Sind [Transkripte](/docs/phone-system/recording) auf dem Server eingerichtet, bekommen neue Nachrichten eines, und es steht auch in der Mail zur Nachricht. Eine Mailbox kann vom Server abweichen: Stelle **Transkripte der Voicemail** in der Nebenstelle oder in den **Einstellungen** der Mailbox auf **Wie auf dem Server**, **Ein** oder **Aus**. Eine geteilte Mailbox hat dort ihre eigene Einstellung.

Für deine eigene Mailbox kannst du Transkripte selbst ausschalten. Wieder einschalten kann sie nur ein Administrator. Zum Einschalten braucht es zusätzlich `server.config`. Vorhandene Transkripte bleiben, bis ihre Nachrichten gelöscht werden.

Eine Nachricht von einem Hilfetelefon bekommt nie ein Transkript. Nach einem Notruf aus einer Abteilung kann der Notdienst zurückrufen. Deshalb bekommt dort eine Stunde lang keine Nachricht von außen eines. Die Nachrichten selbst kommen wie gewohnt an.

## Den Status am Telefon ändern {#change-your-status-by-phone}

Wähle `*97` an deinem eigenen Telefon und drücke die 5. Das Menü nennt deinen Status. Drücke 1 für verfügbar, 2 für abwesend, 3 für nicht stören, 4 oder 5 für deine zwei eigenen Status. Der nächste Anruf richtet sich danach. Das Menü bietet das nur an deinem eigenen Telefon an. So kann niemand, der deine PIN kennt, deinen Status von woanders ändern.

## Aus dem Telefonmenü nach draußen anrufen {#call-out-from-the-voicemail-menu}

Ein Administrator kann erlauben, dass das Menü einer Mailbox jede Nummer anruft. Öffne die **Einstellungen** der Mailbox und aktiviere **Aus dem Telefonmenü jede Nummer anrufen**. Die Option ist ab Werk aus und gilt nicht für geteilte Mailboxen. Drücke im Menü die 6, gib die Nummer ein und drücke die Rautetaste.

Der Anruf nutzt die Rechte, ausgehenden Regeln, Grenzen und die Rufnummer der Nebenstelle und zählt für sie. Wer von außen anruft, braucht eine PIN mit mindestens sechs Ziffern. Wer die PIN kennt, kann auf deine Kosten jede Nummer anrufen, und die angerufene Person sieht die Nummer der Nebenstelle. Nach falschen PINs wird die Mailbox gesperrt; jede weitere Sperre dauert doppelt so lang, höchstens einen Tag.

Von außen ruft das Menü keine Notrufnummern und keine Hilfetelefone an. Leg auf und wähle die Notrufnummer direkt. An einem Telefon deines NeoPBX geht eine im Menü eingegebene Notrufnummer als Notruf raus.

## Nachrichten auf ein Sicherungsziel kopieren {#copy-messages-to-a-backup-target}

NeoPBX kann Nachrichten in einen Ordner, auf einen SFTP-Server oder in einen S3-Speicher kopieren. Lege zuerst unter [Sicherung](/docs/server/backup) ein Ziel an.

1. Öffne **Admin**, **Eingehende Anrufe**, **Geteilte Voicemail**, **Einstellungen**. Wähle unter **Archiv** bei **Archivieren nach** das Ziel.
2. Lege **Archivieren nach (Tagen)** fest. Bei 0 wird jede Nachricht innerhalb einer Stunde kopiert.
3. Entscheide, ob du **Kopien behalten, wenn Nachrichten zu alt werden** aktivierst. Ist die Option aus, wird eine Kopie mit ihrer Nachricht gelöscht. Löscht jemand eine Nachricht, wird die Kopie immer mit gelöscht.

![Das Voicemail-Archiv in der Konsole](shot:voicemail-archive)

Die Kopien sind einfache WAV-Dateien. Die Nachrichten bleiben auf dem Server. Schlägt eine Kopie fehl, versucht NeoPBX es jede Stunde erneut. Den Fehler zeigen die Admin-Startseite und diese Seite.

Fehlt die Datei einer Nachricht auf dem Server, etwa nachdem du eine Sicherung ohne die Voicemail wiederhergestellt hast, spielt NeoPBX die Nachricht aus ihrer Kopie ab und legt die Datei wieder an. Das geht mit Kopien, die nach dem Update auf diese Version entstanden sind, und auch beim Weiterleiten der Nachricht.

Verschiebst du eine Nachricht in eine andere Mailbox, zieht ihre Kopie mit um: Nach einer Wiederherstellung kommt die Nachricht in die Mailbox zurück, in die du sie verschoben hast.

## Alle Nachrichten löschen {#delete-every-message}

Wähle in denselben Einstellungen **Alle Nachrichten löschen…**, setze den Haken bei **Endgültig löschen** und bestätige mit deinem Passwort. Das geht nur in der Konsole, nicht über die Kommandozeile oder mit einem API-Token. Das löscht jede Nachricht in jeder Mailbox, die du verwaltest, mit ihrer Kopie im Archiv. Ansagen und Einstellungen bleiben.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Der Besitzer und zugewiesene Nebenstellen können ihre Nachrichten abhören. Mit `voicemail.view` öffnest du **Mailboxen** für die jeweiligen Abteilungen. Mit `voicemail.edit` verwaltest du geteilte Mailboxen. Für Aufbewahrung, Kontingente, PIN-Vorgaben und das Archiv brauchst du `server.config`. Um das Archivziel zu wählen, brauchst du außerdem `backup.view`. Ist ein Archiv eingestellt, kann es nur eine angemeldete Person auf ein anderes Ziel umstellen oder ausschalten. Ohne Archiv bekommen Nachrichten, die noch keine Kopie haben, auch keine mehr; die Konsole nennt dir die Anzahl, bevor du bestätigst.

Rufe mit den [Voicemail-Befehlen](/docs/command-line/reference/voicemail) die Mailboxen ab, auf die dein Token zugreifen kann.


```bash
neopbx voicemail mine
```
