---
title: Discord-Sprachkanäle
seoTitle: Discord-Sprachkanäle für Anrufer - NeoPBX-Doku
description: Lass Anrufer mit einem normalen Telefon eine Nummer wählen und in einem Discord-Sprachkanal sprechen, von intern oder von extern mit PIN.
order: 25
---

Wer ein normales Telefon hat, wählt eine Nummer und spricht mit den Leuten in einem Discord-Sprachkanal. Der Discord-Bot von NeoPBX tritt dem Kanal bei, sobald der erste Anrufer durch ist, und verlässt ihn, wenn der letzte auflegt. Mehrere Anrufer teilen sich einen Kanal. Anrufer von intern, Anrufer von extern und ein Tastenmenü kommen auf demselben Weg hinein.

Solange ein Admin keinen Bot-Token gespeichert hat, läuft nichts: Der Server öffnet dann keine Verbindung zu Discord. Daten gehen nur zu Discord, deshalb muss kein Port von außen geöffnet werden.

## Was du brauchst {#what-you-need}

- Einen Bot aus der eigenen Discord-Anwendung deiner Organisation. Der Token eines persönlichen Kontos wird abgelehnt, ebenso der Token eines Benutzers, der kein Bot ist.
- Den Bot auf deinem Discord-Server, mit diesen Berechtigungen im Sprachkanal: Kanal ansehen, Verbinden und Sprechen, dazu Nickname ändern auf dem Server. Der Einladungslink fragt genau danach.
- Die Berechtigung in NeoPBX, einen Bot zu verbinden (`integration.edit`, mit frischer Anmeldung) und Kanäle einzurichten (`discord.edit`).

Als Nickname zeigt der Bot „Telefon verbunden“, oder den Namen des Anrufers, wenn du das erlaubst, solange ein Telefon im Kanal ist. So spricht niemand mit einem Telefon, ohne es zu sehen. Ein Bot, der seinen Nickname nicht ändern darf, tritt nicht bei.

Ein Bot hat pro Discord-Server eine Sprachverbindung. Ein zweiter Kanal desselben Servers wartet, bis der erste frei ist. Ein zweiter Bot auf demselben Server kann zur gleichen Zeit einen anderen Kanal bedienen.

## Den Bot einrichten {#set-up-the-bot}

Öffne **Einstellungen** → **Integrationen und API** und such den Teil **Discord**.

1. Erstelle im Developer Portal von Discord eine Anwendung und füge ihr einen Bot hinzu.
2. Kopiere den Token des Bots und füge ihn mit **Bot verbinden** ein. NeoPBX prüft ihn bei Discord und speichert ihn verschlüsselt. Er wird nicht wieder angezeigt.
3. Öffne das Menü des Bots, wähle **Einladungslink kopieren** und öffne den Link, um den Bot zu deinem Discord-Server hinzuzufügen.

Die Zeile des Bots zeigt seine Verbindung: **Verbunden**, **Verbindet**, **Token abgelehnt** oder **Nicht verbunden**, dazu die Server, auf denen er ist. Mit **Kanal testen…** tritt der Bot einem Sprachkanal kurz bei. Das Ergebnis sagt in Worten, was fehlt: der Token, ein Bot, der nicht auf dem Server ist, ein fehlender Kanal, eine fehlende Berechtigung, ein voller Kanal oder eine Sprachverbindung, die nicht zustande kam. Wer einen Token ersetzt oder einen Bot entfernt, beendet seine Anrufe.

## Einen Kanal hinzufügen {#add-a-channel}

Öffne **Nachrichten** → **Discord** und wähle **Kanal hinzufügen**. Wähle den Bot, den Discord-Server und den Sprachkanal und stell dann ein:

- **Nummer**: die interne Nummer, die man wählt. Sie kommt aus dem Nummernbereich der Abteilung, wie jede andere Nummer.
- **Name**: So zeigen ihn die Anrufliste und die Live-Übersicht.
- **Von intern**: Wer den Kanal von einer Nebenstelle wählen darf. Personen der Abteilung des Kanals (die Voreinstellung), Personen ausgewählter Abteilungen oder alle. Sie brauchen außerdem die Berechtigung `discord.use`, die die eingebauten Rollen Benutzer und höher haben.
- **Von extern**: Wer den Kanal auf der Nummer einer Leitung anrufen darf. Niemand, bis du eines davon erlaubst: **Eigene Handynummern der Personen** (die Nummer, die eine Person für Weiterleitungen eingetragen hat, wenn diese Person den Kanal von intern nutzen darf), **Weitere Nummern** (eine Liste, eine Nummer pro Zeile) oder **Alle, die anrufen**, das jeden Anrufer mit übermittelter Nummer hineinlässt. Eine unterdrückte Nummer kommt nie hinein.
- **PIN**: 4 bis 12 Ziffern, die Anrufer von extern eingeben, nachdem ihre Nummer gepasst hat. Sie darf nicht aus lauter gleichen Ziffern bestehen und keine Folge wie 1234 sein.
- **Namen des Anrufers in Discord zeigen**: Der Nickname des Bots nennt einen Anrufer, den die Telefonanlage kennt, als „Telefon: Alice Beispiel“. Eine Nummer wird nie gezeigt.
- **Längster Anruf in Minuten**: standardmäßig 180, 0 für keine Grenze.

