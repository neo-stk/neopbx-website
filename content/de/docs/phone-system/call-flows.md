---
title: Editor für Anrufabläufe
seoTitle: Call Flows auf einer Karte bauen - NeoPBX-Doku
description: Baue Schritt für Schritt auf einer Karte, was mit einem Anruf passiert, spiele zum Ausprobieren den Anrufer und veröffentliche eine Version.
order: 24
---

Nutze einen Call Flow, wenn der Weg eines Anrufers von mehreren Entscheidungen abhängt, etwa von den Öffnungszeiten, einem Tastendruck und der Antwort eines anderen Systems. Ein Flow hat eine interne Nummer. Nebenstellen können sie wählen, und eingehende Nummern, Regeln für eingehende Anrufe, Sprachmenüs und andere Flows können Anrufe an ihn schicken.

Der Editor zeigt einen Flow als Karte, die sich von oben nach unten liest, und daneben alle Schritte, die du hinzufügen kannst. Jeder Schritt sagt in Worten, was er tut, etwa dass er nach 4 bis 10 Ziffern fragt oder den Anruf zu 200 durchstellt. Das Beispiel auf dieser Seite ist die Bestellhotline der Beispielfirma Fernhill IT: Anrufer geben ihre Bestellnummer ein, der Flow fragt das System des Shops und sagt, wo die Bestellung ist.

![Die Bestellhotline von Fernhill IT auf der Karte](shot:docs-flows)

## Einen Flow lesen {#read-a-flow}

- An einer Linie steht, wann sie genommen wird: „Eingabe passt“, „Keine Taste“, „Drückt 1“, „Geschlossen“. Linien, die zum selben Schritt führen, laufen über ihm zusammen.
- Ein Weg zurück zu einem früheren Schritt endet in einer Marke, die ihn nennt, etwa „Zurück zu: Nach einer Taste fragen“. Wähle die Marke, um dorthin zu springen.
- Ein Weg, der nirgendwohin führt, endet in **Schritt hinzufügen**. Der Anruf würde dort enden. Veröffentlichen kannst du den Flow erst, wenn dort etwas folgt. Schritte, die kein Anruf erreicht, stehen neben dem Flow unter einer eigenen Überschrift.
- Ein Problem erscheint als Marke am Schritt und in Worten an der Einstellung, wenn du den Schritt öffnest. Die Anzahl in der Leiste führt dich von einem Problem zum nächsten.
- Mit dem Mausrad änderst du die Größe, am Hintergrund ziehst du die Karte. Die Knöpfe in der Ecke vergrößern, verkleinern und zeigen den ganzen Flow.
- **Mehr** → **In diesem Ablauf suchen** findet Schritte nach ihren Worten, Namen und Einstellungen.

Der Knopf neben **Mehr** zeigt denselben Flow als Liste. Die Schritte sind nummeriert, und eine Linie an der Seite zeigt, welche Wege zu welchem Schritt gehören. Ein Weg, der bei einem Schritt weiter unten weitergeht, nennt ihn mit seiner Nummer, etwa „Sonst → 8 Den Anruf zu 200 durchstellen“. Wähle ihn, um dorthin zu springen. Ein Weg mit eigenen Schritten lässt sich einklappen.

![Derselbe Flow als Liste](shot:docs-flows-outline)

Auf dem Handy öffnet sich zuerst die Liste. Bauen, ändern und ausprobieren kannst du einen Flow in beiden. Nur um Schritte von Hand zu platzieren, brauchst du die Karte.

![Die Liste auf dem Handy](shot:docs-flows-list)

## Einen Flow bauen {#build-a-flow}

1. Öffne **Eingehende Anrufe** → **Anrufabläufe** und wähle **Call Flow hinzufügen**. Vergib eine Abteilung, einen Namen und eine freie interne Nummer. Unter **Beginnen mit** wählst du einen vorbereiteten Flow, eine Datei oder **Ein leerer Ablauf**. Zu den vorbereiteten Flows gehören Geschäftszeiten, Menü, Warteschlange mit Rückruf, Bekannte Anrufer zuerst, Feiertage und geschlossene Tage, Umfrage nach dem Gespräch, Vor der Aufnahme fragen, Bestellstatus und Nachrichten außerhalb der Zeiten. Was nur du wissen kannst, etwa ein Ziel oder eine Mailadresse, bleibt leer, und die Prüfung nennt es beim Schritt.
2. Zieh einen Schritt von der Seite des Fensters auf ein **+** oder auf eine Zeile der Liste. Der neue Schritt ist sofort verbunden, und was danach kam, folgt auf ihn. Tippe bei **Schritt suchen**, um die Auswahl einzugrenzen. Der Knopf vor dem Namen des Flows blendet die Schritte aus und wieder ein. In Fenstern unter 1024 px Breite fehlen sie.

   Du kannst auch ein **+** an einer Linie wählen oder **Schritt hinzufügen**, wo ein Weg endet. Die Liste **Was soll passieren?** öffnet sich genau dort, mit denselben Schritten.

   ![Die Liste der Schritte, geöffnet an einer Linie](shot:docs-flows-add)

