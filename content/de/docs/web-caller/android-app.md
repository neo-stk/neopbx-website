---
title: Android-App
description: Telefoniere mit einem Android-Telefon, halte die App verbunden, damit sie klingelt, und installiere ihre Updates.
order: 8
---

Die Android-App ist dein Telefon für unterwegs: Anrufe, Team, Kontakte, Voicemail, Faxe und Chat.

**Die App ist eine Vorschau. Nutz sie nicht als dein einziges Telefon.** Android oder der Akkusparer des Herstellers kann sie beenden, und dann klingeln Anrufe nicht. Behalte ein Tischtelefon oder [leite nicht angenommene Anrufe](/docs/phone-system/statuses#forward-your-calls-by-dial-code) an deine Handynummer um.

## Die App installieren {#install-the-app}

Du brauchst Android 9 oder neuer und einen 64-Bit-ARM-Prozessor. Die App läuft auch auf x86-Geräten, die ARM-Apps ausführen können, etwa auf vielen Chromebooks.

1. Öffne die [Download-Seite](/de/download/) auf dem Telefon und lade die APK herunter. Android fragt, ob dein Browser Apps installieren darf.
2. Wähl **QR-Code scannen** oder **Einrichtungsdatei importieren**, wenn du so etwas bekommen hast. Gib sonst die Adresse deiner Telefonanlage ein, etwa https://pbx.example.com, und melde dich mit deinem Konto an.
3. Erlaube Mikrofon und Benachrichtigungen, wenn die App danach fragt.

Zum Telefonieren brauchst du eine Nebenstelle. Notrufnummern gehen an die Telefon-App des Geräts und hängen deshalb nicht von NeoPBX ab.

## Anrufe bei geschlossener App {#calls-when-the-app-is-closed}

Die App hat noch keinen Push-Dienst. Sie bleibt stattdessen mit deiner Telefonanlage verbunden, und das kostet Akku. Eine stille Benachrichtigung sagt **Bereit für Anrufe**. Ist die Verbindung weg, steht dort **Anrufe klingeln gerade nicht**.

- Nach einem Update verbindet sich die App von selbst wieder, nach einem Neustart des Telefons, sobald du es entsperrt hast.
- Öffne **Einstellungen**, **Anrufe bei geschlossener App** und wähl dort **Erlauben**. Dann beendet das Akkusparen die App seltener.
- Beendest du die App in den Einstellungen des Telefons, bleibt sie aus, bis du sie öffnest. Dann sagt sie, seit wann Anrufe nicht geklingelt haben.
- Schalte **Für Anrufe verbunden bleiben** aus, wenn die App nur klingeln soll, solange sie offen ist.

## Wenn das Telefon das Netz wechselt {#when-the-phone-changes-its-network}

Ein Gespräch geht weiter, wenn das Telefon von WLAN zu mobilen Daten wechselt oder zurück. Kurz kann es still sein.

Warst du dabei stumm und hört dich die andere Seite nicht, wenn du **Stumm** ausschaltest, läuft in der Telefonanlage noch ein älteres Asterisk. Halte das Gespräch und setze es fort, dann hört sie dich wieder. Ein Administrator [spielt das neue ein](/docs/server/updates#the-native-install-and-the-vm-image).

## Updates {#updates}

Die App sucht selbst nach neuen Versionen und prüft jede mit dem Release-Schlüssel von NeoPBX. Sie lädt nur über WLAN, außer du schaltest **Nur über WLAN laden** in den **Einstellungen** aus.

Ist eine Version bereit, sagt es eine Zeile oben in der App. Mit **Aktualisieren** installierst du sie. Die App schließt sich kurz, und Anrufe klingeln gleich danach wieder, auch bevor du sie öffnest. Während eines Anrufs oder solange ein Fax unterwegs ist, installiert sie nichts.

Vor dem ersten Update fragt Android, ob NeoPBX Apps installieren darf. Android 9 bis 11 fragen bei jedem Update noch einmal. Lehnt Android eine Version ab, weil Google den Entwickler noch nicht kennt, sagt die App das und nennt die Einstellung, die es erlaubt.

Eine Administratorin oder ein Administrator kann die Updates der App in der Geräteverwaltung ausschalten, mit `app_updates` in den Einstellungen der App dort.