Die Nummer eines Anrufers kann gefälscht sein. Die PIN hält Fremde draußen, setz also immer eine, wenn du Anrufer von extern zulässt. Fünf falsche PINs von einer Nummer innerhalb von 15 Minuten beenden die Anrufe dieser Nummer, bis das Zeitfenster vorbei ist. Zwanzig falsche PINs von allen Nummern sperren die PIN-Abfrage des Kanals für alle.

Um einen Kanal von einer Leitung aus zu erreichen, wähle **Discord-Kanal** als Ziel einer eingehenden Nummer oder als Taste eines Sprachmenüs. Siehe [Eingehende Anrufe](/docs/phone-system/inbound).

Die Seite des Kanals zeigt, wer per Telefon in welchem Kanal ist. **Anrufe beenden** beendet alle Anrufe im Kanal, und der Bot geht.

Ein Anruf in einen Discord-Kanal wird nie aufgezeichnet, egal was die Aufzeichnungsregeln der Nebenstelle oder Leitung des Anrufers sagen, denn die Leute in Discord haben nicht zugestimmt. Die Anrufliste hält fest, wer welchen Kanal wie lange angerufen hat.

## Was Anrufer hören und drücken {#what-callers-hear-and-press}

1. Der Anrufer wählt die Nummer des Kanals, die Nummer der Leitung oder die Menütaste.
2. Ein Anrufer von extern gibt auf Nachfrage die PIN und die Raute ein.
3. Der Anrufer hört „Einen Moment bitte. Sie werden mit dem Discord-Kanal verbunden.“ und dann „Sie sind jetzt im Discord-Kanal. Um Ihr Mikrofon aus- oder einzuschalten, drücken Sie die Taste 1.“ Ist noch niemand da, hört er „Im Moment ist sonst niemand im Kanal.“
4. Die Taste **1** schaltet stumm und wieder ein, mit einem kurzen Ton.
5. Auflegen verlässt den Kanal. Mit dem letzten Anrufer geht der Bot.

Ein Anruf endet mit einem gesprochenen Satz, wenn die Zeit um ist, ein Admin ihn beendet hat, der Bot aus dem Kanal entfernt wurde oder die Verbindung zu Discord abgerissen ist. Muss der Bot dem Kanal neu beitreten, um die Verbindung zu reparieren, und dauert das länger als drei Sekunden, hören die Anrufer, dass die Verbindung wiederhergestellt wird. Auch wer auf den Bot wartet, hört einen Satz, wenn der Bot nicht beitreten kann oder der Ton nicht zustande kommt. Nichts wird wiederholt, der Anrufer kann neu anrufen.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `discord.view` siehst du die Kanäle einer Abteilung, mit `discord.edit` änderst du sie. Einen Bot zu verbinden braucht `integration.edit` und eine frische Anmeldung. Wer `discord.view` nicht hat, sieht trotzdem die Kanäle, die er von seiner eigenen Nebenstelle wählen darf, nur mit Nummer und Name. Die Telefon-App und das Auto nutzen diese Liste.

Bot und Kanal richtest du auch auf der Kommandozeile ein. Lies den Token des Bots aus einer Datei über die Standardeingabe, damit er nicht in der Befehlszeile und im Verlauf der Shell landet:

```bash
neopbx discord connect --name "Fernhill bot" --bot-token-stdin < token.txt
```

Liste dann die Server und Sprachkanäle des Bots auf, füge einen Kanal hinzu und teste ihn. Setze die ID des Bots für `<bot-id>` ein, die ID des Discord-Servers für `<server-id>` und die ID des Sprachkanals für `<channel-id>`. Die Listen geben sie aus:

```bash
neopbx discord bots
neopbx discord voice-channels <bot-id> <server-id>
neopbx discord add --bot <bot-id> --server <server-id> --voice-channel <channel-id> --number 850 --name Support --inside-everyone --outside-people=false
neopbx discord test <bot-id> --server <server-id> --voice-channel <channel-id>
```

Alle Befehle stehen in der [Befehlsreferenz zu Discord](/docs/command-line/reference/discord).
