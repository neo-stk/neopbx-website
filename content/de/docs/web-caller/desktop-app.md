---
title: Desktop-App
description: Nutze das Web-Telefon im Infobereich und wähle über Telefonlinks oder ein Tastenkürzel.
order: 7
---

Die Desktop-App öffnet das Web-Telefon in einem eigenen Fenster unter Linux, macOS oder Windows. Sie öffnet auch Telefonlinks und zeigt eingehende Anrufe in einem kleinen Fenster an, wenn du gerade mit einer anderen App arbeitest.

## App verbinden {#connect-the-app}

1. Installiere die App für dein Betriebssystem. Entwicklungsstände findest du als Artefakte des [Desktop-Builds](https://github.com/neodeskapp/neopbx/actions). Die App nutzt denselben Server und dasselbe Konto wie das Web-Telefon.
2. Gib beim ersten Start die Adresse der Konsole ein, etwa https://pbx.example.com. Die App öffnet das Web-Telefon. Melde dich an und erlaube den Mikrofonzugriff.
3. Öffne im Menü im Infobereich **Einstellungen…**. Lege fest, ob die App mit der Anmeldung startet, Telefonlinks öffnet oder beim Klingeln eine Webseite aufruft.

Zum Telefonieren brauchst du eine Nebenstelle und ein eingerichtetes Web-Telefon. Wenn du das Fenster schließt, bleibt die App im Infobereich. Im Menü beendest du sie mit **Beenden**. Ein Telefonlink übernimmt die Nummer ins Wählfeld. Mit Enter rufst du an. Strg+Umschalt+D bzw. auf macOS Befehl+Umschalt+D wählt unter Linux die markierte Nummer und unter Windows oder macOS die zuvor kopierte Nummer.

## Als Fax drucken {#print-to-fax}

Die neue NeoPBX-Desktop-App für Windows, macOS und Linux bringt den Drucker **NeoPBX Fax** mit. Auch mit der älteren App, die das Web-Telefon anzeigt, kannst du diesen Drucker nutzen.

1. Druck und wähl den Drucker **NeoPBX Fax**. Wähl das Papier wie für einen Brief.
2. NeoPBX kommt nach vorn und öffnet **Neues Fax** mit deinen gedruckten Seiten. Ein Anruf läuft weiter.
3. Prüf die Vorschau.
4. Gib die Faxnummer oder den Namen eines Kontakts ein und füg ein Deckblatt hinzu, wenn du eins willst.
5. Wähl **2 Seiten senden**; die Schaltfläche zählt die Seiten.

Eine Benachrichtigung sagt, wann das Fax raus ist, oder warum es scheiterte und was du tun kannst. Wähl sie, um das Fax im Reiter **Fax** zu öffnen. Das Formular funktioniert wie unter [Ein Fax senden](/docs/web-caller/fax#send-a-fax).

### Wenn sich das Formular nicht geöffnet hat {#when-the-sender-did-not-open}

NeoPBX sendet deinen Ausdruck erst, wenn du **Senden** wählst.

- Ein zweiter Ausdruck wartet, solange das Formular offen ist. Das Formular sagt „1 weiterer Ausdruck wartet“ und bietet **Seiten zu diesem Fax hinzufügen** für ein Dokument, das in Teilen gedruckt wurde.
- Wenn du **Neues Fax** in der neuen App schließt, verwirfst du die Seiten dieses Faxes. Druck sie bei Bedarf erneut. In der älteren App warten die Ausdrucke nach dem Schließen wieder.
- Hast du gedruckt, während die App geschlossen oder du abgemeldet warst? Öffne NeoPBX und melde dich an. Die App bietet dir die Ausdrucke an, statt sie von selbst zu öffnen. Auch im Menü im Infobereich siehst du, wie viele Ausdrucke warten.
- Der Reiter **Fax** zeigt eine Zeile wie „2 Ausdrucke warten seit 08:15“ mit **Öffnen** und **Verwerfen**. **Verwerfen** fragt vorher.
- Beendest du NeoPBX, während Ausdrucke warten, fragt die App vorher: **Zurück** behält sie, **Beenden und verwerfen** löscht sie.
- Ausdrucke, die beim Abmelden noch warteten, bietet die App bei der nächsten Anmeldung in diesem Computerkonto an, auch wenn sich dort jemand anderes bei NeoPBX anmeldet.

Wartende Ausdrucke bleiben nur, solange die App läuft. Ein Absturz, oder unter Windows und Linux das Herunterfahren oder Abmelden vom Computer, verliert sie ohne Meldung.

### Den Drucker einrichten {#set-up-the-printer}

Melde dich an einer Telefonanlage an, an der du eine Nebenstelle und ein Faxpostfach hast, aus dem du senden darfst. Unter **Einstellungen → Fax → Faxdrucker** siehst du in der neuen App, ob der Drucker bereit ist, und kannst ihn ausschalten. Er ist standardmäßig eingeschaltet. Wenn du das nicht ändern kannst, hat deine Administration die Einstellung möglicherweise festgelegt.

Unter Windows wählst du **Drucker einrichten**, wenn die Einstellungen nach Administratorrechten fragen. Kann Windows den Drucker nicht entfernen, wähl dort **Drucker entfernen**. Unter Linux und macOS richtet die neue App den Drucker ein, wenn dein Konto bereits Drucker hinzufügen darf. Andernfalls frag deine Administration. Du musst keinen Treiber installieren.

## Im Terminal starten {#start-from-a-terminal}

Mit `--hidden` startet die App im Infobereich. Öffne unter Linux zum Beispiel das Verzeichnis mit dem AppImage und ersetze den Dateinamen durch den Namen deiner heruntergeladenen Datei.


```bash
./NeoPBX.AppImage --hidden
```

Die Installationsdateien der Entwicklungsstände sind unsigniert. Die App hat noch keine automatischen Updates und kein MSI-Paket. Manche Wayland-Desktops unterstützen das globale Tastenkürzel nicht. Die Webseite für eingehende Anrufe kann schon beim Klingeln aufgehen.
