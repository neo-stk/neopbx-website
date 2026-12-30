---
title: Zertifikate und HTTPS
description: Wähle eine Zertifikatsquelle für HTTPS und SIP über TLS und richte HTTPS direkt oder über einen Proxy ein.
order: 9
---

NeoPBX verwendet sein Zertifikat für den eingebauten HTTPS-Listener und für SIP über TLS in Asterisk. Unter **Einstellungen** → **Netzwerk und Zertifikate** siehst du das verwendete Zertifikat, seine Namen und wann es abläuft.

![Die Einstellungen für die Zertifikatsquelle in der Konsole](shot:server-certificates)

## Eine Quelle wählen {#choose-a-source}

| Quelle | Wann du sie verwendest |
|---|---|
| Selbst signiert | Der Server signiert dieses Zertifikat selbst, für den ersten Start oder zum Testen. Browser warnen davor. Tischtelefone können [die Zertifizierungsstelle des Servers](/docs/server/provisioning#let-phones-check-the-servers-certificate) mit ihren Einstellungen bekommen. |
| ACME | NeoPBX besorgt und erneuert ein Zertifikat bei Let's Encrypt oder einem anderen ACME-Verzeichnis. |
| Hochladen | Lade eine passende Zertifikatskette und den privaten Schlüssel hoch. Lade vor Ablauf die neuen Dateien hoch. |
| Dateien auf dem Server | Gib die Pfade zu Zertifikat und Schlüssel an, die ein anderes Programm pflegt. NeoPBX liest geänderte Dateien neu ein. |

Wenn die gewählte Quelle kein gültiges Zertifikat für den öffentlichen Host liefert, behält NeoPBX das bisherige Zertifikat, solange es gültig ist, oder verwendet das selbst signierte. Prüfe nach dem Wechsel der Quelle die Warnung und das verwendete Zertifikat.

## Direktes HTTPS einschalten {#enable-direct-https}

Leite den öffentlichen DNS-Namen, etwa pbx.example.com, auf den Server. Das Docker-Installationsskript aktiviert HTTPS. Setze bei einer nativen Installation `NEOPBX_HTTPS=on` und starte den Server neu. Trage den passenden öffentlichen Host ein und verwende denselben Host für die öffentliche Konsolenadresse. Der Standardport für HTTPS ist 443. Port 80 kann auf HTTPS umleiten und ACME-Anfragen für HTTP-01 beantworten. Den Hostnamen des Zertifikats ändert nur ein Inhaber.

Beginnt die Konsolenadresse mit https, öffne die Konsole und das Web-Telefon nur noch dort. Auf einer Seite, die über einfaches HTTP unter demselben Namen offen ist, verbinden sich weder Live-Anzeigen noch Anrufe.

Wähle für ACME HTTP-01 oder TLS-ALPN-01 und mach den passenden Port für die Zertifizierungsstelle erreichbar. Probiere die Einrichtung zuerst mit dem Staging-Verzeichnis aus, bevor du im regulären Verzeichnis von Let's Encrypt bestellst.

## Erneuerung und Warnungen {#renewal-and-warnings}

NeoPBX erneuert ein ACME-Zertifikat selbst. Sagt das Verzeichnis, wann erneuert werden soll, wie bei Let's Encrypt, richtet sich NeoPBX danach, auch wenn Zertifikate vorzeitig ersetzt werden müssen. Sonst erneuert es, wenn noch ein Drittel der Laufzeit übrig ist.

Ein Zertifikat, das bald abläuft, steht unter **Admin** → **Start**. Inhaber und Systemadministratoren bekommen außerdem 21 Tage, 7 Tage und 1 Tag vor dem Ende eine Mail und noch eine, wenn es abgelaufen ist. Die erste Warnung stellst du in den Zertifikatseinstellungen ein. Die Zertifizierungsstelle deiner Verzeichnisverbindung überwacht NeoPBX genauso.

Das eigene Zertifikat des Servers signiert eine Zertifizierungsstelle, die der Server in seinem Datenordner aufbewahrt. Telefone, die sie haben, vertrauen dem Server auch nach einer Erneuerung des Zertifikats. Ein verschlüsseltes Backup enthält sie. Nach einer Wiederherstellung ohne sie oder einem Umzug ohne Backup hat der Server eine neue, und **Admin** → **Start** zählt die Telefone, die du noch einmal einrichten musst.

## Wenn Tischtelefone Zeit für ein neues Zertifikat brauchen {#when-desk-phones-need-time-for-a-new-certificate}

Ein Tischtelefon lehnt einen Server ab, dessen Zertifikat es nicht prüfen kann. Deshalb wartet ein Zertifikat einer anderen Stelle, oder eines ohne den Hostnamen deiner Telefone, nachdem du es ausgewählt, hochgeladen oder bestellt hast. NeoPBX verwendet das alte weiter, auch für Browser und Apps, gibt den Telefonen, was sie für das neue brauchen, und fordert sie auf, es abzurufen. Sobald jedes Telefon bereit ist, wird das neue Zertifikat von selbst verwendet. Lass die Telefone in dieser Zeit eingeschaltet. Eine gewöhnliche Erneuerung wartet nicht.

**Einstellungen** → **Netzwerk und Zertifikate** zeigt die Telefone, die noch nicht bereit sind, den Grund und wann jedes zuletzt seine Einstellungen abgerufen hat. Dort steht auch, an welchem Tag das neue Zertifikat spätestens zum Einsatz kommt. **Admin** → **Start** zählt sie.

| Grund | Was du tust |
|---|---|
| Hat die neue Zertifizierungsstelle noch nicht abgerufen | Schalte das Telefon ein oder starte es neu. NeoPBX fordert es einmal am Tag auf. |
| Speichert nur eine Stelle | Verwende das neue Zertifikat und lade die neue Stelle danach von Hand ins Telefon. Das betrifft Panasonic, Snom C520 und Grandstream GAC2570. |
| Kann die Stelle nicht von NeoPBX bekommen | Lade sie von Hand ins Telefon und verwende dann das neue Zertifikat. |
| Verwendet noch einen Hostnamen, den das neue Zertifikat nicht nennt | Bestelle oder lade ein Zertifikat hoch, das beide Hostnamen nennt. Beim eigenen Zertifikat und bei ACME macht NeoPBX das selbst, solange der alte Name noch zum Server führt. |

**Jetzt verwenden** nimmt das neue Zertifikat, ohne zu warten. Die Telefone auf der Liste lehnen den Server dann ab, bis du die Stelle von Hand geladen hast. Sonst übernimmt das neue Zertifikat eine Stunde, bevor das alte abläuft, auch wenn noch nicht alle Telefone bereit sind.

## Reverse Proxy oder SIP über TLS verwenden {#use-a-reverse-proxy-or-sip-over-tls}

Wenn ein Proxy HTTPS beendet, setze `NEOPBX_HTTPS=off` und leite den Proxy an den HTTP-Listener weiter. Reiche WebSocket-Upgrades für das Web-Telefon durch. Hinterlege die vertrauenswürdigen Proxy-Adressen und trage als öffentliche Konsolenadresse die HTTPS-Adresse ein, die andere verwenden.

SIP über TLS verwendet das Zertifikat des Servers auch dann, wenn ein Proxy HTTPS übernimmt. Änderungen am SIP-TLS-Listener brauchen einen Neustart von Asterisk. Bei einer Erneuerung liest Asterisk die Dateien für neue Verbindungen neu ein.
