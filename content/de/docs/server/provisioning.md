---
title: Tischtelefone provisionieren
description: Lege ein Telefonprofil an, trage die HTTPS-Adresse am Gerät ein und prüfe Modell und Firmware.
order: 7
---

Beim Provisionieren erhält das Telefon sein SIP-Konto und unterstützte Einstellungen über HTTPS. Die Profile verwaltest du mit den [Telefonbefehlen](/docs/command-line/reference/phones) oder der [API](/docs/development/api-reference). Lege zuerst ein eingeschaltetes Tischtelefon-Gerät an einer Nebenstelle an.

## Telefon zuweisen und URL abrufen {#assign-a-phone-and-get-its-url}

1. Öffne **Geräte** → **Tischtelefone** und wähle **Telefon hinzufügen**. Wähle Hersteller und Modell. Gib die MAC-Adresse ein und weise das Telefon einer Nebenstelle und einem vorhandenen Tischtelefon-Gerät zu oder lege dafür eines an.
2. Öffne das gespeicherte Telefon. Wähle **URL und QR-Code zeigen** und bestätige deine Identität. Trage die Provisionierungs-URL am Telefon ein. Sie gibt Zugriff auf die SIP-Konfiguration. Halte sie vertraulich und hinterlege am Telefon die neue URL, falls du sie änderst.
3. Prüfe im **Abrufprotokoll** die Anfragen des Telefons und auf der Nebenstellenseite seine Registrierung. Unter **Unterstützte Telefone** siehst du die Funktionen je Modell. Unter **Provisioning-Einstellungen** stellst du Serveradresse, Regeln für den ersten Abruf, Zertifikate und unterstützte Suchverfahren ein.

![Die Telefonliste der Beispielfirma mit Geräten der vier Hersteller](shot:docs-phones)

Zum Ansehen brauchst du `device.view`, zum Anlegen und Ändern `device.edit`. Für Servervorgaben brauchst du `server.config`. Schickst du ein Telefon über den Umleitungsdienst, fragt NeoPBX nach deinem Passwort. Das gilt auch, wenn du die MAC-Adresse eines Telefons änderst, das beim Dienst eingetragen ist. Unterstützte Telefone finden die URL über DHCP-Option 66, SIP Plug and Play oder Yealink RPS. Ein Scanner, der die MAC-Adresse wie eine Tastatur eingibt, füllt das Feld aus. Einen Kamerascanner gibt es in der Konsole noch nicht.

Finde das genaue Modell und die Hardware-Revision in den [Telefonbefehlen](/docs/command-line/reference/phones).


```bash
neopbx phones models
```

In der Konfigurationsvorschau siehst du ausgelassene Einstellungen. Wenn das Telefon es unterstützt, kannst du einen neuen Abruf oder Neustart anstoßen.

## Wenn ein Telefon wieder nach seiner URL fragt {#when-a-phone-asks-for-its-url-again}

Ein Telefon, das über DHCP oder SIP PnP eingerichtet ist, bekommt seine URL nur, solange sein Fenster offen ist. Beim Hinzufügen öffnet sich das Fenster für einen Tag. Telefone, die ihre URL haben, funktionieren weiter und rufen ihre Einstellungen dort ab.

Öffne das Telefon und wähle **Fenster öffnen**:

- nach dem Zurücksetzen auf Werkseinstellungen
- nach **Neue URL erzeugen**
- nachdem du das Telefon einem anderen Gerät zugewiesen hast
- nachdem du die MAC-Adresse des Telefons geändert hast

Ein Telefon, das auf sein Fenster wartet, steht auf der **Startseite** unter **Handlungsbedarf**. Nach einer neuen URL suchen die meisten Telefone erst, wenn sie auf Werkseinstellungen zurückgesetzt sind. Du kannst die neue URL auch am Telefon eingeben.

Starte Avaya-Telefone nach dem Update von 1.1.0 einmal neu, denn sie rufen ihre Einstellungen nur beim Start ab. Gib einem Telefon erst dann eine neue URL, wenn im **Abrufprotokoll** seit dem Update „Das Telefon bekam seine Konfiguration.“ steht.

Soll ein Telefon an eine andere Telefonanlage, setze es auf Werkseinstellungen zurück. Telefone von Yealink, Avaya und Mitel sowie Snom C520 und C620 bleiben nach dem Einrichten bei NeoPBX, egal was DHCP oder SIP PnP nennt.

