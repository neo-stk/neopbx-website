---
title: SIP-Trunks
description: Verbinde einen SIP-Anbieter anhand einer Vorlage oder von Hand und prüfe die Registrierung.
order: 2
---

Ein SIP-Trunk verbindet NeoPBX für Anrufe aus dem öffentlichen Telefonnetz und dorthin mit einem Anbieter. Auf der Seite des Trunks kannst du Abteilungen zuweisen und Anrufgrenzen festlegen.

![Die Trunk-Liste zeigt Anbieter und den Zustand der Trunks](shot:calling-trunks)

## Eine Anbietervorlage verwenden {#use-a-provider-template}

Öffne **Leitungen** und wähle **Anbieter hinzufügen**. Wähle Land und Produkt des Anbieters. Wähle die Variante aus deinem Vertrag, etwa mit Registrierung oder Verbindung per IP-Adresse. Fülle die Felder aus, die für diese Variante angezeigt werden. Trage eine Rufnummer pro Zeile ein. Die erste wird die Hauptnummer des Trunks.

Im deutschen Katalog gibt es Vorlagen für diese Produkte:

| Anbieter | Produkte |
|---|---|
| Plusnet | IPfonie Basic, IPfonie Extended, IPfonie Extended Connect |
| Deutsche Telekom | CompanyFlex SIP-Trunk, DeutschlandLAN SIP-Trunk, IP-basierter Festnetzanschluss mit Anmeldung per E-Mail-Adresse |
| Vodafone | Anlagen-Anschluss Plus, IP Anlagen-Anschluss |
| 1&1 Versatel | 1&1 Voice SIP |
| sipgate | sipgate trunking, einzelne SIP-Gerätekonten der Cloud-Telefonanlage |
| easybell | SIP-Trunk |
| Placetel | SIP-Trunking |
| fonial | SIP-Trunking |
| M-net | SIP-Trunk Basic und Premium |

## Eine Leitung pro Rufnummernblock anlegen {#add-one-line-per-number-block}

Bei Plusnet IPfonie Extended hat jeder Block mit 10, 100 oder 1000 Rufnummern einen eigenen SIP-Login. Gib das SIP-Passwort einmal ein und danach für jeden Block die erste Rufnummer, die letzte Rufnummer und den SIP-Benutzernamen. NeoPBX legt pro Block eine Leitung an.

Nimm alle diese Leitungen in eine Regel für ausgehende Anrufe auf. Ein Anruf geht dann über die Leitung, zu der die Rufnummer des Anrufers gehört.

## Einen ganzen Rufnummernblock auf einmal registrieren {#register-a-whole-number-block-at-once}

Manche Anbieter nehmen eine einzige Registrierung für alle Rufnummern eines Blocks an, wie RFC 6140 es beschreibt. Wähle für Telekom DeutschlandLAN die Variante **Alle Rufnummern in einer Registrierung**. Bei einer Leitung, die du selbst einrichtest, schalte **Alle Rufnummern auf einmal registrieren** ein, wenn der Anbieter RFC 6140 oder den Parameter `bnc` verlangt. Lass es sonst aus, denn andere Anbieter lehnen eine solche Registrierung ab.

Telekom-Leitungen, die du schon hast, registrieren weiter eine Rufnummer, bis du auf der Seite der Leitung **Alle Rufnummern auf einmal registrieren** einschaltest.

## Einen allgemeinen Trunk einrichten {#set-up-a-generic-trunk}

Wähle **Mein Anbieter ist nicht dabei**, wenn es für dein Produkt oder deine Variante keine Vorlage gibt. Frage den Anbieter nach Registrar oder Gegenstelle, Transport, Anmeldedaten und einem eventuellen ausgehenden Proxy. Verwende getrennte Felder für Benutzername und Authentifizierung, wenn der Anbieter beide Werte vorgibt. Übernimm die Vorgaben für Rufnummernanzeige, Nummernformate, DTMF und Codecs. Kläre, wo der Anbieter die gewählte Nummer übermittelt, damit NeoPBX sie einer eingehenden Rufnummer zuordnen kann.

Falls der Trunk sich registriert, prüfe zuerst die Registrierung. Rufe dann eine eigene Rufnummer an, um den eingehenden Anrufweg zu prüfen. Kontrolliere die angezeigte Rufnummer mit einem Anruf zwischen Nummern, die du selbst verwaltest. Die Befehle dafür stehen unter [Test im echten Netz](/docs/server/real-network-test).

## IPv4 oder IPv6 {#ipv4-or-ipv6}

Leitungen erreichen ihren Anbieter über IPv4. Ist **SIP und Ton über IPv6** in den [Netzwerkeinstellungen](/docs/server/asterisk#change-the-call-network) an, nutzt eine Leitung von selbst IPv6, wenn der Hostname ihres Anbieters nur eine IPv6-Adresse hat. Hat der Hostname beides, bleibt die Leitung bei IPv4. Schaltest du IPv6 für Telefone ein, wechselt also keine Leitung, die funktioniert. SRV-Einträge des Hostnamens zählen zuerst, außer die Leitung hat einen Port.

Ändert dein Anbieter seine DNS-Einträge, folgt die Leitung innerhalb von etwa zwei Minuten. Laufende Anrufe bleiben, wo sie sind. Eine Leitung mit einem Hostnamen arbeitet weiter, auch wenn dein Namensserver nicht erreichbar ist: NeoPBX merkt sich die letzten Adressen, sodass ein DNS-Ausfall, ein Neustart oder ein Start vor der Internetverbindung die Leitung und ihre Notrufe nicht fallen lässt.

Bedient dein Anbieter deinen Anschluss nur über IPv6, zum Beispiel bei DS-Lite, öffne die Leitung und stelle **Internetprotokoll** auf **IPv6**. Registrierung, Anrufe und Ton laufen dann über IPv6. Die Auswahl erscheint nur, solange IPv6 an ist.

## Die Registrierung prüfen {#check-registration}

Öffne den Trunk und sieh unter **Zustand** nach. Bei einem Trunk mit Registrierung fordert **Registrierung testen** Asterisk auf, die Anmeldung erneut zu senden. Die Seite aktualisiert sich, sobald der Anbieter antwortet. Ein Trunk mit Verbindung per IP-Adresse registriert sich nicht. Bei manchen davon schaltet die Anbietervorlage die Prüfung ab: Dann steht auf der Seite **Nicht geprüft**, weil nichts zeigt, ob der Anbieter antwortet. Der Trunk überträgt trotzdem Anrufe; mach zur Sicherheit einen Testanruf. Bei ausgeschaltetem Asterisk kann die Konsole keine Registrierung testen.
