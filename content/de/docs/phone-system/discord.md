---
title: Discord-Sprachkanäle
seoTitle: Discord-Sprachkanäle für Anrufer - NeoPBX-Doku
description: Lass Anrufer mit einem normalen Telefon in einem Discord-Sprachkanal sprechen und nimm ihre Anrufe in Discord an.
order: 25
---

Wer ein normales Telefon hat, wählt eine Nummer und spricht mit den Leuten in einem Discord-Sprachkanal. Der Discord-Bot von NeoPBX tritt dem Kanal bei, sobald der erste Anrufer durch ist, und verlässt ihn, wenn der letzte auflegt. Mehrere Anrufer teilen sich einen Kanal. Anrufer von intern, Anrufer von extern, ein Tastenmenü und ein Anrufablauf kommen hinein.

Zu jedem Anruf kann der Bot eine Nachricht in den Chat des Kanals schreiben. Die Leute dort nehmen den Anruf mit den Knöpfen darunter an, schalten ihn stumm oder schicken ihn weiter.

Solange ein Admin keinen Bot-Token gespeichert hat, läuft nichts: Der Server öffnet dann keine Verbindung zu Discord. Daten gehen nur zu Discord, deshalb muss kein Port von außen geöffnet werden.

## Was du brauchst {#what-you-need}

- Einen Bot aus der eigenen Discord-Anwendung deiner Organisation. Der Token eines persönlichen Kontos wird abgelehnt, ebenso der Token eines Benutzers, der kein Bot ist.
- Den Bot auf deinem Discord-Server, mit diesen Berechtigungen im Sprachkanal: Kanal ansehen, Verbinden, Sprechen und Nachrichten senden, dazu Nickname ändern auf dem Server. Der Einladungslink fragt genau danach.
- Ein leeres Feld **Interactions Endpoint URL** in den Einstellungen der Anwendung im Developer Portal von Discord. Steht dort eine Adresse, schickt Discord das Drücken der Knöpfe unter der Nachricht dorthin und nicht zu NeoPBX.
- Die Berechtigung in NeoPBX, einen Bot zu verbinden (`integration.edit`, mit frischer Anmeldung) und Kanäle einzurichten (`discord.edit`).

Als Nickname zeigt der Bot „Telefon verbunden“, oder den Namen des Anrufers, wenn du das erlaubst, solange ein Telefon im Kanal ist. So spricht niemand mit einem Telefon, ohne es zu sehen. Ein Bot, der seinen Nickname nicht ändern darf, tritt nicht bei. Einer, der keine Nachrichten senden darf, tritt bei, schreibt aber keine.

