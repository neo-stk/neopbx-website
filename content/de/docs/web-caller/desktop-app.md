---
title: Desktop-App
description: Telefoniere unter Windows und Linux, aus dem Infobereich, über Telefonlinks und Tastenkürzel, und druck als Fax.
order: 7
---

Die Desktop-App ist dein Telefon auf einem Computer mit Windows oder Linux: Anrufe, Team, Kontakte, Voicemail, Faxe und Chat in einem Fenster. Sie klingelt aus dem Infobereich, während du mit anderen Programmen arbeitest.

## App verbinden {#connect-the-app}

1. Installiere die App für dein System von der [Download-Seite](/de/download/): einen Installer oder ein MSI für Windows, ein deb, rpm oder AppImage für Linux. Sie läuft ab Debian 12, Ubuntu 22.04 und openSUSE Leap 15.6.
2. Gib beim ersten Start die Adresse deiner Telefonanlage ein, etwa https://pbx.example.com, und melde dich mit deinem Konto an. Hast du eine Einrichtungsdatei bekommen, wähl stattdessen **Einrichtungsdatei importieren**. Meldet sich deine Organisation über einen Identitätsanbieter an, öffnet sich dessen Seite in deinem Browser und führt zurück zur App.
3. Ruf jemanden an. Unter Windows sagt dir die App, wenn das Mikrofon in den Datenschutzeinstellungen für Apps ausgeschaltet ist.

Zum Telefonieren brauchst du eine Nebenstelle. Du kannst mehrere Telefonanlagen hinzufügen und wählen, über welche ein Anruf rausgeht. Unter Linux liegt deine Anmeldung im Schlüsselbund (GNOME Keyring oder KWallet), darum muss einer davon laufen.

Verbindet sich die App wegen des Zertifikats nicht, nennt sie den Grund: Es ist abgelaufen oder gilt noch nicht, es gehört zu einem anderen Server, oder dieser Computer vertraut der ausstellenden Stelle nicht. Die App vertraut dem, was der Computer vertraut. Eine eigene Zertifizierungsstelle funktioniert also, sobald sie im Zertifikatsspeicher des Systems installiert ist. Siehe [Zertifikate](/docs/server/certificates).

## Anrufe, während du mit anderen Programmen arbeitest {#calls-while-you-work-in-other-programs}

- **Infobereich:** Schließt du das Fenster, läuft die App im Infobereich weiter. Beim ersten Mal fragt sie, ob du das willst; später änderst du es in den **Einstellungen** mit **Nach dem Schließen weiterlaufen**. Das Menü zeigt, ob du bereit zum Telefonieren bist, setzt deinen Status, ruft eine der letzten drei Personen zurück und hat **NeoPBX zeigen**, **Einstellungen…** und **Beenden**. Unter GNOME braucht der Infobereich die Erweiterung AppIndicator. Ohne Infobereich beendet das Schließen die App. Während eines Notrufs lässt sich die App erst beenden, wenn du aufgelegt hast.
- **Eingehende Anrufe:** Ist die App im Infobereich, zeigt ein kleines Fenster am Bildschirmrand, wer anruft, mit **Ablehnen** und **Annehmen**. Liegt ihr Fenster hinter anderen, zeigt Linux eine Benachrichtigung mit denselben zwei Knöpfen, und unter Windows blinkt der Knopf in der Taskleiste.
- **Bei Anmeldung starten** in den **Einstellungen** startet die App im Infobereich, wenn du dich am Computer anmeldest.
- **Am Bildschirmrand andocken** hält eine schmale Leiste mit deinen Favoriten am Bildschirmrand, unter Windows und unter Linux mit X11.
- **Seite für eingehende Anrufe** öffnet eine Webadresse mit der Nummer des Anrufers in deinem Browser, zum Beispiel eine Suche in deinem Kundensystem, wenn es klingelt oder wenn du annimmst.

## Wenn der Computer das Netz wechselt {#when-the-computer-changes-its-network}

Ein Gespräch geht weiter, wenn der Computer das Netz wechselt, etwa wenn du das Kabel ziehst und über WLAN weitertelefonierst. Einen Moment lang hörst du vielleicht nichts.

## Telefonlinks {#phone-links}

Schalte in den **Einstellungen** **Telefonlinks mit NeoPBX öffnen** ein. Ein Klick auf eine Nummer auf einer Webseite (`tel:`, `callto:` oder `sip:`) öffnet dann ein Blatt mit der Nummer, **Anrufen** und **Ins Tastenfeld übernehmen**. Ein Link ruft nie von selbst an.

## Tastenkürzel {#keyboard-shortcuts}

