---
title: Lookup-Anbieter
description: Lass NeoPBX dein CRM oder NeoDesk fragen, wer anruft, melde den Server dort mit Schlüssel oder OAuth 2 an und durchsuche die Kontakte im Web-Telefon.
order: 14
---

Ein Lookup-Anbieter ist ein anderes System, das deine Kunden kennt: ein CRM, ein Ticketsystem oder NeoDesk. NeoPBX fragt dort, zu wem eine Rufnummer gehört. Der Name erscheint auf dem klingelnden Telefon, in der Anrufliste und im Web-Telefon. Ein Anruf wartet nie auf die Antwort.

## Anbieter hinzufügen {#add-a-provider}

1. Öffne **Admin**, **Einstellungen**, **Integrationen und API** und wähle unter **Lookup-Anbieter** die Schaltfläche **Anbieter hinzufügen**.
2. Wähle eine Vorlage. **NeoDesk** ist fertig eingerichtet. **Kontakt-API mit JSON (Beispiel)** zeigt die Anfragen, die ein übliches CRM braucht. Du änderst sie unter **Erweitert**.
3. Gib einen Namen und die Adresse ein. Jede Abfrage geht an diesen Host.
4. Wähle, wie sich der Server anmeldet, und gib Schlüssel, Token oder Passwort ein.
5. Speichere den Anbieter und prüfe ihn im Zeilenmenü mit einer Nummer.

Schreibst du eine eigene Zuordnung, trage unter `contact` in `numbers` die Pfade der Rufnummern ein. Ohne sie findet man den Kontakt im Web-Telefon, kann ihn aber nicht anrufen. Fehlen sie, steht das in der Zeile des Anbieters.

Steht der Anbieter in deinem eigenen Netz, trage dieses Netz unter **Erweitert** ein. Sonst verbindet sich der Server nur mit öffentlichen Adressen.

## Mit OAuth 2 anmelden {#sign-in-with-oauth-2}

Wähle **OAuth 2**, wenn der Anbieter statt eines festen Schlüssels eine Anmeldung verlangt.

![Das Formular eines Lookup-Anbieters mit OAuth 2, Redirect-URI und Client-ID](shot:lookup-oauth)

1. Wähle unter **Wer sich anmeldet** die Option **Du, im Browser**, wenn beim Anbieter eine Person zustimmen muss. Wähle **Der Server selbst**, wenn er Clients für Server vergibt (Client Credentials).
2. Für die Anmeldung im Browser trägst du die Redirect-URI aus dem Formular beim Anbieter ein. Jeder Anbieter hat seine eigene.
3. Übernimm Client-ID, Client-Secret, Endpunkte und Scopes vom Anbieter in das Formular und speichere.
4. Wähle in der Zeile des Anbieters **Anmelden** und stimme beim Anbieter zu. Danach landest du wieder auf dieser Seite.

NeoPBX verlängert die Anmeldung selbst, bevor sie abläuft. Client-Secret und Token liegen verschlüsselt auf dem Server und werden nirgends wieder angezeigt. Änderst du die Adresse des Anbieters oder den Token-Endpunkt auf einen anderen Host, fragt das Formular erneut nach dem Client-Secret, und du meldest dich neu an.

Hat die Konsole in den Einstellungen eine eigene Adresse, klappt die Anmeldung nur von dort. Hast du sie unter einer anderen Adresse geöffnet, nennt dir die Seite die richtige.

Für NeoPBX zählt eine Anmeldung nur, wenn die Antwort von dem Anbieter kommt, bei dem du sie begonnen hast. Nennt der Anbieter eine Issuer-URL, trage sie unter **Erweitert** als **Issuer-URL** ein. Eine Antwort mit einem anderen Issuer lehnt der Server dann ab.

## Wenn der Anbieter die Anmeldung ablehnt {#when-the-provider-refuses-the-sign-in}

In der Zeile steht dann **Anmeldung abgelehnt** mit dem Grund, und die Startseite der Verwaltung führt den Anbieter unter den offenen Punkten auf. Anrufe laufen weiter wie bisher, nur ohne Namen von dort. Wähle in der Zeile **Anmelden**, um dich neu anzumelden.

## Abmelden {#sign-out}

Mit **Abmelden** im Zeilenmenü vergisst NeoPBX die Anmeldung und bittet den Anbieter, sie zu beenden. Dasselbe passiert, wenn du den Anbieter löschst oder änderst, wie sich der Server dort anmeldet.