3. Wähle einen Schritt, um ihn zu ändern. Seine Einstellungen öffnen sich an der Seite: zuerst die, die der Schritt braucht, der Rest unter **Weitere Einstellungen**. Die Karte ändert sich, während du tippst. Zieh am Rand des Bereichs, um ihn breiter zu machen.

   ![Die Einstellungen des Schritts, der nach Ziffern fragt](shot:docs-flows-step)

4. Um einen Schritt auf eine andere Linie zu verschieben, zieh ihn dort auf ein **+**. Um einen Weg zu einem vorhandenen Schritt zu führen, zieh seine Linie auf den Schritt, oder wähle das **+** und dann **Bei einem anderen Schritt weitermachen**.
5. Mit einem Rechtsklick auf einen Schritt oder über sein Menü kopierst, schneidest, fügst, duplizierst, verschiebst oder entfernst du ihn. Entfernst du einen Schritt in der Mitte, wird verbunden, was übrig bleibt. Der Editor fragt vorher, wenn andere Schritte mitgehen würden.

### Schritte von Hand platzieren {#place-steps-by-hand}

Die Karte ordnet die Schritte selbst an. Soll einer woanders stehen, zieh ihn auf eine freie Stelle. Er bleibt dort, und was auf ihn folgt, kommt mit. Beim Ziehen richtet er sich an Schritten in der Nähe aus.

![Zwei von Hand platzierte Schritte](shot:docs-flows-placed)

Ein Schritt behält den Abstand zu seinem eigenen Platz. Der Rest des Flows ordnet sich also weiter selbst, wenn du etwas hinzufügst oder entfernst. **Zurück an seinen Platz** im Menü eines Schritts stellt einen zurück, **Aufräumen** alle. Wo ein Schritt steht, ändert für Anrufer nichts und muss nicht veröffentlicht werden.

Ein Schritt, den du von der Seite auf eine freie Stelle ziehst, steht dort ohne Verbindung unter **Schritte, die kein Anruf erreicht**. Zieh eine Linie auf ihn, wenn du so weit bist.

### Nummern, die sich erst im Anruf ergeben {#numbers-filled-in}

**Den Anruf durchstellen** und **Jemanden anrufen** nehmen auch eine Nummer, die erst während des Anrufs feststeht, zum Beispiel `{{digits}}`, die Ziffern, die der Anrufer eingegeben hat. **Darf erreichen** legt dann fest, wie weit der Schritt kommt: **Nur interne Nummern** oder **Auch externe Nummern**.

Ein Schritt, dessen Nummer vom Anrufer kommt, erreicht nur interne Nummern, bis du etwas auswählst. **Admin** → **Start** nennt den Flow. Erlaubst du externe Nummern, geht der Anruf in Länder, deren Rufnummernplan NeoPBX kennt. Jedes andere Land trägst du unter **Erlaubte Länder** in **Grenzen für externe Anrufe** ein. Premium-, Service- und persönliche Nummern bleiben für Anrufer gesperrt.

### Worte, Bedingungen und Kopien {#words-conditions-and-copies}

Bei dem, was ein Schritt sagt, schreibst du die Worte, die der Anrufer hören soll. Beim Tippen bietet der Editor die Ansagen an, von denen der Server Aufnahmen hat. Andere Worte spricht die [Sprachausgabe](/docs/server/prompts).

Eine Bedingung baust du aus einem Wert, einem Vergleich und dem, womit verglichen wird, zum Beispiel „die Nummer des Anrufers“, „beginnt mit“ und „+4930“. Für alles darüber hinaus wählst du **Als Ausdruck schreiben**.

Eine Kopie liegt auch in der Zwischenablage, sodass du sie in einen anderen Flow und auf einen anderen Server einfügen kannst. Eingefügte Schritte bekommen freie IDs und bringen die Variablen mit, die sie nutzen.