Sie gelten auch, während ein anderes Programm vorn ist. Ändern oder entfernen kannst du sie in den **Einstellungen** unter **Tastenkürzel**.

| Tastenkürzel | Was es tut |
| --- | --- |
| Strg+Umschalt+Leertaste | Zeigt NeoPBX, bereit für einen Namen oder eine Nummer |
| Strg+Umschalt+D | Ruft die Nummer an, die du unter Linux markiert oder unter Windows kopiert hast |
| Strg+Umschalt+A | Nimmt an |
| Strg+Umschalt+E | Legt auf oder lehnt einen klingelnden Anruf ab |

Linux-Desktops mit Wayland geben Apps keine Tastenkürzel, solange ein anderes Programm vorn ist. Die **Einstellungen** sagen das dort.

## Als Fax drucken {#print-to-fax}

Die Desktop-App bringt den Drucker **NeoPBX Fax** mit. Damit kann jedes Programm, das druckt, ein Fax senden.

1. Druck und wähl den Drucker **NeoPBX Fax**. Wähl das Papier wie für einen Brief.
2. Ein kleines Faxfenster öffnet sich vorn mit der ersten Seite, auch wenn NeoPBX im Infobereich ist. Ein Anruf läuft weiter.
3. Blättere mit den Pfeilen durch die Seiten. Gib die Faxnummer unter **An** ein, oder tipp einen Namen und wähl die Faxnummer eines Kontakts oder einen der letzten Empfänger. **Von** erscheint, wenn du von mehr als einer Faxleitung senden kannst.
4. Wähl **Fax senden** oder drück Enter. Das Fenster bleibt und zeigt die Seite, wie lange das Fax noch etwa dauert, und **Fax stoppen**; es schließt sich, sobald das Fax raus ist. Ist es fehlgeschlagen, sagt es, warum, und bietet **Noch mal senden** an. Du kannst es jederzeit schließen: Das Fax läuft weiter, und die App zeigt es. Fehlt die Nummer oder stimmt sie nicht, steht das unter **An**.