## Ein im Netz gefundenes Telefon hinzufügen {#add-a-phone-found-on-the-network}

Ist in den **Provisioning-Einstellungen** **Auf SIP PnP antworten** eingeschaltet, zeigt **Im Netz gefunden** die Telefone, die in den letzten 24 Stunden nach ihrer Adresse gefragt haben. **Telefon hinzufügen** trägt Modell und MAC-Adresse ein. Bevor du es hinzufügst, bekommt ein Telefon nichts, denn im Netz kann sich jeder als Telefon melden. Die Liste siehst du nur mit einer Rolle für alle Abteilungen.

![Im Netz gefundene Telefone, eines davon ist schon hinzugefügt](shot:docs-phones-found)

SIP PnP kann nicht lauschen, solange Asterisk auf demselben Host läuft und den UDP-Port 5060 belegt, wie in der Standardinstallation. Die Seite sagt dir das. Nimm dort DHCP-Option 66.

## Firmware, Telefonbuch und Protokollserver einstellen {#set-firmware-phone-book-and-log-server}

Öffne ein Telefon und wähle **Bearbeiten**, dann **Weitere Einstellungen**. Dort steht, was NeoPBX für das Modell schreiben kann.

| Einstellung | Was du wissen solltest |
|---|---|
| Nebenstellentaste während eines Gesprächs | Verbindet sofort oder ruft erst an. Die Provisioning-Einstellungen legen es für alle Telefone fest. |
| Adresse des Telefonbuchs | Bei unterstützten Yealink-, Grandstream-, Snom-, Mitel- und AudioCodes-Modellen leer lassen für das Telefonbuch von NeoPBX ([siehe unten](#phonebook-on-the-phones)), oder die Adresse eines anderen im Format des Herstellers. |
| Adresse der Firmware | Auf diesem Server, oder über https beim Hersteller des Telefons oder bei einem Host unter **Firmware-Hosts** in den Einstellungen der Provisionierung. Das Telefon installiert, was es dort findet. |
| Protokollserver | Muss in den Netzen des Servers liegen, denn das Protokoll enthält die angerufenen Nummern. **Protokollserver außerhalb des Netzes erlauben** in den Provisioning-Einstellungen hebt das auf. |
| Durchsagegruppen | Pro Zeile eine Multicast-Adresse mit Port, dann ein Name. |

Wenn du neue Tasten speicherst, fordert NeoPBX bei Telefonen, deren Hersteller Resync-Benachrichtigungen unterstützt, einen neuen Abruf an. Bei anderen Modellen warte auf den nächsten Abruf oder starte das Telefon neu (zum Beispiel Avaya) oder stoße die Provisionierung am Telefon selbst an (zum Beispiel Fanvil).

## Die Taste „Bitte nicht stören“ {#the-do-not-disturb-button}

An Tischtelefonen von Yealink, Grandstream, Snom und ALE setzt die eigene Taste „Bitte nicht stören“ den [Status](/docs/phone-system/statuses) der Person: „Bitte nicht stören“ beim Einschalten, „Erreichbar“ beim Ausschalten. Ändert sich der Status anderswo, bleibt die Taste, wie sie ist. Hat jemand den Wählcode eines der beiden Status ausgeschaltet, wirkt die Taste nur am Telefon. NeoPBX folgt hier den Anleitungen der Hersteller, an echten Telefonen hat es noch niemand ausprobiert.

An Grandstream-Telefonen gehen Sterncodes wie `*72` dann an NeoPBX, und eine Weiterleitung, die jemand im Menü des Telefons eingestellt hat, kann enden. Stelle sie stattdessen in NeoPBX ein, unter **Weiterleitung** oder mit den [Wählcodes](/docs/phone-system/statuses#forward-your-calls-by-dial-code).

## Telefonbuch auf den Telefonen {#phonebook-on-the-phones}

Diese Telefone laden das Telefonbuch selbst:

| Telefone | Kontakte höchstens | Sie fragen wieder nach |
|---|---|---|
| Yealink | 2.000 | alle sechs Stunden, ein geteiltes Telefon jede Stunde |
| Grandstream, nicht GHP61x und GHP62x | 2.000 | alle sechs Stunden, ein geteiltes Telefon alle fünf Minuten (GXV33xx: alle zwei Stunden) |
| Snom-Tischtelefone ab Firmware 10.1.178.0, nicht D120, D305, D345, D375, D725, D745 und D765 | 1.000 | alle sechs Stunden, ein geteiltes Telefon jede Stunde |
| Mitel 6800 und 6900 | 2.000 | beim Start und einmal am Tag |
| AudioCodes 400HD, nicht als geteiltes Telefon | 700 | beim Start und so oft, wie das Telefon seine Einstellungen prüft |

Snom, Mitel und AudioCodes folgen den Anleitungen der Hersteller und sind noch nicht an echten Telefonen ausprobiert. An einem Snom-Telefon ersetzt die Liste das eigene Verzeichnis des Telefons, und Einträge, die jemand am Telefon eingetippt hat, gehen verloren. Um sie zu behalten, gib diesem Telefon unter **Weitere Einstellungen** eine eigene **Adresse des Telefonbuchs**.

**Telefone laden das Telefonbuch** unter **Geräte**, **Tischtelefone**, **Provisioning-Einstellungen** schaltet es für alle Telefone ein und aus. Auf einem neuen Server ist es an, auf einem, den du von einer Version ohne diese Einstellung aktualisiert hast, aus. Ein Telefon zeigt, was seine Person im Web-Telefon sieht: Kollegen, die Firmentelefonbücher und ihre persönlichen Kontakte. Ein [geteiltes Telefon](/docs/phone-system/hot-desking) zeigt die Kollegen und Firmenkontakte der angemeldeten Person, nie persönliche Kontakte, und nichts, solange niemand angemeldet ist. Ein Telefon, dessen Nebenstelle kein Konto hat, und eine DECT-Basis mit mehreren Mobilteilen zeigen die Nebenstellen und das Firmentelefonbuch ihrer Abteilung.

Im Telefonbuch verborgene Nebenstellen und Faxnummern fehlen. Gibt es mehr Kontakte, als ein Telefon nimmt, kommen die Nebenstellen zuerst. Meldet sich jemand an oder ab oder bekommt eine Nebenstelle eine andere Person, sagt der Server dem Telefon, dass es seine Einstellungen neu laden soll. Ein Yealink- oder Mitel-Telefon hat danach ein anderes Telefonbuch oder keines. Ein Grandstream- oder Snom-Telefon zeigt die alte Liste vielleicht noch, bis es wieder nachfragt.

Nur das Telefon selbst kann sein Telefonbuch laden, über https und mit denselben Prüfungen wie bei seinen Einstellungen.

## DECT-System mit mehreren Basen einrichten {#set-up-a-dect-system-with-several-bases}

Lege den DECT-Manager als Telefon an: Yealink W75DM, W80DM oder W90DM. Die Basen gehören zum Manager und bekommen keinen eigenen Eintrag.

1. Wähle auf der Seite des Managers unter **Mobilteile** für jedes Mobilteil **Nebenstelle geben**.
2. Trage die **IPUI** des Mobilteils ein, die 10 Buchstaben und Ziffern seiner DECT-Hardware. Du findest sie am Mobilteil unter **OK**, **Status**, **Mobilteil**.
3. Schalte am Manager die Registrierung ein. Hast du die IPUI weggelassen, melde das Mobilteil dort unter derselben Nummer an.

Der Manager nimmt dann genau diese Mobilteile an. Jedes klingelt für seine Nebenstelle, egal an welcher Basis es gerade ist. Entfernst du ein Mobilteil oder löschst seine IPUI, meldet der Manager es ab, sobald er seine Einstellungen das nächste Mal abruft.

![Ein Mobilteil eines DECT-Managers mit Nebenstelle und IPUI](shot:dect-handset)

## Telefone das Zertifikat des Servers prüfen lassen {#let-phones-check-the-servers-certificate}

Ein Telefon prüft das Zertifikat des Servers, wenn es seine Einstellungen abruft und wenn es sich über TLS anmeldet. Die öffentliche Stelle eines Zertifikats, zum Beispiel Let's Encrypt, kennen die meisten Telefone schon, und den übrigen gibt NeoPBX sie mit. Beim eigenen Zertifikat des Servers oder einem deiner Firma gibt NeoPBX den Telefonen die Zertifizierungsstelle mit ihren Einstellungen, damit die Prüfung eingeschaltet bleibt.

| Telefone | Was passiert |
|---|---|
| Yealink, Snom-Tischtelefone, Mitel, AudioCodes, Cisco ATA | Sie bekommen die Zertifizierungsstelle mit den Einstellungen, lehnen den Server aber beim allerersten Abruf ab. Lade sie einmal von Hand ins Telefon: Kopiere `neopbx-ca.pem` aus der Vorschau der Dateien des Telefons. |
| Grandstream (außer den Modellen unten), Panasonic, Snom C520 und C620 | Sie übernehmen die Zertifizierungsstelle beim ersten Abruf und prüfen den Server dieses eine Mal nicht. Richte sie in einem Netz ein, dem du vertraust. |
| Avaya, Auerswald | Sie bekommen die Zertifizierungsstelle mit den Einstellungen. Die Handbücher sagen nicht, wie sich der erste Abruf verhält. |
| Grandstream GXP21xx, GXP17xx, GHP63x, WP810, WP822, WP825 und WP856 | Ihnen lässt sich keine Zertifizierungsstelle mitgeben. NeoPBX schaltet ihre Prüfung aus, solange das Zertifikat von keiner öffentlichen Stelle kommt. |
| Algo | Sie laden die Zertifizierungsstelle nach einem Neustart. |
| Fanvil, Snom-DECT-Basen, Alcatel-Lucent, Mediatrix | Lade die Zertifizierungsstelle von Hand ins Telefon. |

Mitel und Cisco ATA lehnen beim allerersten Abruf auch ein Zertifikat von Let's Encrypt ab, weil es nicht in ihrer eigenen Liste steht.

Die Prüfung von Panasonic, Snom C520 und C620 und Algo ist ab Werk aus. NeoPBX schaltet sie ein, sobald das Telefon die Zertifizierungsstelle hat, auch bei einem Zertifikat einer öffentlichen Stelle.

Das folgt den Handbüchern der Hersteller und ist noch nicht an echten Telefonen bestätigt. Auf der Seite des Telefons steht, wenn es den Server nicht prüfen kann, und **Admin** → **Start** zählt diese Telefone. Lade bei einem Firmenzertifikat die ganze Kette hoch, auch das Zertifikat der Zertifizierungsstelle selbst, sonst kann NeoPBX nichts weitergeben.

Wechselst du das Zertifikat, gibt NeoPBX den Telefonen zuerst die neue Zertifizierungsstelle und [wartet, bis sie sie haben](/docs/server/certificates#when-desk-phones-need-time-for-a-new-certificate).

## Telefone nachweisen lassen, wer sie sind {#let-phones-prove-who-they-are}

Snom und Algo geben ihren Geräten ab Werk ein Zertifikat mit der MAC-Adresse mit. Ruft so ein Gerät seine Einstellungen über den eigenen HTTPS-Port der Telefone ab, prüft NeoPBX, ob das Zertifikat vom Hersteller stammt und dieses Gerät nennt. Eine Anfrage mit dem Herstellerzertifikat eines anderen Geräts oder mit einem abgelaufenen bekommt keine Einstellungen. Hat sich ein Gerät einmal ausgewiesen, braucht es sein Zertifikat ab dann immer, bis du auf seiner Seite **Zertifikatspflicht zurücksetzen** wählst.

| Hersteller | Was NeoPBX prüft | Ausgenommen |
|---|---|---|
| Snom | Das Zertifikat des Telefons von Snoms Zertifizierungsstelle | Alte Modelle ohne Zertifikat und Telefone, deren Zertifikat mit SHA-1 signiert ist |
| Algo 8301, 8305 und 8373 | Das Zertifikat des Geräts von Algos Zertifizierungsstelle | Geräte, die vor 2019 gebaut wurden. Unter **System** → **About** zeigt das Gerät, ob es ein **Manufacturer Certificate** hat |
| Yealink, Panasonic, Grandstream, Fanvil, Cisco ATA, Mitel, Alcatel-Lucent, AudioCodes, Auerswald, Mediatrix, Avaya | Nichts | Alle Modelle. Die Hersteller veröffentlichen nicht alles, was die Prüfung braucht |

Für ein ausgenommenes Gerät gelten die übrigen Regeln: seine eigene URL, das Zeitfenster nach dem Anlegen und die Adressen, von denen es bekannt ist. Steht **Gerätezertifikate** in den Provisionierungseinstellungen auf **Verlangen**, bekommt ein Gerät von Snom oder Algo ohne Zertifikat des Herstellers keine Einstellungen. Für Telefone der anderen Hersteller ändert sich nichts.

Ein eigenes Zertifikat auf einem Gerät zählt wie kein Zertifikat. Das Gerät bekommt seine Einstellungen nach denselben Regeln wie ein ausgenommenes. Hat es sich schon einmal ausgewiesen, bekommt es keine, bis es wieder das Zertifikat des Herstellers schickt oder du die Pflicht zurücksetzt. Soll sich ein Algo-Gerät wieder ausweisen, lösche `sipclient.pem` in seinem Ordner `certs`, dann nimmt es das Zertifikat von Algo. Das Abrufprotokoll zeigt, was jedes Zertifikat war.

Die Zertifizierungsstelle eines Herstellers läuft irgendwann ab, die von Algo am 14. Dezember 2028 und die von Snom am 31. Dezember 2037. Die **Startseite** der Verwaltung erinnert dich ab einem Jahr vorher. Kennt dein NeoPBX bis dahin die nächste Zertifizierungsstelle des Herstellers nicht, zählen die Zertifikate wie keine. Ein Gerät, das sich schon ausgewiesen hat, bekommt seine Einstellungen dann nach den übrigen Regeln, solange es sein Zertifikat mitschickt. Bei **Verlangen** bekommen diese Geräte keine Einstellungen, bis du auf ein NeoPBX mit der nächsten Zertifizierungsstelle aktualisierst.

Die Prüfung der Algo-Geräte folgt Algos Handbuch und ist noch nicht an einem echten Gerät bestätigt.

## Wenn eine DECT-Basis ihre Einstellungen nicht abgerufen hat {#when-a-dect-base-has-not-fetched-its-settings}

Ändert sich ein Mobilteil, braucht die ganze Basis eine neue Datei. Die Seite der Basis zeigt, wenn sich ihre Einstellungen geändert haben und sie sie noch nicht abgerufen hat, und seit wann. Bis dahin arbeiten die Mobilteile mit den alten Einstellungen. **Basis jetzt zum Abrufen auffordern** sagt es ihr noch einmal. Der Hinweis verschwindet, sobald die Basis alles abgerufen hat.

## Anbieter und Firmware prüfen {#check-the-vendor-and-firmware}

| Anbieter | Was du am Telefon prüfen solltest |
|---|---|
| Yealink | Prüfe, wie das Gerät die MAC-Adresse sendet und ob es die neue URL nach dem ersten Neustart abruft. Die RPS-Signatur wurde gegen die Beispiele des Anbieters geprüft. Antworten eines echten RPS-Kontos sind noch offen. Die Gerätezertifikate von Yealink kann NeoPBX noch nicht prüfen. |
| Snom | Prüfe User-Agent, MAC-Ersetzung, optionales SRTP, Fernadressbuch und die verwendeten Tastentypen. Der Treiber lässt die Einstellungen für Multicast-Durchsagen aus. NeoPBX prüft unterstützte Snom-Gerätezertifikate. Ältere SHA-1-Ketten bestehen die Prüfung nicht. |
| Fanvil | Die Kontodatei pro MAC-Adresse ist umgesetzt. Prüfe den genauen User-Agent und die Dateiabrufe für die Hardware-Revision. Die Zuordnung der XML-Felder, der automatische Wechsel auf die Geräte-URL sowie Signale für Abruf und Neustart brauchen noch Bestätigung. |
| Grandstream | Prüfe User-Agent, Wechsel auf die Geräte-URL beim ersten Kontakt, Codec-Einstellungen, NOTIFY-Authentifizierung, Durchsagen und Erweiterungstasten mit der vorgesehenen Firmware. Die Dateiabrufe hängen von der Firmware ab. Der Katalog umfasst nur die aufgeführten Modelle und Revisionen. |

Richte in der Vorschau ausgelassene Funktionen am Telefon selbst ein. Andere Umleitungsdienste der Hersteller sind derzeit nicht umgesetzt.