Der Editor lässt sich mit der Tastatur bedienen: Die Pfeile gehen von Schritt zu Schritt und zu jedem **+**, Enter öffnet, + fügt einen Schritt hinzu, M verschiebt einen, Umschalt mit einem Pfeil platziert einen von Hand, Entf entfernt einen, Strg+C, Strg+X, Strg+V und Strg+D kopieren, schneiden aus, fügen ein und duplizieren, Strg+Z und Strg+Y machen rückgängig und wiederholen, Strg+S speichert und Strg+F sucht. **Mehr** → **Tastatur** listet sie auf.

Die Taste, die ein Anrufer in einem Menü drückt, steht im Anrufprotokoll. Bedeuten die Tasten mehr als eine Auswahl, etwa einen kurzen Code, öffne im Menü **Weitere Einstellungen** und hake **Taste nicht speichern** an. Das Protokoll, der Webhook und die Exporte lassen sie dann weg. Die folgenden Schritte stehen weiter darin. Leite die Tasten deshalb zum selben Schritt, wenn niemand sie unterscheiden soll.

## Nachrichten aufnehmen und per Mail senden {#take-messages}

Der Schritt **Eine Nachricht aufnehmen** behält, was der Anrufer nach dem Ton sagt. Die Nachricht ist eine Aufzeichnung der Abteilung des Flows: Wer deren Aufzeichnungen sehen darf, findet sie unter **Aufzeichnungen**, und sie wird verschlüsselt und archiviert wie jede andere [Aufzeichnung](/docs/phone-system/recording). Nachrichten bleiben 30 Tage. Das änderst du unter **Einstellungen** → **Aufzeichnungen** bei **Nachrichten aus Call Flows behalten (Tage)**. Die Änderung gilt für neue Nachrichten. Weder ein Update noch eine neue Einstellung löscht eine vorhandene früher. Eine Aufzeichnungsregel mit Hinweis spielt ihn vor der Nachricht ab. Nichts wird aufgenommen, wenn der Anrufer widerspricht, wenn niemand seine Nebenstelle aufzeichnen darf oder wenn der Speicher voll ist.

Lässt sich eine Nachricht nicht aufnehmen, geht der Schritt bei **Konnte nicht aufgenommen werden** weiter. Diesen Weg stellst du unter **Wohin es weitergeht** ein. Verbinde den Anrufer dort zum Beispiel mit einer Person. Lässt du den Weg offen, hört der Anrufer, dass der Dienst nicht erreichbar ist, und der Flow geht weiter, als wäre nichts aufgenommen worden. Gehen Nachrichten verloren, weil der Speicher voll ist, der Hinweis nicht abgespielt wird oder die Datei nicht gespeichert werden kann, zeigt die Admin-Startseite, wie viele es sind, und das [Ereignisprotokoll](/docs/administration/event-log) nennt den Grund.

Fügst du nach einer Aufnahme einen Schritt hinzu, der eine Mail sendet, hängt die Nachricht schon an. Um das zu ändern, öffne den Schritt und wähle unter **Aufnahme anhängen**.

![Der Mail-Schritt mit angehängter Nachricht](shot:docs-flows-mail)

- Der Ton verlässt mit der Mail deinen Server. Empfänger ist eine einzige ausgeschriebene Adresse, nie eine Variable.
- Du brauchst in der Abteilung des Flows die Berechtigung, Aufzeichnungen zu sehen (`recording.view`), zusätzlich zum Ändern von Anrufabläufen.
- Eine Datei über dem Limit für Mailbox-Mails bleibt auf dem Server, und die Mail sagt das.

## Anrufe nach Discord schicken {#send-calls-to-discord}

