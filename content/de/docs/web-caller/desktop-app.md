---
title: Desktop-App
description: Nutze das Web-Telefon im Infobereich und wähle über Telefonlinks oder ein Tastenkürzel.
order: 7
---

Die Desktop-App öffnet das Web-Telefon in einem eigenen Fenster unter Linux, macOS oder Windows. Sie öffnet auch Telefonlinks und zeigt eingehende Anrufe in einem kleinen Fenster an, wenn du gerade mit einer anderen App arbeitest.

## App verbinden {#connect-the-app}

1. Installiere die App für dein System von der [Download-Seite](/de/download/): einen Installer oder ein MSI für Windows, ein deb, rpm oder AppImage für Linux. Die App nutzt denselben Server und dasselbe Konto wie das Web-Telefon.
2. Gib beim ersten Start die Adresse der Konsole ein, etwa https://pbx.example.com. Die App öffnet das Web-Telefon. Melde dich an und erlaube den Mikrofonzugriff.
3. Öffne im Menü im Infobereich **Einstellungen…**. Lege fest, ob die App mit der Anmeldung startet, Telefonlinks öffnet oder beim Klingeln eine Webseite aufruft.

Verbindet sich die App wegen des Zertifikats nicht, nennt sie den Grund: Es ist abgelaufen oder gilt noch nicht, es gehört zu einem anderen Server, oder dieser Computer vertraut der ausstellenden Stelle nicht. Die App vertraut dem, was der Computer vertraut. Eine eigene Zertifizierungsstelle funktioniert also, sobald sie im Zertifikatsspeicher des Systems installiert ist. Siehe [Zertifikate](/docs/server/certificates).

Zum Telefonieren brauchst du eine Nebenstelle und ein eingerichtetes Web-Telefon. Wenn du das Fenster schließt, bleibt die App im Infobereich. Im Menü beendest du sie mit **Beenden**. Ein Telefonlink übernimmt die Nummer ins Wählfeld. Mit Enter rufst du an. Strg+Umschalt+D bzw. auf macOS Befehl+Umschalt+D wählt unter Linux die markierte Nummer und unter Windows oder macOS die zuvor kopierte Nummer.

## Als Fax drucken {#print-to-fax}

Die neue NeoPBX-Desktop-App für Windows, macOS und Linux bringt den Drucker **NeoPBX Fax** mit. Auch mit der älteren App, die das Web-Telefon anzeigt, kannst du diesen Drucker nutzen.

1. Druck und wähl den Drucker **NeoPBX Fax**. Wähl das Papier wie für einen Brief.
2. Ein kleines Faxfenster öffnet sich vorn mit der ersten Seite, auch wenn NeoPBX im Infobereich ist. Ein Anruf läuft weiter.
3. Blättere mit den Pfeilen durch die Seiten. Gib die Faxnummer unter **An** ein, oder tipp einen Namen und wähl die Faxnummer eines Kontakts oder einen der letzten Empfänger. **Von** erscheint, wenn du von mehr als einer Faxleitung senden kannst.
4. Wähl **Fax senden** oder drück Enter. Das Fenster bleibt und zeigt die Seite, wie lange das Fax noch etwa dauert, und **Fax stoppen**; es schließt sich, sobald das Fax raus ist. Ist es fehlgeschlagen, sagt es, warum, und bietet **Noch mal senden** an. Du kannst es jederzeit schließen: Das Fax läuft weiter, und die App zeigt es. Fehlt die Nummer oder stimmt sie nicht, steht das unter **An**.