![Das Faxfenster mit der ersten gedruckten Seite, An und Von, hell und dunkel](https://img.rath.li/neodeskapp/neopbx/pr-1681/popup-4b0d9161.png "820x776")

**Weitere Optionen** öffnet **Neues Fax** im Hauptfenster mit den Seiten, dem Empfänger und der Leitung. Dort kannst du auch ein Deckblatt hinzufügen. **Verwerfen** löscht den Ausdruck.

Eine Benachrichtigung sagt, wann das Fax raus ist, oder warum es scheiterte und was du tun kannst. Wähl sie, um das Fax unter **Fax** zu öffnen. **Neues Fax** funktioniert wie unter [Ein Fax senden](/docs/web-caller/fax#send-a-fax).

### Wenn sich das Faxfenster nicht geöffnet hat {#when-the-sender-did-not-open}

NeoPBX sendet deinen Ausdruck erst, wenn du **Fax senden** wählst. Bis dahin warten Ausdrucke unter **Fax**.

- Wenn du das Faxfenster schließt oder Esc drückst, bleibt der Ausdruck unter **Fax**. **Öffnen** holt das Fenster dort zurück.
- Ein zweiter Ausdruck wartet, solange das Fenster offen ist. Das Fenster sagt „Ein weiterer Ausdruck ist da“ und bietet **Seiten hinzufügen** für ein Dokument, das in Teilen gedruckt wurde. **Neues Fax** sagt „1 weiterer Ausdruck wartet“ und bietet **Seiten zu diesem Fax hinzufügen**.
- Auch wenn du **Neues Fax** schließt, ohne zu senden, bleibt der Ausdruck unter **Fax**. Nur **Verwerfen** oder ein gesendetes Fax entfernt ihn.
- Hast du gedruckt, während die App geschlossen oder du abgemeldet warst? Öffne NeoPBX und melde dich an. Die App bietet dir die Ausdrucke an, statt sie von selbst zu öffnen. Auch im Menü im Infobereich siehst du, wie viele Ausdrucke warten.
- **Fax** zeigt eine Zeile wie „2 Ausdrucke warten seit 08:15“ mit **Öffnen** und **Verwerfen**. **Verwerfen** fragt vorher.
- Beendest du NeoPBX, während Ausdrucke warten, fragt die App vorher: **Zurück** behält sie, **Beenden und verwerfen** löscht sie.
- Ausdrucke, die beim Abmelden noch warteten, bietet die App bei der nächsten Anmeldung in diesem Computerkonto an, auch wenn sich dort jemand anderes bei NeoPBX anmeldet.

![Das Faxfenster mit „Ein weiterer Ausdruck ist da“ und Seiten hinzufügen, hell und dunkel](https://img.rath.li/neodeskapp/neopbx/pr-1681/another-8926cc40.png "820x776")

Ausdrucke, die NeoPBX schon übernommen hat, bleiben nur, solange die App läuft. Ein Absturz, oder unter Windows und Linux das Herunterfahren oder Abmelden vom Computer, verliert sie ohne Meldung. Ein Ausdruck, den du druckst, während NeoPBX geschlossen ist, wartet in der Druckwarteschlange des Computers, bis die App läuft.

### Den Drucker einrichten {#set-up-the-printer}

Melde dich an einer Telefonanlage an, an der du eine Nebenstelle und ein Faxpostfach hast, aus dem du senden darfst. Öffne in der App die **Einstellungen**, auch über **Einstellungen…** im Menü im Infobereich. Wähl dort **Fax** oder tipp „Drucker“ in **Einstellungen durchsuchen**. **Faxdrucker** zeigt, ob der Drucker bereit ist, und schaltet ihn aus. Er ist standardmäßig eingeschaltet. Wenn du den Schalter nicht ändern kannst, hat deine Administration ihn möglicherweise festgelegt. **Benachrichtigungen** darunter schaltet die Fax-Benachrichtigungen ein oder aus.

Die App richtet den Drucker selbst ein, wenn dein Konto bereits Drucker hinzufügen darf. Sonst sagt **Faxdrucker** das und bietet **Drucker einrichten** an: Eine Administratorin oder ein Admin bestätigt das einmal. Lässt sich der Drucker später nicht entfernen, wähl dort **Drucker entfernen**. Du musst keinen Treiber installieren.

## Im Terminal starten {#start-from-a-terminal}

Mit `--hidden` startet die App im Infobereich. Öffne unter Linux zum Beispiel das Verzeichnis mit dem AppImage und ersetze den Dateinamen durch den Namen deiner heruntergeladenen Datei.


```bash
./NeoPBX.AppImage --hidden
```

## Updates {#updates}

Die App sucht bald nach dem Start und dann etwa alle sechs Stunden nach einer neuen Version und prüft ihre Dateien mit dem Release-Schlüssel von NeoPBX. Wie sie installiert wird, hängt vom Paket ab:

- **Windows-Installer und AppImage:** Die App installiert das Update von selbst, wenn niemand sie benutzt: nach zehn Minuten ohne Anruf, Fax, Taste oder Klick, und nicht in der Stunde nach einem Notruf. Danach ist sie wieder da wie vorher, im Infobereich oder mit ihrem Fenster. **Jetzt neu starten** installiert es sofort, ebenso das Beenden im Infobereich, nie während eines Anrufs. Das AppImage muss in einem Ordner liegen, den du ändern darfst.
- **MSI:** Eine Administratorin oder ein Administrator des Computers wählt **Version … installieren** und bestätigt die Nachfrage des Systems. Allen anderen sagen die **Einstellungen**, dass die Version da ist.
- **deb und rpm:** Wähl in den **Einstellungen** **Version … installieren** und gib das Passwort einer Administratorin oder eines Administrators ein. Danach ist die App wieder da. Wo das nicht geht, etwa in einer Fernsitzung, sagen die **Einstellungen**, dass die Version da ist. Dann installiert eine Administratorin oder ein Administrator das neue Paket von der [Download-Seite](/de/download/).

Schalte in den **Einstellungen** **Updates installieren, während NeoPBX nicht benutzt wird** aus, wenn die App warten soll, bis du sie beendest oder **Jetzt neu starten** wählst.

Ein Release-Kandidat wie 1.0.0-rc.1 aktualisiert sich auf seine Version, hier 1.0.0, sobald sie erscheint. Neuere Kandidaten bietet nur der Update-Kanal `prerelease` an. Den setzt eine Administratorin oder ein Administrator für alle Personen am Computer in der Richtliniendatei, ebenso das Abschalten der Updates:

| System | Richtliniendatei |
| --- | --- |
| Windows | `%ProgramData%\NeoPBX\policy.json` |
| Linux | `/etc/neopbx/policy.json` |

```json
{ "update_channel": "prerelease" }
```

`"update_channel": "stable"` nimmt nur Versionen ohne Kandidaten, `"updates": false` schaltet Updates ab. Mit `"update_install": "on_quit"` installiert die App Updates für niemanden am Computer mehr von selbst. Die App liest die Datei nur, wenn sie einer Administratorin oder einem Administrator gehört.