Der Schritt **Mit Discord verbinden** verbindet den Anrufer mit den Leuten in einem Discord-Sprachkanal. Der Anruf kommt sofort hinein oder klingelt in Discord, bis dort jemand annimmt. Der Ablauf geht weiter, je nachdem wie es endete: niemand da, nicht erreichbar, abgelehnt, weitergeschickt und mehr. Alle Wege stehen unter [Discord-Sprachkanäle](/docs/phone-system/discord#send-a-call-from-a-call-flow).

## Vor dem Start ausprobieren {#try-it-before-it-is-live}

Wähle **Ausprobieren**. Der Editor speichert den Entwurf und startet einen Anruf gegen eine simulierte Telefonanlage. Nichts erreicht ein Telefon, einen Anbieter oder einen Mailserver. Du bist der Anrufer:

1. Lies Zeile für Zeile, was der Anrufer hört. Die Karte markiert den Weg des Anrufs und den Schritt, an dem er steht.
2. Drück Tasten auf dem Tastenfeld oder deiner Tastatur, oder wähle **Nichts drücken**. Bei einer Aufnahme sprichst du, schweigst oder legst auf.
3. Erreicht der Anruf Öffnungszeiten, eine Warteschlange, eine Suche oder eine Anfrage an ein anderes System, wählst du, was er dort vorfindet. Bei einer Anfrage gibst du die Antwort ein, mit der getestet wird.
4. **Zurück** nimmt deine letzte Antwort zurück. **Neu anrufen** beginnt von vorn.

Am Ende siehst du, wie der Anruf ausging, welche Mails und Nachrichten er verschickt hätte und die Variablen.

![Ein Anruf mit den Tasten 4711 und der Antwort des Shops „shipped“](shot:docs-flows-try)

Während du spielst, verlässt keine Anfrage den Server. Am Ende spielt **Die Anfragen wirklich senden** denselben Anruf noch einmal mit echten Anfragen an die anderen Systeme.

Unter **Wer anruft und wann** stellst du die Nummer des Anrufers, die gewählte Nummer und die Zeit ein oder probierst die veröffentlichte Version aus. **Neu anrufen** nutzt diese Angaben.

Um den Entwurf an einem echten Telefon zu hören, öffne **Mehr** und wähle **Mein Telefon mit dem Entwurf anrufen**. Dein Telefon klingelt, und beim Annehmen läuft der gespeicherte Entwurf. Anrufer von außen bekommen weiterhin die veröffentlichte Version.

## Für Anrufer veröffentlichen {#publish-for-callers}

Wähle **Veröffentlichen…**, um den geprüften Entwurf freizugeben. Anrufer nutzen die veröffentlichte Version. Änderungen am Entwurf bleiben im Editor, bis du sie veröffentlichst. Der Dialog listet sie Schritt für Schritt auf. **Versionen** unter **Mehr** listet die Versionen, sodass du eine ältere veröffentlichen oder in den Entwurf zurückholen kannst.

Setze den Flow als Ziel einer eingehenden Nummer, einer Regel oder einer Taste eines Sprachmenüs ein, oder wähle seine interne Nummer.

Bei einem veröffentlichten Flow kann **Mehr** zeigen, wie viele echte Anrufe der letzten 7 oder 30 Tage durch jeden Schritt und über jede Linie kamen. Ein Entwurf, den du von deinem eigenen Telefon aus ausprobierst, zählt nicht mit.

## Ein Sprachmenü in einen Flow umwandeln {#turn-a-voice-menu-into-a-flow}

Öffne ein Sprachmenü unter **Menüs** und wähle **In einen Call Flow umwandeln**. NeoPBX erstellt einen Flow, der tut, was das Menü tut, auf einer eigenen Nummer. Das Blatt listet zuerst, was der Flow weglässt, etwa eine hochgeladene Ansage oder das Wählen einer Nebenstelle während des Menüs. Die Nummern, die Anrufe an das Menü schicken, kannst du auf den Flow umstellen.

## Einstellungen, Geheimnisse, Import und Export {#flow-settings-secrets-import-and-export}

Wohin ein Anruf geht, wenn etwas schiefläuft, stellst du bei **Wenn jemand anruft** ein. Variablen, Sprache, Zeitzone und Grenzen des Flows findest du unter **Mehr** → **Einstellungen des Ablaufs**.

Hinterlege Zugangsdaten bei den Geheimnissen des Flows: Öffne **Mehr** und wähle **Geheimnisse**. **Datei exportieren** speichert den Flow als Datei, und **Datei importieren…** legt eine Datei von diesem oder einem anderen Server in den Entwurf. Ein Server vor 1.4.0 nimmt keine Datei mit von Hand platzierten Schritten: Wähle **Aufräumen**, bevor du für einen solchen exportierst.

Löschst du ein Ziel, das ein veröffentlichter Flow benutzt, geht eine spätere Weiterleitung schief, und der Flow nimmt seine Ausweichroute. Gleichzeitige Zweige und automatisches Vorwählen im Predictive-Dialer-Verfahren sind im Editor nicht verfügbar.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `callflow.view` siehst du die Flows der jeweiligen Abteilungen. Mit `callflow.edit` legst du sie an, testest sie und gibst sie frei. Die serverweiten Regeln für HTTP-Anfragen brauchen `server.config`.

Rufe veröffentlichte Flows und Entwürfe mit den [Call-Flow-Befehlen](/docs/command-line/reference/call-flows) ab.

```bash
neopbx call-flows list
```