![Das Faxfenster mit der ersten gedruckten Seite, An und Von, hell und dunkel](https://img.rath.li/neodeskapp/neopbx/pr-1681/popup-4b0d9161.png "820x776")

**Weitere Optionen** öffnet **Neues Fax** im Hauptfenster mit den Seiten, dem Empfänger und der Leitung. Dort kannst du auch ein Deckblatt hinzufügen. **Verwerfen** löscht den Ausdruck. In der älteren App kommt NeoPBX stattdessen mit **Neues Fax** und den gedruckten Seiten nach vorn.

Eine Benachrichtigung sagt, wann das Fax raus ist, oder warum es scheiterte und was du tun kannst. Wähl sie, um das Fax im Reiter **Fax** zu öffnen. **Neues Fax** funktioniert wie unter [Ein Fax senden](/docs/web-caller/fax#send-a-fax).

### Wenn sich das Faxfenster nicht geöffnet hat {#when-the-sender-did-not-open}

NeoPBX sendet deinen Ausdruck erst, wenn du **Fax senden** wählst. Bis dahin warten Ausdrucke unter **Fax**.

- Wenn du das Faxfenster schließt oder Esc drückst, bleibt der Ausdruck unter **Fax**. **Öffnen** holt das Fenster dort zurück.
- Ein zweiter Ausdruck wartet, solange das Fenster offen ist. Das Fenster sagt „Ein weiterer Ausdruck ist da“ und bietet **Seiten hinzufügen** für ein Dokument, das in Teilen gedruckt wurde. **Neues Fax** sagt „1 weiterer Ausdruck wartet“ und bietet **Seiten zu diesem Fax hinzufügen**.
- Auch wenn du **Neues Fax** schließt, ohne zu senden, bleibt der Ausdruck unter **Fax**, in der neuen wie in der älteren App. Nur **Verwerfen** oder ein gesendetes Fax entfernt ihn.
- Hast du gedruckt, während die App geschlossen oder du abgemeldet warst? Öffne NeoPBX und melde dich an. Die App bietet dir die Ausdrucke an, statt sie von selbst zu öffnen. Auch im Menü im Infobereich siehst du, wie viele Ausdrucke warten.
- Der Reiter **Fax** zeigt eine Zeile wie „2 Ausdrucke warten seit 08:15“ mit **Öffnen** und **Verwerfen**. **Verwerfen** fragt vorher.
- Beendest du NeoPBX, während Ausdrucke warten, fragt die App vorher: **Zurück** behält sie, **Beenden und verwerfen** löscht sie.
- Ausdrucke, die beim Abmelden noch warteten, bietet die App bei der nächsten Anmeldung in diesem Computerkonto an, auch wenn sich dort jemand anderes bei NeoPBX anmeldet.

![Das Faxfenster mit „Ein weiterer Ausdruck ist da“ und Seiten hinzufügen, hell und dunkel](https://img.rath.li/neodeskapp/neopbx/pr-1681/another-8926cc40.png "820x776")

Ausdrucke, die NeoPBX schon übernommen hat, bleiben nur, solange die App läuft. Ein Absturz, oder unter Windows und Linux das Herunterfahren oder Abmelden vom Computer, verliert sie ohne Meldung. Ein Ausdruck, den du druckst, während NeoPBX geschlossen ist, wartet in der Druckwarteschlange des Computers, bis die App läuft.

### Den Drucker einrichten {#set-up-the-printer}

Melde dich an einer Telefonanlage an, an der du eine Nebenstelle und ein Faxpostfach hast, aus dem du senden darfst. Öffne in der neuen App die **Einstellungen**, auch über **Einstellungen…** im Menü im Infobereich. Wähl dort **Fax** oder tipp „Drucker“ in **Einstellungen durchsuchen**. **Faxdrucker** zeigt, ob der Drucker bereit ist, und schaltet ihn aus. Er ist standardmäßig eingeschaltet. Wenn du den Schalter nicht ändern kannst, hat deine Administration ihn möglicherweise festgelegt. **Benachrichtigungen** darunter schaltet die Fax-Benachrichtigungen ein oder aus.

Die neue App richtet den Drucker selbst ein, wenn dein Konto bereits Drucker hinzufügen darf. Sonst sagt **Faxdrucker** das und bietet **Drucker einrichten** an: Eine Administratorin oder ein Admin bestätigt das einmal. Lässt sich der Drucker später nicht entfernen, wähl dort **Drucker entfernen**. Du musst keinen Treiber installieren.

## Im Terminal starten {#start-from-a-terminal}

Mit `--hidden` startet die App im Infobereich. Öffne unter Linux zum Beispiel das Verzeichnis mit dem AppImage und ersetze den Dateinamen durch den Namen deiner heruntergeladenen Datei.


```bash
./NeoPBX.AppImage --hidden
```

Manche Wayland-Desktops unterstützen das globale Tastenkürzel nicht. Die Webseite für eingehende Anrufe kann schon beim Klingeln aufgehen.

## Updates {#updates}

Die App sucht eine Minute nach dem Start und dann alle sechs Stunden nach einer neuen Version und prüft ihre Dateien mit dem Release-Schlüssel von NeoPBX. Sie installiert das Update, wenn du sie im Infobereich beendest oder in den **Einstellungen** **Version … installieren** wählst, nie während eines Anrufs oder während ein Fax übergeben wird.

Ein Release-Kandidat wie 1.0.0-rc.1 aktualisiert sich auf seine Version, hier 1.0.0, sobald sie erscheint. Neuere Kandidaten bietet nur der Update-Kanal `prerelease` an. Den setzt eine Administratorin oder ein Administrator für alle Personen am Computer in der Richtliniendatei, ebenso das Abschalten der Updates:

| System | Richtliniendatei |
| --- | --- |
| Windows | `%ProgramData%\NeoPBX\policy.json` |
| Linux | `/etc/neopbx/policy.json` |

```json
{ "update_channel": "prerelease" }
```

`"update_channel": "stable"` nimmt nur Versionen ohne Kandidaten, `"updates": false` schaltet Updates ab. Die App liest die Datei nur, wenn sie einer Administratorin oder einem Administrator gehört.