Ein Bot hat pro Discord-Server eine Sprachverbindung. Solange er in einem Kanal gebraucht wird, kommt ein Anruf für einen anderen Kanal desselben Servers nicht hinein und [geht weiter](#when-nobody-takes-the-call). Ein zweiter Bot auf demselben Server kann zur gleichen Zeit einen anderen Kanal bedienen.

## Den Bot einrichten {#set-up-the-bot}

Öffne **Einstellungen** → **Integrationen und API** und such den Teil **Discord**.

1. Erstelle im Developer Portal von Discord eine Anwendung und füge ihr einen Bot hinzu.
2. Kopiere den Token des Bots und füge ihn mit **Bot verbinden** ein. NeoPBX prüft ihn bei Discord und speichert ihn verschlüsselt. Er wird nicht wieder angezeigt.
3. Öffne das Menü des Bots, wähle **Einladungslink kopieren** und öffne den Link, um den Bot zu deinem Discord-Server hinzuzufügen.

::: note
Hast du den Bot vor Version 1.4.0 hinzugefügt? Dann kann er noch keine Nachrichten schreiben. Kopiere seinen Einladungslink noch einmal, öffne ihn und füge den Bot demselben Server erneut hinzu. Bis dahin kommen Anrufe ohne Nachricht.
:::

Die Zeile des Bots zeigt seine Verbindung: **Verbunden**, **Verbindet**, **Token abgelehnt** oder **Nicht verbunden**, dazu die Server, auf denen er ist. Mit **Kanal testen…** tritt der Bot einem Sprachkanal kurz bei. Das Ergebnis sagt in Worten, was fehlt: der Token, ein Bot, der nicht auf dem Server ist, ein fehlender Kanal, eine fehlende Berechtigung, ein voller Kanal oder eine Sprachverbindung, die nicht zustande kam. Es sagt auch, wenn der Bot beitritt, dort aber keine Nachrichten schreiben kann. Wer einen Token ersetzt oder einen Bot entfernt, beendet seine Anrufe.

## Einen Kanal hinzufügen {#add-a-channel}

Öffne **Nachrichten** → **Discord** und wähle **Kanal hinzufügen**. Wähle den Bot, den Discord-Server und den Sprachkanal und stell dann ein:

- **Nummer**: die interne Nummer, die man wählt. Sie kommt aus dem Nummernbereich der Abteilung, wie jede andere Nummer.
- **Name**: So zeigen ihn die Anrufliste und die Live-Übersicht.
- **Von intern**: Wer den Kanal von einer Nebenstelle wählen darf. Personen der Abteilung des Kanals (die Voreinstellung), Personen ausgewählter Abteilungen oder alle. Sie brauchen außerdem die Berechtigung `discord.use`, die die eingebauten Rollen Benutzer und höher haben.
- **Von extern**: Wer den Kanal auf der Nummer einer Leitung anrufen darf. Niemand, bis du eines davon erlaubst: **Eigene Handynummern der Personen** (die Nummer, die eine Person für Weiterleitungen eingetragen hat, wenn diese Person den Kanal von intern nutzen darf), **Weitere Nummern** (eine Liste, eine Nummer pro Zeile) oder **Alle, die anrufen**, das jeden Anrufer mit übermittelter Nummer hineinlässt. Eine unterdrückte Nummer kommt nie hinein.
- **PIN**: 4 bis 12 Ziffern, die Anrufer von extern eingeben, nachdem ihre Nummer gepasst hat. Sie darf nicht aus lauter gleichen Ziffern bestehen und keine Folge wie 1234 sein.
- **Wenn niemand den Anruf annimmt**: Wohin der Anruf dann geht und wie lange ein Anrufer allein wartet. Siehe [Wenn niemand den Anruf annimmt](#when-nobody-takes-the-call).
- **Längster Anruf in Minuten**: standardmäßig 180, 0 für keine Grenze.
- **Was der Anrufer hört**: siehe [Was Anrufer hören und drücken](#what-callers-hear-and-press).
- **Was in Discord passiert**: [die Nachricht](#the-message-about-a-call), wer ihre Knöpfe drücken darf, und [die Töne](#sounds-in-discord).

Die Nummer eines Anrufers kann gefälscht sein. Die PIN hält Fremde draußen, setz also immer eine, wenn du Anrufer von extern zulässt. Fünf falsche PINs von einer Nummer innerhalb von 15 Minuten beenden die Anrufe dieser Nummer, bis das Zeitfenster vorbei ist. Zwanzig falsche PINs von allen Nummern sperren die PIN-Abfrage des Kanals für alle.

Um einen Kanal von einer Leitung aus zu erreichen, wähle **Discord-Kanal** als Ziel einer eingehenden Nummer oder als Taste eines Sprachmenüs. Siehe [Eingehende Anrufe](/docs/phone-system/inbound). In einem Anrufablauf nimmst du [den Schritt für Discord](#send-a-call-from-a-call-flow).

Die Seite **Discord** zeigt, wie viele Anrufer in jedem Kanal sind, auf ihn warten oder dort klingeln. **Anrufe beenden** beendet sie alle, und der Bot geht.

Ein Anruf wird nie aufgezeichnet, solange er in einem Discord-Kanal ist, egal was die Aufzeichnungsregeln der Nebenstelle oder Leitung des Anrufers sagen, denn die Leute in Discord haben nicht zugestimmt. Geht der Anruf an eine Person oder eine Warteschlange weiter, gelten die Aufzeichnungsregeln für diesen Teil. Die Anrufliste hält fest, wer welchen Kanal wie lange angerufen hat.

## Wenn niemand den Anruf annimmt {#when-nobody-takes-the-call}

Ohne weitere Einstellung hört der Anrufer den Grund, und der Anruf endet. Unter **Wenn niemand den Anruf annimmt** gibst du ihm ein Ziel:

- **Der Anruf geht an** nimmt ein Ziel, etwa eine Warteschlange oder eine Person. Dorthin geht der Anruf, wenn der Bot nicht beitreten kann, der Kanal voll ist, niemand da ist oder die Verbindung zu Discord abreißt, auch mitten im Gespräch.
- **Sekunden, die ein Anrufer allein wartet** sagt, wie lange ein Anrufer in einem leeren Kanal bleibt. Mit 0, der Voreinstellung, wartet er ohne Ende.

Wen der Kanal nicht hineinlässt, der kommt auch nicht zu diesem Ziel. Er hört den Grund, und der Anruf endet. Ein Anruf, den die Leute in Discord angenommen haben, ist vorbei, wenn sie gehen.

## Die Nachricht zu einem Anruf {#the-message-about-a-call}

Mit **Zu jedem Anruf eine Nachricht schreiben** schreibt der Bot pro Anruf eine Nachricht in den eigenen Chat des Sprachkanals. Er ändert sie, während der Anruf läuft: Es klingelt, der Anrufer wartet oder spricht seit wann, wer angenommen hat und wie der Anruf endete. Neue Kanäle schreiben Nachrichten. Kanäle aus der Zeit vor Version 1.4.0 schreiben keine, bis du es einschaltest.

- **Rolle benachrichtigen** wählt eine Rolle des Discord-Servers, die benachrichtigt wird, wenn die Nachricht erscheint. Discord benachrichtigt eine Rolle nur, wenn in ihren Einstellungen allen erlaubt ist, sie zu erwähnen. Die Liste sagt, welche Rollen der Bot nicht benachrichtigen kann.
- **Namen des Anrufers in Discord zeigen** nennt einen Anrufer in der Nachricht und im Nickname des Bots, als „Telefon: Alice Beispiel“. Der Name kommt von einer Person der Telefonanlage oder aus dem Firmentelefonbuch. Ein Name, den der Anbieter des Anrufers mitschickt, wird nie gezeigt. Ohne Namen steht dort „Ein Anrufer“.
- **Nummer des Anrufers in der Nachricht zeigen** ist zunächst aus. Eine unterdrückte Nummer bleibt unterdrückt.

### Die Knöpfe {#the-buttons}

**Wer annehmen, stummschalten, auflegen und weiterschicken darf** wählt die Rolle, deren Leute die Knöpfe drücken dürfen, oder alle auf dem Server. Mit **Niemand**, der Voreinstellung, hat die Nachricht keine Knöpfe.

- **Annehmen** und **Ablehnen** gibt es, solange ein Anruf [erst klingelt](#ring-first).
- **Stummschalten** gilt, bis jemand **Stummschaltung aufheben** drückt. Der Anrufer kann das mit der Taste 1 nicht aufheben. Wer sich selbst stumm geschaltet hat, bleibt stumm, bis er wieder die 1 drückt.
- **Weiterschicken** gibt den Anruf weiter. Den Knopf gibt es nur, wenn der Anruf irgendwohin kann: der Weg **Aus Discord weitergeschickt** in einem Anrufablauf oder das Ziel unter **Wenn niemand den Anruf annimmt**.
- **Auflegen** beendet den Anruf. In einem Anrufablauf geht er bei **Gespräch zu Ende** weiter, wenn das irgendwohin führt.

NeoPBX prüft die Rolle bei jedem Drücken. Wer sie nicht hat oder zu spät kommt, bekommt eine Antwort, die nur er sieht. Das Audit-Log hält jedes Drücken fest, das gezählt hat.

## Einen Anruf aus einem Anrufablauf schicken {#send-a-call-from-a-call-flow}

Der Schritt **Mit Discord verbinden** in einem [Anrufablauf](/docs/phone-system/call-flows) schickt den Anrufer in einen Kanal. Wer hineinkommt, sagen auch hier die Regeln des Kanals, und seine PIN wird abgefragt.

![Der Schritt, der einen Anruf mit Discord verbindet und erst klingeln lässt](shot:docs-discord-step-de)

Unter **Wohin es weitergeht** hat jedes Ende seinen eigenen Weg:

| Weg | Wann |
|---|---|
| Niemand da | Innerhalb der **Sekunden, die der Anrufer allein wartet** (standardmäßig 60) war niemand im Kanal, oder niemand hat einen klingelnden Anruf angenommen |
| Nicht erreichbar | Der Bot kann nicht beitreten, der Kanal ist voll, oder die Verbindung reißt ab |
| Nicht reingelassen | Die Regeln des Kanals oder seine PIN halten den Anrufer draußen. Bleibt der Weg offen, gilt **Nicht erreichbar** |
| Gespräch zu Ende | Die Leute in Discord sind gegangen, oder jemand hat **Auflegen** gedrückt |
| Zeit abgelaufen | Die längste Anrufdauer ist um |
| Abgelehnt | Jemand hat **Ablehnen** gedrückt. Bleibt der Weg offen, gilt **Niemand da** |
| Aus Discord weitergeschickt | Jemand hat **Weiterschicken** gedrückt |

**Niemand da** und **Nicht erreichbar** müssen irgendwohin führen. Bleiben **Gespräch zu Ende** und **Zeit abgelaufen** offen, endet der Anruf dort. Das Ziel unter **Wenn niemand den Anruf annimmt** gilt in einem Ablauf nicht.

Unter **Weitere Einstellungen** kann der Schritt etwas anderes sagen als der Kanal: was der Anrufer hört, die Nachricht und die Töne.

### Erst klingeln {#ring-first}

Unter **Wenn ein Anruf kommt** lässt **Sofort verbinden** den Anrufer gleich in den Kanal. **Erst klingeln** schreibt die Nachricht mit **Annehmen** und **Ablehnen**, und der Anrufer hört das Freizeichen. Der Bot tritt bei, wenn jemand annimmt. Nach den **Sekunden, die es klingelt**, standardmäßig 30, geht der Anruf bei **Niemand da** weiter.

Dafür braucht es eine Rolle, die annehmen darf, und einen Bot, der schreiben darf. Der Editor warnt, wenn eines davon fehlt. So ein Anruf geht bei **Nicht erreichbar** weiter.

## Töne in Discord {#sounds-in-discord}

Die Leute im Sprachkanal hören einen leisen Ton, wenn ein Anrufer dazukommt und wenn einer geht. Auf Wunsch gibt es auch einen, solange ein Anruf erst klingelt. Der Bot ist dann im Kanal, solange es klingelt. Anrufer hören diese Töne nicht.

Jeder der drei kann der Standardton sein, kein Ton oder eine eigene [Ansage](/docs/server/prompts#add-your-own-announcement), von der die ersten 5 Sekunden spielen. Der Knopf neben der Liste spielt sie ab. Neue Kanäle beginnen mit den Tönen fürs Dazukommen und Gehen. Kanäle aus der Zeit vor Version 1.4.0 bleiben still, bis du sie einschaltest.

![Was in Discord passiert: die Nachricht, die Rollen und die Töne](shot:docs-discord-channel-de)

## Was Anrufer hören und drücken {#what-callers-hear-and-press}

1. Der Anrufer wählt die Nummer des Kanals, die Nummer der Leitung oder die Menütaste.
2. Ein Anrufer von extern gibt auf Nachfrage die PIN und die Raute ein.
3. Der Anrufer hört „Einen Moment bitte. Sie werden mit dem Discord-Kanal verbunden.“ und dann „Sie sind jetzt im Discord-Kanal. Um Ihr Mikrofon aus- oder einzuschalten, drücken Sie die Taste 1.“ Ist noch niemand da, hört er „Im Moment ist sonst niemand im Kanal.“
4. Die Taste **1** schaltet stumm und wieder ein, mit einem kurzen Ton.
5. Auflegen verlässt den Kanal. Mit dem letzten Anrufer geht der Bot.

Was sie hören, änderst du unter **Was der Anrufer hört**:

- **Begrüßung**: die Standardansage, nichts oder eine eigene [Ansage](/docs/server/prompts#add-your-own-announcement). Die eigene spielt bis zum Ende, bevor der Anrufer hineinkommt.
- **Beim Warten**: Musik, Freizeichen oder nichts, bis der Bot da ist. Bei Musik wählst du die Klasse.
- **Sagen, wie man sich stummschaltet**: ob Anrufer von der Taste 1 hören. Die Taste geht in jedem Fall.

Ein Anruf, der anderswo weitergeht, tut das ohne ein Wort. Einer, der nirgendwohin kann, endet mit einem gesprochenen Satz, wenn die Zeit um ist, ein Admin ihn beendet hat, der Bot aus dem Kanal entfernt wurde oder die Verbindung zu Discord abgerissen ist. Muss der Bot dem Kanal neu beitreten, um die Verbindung zu reparieren, und dauert das länger als drei Sekunden, hören die Anrufer, dass die Verbindung wiederhergestellt wird. Auch wer auf den Bot wartet, hört einen Satz, wenn der Bot nicht beitreten kann oder der Ton nicht zustande kommt.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `discord.view` siehst du die Kanäle einer Abteilung, mit `discord.edit` änderst du sie. Einen Bot zu verbinden braucht `integration.edit` und eine frische Anmeldung. Mit [mehreren Firmen auf einem Server](/docs/administration/departments#multi-company-mode) braucht auch der erste Kanal einer Firma in einem Discord-Server `integration.edit`. Danach sehen die eigenen Admins der Firma dort die Sprachkanäle und Rollen und fügen weitere Kanäle hinzu. Wer `discord.view` nicht hat, sieht trotzdem die Kanäle, die er von seiner eigenen Nebenstelle wählen darf, nur mit Nummer und Name. Die Telefon-App und das Auto nutzen diese Liste.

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

Damit eine Rolle Anrufe annehmen darf und benachrichtigt wird, liste die Rollen des Servers auf. Setze `<bot-id>` und `<server-id>` wie eben ein, die ID der Rolle für `<role-id>` und die ID, die `neopbx discord channels` ausgibt, für `<phone-channel-id>`:

```bash
neopbx discord roles <bot-id> <server-id>
neopbx discord change <phone-channel-id> --message --ping-role <role-id> --control-role <role-id>
```

Alle Befehle stehen in der [Befehlsreferenz zu Discord](/docs/command-line/reference/discord).