Dafür braucht der Anbieter einen Widerrufs-Endpunkt (RFC 7009). Trage ihn unter **Erweitert** als **Widerrufs-Endpunkt** ein, auf demselben Host wie den Token-Endpunkt. Mit einer **Issuer-URL** findet NeoPBX ihn selbst, wenn der Anbieter ihn veröffentlicht. Gibt es keinen oder bestätigt der Anbieter das Ende nicht, sagt dir eine Meldung, dass du den Zugriff dort selbst entfernen musst. NeoPBX hat die Anmeldung in jedem Fall vergessen.

## Den Anbieter im Web-Telefon durchsuchen {#search-the-provider-in-the-web-caller}

Wer die Berechtigungen `lookup.search` und `phonebook.view` hat, findet die Kontakte des Anbieters bei der Suche unter **Kontakte** und im Suchfeld oben. Dieselben beiden Berechtigungen brauchst du, um dort einen Kontakt anzulegen. Mehr dazu unter [Kontakte und Telefonbücher](/docs/web-caller/contacts).

Der Anbieter sieht nur ein Konto, nämlich das, mit dem sich der Server anmeldet. Alle, die ihn durchsuchen dürfen, finden deshalb jeden Kontakt, den dieses Konto lesen kann, auch solche, die der Anbieter ihnen selbst nicht zeigen würde. Gib dem Server ein Konto, das nur sieht, was alle sehen dürfen. Du kannst einen Anbieter auch auf Abteilungen begrenzen. Im Mehrfirmenbetrieb gilt er nur für die Abteilungen, die du auswählst.

Eine Person kann einen Anbieter 200-mal pro Stunde durchsuchen, höchstens 30-mal pro Minute. Danach sagt das Web-Telefon, wann es wieder geht. Die Zahl änderst du im Formular des Anbieters unter **Suchen pro Person und Stunde**, von 10 bis 5000, zum Beispiel wenn dein CRM weniger Anfragen erlaubt. Wer trotz der Grenze weitersucht, steht im Audit-Log. Die Namen von Anrufern zählen nicht mit und sind nie begrenzt.

Manager, Gruppenadministratoren und Empfang haben beide Berechtigungen von Anfang an. Das änderst du unter [Rollen](/docs/administration/roles).

## Sehen, wer ein Chat-Besucher ist {#show-who-a-chat-visitor-is}

Ein Besucher im [Live-Chat](/docs/web-caller/live-chat) kann eine E-Mail-Adresse angeben. Öffnet ein Agent die Angaben zum Besucher, fragt NeoPBX die Anbieter der Abteilung des Widgets, wem sie gehört, und zeigt den Kontakt darunter. Die Vorlage für eine Kontakt-API macht das von Anfang an. In einer eigenen Zuordnung ergänzt du eine Anfrage `lookup_email` mit `{email}` im Pfad und unter `contact` den Pfad der Adresse als `email`. Die Vorlage für NeoDesk sucht nicht nach Adressen.

Die Adresse hat der Besucher eingetippt. Sie sagt dir, welcher Kunde sie hat, nicht dass der Besucher dieser Kunde ist.

## Die Stimmung eines Anrufs an dein CRM senden {#send-the-mood-of-a-call-to-your-crm}

![Stimmung der Anrufe senden im Formular eines Lookup-Anbieters](shot:lookup-mood)

Trägt NeoPBX Anrufe beim Anbieter ein, kannst du zusätzlich **Stimmung der Anrufe senden** einschalten. Ein aufgezeichneter Anruf enthält dort dann seine [Stimmung](/docs/phone-system/recording#see-the-mood-of-a-call) von 1 bis 5. Das sind personenbezogene Daten, die deinen Server verlassen. Deshalb ist es aus, bis du es einschaltest. Du musst die Aufzeichnungen aller Abteilungen sehen dürfen, für die der Anbieter gilt. Solange es an ist, brauchst du dieses Recht auch, um die Adresse, die Abteilungen, die Zuordnung oder die Anmeldung zu ändern.

Nenne zuerst `{call.sentiment}` in der Anfrage `journal` der Zuordnung, und zwar in Anführungszeichen, denn bei einem Anruf ohne Bewertung ist der Wert leer. Die Bewertung entsteht nach dem Anruf. Ein aufgezeichneter Anruf wird deshalb bis zu 15 Minuten später eingetragen. Notrufe, Anrufe bei Hilfetelefonen und Anrufe von außen in der Stunde nach einem Notruf haben nie eine Bewertung.

## Kommandozeile {#command-line}

Mit den [Lookup-Befehlen](/docs/command-line/reference/lookup) listest du die Anbieter auf und prüfst sie:

```bash
neopbx lookup list
```
